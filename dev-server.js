const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const PORT = process.env.PORT || 3000;
const BASE_DIR = __dirname;
const DATA_FILE = path.join(BASE_DIR, 'assets', 'data.json');

function runGit(args) {
  return new Promise((resolve, reject) => {
    execFile('git', args, { cwd: BASE_DIR, windowsHide: true }, (err, stdout, stderr) => {
      if (err) {
        const msg = (stderr || stdout || err.message || '').trim();
        return reject(new Error(msg));
      }
      resolve((stdout || '').trim());
    });
  });
}

let gitSyncQueue = Promise.resolve();
function syncToGitHub(commitMsg = 'chore(cms): update portfolio data via Admin Panel') {
  const task = gitSyncQueue.then(async () => {
    const status = await runGit(['status', '--porcelain']);
    const branch = (await runGit(['rev-parse', '--abbrev-ref', 'HEAD'])) || 'main';
    if (!status) {
      return { synced: true, changed: false, branch, message: 'Tidak ada perubahan baru untuk di-push.' };
    }

    await runGit(['add', '-A']);
    try {
      await runGit(['commit', '-m', commitMsg]);
    } catch (commitErr) {
      if (!/nothing to commit/i.test(commitErr.message)) {
        throw commitErr;
      }
    }

    try {
      await runGit(['push', '-u', 'origin', branch]);
    } catch (pushErr) {
      if (/rejected|fetch first|non-fast-forward/i.test(pushErr.message)) {
        await runGit(['pull', '--rebase', '-X', 'ours', 'origin', branch]);
        await runGit(['push', '-u', 'origin', branch]);
      } else {
        throw pushErr;
      }
    }

    console.log(`[GitHub Sync] Pushed changes to origin/${branch}`);
    return { synced: true, changed: true, branch, message: `Berhasil commit & push ke GitHub (origin/${branch})!` };
  });

  gitSyncQueue = task.catch(() => {});
  return task;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

// Simple Live Reload with SSE
const clients = [];
function notifyReload() {
  while (clients.length) {
    const res = clients.pop();
    res.write('data: reload\n\n');
  }
}

// Watch directory for changes — only reload on actual code changes
let reloadTimeout;
fs.watch(BASE_DIR, { recursive: true }, (eventType, filename) => {
  if (!filename) return;
  const f = filename.replace(/\\/g, '/');
  // Never reload for uploaded assets, pdfs, or data saves!
  if (
    f.includes('.git') ||
    f.includes('node_modules') ||
    f.includes('assets/img') ||
    f.includes('assets/docs') ||
    f.includes('data.json')
  ) {
    return;
  }
  clearTimeout(reloadTimeout);
  reloadTimeout = setTimeout(() => {
    console.log(`[Reload] Code changed: ${filename}`);
    notifyReload();
  }, 250);
});

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  let pathname = parsedUrl.pathname;

  // Live Reload SSE
  if (pathname === '/livereload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });
    clients.push(res);
    req.on('close', () => {
      const idx = clients.indexOf(res);
      if (idx !== -1) clients.splice(idx, 1);
    });
    return;
  }

  // API Routes — file upload (supports both JSON base64 AND multipart/form-data)
  if (pathname === '/api/upload' && req.method === 'POST') {
    const contentType = req.headers['content-type'] || '';

    // Branch A: multipart/form-data (from Cropper.js / FormData)
    if (contentType.includes('multipart/form-data')) {
      const boundary = contentType.split('boundary=')[1];
      if (!boundary) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing multipart boundary' }));
        return;
      }

      const chunks = [];
      req.on('data', chunk => chunks.push(chunk));
      req.on('end', () => {
        const fullBuffer = Buffer.concat(chunks);
        const boundaryBuf = Buffer.from('--' + boundary);

        // Find the file data between boundaries
        let start = -1;
        let headerEnd = -1;
        for (let i = 0; i < fullBuffer.length - 3; i++) {
          if (fullBuffer.slice(i, i + boundaryBuf.length).equals(boundaryBuf)) {
            if (start === -1) {
              // Skip past \r\n after boundary
              start = i + boundaryBuf.length + 2;
            }
          }
        }

        // Find end of headers (\r\n\r\n)
        for (let i = start; i < fullBuffer.length - 3; i++) {
          if (fullBuffer[i] === 0x0d && fullBuffer[i+1] === 0x0a && fullBuffer[i+2] === 0x0d && fullBuffer[i+3] === 0x0a) {
            headerEnd = i + 4;
            break;
          }
        }

        if (headerEnd === -1) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Malformed multipart data' }));
          return;
        }

        // Extract headers to get filename
        const headerStr = fullBuffer.slice(start, headerEnd).toString('utf-8');
        let origFilename = 'upload_' + Date.now() + '.jpg';
        const fnameMatch = headerStr.match(/filename="([^"]+)"/);
        if (fnameMatch) origFilename = fnameMatch[1];

        // Find the closing boundary
        const closingBoundary = Buffer.from('\r\n--' + boundary);
        let dataEnd = fullBuffer.length;
        for (let i = headerEnd; i < fullBuffer.length - closingBoundary.length; i++) {
          if (fullBuffer.slice(i, i + closingBoundary.length).equals(closingBoundary)) {
            dataEnd = i;
            break;
          }
        }

        const fileData = fullBuffer.slice(headerEnd, dataEnd);
        const safeFilename = origFilename.replace(/[^a-zA-Z0-9_.-]/g, '_');
        const imgDir = path.join(BASE_DIR, 'assets', 'img');
        fs.mkdirSync(imgDir, { recursive: true });
        const savePath = path.join(imgDir, safeFilename);

        fs.writeFile(savePath, fileData, err => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Gagal menyimpan file upload' }));
            return;
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, url: `assets/img/${safeFilename}`, filename: safeFilename }));
        });
      });
      return;
    }

    // Branch B: JSON base64 upload (from logo upload & other base64 uploads)
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const filename = (payload.filename || `upload_${Date.now()}.png`).replace(/[^a-zA-Z0-9_.-]/g, '_');
        const rawData = payload.data || '';
        const base64Data = rawData.replace(/^data:(image|application)\/[\w+.-]+;base64,/, '');
        const buffer = Buffer.from(base64Data, 'base64');

        // Determine save directory based on file type
        const ext = path.extname(filename).toLowerCase();
        const saveDir = (ext === '.pdf') 
          ? path.join(BASE_DIR, 'assets', 'docs') 
          : path.join(BASE_DIR, 'assets', 'img');
        fs.mkdirSync(saveDir, { recursive: true });
        const savePath = path.join(saveDir, filename);
        
        fs.writeFile(savePath, buffer, err => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Gagal menyimpan file upload' }));
            return;
          }
          const urlPrefix = (ext === '.pdf') ? 'assets/docs' : 'assets/img';
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, url: `${urlPrefix}/${filename}`, filename }));
        });
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Payload tidak valid' }));
      }
    });
    return;
  }

  if (pathname === '/api/git-status' && req.method === 'GET') {
    (async () => {
      try {
        const remote = await runGit(['remote', 'get-url', 'origin']);
        const branch = (await runGit(['rev-parse', '--abbrev-ref', 'HEAD'])) || 'main';
        const status = await runGit(['status', '--porcelain']);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, remote, branch, dirty: Boolean(status) }));
      } catch (e) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    })();
    return;
  }

  if (pathname === '/api/git-sync' && req.method === 'POST') {
    syncToGitHub('chore(cms): sync portfolio updates to GitHub')
      .then(result => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, ...result }));
      })
      .catch(err => {
        console.error('[GitHub Sync Error]', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      });
    return;
  }

  if (pathname === '/api/data') {
    if (req.method === 'GET') {
      fs.readFile(DATA_FILE, 'utf-8', (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Gagal membaca data' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(data);
      });
      return;
    } else if (req.method === 'POST') {
      const shouldSync = parsedUrl.searchParams.get('sync') === '1';
      let body = '';
      req.on('data', chunk => body += chunk);
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          fs.writeFile(DATA_FILE, JSON.stringify(parsed, null, 2), 'utf-8', async err => {
            if (err) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Gagal menyimpan data' }));
              return;
            }
            if (!shouldSync) {
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ success: true, githubSynced: false, message: 'Data berhasil disimpan di lokal!' }));
              return;
            }
            try {
              const syncResult = await syncToGitHub();
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: true,
                githubSynced: true,
                githubChanged: syncResult.changed,
                message: syncResult.message
              }));
            } catch (syncErr) {
              console.error('[GitHub Auto-Sync Warning]', syncErr.message);
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: true,
                githubSynced: false,
                githubError: syncErr.message,
                message: 'Data tersimpan di lokal, tetapi gagal auto-push ke GitHub.'
              }));
            }
          });
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Format JSON tidak valid' }));
        }
      });
      return;
    }
  }

  // Route shortcuts
  if (pathname === '/' || pathname === '') {
    pathname = '/index.html';
  } else if (pathname === '/admin' || pathname === '/admin/') {
    pathname = '/admin.html';
  }

  const filePath = path.join(BASE_DIR, pathname);
  const ext = path.extname(filePath).toLowerCase();

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Inject live-reload script into HTML (only for visitor site, NEVER for admin panel!)
    if (ext === '.html') {
      fs.readFile(filePath, 'utf-8', (readErr, content) => {
        if (readErr) {
          res.writeHead(500);
          res.end('Error loading file');
          return;
        }
        if (filePath.toLowerCase().endsWith('admin.html')) {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content);
          return;
        }
        const liveReloadScript = `
          <!-- Dev Live Reload -->
          <script>
            (function() {
              const es = new EventSource('/livereload');
              es.onmessage = function() {
                console.log('[Dev] Reloading page...');
                window.location.reload();
              };
            })();
          </script>
        `;
        const modified = content.replace('</body>', `${liveReloadScript}</body>`);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(modified);
      });
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size
      });
      fs.createReadStream(filePath).pipe(res);
    }
  });
});

server.listen(PORT, () => {
  console.log('\n  ============================================================');
  console.log('  ✨ JERY ANDIKA PORTFOLIO - DEV SERVER');
  console.log('  ============================================================\n');
  console.log(`  ➜  Local:   http://localhost:${PORT}/`);
  console.log(`  ➜  Admin:   http://localhost:${PORT}/admin`);
  console.log(`  ➜  Network: use --host to expose\n`);
  console.log('  ⚡ Ready with Auto Live-Reload. Press Ctrl+C to stop.\n');
});
