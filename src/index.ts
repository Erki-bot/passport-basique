import express from "express";
import authRouter from "./routes/auth.route";
import connectSqlite3 from "connect-sqlite3";
import session from "express-session";
import * as fs from "node:fs";

const SQLiteStore = connectSqlite3(session);

const app = express();

app.use(express.json());

const SESSION_DB_DIR = "./data";

// Create the directory if it doesn't exist
if (!fs.existsSync(SESSION_DB_DIR)) {
  fs.mkdirSync(SESSION_DB_DIR, { recursive: true });
}

app.use(
  session({
    store: new SQLiteStore({
      db: "sessions.sqlite",
      dir: SESSION_DB_DIR,
    }) as any,
    secret: "your-secret",
    resave: false,
    saveUninitialized: false,
  }),
);

// app.use(
//   session({
//     secret: "keyboard cat",
//     resave: false,
//     saveUninitialized: false,
//     store: new SQLiteStore({ db: "sessions.db", dir: "./db" }) as any,
//   }),
// );

// app.use(
//   session({
//     store: new SQLiteStore({
//       db: "sessions.sqlite", // nom du fichier DB
//       dir: "./data", // dossier où stocker le fichier
//     }) as any,
//     secret: "your-secret",
//     resave: false,
//     saveUninitialized: false,
//     cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }, // 7 jours
//   }),
// );
app.use("/auth", authRouter);

const PORT = process.env.PORT ?? 3000;

console.log({ PORT });

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
