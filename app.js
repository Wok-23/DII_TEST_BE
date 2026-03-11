const express = require("express");
const router = require("./src/routes");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const fs = require("node:fs");
const path = require("node:path");
const { errorHandler } = require("./src/middlewares/errorHandler");

const app = express();

const limiter = rateLimit({
  windowMs: 1 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

const compress = {
  level: 6,
  threshold: 100 * 1024,
};

const allowedOrigins = ["http://localhost:8081"];
const corsConfig = {
  credentials: true,
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
};

const day =
  new Date().getDate() <= 9
    ? "0" + String(new Date().getDate())
    : String(new Date().getDate());
const month =
  new Date().getMonth() + 1 <= 9
    ? "0" + String(new Date().getMonth() + 1)
    : String(new Date().getMonth() + 1);
const today = day + month + String(new Date().getFullYear());
let accessLogStream = fs.createWriteStream(
  path.join(__dirname, "httplog", `access-${today}.log`),
  {
    flags: "a",
  },
);

dotenv.config();
app.set("trust proxy", 1);
app.use(
  morgan("combined", {
    stream: accessLogStream,
    skip: (req, res) => {
      return res.statusCode < 399;
    },
  }),
);

app.use(helmet());
app.use(cors(corsConfig));
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(limiter);
app.use(compression(compress));
app.use("/", router);
app.use(errorHandler);

//Syntak untuk menginisiai file public menjadi static
app.use(express.static("./public"));

module.exports = app;

/*
  1. Konfigurasi limiter: Middleware rateLimit digunakan di sini untuk membatasi jumlah permintaan yang dapat diterima dari satu alamat IP dalam jangka waktu tertentu.
  2. Konfigurasi Kompresi: Ini mengatur kompresi respons yang akan dikirimkan oleh server.
  3. Konfigursi cors : Middleware cors digunakan di sini untuk mengizinkan akses lintas domain ke aplikasi Anda.
  4. Konfigurasi morgan : Middleware morgan digunakan untuk logging permintaan HTTP. Di sini, kita membuat sebuah stream file untuk menyimpan log HTTP ke dalam sebuah file. Logging dilakukan dalam format "combined", dan hanya permintaan dengan kode status >= 400 yang akan di-log.
  5. Konfigurasi Helmet : membantu mencegah serangan XSS dengan menetapkan header HTTP X-XSS-Protection dan mengatur nilai X-XSS-Protection: 1; mode=block.
  6. Konfigurasi express json : Middleware express.urlencoded dan express.json digunakan untuk mem-parsing badan permintaan yang dikirimkan dalam format URL-encoded dan JSON.
  7. Middleware errorHandler digunakan untuk menangani kesalahan yang terjadi selama penanganan permintaan.
  9. Cookie parser : Middleware Cookie Parser mem-parsing header cookie yang dikirimkan oleh klien sebagai bagian dari permintaan HTTP
*/
