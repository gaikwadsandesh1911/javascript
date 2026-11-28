/* path module

Different operating systems use different path separators.

Windows uses.      \  backslash
Linux/macOS uses.  /  forward slash

When using Node.js path.join(), 
Node automatically uses the correct separator for the operating system. You don't need to manually worry about it.

It helps us create, join, normalize, and extract information from file paths in a platform-independent way.

The Path module is useful when working with file and directory paths. 

For example, when reading or writing files using the fs module, handling file uploads using Multer, or serving static files through Express. 
It helps construct and manipulate paths in a platform-independent way."

The Path module tells us where the file is. The fs module helps us work with the file.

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