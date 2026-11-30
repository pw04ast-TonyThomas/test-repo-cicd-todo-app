// API minimale, sans dépendance : répond sur /api/hello.
// nginx (port 8080 du staging) lui transmet tout ce qui commence par /api/.
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = Number(process.env.PORT) || 3001;

// Version écrite par le workflow au moment du déploiement.
let version = 'dev';
try {
  version = fs.readFileSync(path.join(__dirname, 'VERSION'), 'utf8').trim();
} catch {
  // Pas de fichier VERSION en local : on garde "dev".
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/hello') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        message: 'Hello world',
        environnement: process.env.NODE_ENV || 'dev',
        version,
        machine: os.hostname(),
        heure: new Date().toISOString(),
      }),
    );
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Introuvable');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`API hello en écoute sur 127.0.0.1:${PORT} (version ${version})`);
});
