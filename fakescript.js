const http = require('http');
const fs =require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    function filepath( res,filename){
        const filePath = path.join(__dirname, filename);
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.statusCode = 501;
                // res.end('Internal Server Error');
                res.setHeader('Content-Type', 'text/html');
                res.end('<h1>Internal Server Error</h1>');
                return;
            }
            
            res.setHeader('Content-Type', 'text/html');
            res.end(data);
        });
    }
    if (req.url === '/') {
        filepath(res, 'home.html');
    }else if(req.url=== '/home'){
        filepath(res, 'home.html');
    }
     else if (req.url === '/about') {
        filepath(res, 'about.html');
    } else if (req.url === '/contact') {
        filepath(res, 'contact.html');
    } else {
        res.statusCode = 404;
        filepath(res, '404.html');
    
    }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
