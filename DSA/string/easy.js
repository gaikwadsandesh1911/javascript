// reverse a string

function reverseString() {
  
  let string = "hello";
  let reverse = "";

  for (let i = string.length - 1; i >= 0; i--) {
    reverse = reverse + string[i];
  }
  // console.log(reverse)
}
reverseString();

// ----------------------------------------


// reverse word

function reverseWords(str) {
    let words = str.split(" ");  //["I", "love", "JavaScript"]
    let reversed = [];

    for (let i = words.length - 1; i >= 0; i--) {
        reversed.push(words[i]);
    }

    return reversed.join(" ");
}

console.log(reverseWords("I love JavaScript"));
// JavaScript love I


//---------------------------------------------------------------

// check if string palindrom.  palindrome that reads same forward and backward
// eg. madam, level, radar

function isPalindrom() {
  let string = "madam";
  let reverse = "";

  for (let i = string.length - 1; i >= 0; i--) {
    reverse = reverse + string[i];
  }

  if (reverse == string) {
    console.log("palindrome.");
  } else {
    console.log("not palindrome.");
  }
}
isPalindrom();

// -----------------------------------------

// count frequency of each char in string

function countFrequency() {
  let string = "hello";
  let frequency = {};
  for (let i = 0; i < string.length; i++) {
    let char = string[i];
    if (frequency[char]) {
      frequency[char]++;
    } else {
      frequency[char] = 1;
    }
  }
  console.log(frequency);
}
countFrequency();

// ----------------------------------------------

// check if string anagram
// Two strings are anagrams if they contain the same characters with the same frequency, but the characters may be in a different order

function checkAnagram(str1, str2) {
  
    if (str1.length !== str2.length) {
        return false;
    }

    let ans1 = str1.toLowerCase().split("").sort().join("");
    let ans2 = str2.toLowerCase().split("").sort().join("");

    return ans1 === ans2;
}

console.log(checkAnagram("listen", "silent")); // true
console.log(checkAnagram("hello", "world"));   // false

// --------------------------------------------------

// count vowels and consonants

function countVC() {
    let str = "hello world";
    let vowels = 0;
    let consonants = 0;

    for(let i = 0; i < str.length; i++) {
        let char = str[i].toLowerCase();

        if(char >= "a" && char <= "z"){
            if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
                vowels++;
            }
            else{
                consonants++;
            }
        }
    }
    console.log("vowels :", vowels + " " + "consonants :", consonants);
}
countVC();

/* 
    Why check char >= "a" && char <= "z"?

    It ensures that spaces, numbers, and special characters are not counted as vowels or consonants.
*/

// -------------------------------------------------

// find longest word

function findLongestWord(str) {
  
    let words = str.split(" "); // convert string into array based on separater, here space is separator
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

console.log(findLongestWord("I am learning JavaScript programming"));

//----------+-----------------------------------------

// capitalize first letter of each word

function capitalizeWords(str) {
    let words = str.split(" ");

    let result = words.map((word) => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    });

    return result.join(" ");
}

console.log(capitalizeWords("hello world javascript"));
// Hello World Javascript

//------------------------------------------------------

// count words

function countWords(str) {
  
    let words = str.split(" ");

    let result = words.filter(word => word !== "");

    return result.length;
}

console.log(countWords("  Hello   World  ")); // 2


//---------+-------------------------------------------

// remove all spaces

function removeSpaces(str) {
  
    let result = str.split(" ").filter(char => char !== "").join("");

    return result;
}

console.log(removeSpaces("Hello World"));       // HelloWorld
console.log(removeSpaces("I love JavaScript")); // IloveJavaScript


//------------------------------------------------------

// remove duplicate character

function removeDuplicates(str) {
  
    let uniqueChars = new Set(str);

    let arr = [...uniqueChars];

    return arr.join("");
}

console.log(removeDuplicates("programming")); // progamin

//-------------------------------------------------------


// find first non repeating char

function firstNonRepeating(str) {
  
    for (let i = 0; i < str.length; i++) {
        if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) { // if both indexes same.
            return str[i];
        }
    }

    return null;
}

console.log(firstNonRepeating("swiss")); // w
console.log(firstNonRepeating("aabbcc")); // null

//------------------------------------------

// replace spaces with %20
function replaceSpaces(str) {
    return str.replaceAll(" ", "%20");
}

console.log(replaceSpaces("Hello World")); 
// Hello%20World

console.log(replaceSpaces("I love JavaScript"));
// I%20love%20JavaScript
