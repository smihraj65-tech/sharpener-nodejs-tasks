const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === '/') {
    fs.readFile('message.txt', 'utf8', (err, data) => {
      const messages = err ? '' : data;
      res.write('<html>');
      res.write('<head><title>Enter Message</title></head>');
      res.write(`<body><p>${messages}</p><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Send</button></form></body>`);
      res.write('</html>');
      return res.end();
    });
    return;
  }

  if (url === '/message' && method === 'POST') {
    const body = [];
    req.on('data', (chunk) => {
      body.push(chunk);
    });
    return req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      const message = decodeURIComponent(parsedBody.split('=')[1].replace(/\+/g, ' '));
      fs.readFile('message.txt', 'utf8', (err, oldData) => {
        const updated = err ? message : `${message}<br>${oldData}`;
        fs.writeFile('message.txt', updated, () => {
          res.statusCode = 302;
          res.setHeader('Location', '/');
          return res.end();
        });
      });
    });
  }

  res.setHeader('Content-Type', 'text/html');
  res.write('<html><body><h1>Hello from Node.js Server!</h1></body></html>');
  res.end();
});

server.listen(3000);
