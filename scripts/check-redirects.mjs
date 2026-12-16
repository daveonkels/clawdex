import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const legacy = 'https://github.com/daveonkels/clawdex';
const current = 'https://github.com/daveonkels/shelldex';
const repoId = 1166963227;
const html = 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8';

export function routes() {
  const checks = [];
  for (const scheme of ['http', 'https']) {
    for (const host of ['theclawdex.com', 'www.theclawdex.com']) {
      for (const path of ['/', '/projects/openclaw/', '/compare/openclaw-vs-swift-claw/',
        '/api/projects/swift-claw.json', '/compare/?a=openclaw&b=swift-claw&utm_source=old%20site']) {
        checks.push({ from: scheme + '://' + host + path, to: 'https://shelldex.com' + path });
      }
    }
  }
  for (const path of ['', '/issues', '/issues/6', '/issues/7', '/pull/8', '/blob/main/CONTRIBUTING.md',
    '/issues/new?template=new-project.yml', '/issues/new?template=update.yml']) {
    checks.push({ from: legacy + path, to: current + path, form: path.startsWith('/issues/new?') });
  }
  checks.push({
    from: 'https://api.github.com/repos/daveonkels/clawdex/issues/7',
    to: 'https://api.github.com/repositories/' + repoId + '/issues/7', api: true,
  });
  return checks;
}

export async function checkRoute({ from, to, form, api }, request = fetch) {
  async function get(url) {
    const response = await request(url, {
      redirect: 'manual', signal: AbortSignal.timeout(15000),
      headers: {
        'User-Agent': 'Shelldex/1.0 (+https://shelldex.com) deployment verification',
        // GitHub can return 404 for renamed issue pages with Accept: */*.
        Accept: api || url.endsWith('.json') ? 'application/json' : html,
      },
    });
    if (!api || response.status !== 200) await response.body?.cancel();
    return response;
  }
  const first = await get(from);
  const location = first.headers.get('location');
  assert.equal(first.status, 301, 'expected 301, got ' + first.status + ' (' + location + ')');
  assert.equal(location, to, 'expected Location ' + to + ', got ' + location);
  const last = await get(to);
  if (form && last.status === 302) {
    // Signed-out users must be returned to the correct template after login.
    const login = new URL(last.headers.get('location'), to);
    assert.equal(login.origin + login.pathname, 'https://github.com/login');
    assert.equal(login.searchParams.get('return_to'), to);
    return;
  }
  assert.equal(last.status, 200, to + ' expected 200, got ' + last.status);
  if (api) assert.equal((await last.json()).html_url, current + '/issues/7');
}

async function gitHead(repo) {
  const { stdout } = await promisify(execFile)('git',
    ['-c', 'credential.helper=', 'ls-remote', repo + '.git', 'HEAD'],
    { timeout: 20000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  assert.match(stdout, /^[a-f0-9]{40}\s+HEAD\s*$/);
  return stdout.trim();
}

async function main() {
  const jobs = routes().map(route => [route.from, () => checkRoute(route)]);
  jobs.push(['Git HEAD', async () => assert.equal(await gitHead(legacy), await gitHead(current))]);
  const total = jobs.length;
  let failures = 0;
  async function worker() {
    while (jobs.length) {
      const [name, run] = jobs.shift();
      try {
        await run();
      } catch (error) {
        console.warn('Retrying ' + name + ' after ' + error.message);
        await sleep(2000);
        try {
          await run();
        } catch (retry) {
          failures++;
          console.error('FAIL ' + name + ' — ' + retry.message, retry.cause?.message ?? '');
        }
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log('Legacy redirects and Git HEAD passed ' + (total - failures) + '/' + total + ' checks.');
  if (failures) {
    console.error('Live checks failed. Any preceding Wrangler deployment has already published. Recheck with pnpm run check:redirects.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
