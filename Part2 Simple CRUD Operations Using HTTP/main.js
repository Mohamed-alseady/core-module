const http = require("http");
const fs = require("fs");
const path = require("path");

const userPath = path.resolve("./users.json");
const port = 3000;

function getUsers() {
  return new Promise((resolve, reject) => {
    const readStream = fs.createReadStream(path.resolve(userPath), {
      encoding: "utf8",
    });

    let users = "";
    readStream.on("data", (chunk) => {
      users = users + chunk;
    });

    readStream.on("end", () => {
      users = JSON.parse(users);
      resolve(users);
    });
  });
}

function addUser(userData) {
  return new Promise((resolve, reject) => {
    const writeStream = fs.createWriteStream(userPath, { encoding: "utf8" });

    writeStream.write(userData);
    resolve();
    writeStream.on("error", (error) => {
      console.log(error.message ?? error);
      reject(error);
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { url, method } = req;
  const urlSplit = url.split("/");
  //Add User
  if (url == "/users" && method == "POST") {
    let data = "";
    req.on("data", (chunk) => {
      data = data + chunk;
    });

    req.on("end", async () => {
      data = JSON.parse(data);
      const { id, username, age, email } = data;
      const users = await getUsers();
      const isExist = users.find((user) => user.email == email);

      if (isExist) {
        res.writeHead(400, { "content-type": "application/json" });
        return res.end(
          JSON.stringify({ message: "this email aleardy exists" }),
        );
      }
      users.push({
        id,
        username,
        age,
        email,
      });
      await addUser(JSON.stringify(users));
      res.writeHead(201, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "Success" }));
    });
  } //Update
  else if (urlSplit[1] == "users" && urlSplit[2] && method == "PATCH") {
    const id = Number(urlSplit[2]);
    let data = "";
    req.on("data", (chunk) => {
      data = data + chunk;
    });

    req.on("end", async () => {
      data = JSON.parse(data);

      const { username, age, email } = data;

      const users = await getUsers();

      const userData = users.find((user) => user.id == id);
      if (!userData) {
        res.writeHead(404, { "content-type": "application/json" });
        return res.end(JSON.stringify({ message: "User ID Not Found" }));
      }
      if (username !== undefined) userData.username = username;
      if (age !== undefined) userData.age = age;
      if (email !== undefined) userData.email = email;
      await addUser(JSON.stringify(users));
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: `User Update Successfully` }));
    });
  } //DELETE
  else if (urlSplit[1] == "users" && urlSplit[2] && method == "DELETE") {
    const id = Number(urlSplit[2]);
    console.log(id);
    const users = await getUsers();
    const userIndex = users.findIndex((user) => user.id == id);
    if (userIndex == -1) {
      res.writeHead(404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "User ID Not Found" }));
    }
    users.splice(userIndex, 1);
    await addUser(JSON.stringify(users));
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "User Deleted Successfully" }));
  } // Get All Users
  else if (url == "/users" && method == "GET") {
    const users = await getUsers();
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(users));
  } //Get User By ID
  else if (urlSplit[1] == "users" && urlSplit[2] && method == "GET") {
    const id = Number(urlSplit[2]);
    const users = await getUsers();
    const userData = users.find((user) => user.id == id);
    if (!userData) {
      res.writeHead(404, { "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "User ID Not Found" }));
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(userData));
  }
});

server.listen(port, () => {
  console.log("server is running on ", port);
});
