// scripts/prerender.mjs

import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const DIST = path.join(process.cwd(), 'dist');
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;

const ROUTES = [
    '/',
    '/gallery',
    '/about',
    '/contacts',
    '/calculator',
    '/course',
    '/privacy',
];

const MIME = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.mp4': 'video/mp4',
};

const LAUNCH_ARGS = [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--no-proxy-server',
];

// --- Поиск браузера: три источника ---

function findSystemBrowser() {
    const candidates = [
        process.env.CHROME_PATH,
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium-browser',
        '/usr/bin/chromium',
    ].filter(Boolean);

    for (const p of candidates) {
        if (existsSync(p)) return p;
    }
    return null;
}

// Chromium из пакета puppeteer (локально работает, на Vercel не хватает системных библиотек)
async function findPuppeteerBrowser() {
    try {
        const { default: puppeteerFull } = await import('puppeteer');
        const p = puppeteerFull.executablePath();
        if (p && existsSync(p)) return p;
    } catch {
        // пакет не установлен — идём дальше
    }
    return null;
}

// @sparticuz/chromium — серверлесс-сборка Chromium со своими библиотеками (для Vercel)
async function findSparticuzBrowser() {
    try {
        const { default: chromium } = await import('@sparticuz/chromium');
        const p = await chromium.executablePath();
        if (p) {
            return {
                executablePath: p,
                args: [...LAUNCH_ARGS, ...(chromium.args ?? [])],
            };
        }
    } catch (err) {
        console.log(`   ℹ️ @sparticuz/chromium недоступен: ${err.message}`);
    }
    return null;
}

async function launchBrowser() {
    // 1) Системный браузер
    const system = findSystemBrowser();
    if (system) {
        console.log(`🌐 Браузер: ${system}`);
        return puppeteer.launch({ executablePath: system, headless: true, args: LAUNCH_ARGS });
    }

    // 2) Chromium из puppeteer — пробуем, но если библиотек не хватает, ловим ошибку
    const pp = await findPuppeteerBrowser();
    if (pp) {
        console.log(`🌐 Браузер: ${pp} (puppeteer)`);
        try {
            return await puppeteer.launch({ executablePath: pp, headless: true, args: LAUNCH_ARGS });
        } catch (err) {
            console.log(`   ⚠️ Не удалось запустить: ${err.message}`);
            console.log('   ↪️ Переходим к @sparticuz/chromium...');
        }
    }

    // 3) Серверлесс-браузер
    const sparticuz = await findSparticuzBrowser();
    if (sparticuz) {
        console.log(`🌐 Браузер: @sparticuz/chromium`);
        return puppeteer.launch({
            executablePath: sparticuz.executablePath,
            headless: true,
            args: sparticuz.args,
        });
    }

    return null;
}

function startServer() {
    return new Promise((resolve, reject) => {
        const server = createServer(async (req, res) => {
            console.log(`   📥 запрос: ${req.method} ${req.url}`);
            try {
                const url = new URL(req.url, BASE_URL);
                let filePath = path.join(DIST, decodeURIComponent(url.pathname));

                let data;
                try {
                    data = await readFile(filePath);
                } catch {
                    // SPA-fallback: все маршруты отдаём через index.html
                    filePath = path.join(DIST, 'index.html');
                    data = await readFile(filePath);
                }

                const ext = path.extname(filePath);
                res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
                res.end(data);
            } catch (err) {
                console.error(`   💥 ошибка сервера: ${err.message}`);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal error: ' + err.message);
            }
        });
        server.on('error', reject);
        server.listen(PORT, () => resolve(server));
    });
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
    let browser;
    try {
        browser = await launchBrowser();
    } catch (err) {
        console.error(`💥 Ошибка запуска браузера: ${err.message}`);
    }

    // Страховка: любой сбой браузера НЕ роняет сборку
    if (!browser) {
        console.warn('⚠️  Преф-рендер пропущен: браузер недоступен в этом окружении.');
        console.warn('   Сборка продолжается, страницы рендерятся на клиенте.');
        process.exit(0);
    }

    const server = await startServer();
    console.log(`📦 Сервер запущен: ${BASE_URL}`);

    let failed = 0;

    try {
        for (const route of ROUTES) {
            const page = await browser.newPage();

            page.on('requestfailed', (r) => {
                console.log(`   ⚠️ запрос не выполнен: ${r.url()} (${r.failure()?.errorText})`);
            });
            page.on('response', (r) => {
                if (r.status() >= 400) console.log(`   ⚠️ ${r.status()} → ${r.url()}`);
            });

            try {
                await page.goto(`${BASE_URL}${route}`, {
                    waitUntil: 'domcontentloaded',
                    timeout: 30000,
                });

                await page.waitForFunction(
                    () => {
                        const root = document.getElementById('root');
                        return root && root.children.length > 0;
                    },
                    { timeout: 15000 }
                );

                await wait(1500);

                const html = await page.content();

                const outPath =
                    route === '/'
                        ? path.join(DIST, 'index.html')
                        : path.join(DIST, route, 'index.html');

                await mkdir(path.dirname(outPath), { recursive: true });
                await writeFile(outPath, html);
                console.log(`✅ ${route} → ${outPath}`);
            } catch (err) {
                failed++;
                console.error(`❌ ${route}:`, err.message);
            } finally {
                await page.close();
            }
        }
    } finally {
        await browser.close();
        server.close();
    }

    if (failed > 0) {
        console.error(`\n💥 Не удалось пре-рендерить маршрутов: ${failed}`);
        process.exit(1);
    }
    console.log('\n🎉 Пре-рендеринг завершён успешно!');
}

main().catch((err) => {
    console.error(`💥 Преф-рендер упал, но сборка продолжается: ${err.message}`);
    process.exit(0);
});
