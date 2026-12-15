// Requires Firefox or another Firefox-based browser with WebDriver BiDi (e.g. Zen).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';

const url = process.argv[2] ?? 'http://127.0.0.1:4322/';
const profile = await mkdtemp(join(tmpdir(), 'full-bleed-wide-'));
let browser;
let stopped;
let socket;

try {
  await writeFile(join(profile, 'user.js'), `
    user_pref("app.update.auto", false);
    user_pref("browser.shell.checkDefaultBrowser", false);
    user_pref("browser.startup.homepage", "about:blank");
    user_pref("toolkit.telemetry.enabled", false);
  `);
  browser = spawn(process.env.BROWSER ?? 'firefox', [
    '--headless', '--no-remote', '--profile', profile, '--remote-debugging-port', '0', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  stopped = once(browser, 'close').catch(() => {});
  const endpoint = await new Promise((resolve, reject) => {
    let stderr = '';
    const deadline = setTimeout(() => reject(new Error(`No BiDi endpoint: ${stderr}`)), 10000);
    browser.once('error', error => { clearTimeout(deadline); reject(error); });
    browser.once('exit', code => { clearTimeout(deadline); reject(new Error(`Browser exited ${code}: ${stderr}`)); });
    browser.stderr.on('data', chunk => {
      stderr = (stderr + chunk).slice(-4000);
      const match = stderr.match(/WebDriver BiDi listening on (ws:\/\/\S+)/);
      if (match) { clearTimeout(deadline); resolve(`${match[1]}/session`); }
    });
  });

  socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let id = 0;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const current = ++id;
    const deadline = setTimeout(() => {
      socket.removeEventListener('message', receive);
      reject(new Error(`${method} timed out`));
    }, 15000);
    function receive({ data }) {
      const message = JSON.parse(data);
      if (message.id !== current) return;
      clearTimeout(deadline);
      socket.removeEventListener('message', receive);
      if (message.type === 'success') resolve(message.result);
      else reject(new Error(`${method}: ${message.error} ${message.message}`));
    }
    socket.addEventListener('message', receive);
    socket.send(JSON.stringify({ id: current, method, params }));
  });

  await send('session.new', { capabilities: {} });
  const { contexts: [{ context }] } = await send('browsingContext.getTree');
  const cases = [
    { width: 390, height: 844, logo: 36, wordmark: 18, link: 14, desktopNav: false },
    { width: 1920, height: 1080, logo: 36, wordmark: 18, link: 14, desktopNav: true },
    { width: 2560, height: 1440, logo: 44, wordmark: 22, link: 18, desktopNav: true },
    { width: 3840, height: 2160, logo: 60, wordmark: 28, link: 24, desktopNav: true },
  ];
  const samples = [];
  for (const { width, height } of cases) {
    await send('browsingContext.setViewport', { context, viewport: { width, height } });
    await send('browsingContext.navigate', { context, url, wait: 'interactive' });
    const result = await send('script.evaluate', {
      target: { context }, awaitPromise: true, expression: `(${measure})()`,
    });
    assert.equal(result.type, 'success', JSON.stringify(result));
    const sample = JSON.parse(result.result.value);
    assert.equal(sample.width, width);
    assert.equal(sample.height, height);
    samples.push(sample);
    console.log(`${width}×${height}: ${JSON.stringify(sample)}`);
  }

  for (const [index, sample] of samples.entries()) {
    const { logo, wordmark, link, desktopNav } = cases[index];
    const size = `${sample.width}×${sample.height}`;
    assert.deepEqual(
      [sample.navbarLogo, sample.navbarWordmark, sample.navbarLinkSizes, sample.desktopNav],
      [logo, wordmark, Array(7).fill(link), desktopNav],
      `${size}: navbar isotipo, wordmark, link sizes and desktop nav visibility`,
    );
    assert.equal(sample.navbarTop, 0, `${size}: navbar must start at the top of the viewport`);
    assert.ok(Math.abs(sample.navbarBottom - sample.heroTop) <= 1, `${size}: hero must start just below the navbar`);
    assert.ok(Math.abs(sample.navbarBrandLeft - sample.sectionLeft) <= 1, `${size}: navbar must keep the reading-frame margin`);
    assert.equal(sample.scrollWidth, sample.width, 'page must not overflow horizontally');
    assert.equal(sample.h1Count, 1);
    assert.equal(sample.h2Count, 7);
    assert.ok(sample.h1 > sample.h2, 'H1 must outrank section titles');
    assert.ok(Math.abs(sample.heroBottom - sample.height) <= 1, 'hero must end at the viewport fold');
    assert.ok(sample.titleTop >= sample.heroTop && sample.leadBottom <= sample.heroBottom, 'hero copy must fit inside the hero');
    assert.ok(Math.abs(sample.heroContentLeft - sample.sectionLeft) <= 1, 'hero and section content must align');
    assert.ok(sample.copyWidth <= sample.copyCh * 58 + 1, 'body copy should retain its reading measure');
    assert.equal(sample.bentoPhotos, 3, 'gallery must preserve its three photos');
    assert.equal(sample.eagerHero, true);
    assert.equal(sample.lazyPhotos, 6);
    assert.equal(sample.robots, 'noindex');
  }
  const [mobile, desktop, ...wide] = samples;
  assert.deepEqual([mobile.h1, mobile.h2, mobile.copy, mobile.padding, mobile.frame, mobile.bentoColumns], [40, 22, 16, 48, 390, 1]);
  assert.deepEqual([desktop.h1, desktop.h2, desktop.copy, desktop.padding, desktop.frame, desktop.bentoColumns], [80, 50, 16, 112, 1280, 2]);
  assert.deepEqual([mobile.navbarHeight, desktop.navbarHeight], [61, 61], 'default navbar height must stay unchanged');
  let previous = desktop;
  for (const sample of wide) {
    // The existing 44px hit target determines height until the isotipo exceeds it.
    assert.equal(sample.navbarHeight, desktop.navbarHeight + Math.max(0, sample.navbarLogo - 44), `${sample.width}px: navbar should grow only as needed to fit the brand`);
    assert.ok(sample.h1 >= previous.h1 * 1.15, `${sample.width}px: hero title should grow materially`);
    assert.ok(sample.h2 >= previous.h2 * 1.15, `${sample.width}px: section titles should grow materially`);
    assert.ok(sample.copy >= previous.copy + 2, `${sample.width}px: body copy should grow`);
    assert.ok(sample.lead >= previous.lead + 2, `${sample.width}px: hero copy should grow`);
    assert.ok(sample.padding >= previous.padding + 12, `${sample.width}px: section spacing should grow`);
    assert.ok(sample.frame >= previous.frame * 1.15 && sample.frame <= sample.width * .72, `${sample.width}px: frame should widen without filling the viewport`);
    assert.ok(sample.splitPhotoHeight >= previous.splitPhotoHeight * 1.15, `${sample.width}px: split section photo should grow vertically`);
    assert.ok(sample.bentoHeight >= previous.bentoHeight * 1.15, `${sample.width}px: gallery should grow vertically`);
    previous = sample;
  }
} finally {
  socket?.close();
  if (browser) browser.kill();
  await stopped;
  await rm(profile, { recursive: true, force: true });
}

async function measure() {
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const element = selector => document.querySelector(selector);
  const rect = selector => element(selector).getBoundingClientRect();
  const css = selector => getComputedStyle(element(selector));
  const fontSize = selector => Number.parseFloat(css(selector).fontSize);
  const navbar = '[data-landing-navbar]';
  const navbarRect = rect(navbar);
  const copy = element('#quienes-somos [data-brochure-copy]');
  const ruler = document.createElement('span');
  ruler.style.cssText = 'position:absolute; width:1ch;';
  copy.append(ruler);
  const copyCh = ruler.getBoundingClientRect().width;
  ruler.remove();
  return JSON.stringify({
    width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth,
    h1Count: document.querySelectorAll('h1').length, h2Count: document.querySelectorAll('h2').length,
    h1: fontSize('h1'), h2: Math.round(fontSize('h2') * 10) / 10, lead: fontSize('#portada p'),
    copy: fontSize('#quienes-somos [data-brochure-copy]'), copyWidth: copy.getBoundingClientRect().width, copyCh,
    padding: Number.parseFloat(css('#quienes-somos').paddingBlockStart),
    frame: element('#quienes-somos').parentElement.getBoundingClientRect().width,
    navbarTop: navbarRect.top, navbarBottom: navbarRect.bottom, navbarHeight: navbarRect.height,
    navbarBrandLeft: rect(`${navbar} a[href="/"]`).left,
    navbarLogo: Number.parseFloat(css(`${navbar} a[href="/"] img`).height),
    navbarWordmark: fontSize(`${navbar} a[href="/"] > span > span`),
    navbarLinkSizes: Array.from(document.querySelectorAll(`${navbar} nav a`), link => Number.parseFloat(getComputedStyle(link).fontSize)),
    desktopNav: css(`${navbar} nav`).display !== 'none',
    heroTop: rect('#portada').top, heroBottom: rect('#portada').bottom,
    titleTop: rect('h1').top, leadBottom: rect('#portada p').bottom,
    heroContentLeft: rect('h1').left, sectionLeft: rect('#quienes-somos').left,
    eagerHero: Boolean(element('#portada img[loading="eager"][fetchpriority="high"]')),
    lazyPhotos: document.querySelectorAll('[data-reading-sections] img[loading="lazy"]').length,
    robots: element('meta[name="robots"]')?.content,
    splitPhotoHeight: rect('[data-about-image]').height,
    bentoPhotos: document.querySelectorAll('[data-service-bento] img').length,
    bentoColumns: css('[data-service-bento]').gridTemplateColumns.split(' ').length,
    bentoHeight: rect('[data-service-bento]').height,
  });
}
