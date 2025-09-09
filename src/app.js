import express from "express";
import path from "node:path";
import indexRouter from "./routes/indexRouter.js";
import messageRouter from "./routes/messageRouter.js";

const PORT = process.env.PORT || 3005;
const HOST = process.env.HOST || "localhost";
const __filename = import.meta.filename;
const __dirname = import.meta.dirname;

const app = express();

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
// Accept JSON data in request bodies
app.use(express.json());
// Accept URL-encoded data, like form submissions
app.use(express.urlencoded({ extended: true }));
// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));
// Disable the 'X-Powered-By' header for security
app.disable("x-powered-by");

app.use('/messages', messageRouter);
app.use('/', indexRouter);

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(err);
});

// Start the server
app.listen(PORT, (err) => {
  if (err) {
    console.error(err);
    throw err;
  }
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
