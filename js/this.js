/* this keyword

    - when we call function as method of an object
      this keyword refers to that object.

    - in global scope, this refers to window object
        eg. console.log(this)   .. window

    - in regular function
        - in strict mode:  this = undefined
        - normal mode: this = window object

    - arrow function do not have their own value for this,
      it takes from surrounding lexical scope.

    - in constructor function this refers to newly created object.
      

*/

// normally, when we call function as method of object, this refers to that object.
const user1 = {
  name: "Sandesh",
  greet: function () {
    console.log(`Hello, ${this.name}`);
  }
};

user1.greet(); 
// Hello, Sandesh


/*
   Now suppose another object wants to use the same greet() function.
   Instead of creating the function again, we can borrow it.
  
   This is where call(), apply(), bind() comes in.
*/

/* call(), apply(), bind()
 
    in js, function is also considered as an object,
    call(), apply(), bind() methods belongs to Function object.

    we can call these methods on function and 
    explicitly set the value of this keyword.

*/


// call... invoke function immediatly and accepts arguments individually.
const user1 = {
  name: "Sandesh"
};

const user2 = {
  name: "Rahul"
};

function greet(city, country) {
  console.log(`Hello ${this.name} from ${city}, ${country}`);
}

greet.call(user1, "Mumbai", "India");
// Hello Sandesh from Mumbai, India

greet.call(user2, "Pune", "India");
// Hello Rahul from Pune, India


//----------------------------------------------------------------------


// apply... invoke function immediately but accepts argument as an array.
function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}.`);
}
greet.apply(user, ["mumbai", "india"]);


//--------------------------–----------------------------------------------


// bind... it return new function, with permanemtly bound, this value.
/*
    permanently bound means...
        returned function remember value of this, that we provided to bind(). and 
        can not be changed through another call(), apply(), bind()
    
*/

const user = {
  name: "Sandesh"
};

function greet(city) {
  console.log(`Hello ${this.name} from ${city}`);
}

const newGreet = greet.bind(user, "Mumbai");

newGreet();
// Hello Sandesh from Mumbai

newGreet();
// Hello Sandesh from Mumbai

//------------

// eg 2
const user1 = {
  name: "Sandesh"
};

const user2 = {
  name: "Rahul"
};

function greet() {
  console.log(this.name);
}

const newGreet = greet.bind(user1);

newGreet(); // Sandesh
newGreet.call(user2); // Sandesh
