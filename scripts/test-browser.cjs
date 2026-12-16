const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { scripts } = require('../package.json');

// Sessions and sync mutate the same HTTP fixture. Keep them on one worker.
// The other scenarios use isolated browser profiles and fixture servers.
const workers = [
  ['sessions', 'sync', 'goals', 'account', 'habits', 'preferences', 'weekly', 'client', 'shell'],
  ['vontades', 'diary', 'offline-ui', 'storage', 'progress', 'reason', 'search', 'introduction', 'export']
];
const suites = Object.keys(scripts).filter(key => key.startsWith('test:browser:'));
assert.deepEqual(workers.flat().map(name => 'test:browser:' + name).sort(), suites.sort());

const engines = (process.env.REVIVE_BROWSER_ENGINES || 'chromium,firefox,webkit').split(',');
async function runWorker(names) {
  for (const name of names) {
    if (name === 'sessions' && !engines.includes('chromium')) continue;
    const start = Date.now();
    const code = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [process.env.npm_execpath, 'run', 'test:browser:' + name], { stdio: 'inherit' });
      child.once('error', reject);
      child.once('exit', resolve);
    });
    console.log('[' + name + '] ' + (code === 0 ? 'OK' : 'FAIL') + ' (' + ((Date.now() - start) / 1000).toFixed(1) + ' s)');
    if (code !== 0) process.exitCode = 1;
  }
}

Promise.all(workers.map(runWorker)).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
