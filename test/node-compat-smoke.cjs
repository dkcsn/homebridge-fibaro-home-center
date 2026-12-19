const assert = require('node:assert/strict');
const hap = require(process.env.HAP_MODULE_PATH || 'hap-nodejs');
const registerPlugin = require('../dist/index.js');

let Platform;
registerPlugin({
  registerPlatform(name, constructor) {
    assert.equal(name, 'FibaroHC');
    Platform = constructor;
  },
});

assert.equal(typeof Platform, 'function');

const log = Object.assign(() => {}, {
  debug() {},
  error() {},
  info() {},
  warn() {},
});
const api = {
  hap: { Service: hap.Service, Characteristic: hap.Characteristic },
  on() {},
};
const config = {
  name: 'Node compatibility smoke test',
  url: 'http://127.0.0.1',
  username: 'test',
  password: 'test',
  pollerperiod: 0,
};

const platform = new Platform(log, config, api);
assert.ok(platform.fibaroClient);
assert.equal(platform.fibaroClient.status, true);
console.log(`Node ${process.version}: plugin registration and initialization passed`);
