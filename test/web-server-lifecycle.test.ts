import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';

import { describe, expect, it } from 'vitest';

import { PluginServer } from '../src/web/pluginServer.js';

function harness(port: number, password: string | undefined = 'secret') {
  const said: string[] = [];
  const log = { info: (line: string) => said.push(line), error: (line: string) => said.push(line) };
  const server = new PluginServer({ port, password, log, handle: (_, response) => void response.write(': open\n\n') });
  return { server, said };
}

describe('starting and stopping the web interface', () => {
  it('says so in the log when its port is taken, and throws nothing', async () => {
    const other = createServer();
    await new Promise<void>((resolve) => other.listen(0, resolve));
    const { port } = other.address() as AddressInfo;
    const { server, said } = harness(port);

    expect(await server.start()).toBe(false);
    expect(said.join('\n')).toContain(`port ${port} is already taken`);
    other.close();
  });

  it('stops while a page is still open', async () => {
    const { server } = harness(0);
    await server.start();
    const page = await fetch(`http://127.0.0.1:${server.port}/`);

    const began = Date.now();
    await server.stop();
    expect(Date.now() - began).toBeLessThan(1000);
    await page.text().catch(() => undefined);
  });
});
