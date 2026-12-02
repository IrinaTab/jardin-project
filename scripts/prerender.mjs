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

// --- Поиск браузера ---

function findSystemBrowser() {
    const candidates = [
        process.env.CHROME_PATH,
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        // Linux (Vercel, CI)
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium-browser',
        '/usr/bin/chromium',
        '/snap/bin/chromium',
    ].filter(Boolean);

    for (const p of candidates) {
        if (existsSync(p)) return p;
    }
    return null;
}

// Пробуем найти Chromium, поставляемый пакетом puppeteer (полным, не core).
async function findPuppeteerBrowser() {
    try {
        const { default: puppeteerFull } = await import('puppeteer');
        const executablePath = puppeteerFull.executablePath();
        if (executablePath && existsSync(executablePath)) {
            return executablePath;
        }
    } catch {
        // пакет puppeteer не установлен — это нормально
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

                // 👇 расширение считаем от РЕАЛЬНО отданного файла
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
    // 1) Системный браузер (локальная машина, Windows/macOS/Linux)
    let executablePath = findSystemBrowser();
    let launchArgs = [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-proxy-server',
    ];

    // 2) Chromium из пакета puppeteer (серверные окружения: Vercel, CI)
    if (!executablePath) {
        console.log('🔍 Системный Chrome/Edge не найден, пробуем Chromium из puppeteer...');
        executablePath = await findPuppeteerBrowser();
    }

    // 3) Браузера нет вообще — пропускаем пре-рендер, НЕ роняя сборку
    if (!executablePath) {
        console.warn('⚠️  Chrome/Edge/Chromium не найдены — пре-рендер пропущен.');
        console.warn('   Сборка продолжается: страницы будут рендериться на клиенте,');
        console.warn('   статический HTML берётся из dist/index.html.');
        process.exit(0);
    }

    console.log(`🌐 Браузер: ${executablePath}`);

    const server = await startServer();
    console.log(`📦 Сервер запущен: ${BASE_URL}`);

    const browser = await puppeteer.launch({
        executablePath,
        headless: true,
        args: launchArgs,
    });

    let failed = 0;

    for (const route of ROUTES) {
        // 👇 Отдельная вкладка на каждый маршрут
        const page = await browser.newPage();

        page.on('requestfailed', (r) => {
            console.log(`   ⚠️ запрос не выполнен: ${r.url()} (${r.failure()?.errorText})`);
        });
        page.on('response', (r) => {
            if (r.status() >= 400) console.log(`   ⚠️ ${r.status()} → ${r.url()}`);
        });

        try {
            await page.goto(`${BASE_URL}${route}`, {
                waitUntil: 'domcontentloaded', // 👇 не ждём полной тишины в сети
                timeout: 30000,
            });

            // Ждём, пока React отрисует контент в #root
            await page.waitForFunction(
                () => {
                    const root = document.getElementById('root');
                    return root && root.children.length > 0;
                },
                { timeout: 15000 }
            );

            // Даём Helmet и анимациям время доделать работу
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
            await page.close(); // 👇 обязательно закрываем вкладку
        }
    }

    await browser.close();
    server.close();

    if (failed > 0) {
        console.error(`\n💥 Не удалось пре-рендерить маршрутов: ${failed}`);
        process.exit(1);
    }
    console.log('\n🎉 Пре-рендеринг завершён успешно!');
}

main();
