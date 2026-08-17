const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    let filePath;

    if (req.url === "/") {
        filePath = path.join(__dirname, "index.html");
    } else {
        filePath = path.join(__dirname, req.url);
    }

    const ext = path.extname(filePath);

    let contentType = "text/html";

    if (ext === ".css") {
        contentType = "text/css";
    }

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404, {
                "Content-Type": "text/html"
            });

            res.end("<h1>404 - Page Not Found</h1>");
            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});