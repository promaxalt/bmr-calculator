const http = require('http');
const fs = require('fs');
const path = require('path');
const base = process.argv[2];
const port = Number(process.argv[3] || 5500);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
  let reqPath = decodeURIComponent((req.url||'/').split('?')[0]);
  if (reqPath === '/') reqPath = '/index.html';
  const file = path.join(base, reqPath);
  if (!file.startsWith(base)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file,(err,data)=>{
    if(err){ res.writeHead(404); return res.end('Not Found'); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {'Content-Type': mime[ext] || 'application/octet-stream'});
    res.end(data);
  });
}).listen(port,'127.0.0.1');
