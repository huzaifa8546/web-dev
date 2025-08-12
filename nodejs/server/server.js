const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {
  const FilePath = path.join(
    __dirname,
    req.url === "/" ? "index.html" : req.url
  );

  console.log(FilePath);

  const extName = String(path.extname(FilePath)).toLowerCase();

  const mineTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    "png": "text/png",
  };

    
  const contentType = mineTypes[extName] || "application/octet-stream";

  fs.readFile(FilePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "content-Type": "text/html" });
        res.end("404 : File Not Found Brooooooooo.........");
      }
    } else {
      res.writeHead(200, { "content-Type": "contentType" });
      res.end(content, "utf-8");
    }
  });
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
