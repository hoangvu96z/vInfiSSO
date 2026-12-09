import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const repoRoot = resolve(projectRoot, '..');

test('authenticated dashboard destinations and contact link use exact huyenhocapp.com subdomain routes', async () => {
  const vite = await createServer({
    root: projectRoot,
    configFile: resolve(projectRoot, 'vite.config.js'),
    server: { middlewareMode: true },
    appType: 'custom',
  });

  const originalWindow = globalThis.window;
  globalThis.window = {
    location: { search: '', pathname: '/ui/sso', href: 'https://sso.vunph.click/ui/sso' },
    history: { replaceState() {} },
  };

  try {
    const { default: SsoPage } = await vite.ssrLoadModule('/src/pages/SsoPage.jsx');
    const { APP_DESTINATIONS, SUPPORT_CONTACT_URL } = await vite.ssrLoadModule(
      '/src/config/destinations.js',
    );

    // 1. Verify app destinations mapping matches the huyenhocapp.com subdomain topology
    assert.deepEqual(APP_DESTINATIONS, {
      iching: 'https://kinhdich.huyenhocapp.com/',
      tarot: 'https://tarot.huyenhocapp.com/',
      tuvi: 'https://tuvi.huyenhocapp.com/',
      talk: 'https://talk.huyenhocapp.com/',
      note: 'https://note.huyenhocapp.com/',
    });

    assert.equal(SUPPORT_CONTACT_URL, 'https://talk.huyenhocapp.com/');

    for (const [key, url] of Object.entries(APP_DESTINATIONS)) {
      const parsed = new URL(url);
      assert.match(
        parsed.hostname,
        /\.huyenhocapp\.com$/,
        `App destination ${key} must point to a *.huyenhocapp.com subdomain`,
      );
      assert.doesNotMatch(
        url,
        /vunph\.(click|id\.vn)/,
        `App destination ${key} must not point to legacy vunph.* domains`,
      );
    }

    // 2. Verify authenticated dashboard renders app destinations and support contact
    const htmlAuthenticated = renderToStaticMarkup(
      React.createElement(SsoPage, {
        user: {
          id: 'user-test-1',
          email: 'member@example.com',
          displayName: 'Test Member',
          role: 'user',
          isVerified: true,
        },
      }),
    );

    assert.match(htmlAuthenticated, /Đến IChingNow/);
    assert.match(htmlAuthenticated, /Đến TarotNow/);
    assert.match(htmlAuthenticated, /Đến TuViNow/);
    assert.match(htmlAuthenticated, /Đến TalkWithMe \(Liên hệ\)/);
    assert.match(htmlAuthenticated, /Đến NoteNow \(Ghi chú\)/);
    assert.match(htmlAuthenticated, /href="https:\/\/talk\.huyenhocapp\.com\/"/);
    assert.doesNotMatch(htmlAuthenticated, /href="https:\/\/vunph\.click\/talk\/"/);
    assert.doesNotMatch(htmlAuthenticated, /vunph\.(click|id\.vn)\/(kinhdich|tarot|tuvi|note)/);

    // Verify SSO identity and copyright remain on vunph.click
    assert.match(htmlAuthenticated, /© 2026 vunph\.click/);
    assert.match(htmlAuthenticated, /Hồ Sơ Của Tôi/);

    // 3. Verify unauthenticated login/register page renders contact link pointing to talk.huyenhocapp.com
    const htmlUnauthenticated = renderToStaticMarkup(
      React.createElement(SsoPage, { user: null }),
    );

    assert.match(htmlUnauthenticated, /href="https:\/\/talk\.huyenhocapp\.com\/"/);
    assert.doesNotMatch(htmlUnauthenticated, /href="https:\/\/vunph\.click\/talk\/"/);
    assert.match(htmlUnauthenticated, /href="\/sso\/oauth\/google/);
    assert.match(htmlUnauthenticated, /href="\/sso\/oauth\/facebook/);

    // 4. Verify standalone register page HTML contact link points to talk.huyenhocapp.com
    const registerHtmlPath = resolve(repoRoot, 'src/sso/register-page.html');
    const registerHtml = fs.readFileSync(registerHtmlPath, 'utf8');
    assert.match(registerHtml, /href="https:\/\/talk\.huyenhocapp\.com\/"/);
    assert.doesNotMatch(registerHtml, /href="https:\/\/vunph\.click\/talk\/"/);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
    await vite.close();
  }
});
