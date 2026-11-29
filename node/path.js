/* path module

Different operating systems use different path separators.

Windows uses.      \  backslash
Linux/macOS uses.  /  forward slash

When using Node.js path.join(), 
Node automatically uses the correct separator for the operating system. 
You don't need to manually worry about it.

It helps us create, join, normalize, and extract information from file paths in a platform-independent way.

The Path module is useful when working with file and directory paths. 

For example, when reading or writing files using the fs module, handling file uploads using Multer, or 
serving static files through Express. 
It helps construct and manipulate paths in a platform-independent way."

The Path module tells us where the file is. 
The fs module helps us work with the file.

*/


// path.join() : it joins multiple path segment into single path.


const path = require("path");

const result = path.join("public", "uploads", "image.png");

console.log(result);

// on Windows.  public\uploads\image.png

// on Linux.    public/uploads/image.png



// path.resolve():  returns absolute path.


const path = require("path");

const result = path.resolve("public", "uploads", "image.png");

console.log(result);    

//C:\project\public\uploads\image.png



/*  

__dirname 

Its Node.js global variable that gives the absolute path of the directory 
where the current JavaScript file is located.

suppose project folder structure is like:


my-project/
  src/
    server.js
  public/
    uploads/
  package.json


inside server.js

console.log(__dirname);    

/home/user/my-project/src



process.cwd()

if we want path relative to the directory
from which the Node.js application was started.

inside server.js

console.log(process.cwd())    // my-project

*/

const path = require("path");

const uploadPath = path.join(
  process.cwd(),
  "public",
  "uploads"
);

console.log(uploadPath);

// my-project/public/uploads


/*

In ES modules, __dirname is not available automatically. 
We can recreate it using fileURLToPath() and dirname().

*/

import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "public", "uploads"))
);

app.listen(3000);


/*

import.meta.url gives the current file's URL
... // file:///home/user/my-project/src/server.js

fileURLToPath() converts that URL into a filesystem path.
... // home/user/my-project/src/server.js

path.dirname() extracts the directory path.


.. one folder up

*/