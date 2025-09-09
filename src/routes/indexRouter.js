import { Router } from "express";
import { getMessages } from "../db.js";
import { renderEJSFile } from "../utils.js";

const indexRouter = Router();

indexRouter.get("/", async (req, res) => {
  const messages = await getMessages();
  res.locals.layMainContent = await renderEJSFile("index.ejs", { messages });
  res.render("layout", { title: "Home" });
});

export default indexRouter;
