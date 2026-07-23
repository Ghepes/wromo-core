// We import the main logic
import CoreGenerator from './core-generator.js';

// 1. We allow use as NPM module (import { init } from 'core-generator')
export const init = (options) => {
    return new CoreGenerator(options);
};

// 2. Auto-initialization for classic injection (CDN)
// imported as a module, it will automatically initialize the cookie banner.
if (typeof window !== 'undefined') {
    window.CoreGenerator = CoreGenerator;
}

export default CoreGenerator;
