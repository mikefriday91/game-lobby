import { TestEnvironment } from 'jest-environment-jsdom';

/**
 * jsdom has no fetch. Expose Node's implementation so RTK Query's
 * fetchBaseQuery runs unmodified in tests; relative URLs resolve against the
 * jsdom origin, like they do in a browser.
 */
export default class JsdomWithFetchEnvironment extends TestEnvironment {
  async setup() {
    await super.setup();
    const origin = this.global.location.origin;

    class BrowserLikeRequest extends Request {
      constructor(input, init) {
        super(typeof input === 'string' ? new URL(input, origin).href : input, init);
      }
    }

    Object.assign(this.global, {
      fetch,
      Headers,
      Response,
      Request: BrowserLikeRequest,
      AbortController,
      AbortSignal,
    });
  }
}
