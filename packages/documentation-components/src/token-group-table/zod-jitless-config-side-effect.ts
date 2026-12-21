import { config } from 'zod';

// Zod is bundled with `token-group-table`. When it runs (client side), it
// checks for `eval` support via `new Function('')`. Our CSP rules do not allow
// that and report a `script-src` violation. The `jitless` setting skips that
// check.
// When a `clippy-*` component is imported, this file should be imported first
config({ jitless: true });
