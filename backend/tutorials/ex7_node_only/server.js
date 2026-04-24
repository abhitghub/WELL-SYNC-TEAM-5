const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = 7007;
const publicDir = path.resolve(__dirname, 'public');
const dataFile = path.join(__dirname, 'data.json');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function sendResponse(res, statusCode, content, contentType) {
  res.writeHead(statusCode, { 'Content-Type': contentType });
  res.end(content);
}

function sendJson(res, object, statusCode = 200) {
  sendResponse(res, statusCode, JSON.stringify(object, null, 2), 'application/json; charset=utf-8');
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, fileData) => {
    if (err) {
      sendResponse(res, 404, 'File not found', 'text/plain; charset=utf-8');
      return;
    }
    sendResponse(res, 200, fileData, contentType);
  });
}

function getSafeFilePath(fileName) {
  const requestedPath = path.resolve(publicDir, fileName || '');
  if (!requestedPath.startsWith(publicDir + path.sep) && requestedPath !== publicDir) {
    return null;
  }
  return requestedPath;
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  if (req.method === 'GET' && pathname === '/') {
    const indexPath = path.join(publicDir, 'index.html');
    sendFile(res, indexPath);
    return;
  }

  if (req.method === 'GET' && pathname === '/api/hospitals') {
    fs.readFile(dataFile, 'utf8', (err, data) => {
      if (err) {
        sendResponse(res, 500, 'Unable to read data file', 'text/plain; charset=utf-8');
        return;
      }
      try {
        const hospitals = JSON.parse(data);
        sendJson(res, hospitals);
      } catch (parseError) {
        sendResponse(res, 500, 'Invalid data file format', 'text/plain; charset=utf-8');
      }
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/file') {
    const fileName = parsedUrl.searchParams.get('name');
    const safeFilePath = getSafeFilePath(fileName);

    if (!safeFilePath) {
      sendResponse(res, 400, 'Invalid or missing file name', 'text/plain; charset=utf-8');
      return;
    }

    fs.stat(safeFilePath, (err, stats) => {
      if (err || !stats.isFile()) {
        sendResponse(res, 404, 'File not found', 'text/plain; charset=utf-8');
        return;
      }
      sendFile(res, safeFilePath);
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/redirect') {
    const to = parsedUrl.searchParams.get('to') || '/';
    res.writeHead(302, { Location: to });
    res.end();
    return;
  }

  sendResponse(res, 404, 'Not found', 'text/plain; charset=utf-8');
});

server.listen(PORT, () => {
  console.log(`Ex-7 Node-only server running at http://localhost:${PORT}`);
});
