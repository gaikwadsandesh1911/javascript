/* path module

The path module is useful when working with file and directory paths. 

The path module tells us where the file is. 
The fs module helps us work with the file.

Different operating systems use different path separators.
like Windows uses( \ backslash) and Linux/macOS uses  ( /  forward slash )

path module helps us create, join, and extract information from 
file paths in platform independant way.


When using Node.js path.join(), 
Node automatically uses the correct separator for the operating system. 
You don't need to manually worry about it.

in node js windows support /.


*/


// path.join(): it joins multiple path segment into single path.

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



process.cwd(): 
returns directory from which the Node.js application was started.
mainly root directory

inside server.js

console.log(process.cwd())    // my-project

*/

const path = require("path");

const uploadPath = path.join(process.cwd(), "public", uploads");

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

//–-----------------------------------------

const filePath = "/users/sandesh/documents/resume.pdf";


console.log(path.basename(filePath));    //resume.pdf.   returns filename only
console.log(path.basename(filePath, ".pdf"));  // resume.   it removes extension

console.log(path.dirname(filePath));    ///users/sandesh/documents.  returns directory of file path.

console.log(path.extname(filePath));    // .pdf

console.log(path.parse(filePath));  // returns object containing different part of path
{
  root: "/",
  dir: "/users/sandesh/documents",
  base: "resume.pdf",
  ext: ".pdf",
  name: "resume"
}


// path.format().  cretaes path using object "
const result = path.format({
  dir: "/users/sandesh/documents",
  name: "resume",
  ext: ".pdf"
});

console.log(result);     //   /users/sandesh/documents/resume.pdf
