require('http').createServer((q, r) => r.end('Hello Node CI/CD')).listen(process.env.PORT || 3000);
