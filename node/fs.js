/* fs module

      node.js built-in fs module allows us to interact with the file system of our computer.

      Using the fs module, we can:
         - Create files, Read files, Update or append content to files, Rename files, Delete files, get file info
         - Create and delete directories.

*/

/*
    import fs from "node:fs";
         Provides synchronous and callback-based asynchronous methods

    import fs from "node:fs/promises";
         Provides promise-based asynchronous methods

*/

// we use promised based it does not block event loop
import fs from "node:fs/promises";

async function readFile() {
    try {
        const data = await fs.readFile("demo.txt", "utf-8");
        // readFile()  returns binary data
        // demo.txt   filepath
        // utf-8      char encoding, convert buffer to string. not limited to english supports other lang..
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

readFile();


//----------------------------------------------------


await fs.writeFile("demo.txt", "Hello Node.js");
/*
     Creates a new file and writes content into it.
     we can write text, buffer directly.
    
     If the file already exists, writeFile() replaces its existing content by default.
*/


await fs.appendFile("demo.txt", "\nLearning Node.js");
/*
     Adds content to the end of an existing file.
    
     Unlike writeFile(), it does not replace existing content.
*/


// rename file
await fs.rename("demo.txt", "newDemo.txt");


// delete file
await fs.unlink("newDemo.txt");


//create directory
await fs.mkdir("uploads");


// create nested directory
await fs.mkdir("uploads/images", { recursive: true });


// returns name of all files and directories inside specified directory
const files = await fs.readdir("uploads");
console.log(files);


// remove directory only its file remain
await fs.rmdir("uploads");


// remove directories with its file and subdirectory.
await fs.rm("uploads", {
    recursive: true,
    force: true
});


// get file info
const info = await fs.stat("demo.txt");
console.log(info.size);
console.log(info.isFile());
console.log(info.isDirectory());



/* Buffer

   Buffer is a built-in Node.js object used to handle binary data such as
   Images, Videos, Audio, PDFs, Network data directly into memory.
    
*/
import fs from "node:fs/promises";

const data = await fs.readFile("demo.txt");
console.log(data);
console.log(data.toString("utf-8"));

//----------------------------------------------------

/*

user-management/
│
├── uploads/
│   └── profile.jpg
│
├── logs/
│
├── data/
│   └── users.json
│
├── server.js
└── package.json

*/

import fs from "node:fs/promises";

const user = {
    id: 1,
    name: "Sandesh",
    email: "sandesh@gmail.com"
};

await fs.writeFile("./data/users.json", JSON.stringify([user], null, 2));

// now json file has one recored
[
  {
    "id": 1,
    "name": "Sandesh",
    "email": "sandesh@gmail.com"
  }
]

// read from json
import express from "express";
import fs from "node:fs/promises";

const app = express();

app.get("/users", async (req, res) => {
    try {
        const data = await fs.readFile("./data/users.json", "utf-8");

        const users = JSON.parse(data);

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch users"
        });
    }
});

app.listen(3000);


// apend file
const data = await fs.readFile("./data/users.json", "utf-8");

const users = JSON.parse(data);

const newUser = {
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com"
};

users.push(newUser);

await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
