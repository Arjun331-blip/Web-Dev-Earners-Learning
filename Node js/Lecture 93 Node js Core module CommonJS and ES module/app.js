// const fs = require("node:fs"); // this is CommonJS way to load module in a file
const fs = require("node:fs/promises"); // this is only based on promises
const path = require("node:path");
const os = require("node:os");

// console.log("1");

// synchrounous
// fs.writeFileSync("hello.txt", "Hello, i am Arjun.");
// console.log("data write ho gaya");

// callback based asynchrounous
// fs.writeFile("hello.txt", "this is a callback based asynchrounous method", (err) => {
//     if(err){
//         console.log("Bhaiya error aa gaya");
//     }
//     console.log("data write ho gaya");
// });

// promise based asynchrounous
async function writeFile(
  data = "this is a promise based asynchrounous method",
) {
  try {
    await fs.writeFile("hello.txt", data);
    console.log("data write ho gaya");
  } catch (err) {}
}
// writeFile(`kya haal chal hai
//     dosto`);

async function readFile() {
  try {
    const data = await fs.readFile("hello.txt", "utf8");
    console.log(data);
  } catch (err) {
    // console.log(err.path);
  }
}
// readFile();

const student = {
  name: "Arjun",
  age: 18,
  gender: "male",
};

async function writeJson() {
  try {
    await fs.writeFile("student.json", JSON.stringify(student, null, 2));
    console.log("data write ho gaya");
  } catch (error) {
    console.log(error.message);
  }
}

// writeJson();

async function readJson() {
  try {
    const data = await fs.readFile("student.json", "utf8");
    console.log(JSON.parse(data));
  } catch (error) {
    console.log(error.message);
  }
}

async function append() {
  try {
    // const data = await fs.appendFile("student.json", JSON.stringify(student, null, 2));
    const data = await fs.appendFile("hello.txt", "Hello JI\n");
    console.log(JSON.parse(data));
  } catch (error) {
    console.log(error.message);
  }
}

async function deleteFile(path) {
  try {
    await fs.unlink(path);
  } catch (error) {
    console.log(error.message);
  }
}

// deleteFile("student.json");

// console.log("2");

async function createFolder() {
  try {
    // await fs.mkdir("arjun/media/2026", {
    //   recursive: true,
    // });
    await fs.writeFile("arjun/media/2026/img.png", "photo");
  } catch (error) {
    console.log(error.message);
  }
}

async function readFolder() {
  try {
    // const data = await fs.readdir(__dirname, { recursive: true });
    const data = await fs.readdir(".", { recursive: true });
    // const data = await fs.rename("u.json", "users.json");
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

// readFolder();

// console.log(__dirname);
// console.log(__filename);

async function readUsers() {
  try {
    const data = await fs.readFile(path.join("data", "users.json"), "utf8");
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

// readUsers();

// console.log(path.join("data", "users.json"));
// console.log(path.resolve("data", "users.json"));

// console.log(path.basename("arjun/media/2026"));

// console.log(path.extname("arjun/media/2026/img.png"));
// console.log(path.isAbsolute(__dirname));
// console.log(path.parse("arjun/media/2026/img.png"));

console.log(os.arch());
console.log(os.availableParallelism());
console.log(os.cpus().length);
console.log(os.version());
console.log(os.userInfo())
console.log(os.machine())
console.log((os.uptime()/60)/24);
console.log(os.platform());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());