const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

async function getMessages() {
  return messages;
}

async function addMessage(message) {
  messages.push({ ...message, added: new Date() });
}

async function getMessageByIndex(index) {
  return messages[index];
}

export { getMessages, addMessage, getMessageByIndex };
