import path from 'node:path';
import ejs from 'ejs';

const __dirname = import.meta.dirname;

export const renderEJSFile = (ejsFile, data = {}) => {
  const ejsFilePath = path.join(__dirname, "views", "pages", ejsFile);

  return ejs.renderFile(ejsFilePath, data);
};