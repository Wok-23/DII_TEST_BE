const app = require("./app");
const http = require("node:http");
const cluster = require("node:cluster");
const os = require("node:os");

const numCPUs = os.cpus().length; // Mendapatkan jumlah core CPU yang tersedia

if (cluster.isPrimary === true) {
  console.log(`Master process ${process.pid} is running`);

  // Fork worker processes sesuai dengan jumlah core CPU yang tersedia
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Handle event exit untuk worker processes
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker process ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} else {
  // Jika bukan master process, maka buat server HTTP dan menjalankan app.js
  const server = http.createServer(app);
  server.listen(process.env.APP_PORT, () => {
    console.log(
      `${process.env.APP_NAME} listening on port ${process.env.APP_PORT}. process ${process.pid}`,
    );
  });
}
