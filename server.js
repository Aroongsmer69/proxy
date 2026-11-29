import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { bootstrap } from "@mercuryworkshop/proxy-bootstrap";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3030;

// Serves Scramjet, its controller, the transport, /sw.js and the Wisp server.
// Needs to reach registry.npmjs.org when it starts.
const { routeRequest, routeUpgrade } = await bootstrap();

const app = express();
app.disable("x-powered-by");

app.use((req, res, next) => {
  if (routeRequest(req, res)) return;
  next();
});

app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

const server = http.createServer(app);
server.on("upgrade", (req, socket, head) => {
  if (routeUpgrade(req, socket, head)) return;
  socket.destroy();
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`bypath running on port ${PORT}`);
});
