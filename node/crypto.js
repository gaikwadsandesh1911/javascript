/*. crypto module

    node js crypto module provides cryptographic functionality. such as
   
      - generate secure random values
      - hashing
      - encryption / decryption
      - generate digital signature
*/

// to generate secure random values we have three methods, serve for different purposes.


import crypto from "node:crypto";


// 1. to generate secure random bytes, used for password reset token, email verification token
const token = crypto.randomBytes(32).toString("hex");
//a3f8c2... (32 hexadecimal characters)


// 2. to generate random integer within specified range, used for generate otp
const otp = crypto.randomInt(100000, 1000000);
// 482917


// 3. to generate unique identifier, identify unique resource
const id = crypto.randomUUID();
// 550e8400-e29b-41d4-a716-446655440000

//-------------------------------------------------------------

// create fixed length hash value from input data
const hash = crypto.createHash("sha256")
  .update("hello, welcome to javascript")
  .digest("hex");

console.log(hash);
// a591a6d40bf420404a011733cfb7b190... (64 hexadecimal characters in total)

/*. Hashing

    Hashing is the process of converting input data into a fixed-length string 
    called a hash or hash value using a hashing algorithm.

   - same input - same hash, different input - different hash
   - hashing is one way, we can not get real data back.


   createHash("sha256")      SHA-256 hashing algo ( converty any lenghthy data into fixed 64 hexa.. char
   update()                  Provides the data to hash
   digest("hex")             Finalizes hashing and returns hexadecimal output

*/

//-----------------------------------------------------------------------


//    createCipheriv()     encrypts data.  
//    createDecipheriv()   decrypts encrypted data.

import crypto from "node:crypto";

const algorithm = "aes-256-cbc";

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

// Encryption
const cipher = crypto.createCipheriv(algorithm, key, iv);

let encrypted = cipher.update("My secret message", "utf8", "hex");
encrypted += cipher.final("hex");

console.log("Encrypted:", encrypted);

// Decryption
const decipher = crypto.createDecipheriv(algorithm, key, iv);

let decrypted = decipher.update(encrypted, "hex", "utf8");
decrypted += decipher.final("utf8");

console.log("Decrypted:", decrypted);

/*
   Encrypted:  (encrypted hexadecimal string)
   Decrypted:   My secret message

   Production note: Prefer authenticated encryption such as AES-256-GCM. 
   It provides confidentiality and integrity verification. 
   Never store encryption keys directly in source code.

*/