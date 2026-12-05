//1. Write a function that logs the current file path and directory.(0.5 Grade)
function filePD() {
  console.log(__filename);
  console.log(__dirname);
}

filePD();

//2. Write a function that takes a file path and returns its file name.(0.5 Grade)
const filePath = "/user/files/report.pdf";
function filePD(filePath) {
  return path.basename(filePath);
}

console.log(filePD(filePath));

//3. Write a function that builds a path from an object (0.5 Grade)
const pathObj = { dir: "/folder", name: "app", ext: ".js" };

function pathBuild(pData) {
  return path.format(pData);
}

console.log(pathBuild(pathObj));

//4. Write a function that returns the file extension from a given file path.(0.5 Grade)
// const filePath = "/docs/readme.md";

// function fileExtension(filePath) {
//   return path.extname(filePath);
// }

// console.log(fileExtension(filePath));

//5. Write a function that parses a given path and returns its name and ext.(0.5 Grade)
// const filePath = "/home/app/main.js";

// function pathNE(pathData) {
//   const Data = path.parse(pathData);
//   const { ext, name } = Data;
//   const nE = { name, ext };

//   return nE;
// }

// console.log(pathNE(filePath));

//6. Write a function that checks whether a given path is absolute.(0.5 Grade)

// const filePath = "/home/user/file.txt";

// function absoluteCheck(filePath) {
//   return path.isAbsolute(filePath);
// }

// console.log(absoluteCheck(filePath));


//7. Write a function that joins multiple segments (0.5 Grade)

function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

//8. Write a function that resolves a relative path to an absolute one.(0.5 Grade)
const relativePath = "./index.js";

function convert(data) {
  return path.resolve(data);
}

console.log(convert(relativePath));



//9. Write a function that joins two paths.(0.5 Grade)
const path1 = "/folder1";
const path2 = "folder2/file.txt";

function joinPath(path1, path2) {
  return path.join(path1, path2);
}

console.log(joinPath(path1, path2));


//10. Write a function that deletes a file asynchronously.(0.5 Grade)

function deleteFile(file) {
  const fileName = path.basename(file);
  fs.unlink(file, (error) => {
    if (error) {
      console.log(error.message ?? error);
    } else {
      console.log(`The ${fileName} is deleted.`);
    }
  });
}


//11. Write a function that creates a folder synchronously.(0.5 Grade)
const folderName = "Folder";
function createFolder(folder) {
  try {
    fs.mkdirSync(folder);
  } catch (error) {
    console.log(error.message ?? error);
  }

  if (fs.existsSync(folder) == true) {
    console.log("Success");
  } else {
    console.log("error");
  }
}

createFolder(folderName);


//12. Create an event emitter that listens for a "start" event and logs a welcome message.(0.5 Grade)

events.on("start", () => {
  console.log("Welcome event triggered!");
});

events.emit('start')


//13. Emit a custom "login" event with a username parameter.(0.5 Grade)

events.on("login", (userName) => {
  console.log(`User logged in: ${userName}`);
});

events.emit("login", "Ahmed");

//14. Read a file synchronously and log its contents.(0.5 Grade)
const mypath = path.resolve("notes.txt");

const text = fs.readFileSync(mypath, { encoding: "utf8" });
console.log(text);

//15. Write asynchronously to a file.(0.5 Grade)
fs.writeFile(mypath, "Async save", (error) => {
  if (error) {
    console.log(error.message);
  }
});

//16. Check if a directory exists. (0.5 Grade)
console.log(fs.existsSync("notes.txt"));



//17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)

function systemInfo() {
  const platform = os.platform();
  const architecture = os.arch();

  return { platform, architecture };
}
console.log(systemInfo());


//18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
const readStream = fs.createReadStream(path.resolve("./big.txt"), {
  encoding: "utf-8",
});

readStream.on("readable", () => {
  console.log(readStream.read());
});


//19. Use readable and writable streams to copy content from one file to another. (0.5 Grade)

// const readStream = fs.createReadStream(path.resolve("./source.txt"), {
//   encoding: "utf-8",
// });

// const writeStream = fs.createWriteStream(path.resolve("./dest.txt"));

// readStream.on("readable", () => {
//   let chunk;
//   if ((chunk = readStream.read()) !== null) {
//     writeStream.write(chunk);
//   }
// });

// readStream.on("error", (error) => {
//   if (error) console.log(error.message);
// });

// writeStream.on("error", (error) => {
//   if (error) console.log(error.message);
// });


//20. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)

// const { createGzip } = require("zlib");
// const zlib = new createGzip();

// const readStream = fs.createReadStream(path.resolve("./data.txt"), {
//   encoding: "utf-8",
// });
// const writeStream = fs.createWriteStream(path.resolve("./data.txt.gzip"));

// readStream.pipe(zlib).pipe(writeStream);