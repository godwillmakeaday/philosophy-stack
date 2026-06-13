const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.argv[2] || 5199);
const root = path.resolve(__dirname, "../dist");
const types = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
};

http.createServer((request, response) => {
  const requestPath = decodeURIComponent(request.url.split("?")[0]);
  const candidate = path.resolve(root, `.${requestPath}`);
  const safeCandidate = candidate.startsWith(root) ? candidate : root;
  const file = fs.existsSync(safeCandidate) && fs.statSync(safeCandidate).isFile()
    ? safeCandidate
    : path.join(root, "index.html");

  response.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`The Philosophy Stack is available at http://127.0.0.1:${port}`);
});
