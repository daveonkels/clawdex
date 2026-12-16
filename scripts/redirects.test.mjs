import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRoute, routes } from './check-redirects.mjs';

const issue = routes().find(r => r.from.endsWith('/clawdex/issues/7'));
const comparison = routes().find(r => r.from.includes('utm_source='));
const form = routes().find(r => r.form);

function mockRequest(route, destination, status = 301, location = route.to) {
  return async (url, options) => {
    assert.equal(options.redirect, 'manual');
    assert.match(options.headers.Accept, /text\/html/);
    if (url === route.from) return new Response(null, { status, headers: { location } });
    assert.equal(url, route.to);
    return destination;
  };
}

test('renamed GitHub issues request HTML and verify both hops', async () => {
  await checkRoute(issue, mockRequest(issue, new Response('OK')));
  await assert.rejects(checkRoute(issue, mockRequest(issue, null, 404)), /expected 301, got 404/);
  await assert.rejects(checkRoute(issue, mockRequest(issue, new Response(null, { status: 404 }))), /expected 200, got 404/);
});

test('legacy domains require a permanent direct redirect with the encoded query intact', async () => {
  assert.equal(routes().filter(r => r.from.includes('theclawdex.com')).length, 20);
  await assert.rejects(checkRoute(comparison, mockRequest(comparison, null, 302)), /expected 301/);
  await assert.rejects(checkRoute(comparison, mockRequest(comparison, null, 301, comparison.to.split('?')[0])), /expected Location/);
  await assert.rejects(checkRoute(comparison, mockRequest(comparison, Response.redirect(comparison.from, 301))), /expected 200/);
});

test('signed-out submission redirects must preserve the selected GitHub template', async () => {
  const login = target => Response.redirect('https://github.com/login?return_to=' + encodeURIComponent(target), 302);
  await checkRoute(form, mockRequest(form, login(form.to)));
  await assert.rejects(checkRoute(form, mockRequest(form, login(form.from))), assert.AssertionError);
});

test('API redirects must resolve to the same issue in the renamed repository', async () => {
  const route = routes().find(r => r.api);
  const request = async url => url === route.from ? Response.redirect(route.to, 301) : Response.json({ html_url: issue.from });
  await assert.rejects(checkRoute(route, request), assert.AssertionError);
});
