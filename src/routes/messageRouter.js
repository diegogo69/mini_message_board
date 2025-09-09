import { Router } from "express";
import { addMessage, getMessageByIndex, getMessages } from "../db.js";
import CustomBadRequestError from "../errors/CustomBadRequestError.js";
import CustomNotFoundError from "../errors/CustomNotFoundError.js";
import { renderEJSFile } from "../utils.js";

const messageRouter = Router();

messageRouter.get("/", async (req, res) => {
  const messages = await getMessages();
  res.locals.layMainContent = await renderEJSFile("messages.ejs", { messages });
  res.render("layout", { title: "Messages" });
});

messageRouter
  .route("/new")
  .get(async (req, res) => {
    res.locals.layMainContent = await renderEJSFile("form.ejs");
    res.render("layout", { title: "New message" });
  })
  .post(async (req, res) => {
    const { user, text } = req.body;
    if (!user || !text) {
      throw new CustomBadRequestError("Both user and text are required");
    }

    console.log(`New message from ${user}: ${text}`);
    await addMessage({ user, text });
    console.log("Message added successfully");

    res.redirect("/");
  });

// Route for message details
messageRouter.route("/:messageId").get(async (req, res) => {
  const { messageId } = req.params;
  const message = await getMessageByIndex(messageId);
  if (!message) {
    throw new CustomNotFoundError("Message not found");
  }

  res.locals.layMainContent = await renderEJSFile("message.ejs", { message });
  res.render("layout", { title: 'Message' });
});

export default messageRouter;
