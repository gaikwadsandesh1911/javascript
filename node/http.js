/*  http module

    node js built-in http module allow us to create http server,
    handle incoming http request and send http response over the network.
    
*/

import http from "node:http";

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("Welcome to Home Page");

    } else if (req.url === "/about") {
        res.writeHead(200, {
            "Content-Type": "application/json"   // type of response
        })
        res.end(JSON.stringify({
            message: "Hello from Node"
        }))

    } else {
        res.statusCode = 404;
        res.end("Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

/*

    we create server object using http.createServer() method.
    createServer method accepts callback with req, and res object as its parameter
    which handle incoming http req and send http res
    
    on server object we call listen() method to start a server.
    it start listening incoming client req on specified port.
    
*/