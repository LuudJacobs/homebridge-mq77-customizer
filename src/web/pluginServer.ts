/**
 * The server behind a Homebridge plugin's own page.
 *
 * Copied from PB Templates as `src/web/pluginServer.ts`. Never change the copy:
 * edit it in PB Templates and copy it again.
 *
 * Homebridge starts and stops it along with the plugin, and the port and the
 * password are in the plugin's settings. So there are no commands here and no
 * settings file, as `node-server.js` has. What it does take care of: the page is
 * only there with a password, a problem with it never takes Homebridge down, and
 * stopping doesn't wait for a page somebody still has open.
 *
 *   this.web = new PluginServer({ port, password, log, handle: (req, res) => this.handle(req, res) });
 *   api.on('didFinishLaunching', () => void this.web.start());
 *   api.on('shutdown', () => void this.web.stop());
 */

import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';

export interface PluginServerOptions {
  /** From the plugin's settings. 0 takes any free one, for tests. */
  port: number;
  /** From the plugin's settings. Checking it is up to `handle`. */
  password: string | undefined;
  log: { info(message: string): void; error(message: string): void };
  /** Answers every request. */
  handle(request: IncomingMessage, response: ServerResponse): void | Promise<void>;
}

export class PluginServer {
  private server?: Server;

  constructor(private readonly options: PluginServerOptions) {}

  /** The port it is on, or undefined when it isn't running. */
  get port(): number | undefined {
    const address = this.server?.address();
    return typeof address === 'object' && address !== null ? address.port : undefined;
  }

  /** Whether the page is up. When it isn't, the log says why. */
  async start(): Promise<boolean> {
    const { port, password, log } = this.options;
    if (this.server) {
      return true;
    }
    if (!password) {
      log.error('The web page is off, because it has no password. Set one in the plugin settings.');
      return false;
    }

    const server = createServer((request, response) => void this.answer(request, response));
    const problem = await new Promise<NodeJS.ErrnoException | undefined>((resolve) => {
      server.once('error', resolve);
      server.listen(port, () => resolve(undefined));
    });
    if (problem) {
      log.error(`The web page is off: ${explain(problem, port)}`);
      return false;
    }

    // Without a listener, an error later on would end Homebridge.
    server.removeAllListeners('error');
    server.on('error', (error) => log.error(`The web page has a problem: ${error.message}`));
    this.server = server;
    // Only the port: it is opened from another device, where "localhost" is wrong.
    log.info(`The web page is on port ${this.port}`);
    return true;
  }

  async stop(): Promise<void> {
    const server = this.server;
    this.server = undefined;
    if (!server) {
      return;
    }
    await new Promise<void>((resolve) => {
      server.close(() => resolve());
      // An open page keeps its connection, and close() waits for that.
      server.closeAllConnections();
    });
  }

  private async answer(request: IncomingMessage, response: ServerResponse): Promise<void> {
    try {
      await this.options.handle(request, response);
    } catch (error) {
      const path = (request.url ?? '/').split('?')[0];
      this.options.log.error(`${request.method} ${path} failed: ${error instanceof Error ? error.message : String(error)}`);
      if (response.headersSent) {
        response.destroy();
      } else {
        response.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({ error: 'Something went wrong' }));
      }
    }
  }
}

function explain(error: NodeJS.ErrnoException, port: number): string {
  if (error.code === 'EADDRINUSE') {
    return `port ${port} is already taken. Pick another one in the plugin settings.`;
  }
  if (error.code === 'EACCES') {
    return `not allowed to use port ${port}. Pick one of 1024 or higher in the plugin settings.`;
  }
  return error.message;
}
