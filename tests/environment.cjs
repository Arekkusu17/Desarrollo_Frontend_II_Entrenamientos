const { TestEnvironment } = require('jest-environment-jsdom');

class BrowserEnvironment extends TestEnvironment {
    constructor(config, context) {
    super(config, context);

    // MSW usa las APIs de red de Node mientras React se renderiza en jsdom.
    Object.assign(this.global, {
      fetch,
      Headers,
      Request,
      Response,
      FormData,
      AbortController,
      AbortSignal,
      TextEncoder,
      TextDecoder,
      ReadableStream,
      WritableStream,
      TransformStream,
      BroadcastChannel,
    });
    }
}

module.exports = BrowserEnvironment;
