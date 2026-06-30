const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }));
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <html>
        <head><title>My Dockerized App</title></head>
        <body>
          <h1>Hello from inside a container!</h1>
          <p>Visit <a href="/status">/status</a> to check the app's health.</p>
        </body>
      </html>
    `);
  }
});

server.listen(3000, () => console.log('Server running on port 3000'));