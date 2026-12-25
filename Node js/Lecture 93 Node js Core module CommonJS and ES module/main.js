

// ------------ common js modules ------
import {createRequire} from 'module'
const require = createRequire(import.meta.url)
const product = require("./products");
const { createUser, updateUser } = require("./user");

product.createProduct();

createUser();
updateUser();

// console.log(exports === module.exports);



// ------------ ES module 
import createChat from "./chat.mjs";
createChat();