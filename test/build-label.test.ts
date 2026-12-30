import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { describeBuild } from '../src/web/server.js';

const script = fileURLToPath(new URL('../scripts/build-info.mjs', import.meta.url));

/**
 * Runs the labeller in a throwaway repository.
 *
 * It reads git and rewrites package.json, so it is worth running for real
 * rather than trusting a description of what it does.
 */
function label(
  branch: string | null,
  options: { version?: string; env?: Record<string, string> } = {},
): { info: Record<string, unknown>; packageJson: string } {
  const directory = mkdtempSync(join(tmpdir(), 'mq77-label-'));
  mkdirSync(join(directory, 'dist'));
  mkdirSync(join(directory, 'scripts'));
  cpSync(script, join(directory, 'scripts', 'build-info.mjs'));
  writeFileSync(
    join(directory, 'package.json'),
    JSON.stringify(
      { name: 'x', version: options.version ?? '1.2.3', displayName: 'MQ77 Customizer' },
      null,
      2,
    ),
  );

  const git = (...args: string[]) => execFileSync('git', args, { cwd: directory, stdio: 'ignore' });
  if (branch) {
    git('init', '-q', '-b', branch);
    git('config', 'user.email', 'test@example.com');
    git('config', 'user.name', 'Test');
    git('add', '-A');
    git('commit', '-qm', 'first');
  }

  execFileSync('node', ['scripts/build-info.mjs'], {
    cwd: directory,
    stdio: 'ignore',
    // The labeller reads the environment a build on GitHub sets, and the
    // suite itself may be running inside one.
    env: { ...process.env, GITHUB_REF_NAME: '', GITHUB_REF_TYPE: '', ...options.env },
  });

  return {
    info: JSON.parse(readFileSync(join(directory, 'dist/build-info.json'), 'utf8')),
    packageJson: readFileSync(join(directory, 'package.json'), 'utf8'),
  };
}

describe('the build label', () => {
  it('shows the version on main', () => {
    expect(label('main').info).toMatchObject({ branch: 'main', version: '1.2.3', released: true });
  });

  it('names the branch anywhere else', () => {
    expect(label('develop').info).toMatchObject({ branch: 'develop', released: false });
  });

  it('names a feature branch in full', () => {
    expect(label('feature/claude-something').info).toMatchObject({
      branch: 'feature/claude-something',
    });
  });

  it('treats no git as released, which is what an npm install looks like', () => {
    expect(label(null).info).toMatchObject({ branch: null, released: true });
  });

  it('takes the branch from the build environment when the checkout is detached', () => {
    // A build on GitHub, and an install from a hosted git URL, both arrive
    // with no branch to ask about.
    expect(label(null, { env: { GITHUB_REF_NAME: 'test' } }).info).toMatchObject({
      branch: 'test',
      released: false,
    });
  });

  it('treats a build on a version tag as released, which is where publishing runs', () => {
    expect(
      label(null, { env: { GITHUB_REF_NAME: 'v1.2.3', GITHUB_REF_TYPE: 'tag' } }).info,
    ).toMatchObject({ branch: null, version: '1.2.3', released: true });
  });

  it('treats a stamped version as unreleased, whatever branch it came from', () => {
    expect(label('main', { version: '1.6.0-test.12' }).info).toMatchObject({
      branch: 'main',
      released: false,
    });
    expect(label(null, { version: '1.6.0-test.12' }).info).toMatchObject({ released: false });
  });

  it('leaves the working tree alone', () => {
    // Writing into a tracked file would mean every build showed as a change,
    // and sooner or later one would be committed.
    const before = JSON.stringify({ name: 'x', version: '1.2.3', displayName: 'MQ77 Customizer' }, null, 2);
    expect(label('develop').packageJson).toBe(before);
  });
});

describe('what the page says', () => {
  const say = (branch: string | null, version: string, released = false) =>
    describeBuild({ branch, version, released });

  it('puts the number of a test build beside its branch', () => {
    expect(say('test', '3.1.2-test.120')).toBe('#test 3.1.2-test.120');
  });

  it('names another branch with a plain version only by its name', () => {
    expect(say('develop', '3.1.2')).toBe('#develop');
  });

  it('does not let a release branch pass for a release', () => {
    expect(say('release/v3.1.2', '3.1.2')).toBe('#release/v3.1.2');
  });

  it('says the version of a release', () => {
    expect(say('main', '3.1.2', true)).toBe('3.1.2');
    expect(say(null, '3.1.2', true)).toBe('3.1.2');
  });

  it('says the stamped version when there is no branch', () => {
    expect(say(null, '3.1.2-test.120')).toBe('3.1.2-test.120');
  });

  it('says both for main with a stamped version', () => {
    expect(say('main', '3.1.2-test.120')).toBe('#main 3.1.2-test.120');
  });
});
