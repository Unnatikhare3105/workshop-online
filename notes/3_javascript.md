# ⚡ JavaScript — Basics to Advanced Notes
### Web Development Workshop | Complete Guide
> **Flow:** Scratch → Fundamentals → Intermediate → Advanced → Projects  
> **Style:** Concept → Explanation → Code Example → Practice Problems → Solutions

---

## 📋 Table of Contents

| # | Module | Level | Topics |
|---|--------|-------|--------|
| 1 | [Introduction to JavaScript](#module-1--introduction-to-javascript) | 🟢 Beginner | What is JS, How it runs, Setup |
| 2 | [Variables & Data Types](#module-2--variables--data-types) | 🟢 Beginner | var/let/const, 8 types, typeof, conversion |
| 3 | [Operators](#module-3--operators) | 🟢 Beginner | Arithmetic, Comparison, Logical, Nullish |
| 4 | [Control Flow](#module-4--control-flow) | 🟢 Beginner | if/else, switch, Ternary |
| 5 | [Loops](#module-5--loops) | 🟢 Beginner | for, while, do-while, for..of, for..in |
| 6 | [Functions](#module-6--functions) | 🟡 Intermediate | Declaration, Expression, Arrow, Default params |
| 7 | [Arrays](#module-7--arrays) | 🟡 Intermediate | CRUD, map, filter, reduce, sort |
| 8 | [Objects](#module-8--objects) | 🟡 Intermediate | Basics, Methods, this, Destructuring |
| 9 | [String Methods](#module-9--string-methods) | 🟡 Intermediate | All built-in string methods |
| 10 | [DOM Manipulation](#module-10--dom-manipulation) | 🟡 Intermediate | Selectors, Events, Dynamic HTML |
| 11 | [Scope & Hoisting](#module-11--scope--hoisting) | 🟡 Intermediate | Global, Local, Block, Hoisting, TDZ |
| 12 | [Closures](#module-12--closures) | 🔴 Advanced | Closure, Lexical Scope, Use Cases |
| 13 | [Higher Order Functions](#module-13--higher-order-functions) | 🔴 Advanced | Callbacks, HOF, Composition |
| 14 | [Prototype & OOP](#module-14--prototype--oop) | 🔴 Advanced | Prototype Chain, Classes, Inheritance |
| 15 | [Asynchronous JS](#module-15--asynchronous-javascript) | 🔴 Advanced | Callbacks, Promises, Async/Await, Fetch |
| 16 | [Error Handling](#module-16--error-handling) | 🔴 Advanced | try/catch, Custom Errors |
| 17 | [ES6+ Modern Features](#module-17--es6-modern-features) | 🔴 Advanced | Destructuring, Spread, Modules, Map, Set |
| 18 | [Browser APIs & Storage](#module-18--browser-apis--storage) | 🔴 Advanced | LocalStorage, setTimeout, Clipboard, URL API |
| 19 | [Design Patterns](#module-19--javascript-design-patterns) | 🔴 Advanced | Module, Singleton, Observer, Factory |
| 20 | [Capstone Projects](#module-20--capstone-projects) | 🏆 Projects | 10 Real-World Projects |

---

## Module 1 — Introduction to JavaScript

### What is JavaScript?
- Created by **Brendan Eich in 1995** (in just 10 days!)
- Originally built only for browsers — now runs on servers via **Node.js**
- **Dynamically typed** — you don't declare variable types explicitly
- **ECMAScript (ES)** is the official standard — **ES6 (2015)** was a game-changer

### How JavaScript Runs

```
Source Code → JS Engine (V8 / SpiderMonkey) → Bytecode → Machine Code
```

- **Browser:** Chrome uses V8, Firefox uses SpiderMonkey, Safari uses JavaScriptCore
- **Server:** Node.js wraps V8 to run JS outside the browser

### Setup

- Browser DevTools Console — press `F12` → Console tab
- VS Code + Live Server extension
- Node.js — for running JS directly in terminal (`node app.js`)

### Your First Program

```javascript
// In browser console or .js file
console.log("Hello, World!");

// How to link JS to HTML
// <script src="app.js"></script>  ← place before </body>

// Useful console methods
console.log("Normal output");
console.warn("Warning message");    // yellow
console.error("Error message");     // red
console.table([1, 2, 3]);          // table format
console.clear();                    // clear console
```

### Practice Problems
1. Print your name, age, and city using `console.log`
2. Use `console.table` to display 3 fruits

```javascript
// Solution 1
console.log("Name: Rahul");
console.log("Age: 20");
console.log("City: Delhi");

// Solution 2
console.table(["Apple", "Banana", "Mango"]);
```

---

## Module 2 — Variables & Data Types

### 2.1 Variable Declaration — var vs let vs const

```javascript
// var — OLD way. Function scoped. Avoid using it.
var name = "Rahul"; // can be re-declared and reassigned

// let — block scoped. Use when value will CHANGE.
let age = 25;
age = 26; // ✅ allowed

// const — block scoped. Use when value will NOT CHANGE.
const PI = 3.14159;
// PI = 3; // ❌ TypeError: Assignment to constant variable
```

> ⭐ **Rule of thumb:** Use `const` by default. Switch to `let` only when you need to reassign.  
> ❌ Never use `var` — it has confusing scoping behavior.

---

### 2.2 The 8 Data Types

#### Primitive Types (7)

```javascript
// 1. String — text, always in quotes
let firstName = "Rahul";
let greeting  = `Hello, ${firstName}!`; // template literal

// 2. Number — integers AND floats (no separate types)
let score   = 100;
let price   = 99.99;
let big     = 1e6;   // 1000000

// 3. Boolean — only true or false
let isLoggedIn = true;
let hasError   = false;

// 4. Undefined — declared but NOT assigned a value
let result;
console.log(result); // undefined

// 5. Null — intentionally empty / no value
let selectedUser = null;

// 6. Symbol — always unique identifier
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 === id2); // false — symbols are ALWAYS unique

// 7. BigInt — for very large numbers beyond safe integer limit
let bigNumber = 9007199254740991n; // add 'n' at end
```

#### Non-Primitive Type (1)

```javascript
// 8. Object — includes plain objects, arrays, and functions
let person = { name: "Rahul", age: 25 };   // object
let colors = ["red", "green", "blue"];       // array (also an object)
let greet  = function() {};                  // function (also an object)
```

---

### 2.3 typeof Operator

```javascript
typeof "Hello"        // "string"
typeof 42             // "number"
typeof true           // "boolean"
typeof undefined      // "undefined"
typeof null           // "object"  ← famous JS bug! null is NOT an object
typeof Symbol()       // "symbol"
typeof 42n            // "bigint"
typeof {}             // "object"
typeof []             // "object"  ← arrays are objects in JS
typeof function(){}   // "function"
```

> 💡 To properly check if something is an array: `Array.isArray(value)` — don't use `typeof`.

---

### 2.4 Type Conversion

```javascript
// String → Number
Number("42")        // 42
Number("")          // 0
Number("abc")       // NaN
parseInt("42px")    // 42  (reads until non-number)
parseFloat("3.14")  // 3.14
+"42"               // 42  (unary plus shorthand)

// Number → String
String(42)          // "42"
(42).toString()     // "42"

// To Boolean (these values are FALSY — everything else is truthy)
Boolean(0)          // false
Boolean("")         // false
Boolean(null)       // false
Boolean(undefined)  // false
Boolean(NaN)        // false
Boolean(false)      // false

// Truthy — might surprise you
Boolean([])         // true  (empty array!)
Boolean({})         // true  (empty object!)
Boolean("0")        // true  (non-empty string!)
```

### Practice Problems
1. Create variables for a student: `name`, `age`, `grade`, `isPresent` — find type of each
2. What is `"100" + 50` and why? How do you fix it to get `150`?

```javascript
// Solution 1
const studentName = "Priya";
let studentAge    = 18;
const grade       = "A";
let isPresent     = true;

console.log(typeof studentName); // "string"
console.log(typeof studentAge);  // "number"
console.log(typeof grade);       // "string"
console.log(typeof isPresent);   // "boolean"

// Solution 2
console.log("100" + 50);         // "10050" — JS sees + and converts 50 to string!
console.log(Number("100") + 50); // 150 — correct fix
```

---

## Module 3 — Operators

### 3.1 Arithmetic Operators

```javascript
let a = 10, b = 3;

a + b   // 13 — Addition
a - b   // 7  — Subtraction
a * b   // 30 — Multiplication
a / b   // 3.333... — Division
a % b   // 1  — Modulus (remainder — very useful for even/odd checks)
a ** b  // 1000 — Exponentiation (10³)

// Increment / Decrement
let x = 5;
x++     // post-increment: returns 5, THEN becomes 6
++x     // pre-increment: becomes 7, THEN returns 7
x--     // post-decrement: returns 7, THEN becomes 6
--x     // pre-decrement: becomes 5, THEN returns 5
```

### 3.2 Assignment Operators

```javascript
let n = 10;
n += 5;   // n = n + 5  → 15
n -= 3;   // n = n - 3  → 12
n *= 2;   // n = n * 2  → 24
n /= 4;   // n = n / 4  → 6
n %= 4;   // n = n % 4  → 2
n **= 3;  // n = n ** 3 → 8
```

### 3.3 Comparison Operators

```javascript
// == loose equality — checks VALUE only, ignores type — AVOID
5 == "5"    // true  ← dangerous
0 == false  // true  ← dangerous

// === strict equality — checks VALUE + TYPE — ALWAYS USE THIS
5 === "5"   // false
5 === 5     // true

// != vs !==
5 != "5"    // false (loose — ignores type)
5 !== "5"   // true  (strict — different types)

// Comparison
10 > 5      // true
10 >= 10    // true
10 < 5      // false
10 <= 9     // false
```

> ⭐ **Always use `===` and `!==`.** Never use `==` or `!=` — they cause subtle bugs.

### 3.4 Logical Operators

```javascript
// && (AND) — BOTH must be true
true && true    // true
true && false   // false

// || (OR) — AT LEAST ONE must be true
false || true   // true
false || false  // false

// ! (NOT) — reverses
!true   // false
!false  // true

// Short-circuit: || returns first truthy value
let user = null;
let name = user || "Guest"; // "Guest" (user is falsy, so falls back)

// ?? Nullish coalescing — ONLY checks null/undefined (not 0 or "")
let count = 0;
count || 10   // 10 — WRONG! 0 is falsy
count ?? 10   // 0  — CORRECT! 0 is not null/undefined

// ?. Optional chaining — safe property access
let obj = null;
obj?.name      // undefined — no error!
obj.name       // ❌ TypeError: Cannot read property 'name' of null
```

### Practice Problems
1. Check if a number is even using modulus
2. Check if user can vote: `age >= 18` AND `country === "India"`

```javascript
// Solution 1
let num = 17;
console.log(num % 2 === 0 ? "Even" : "Odd"); // "Odd"

// Solution 2
let age = 20, country = "India";
let canVote = age >= 18 && country === "India";
console.log(canVote); // true
```

---

## Module 4 — Control Flow

### 4.1 if / else if / else

```javascript
let marks = 75;

if (marks >= 90) {
  console.log("Grade: A+");
} else if (marks >= 80) {
  console.log("Grade: A");
} else if (marks >= 70) {
  console.log("Grade: B");
} else if (marks >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: Fail");
}
// Output: Grade: B
```

### 4.2 Ternary Operator

```javascript
// condition ? valueIfTrue : valueIfFalse
let age = 20;
let status = age >= 18 ? "Adult" : "Minor"; // "Adult"

// Nested ternary — use sparingly (hard to read)
let score = 85;
let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
// "B"
```

### 4.3 Switch Statement

```javascript
let day = "Monday";

switch (day) {
  case "Monday":
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
  case "Friday":
    console.log("Weekday");
    break; // ← ALWAYS add break or it falls through to next case
  case "Saturday":
  case "Sunday":
    console.log("Weekend");
    break;
  default:
    console.log("Invalid day");
}
```

> 💡 **`break` is required** inside each `case` — without it, JS keeps running the next cases too.

### Practice Problems
1. BMI calculator: print Underweight / Normal / Overweight / Obese
2. Use ternary to find the max of two numbers

```javascript
// Solution 1
let weight = 70, height = 1.75;
let bmi = weight / (height * height);

if (bmi < 18.5)       console.log("Underweight");
else if (bmi < 25)    console.log("Normal");
else if (bmi < 30)    console.log("Overweight");
else                  console.log("Obese");
// "Normal"

// Solution 2
let a = 45, b = 72;
let max = a > b ? a : b; // 72
```

---

## Module 5 — Loops

### 5.1 for Loop

```javascript
// Basic
for (let i = 1; i <= 5; i++) {
  console.log(i); // 1 2 3 4 5
}

// Reverse
for (let i = 5; i >= 1; i--) {
  console.log(i); // 5 4 3 2 1
}

// Nested — multiplication table
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}
```

### 5.2 while and do-while

```javascript
// while — checks condition BEFORE each iteration
let count = 0;
while (count < 5) {
  console.log(count); // 0 1 2 3 4
  count++;
}

// do-while — executes ONCE first, then checks condition
let n = 0;
do {
  console.log(n); // 0 — prints even though n < 0 is false
  n++;
} while (n < 0);
```

> 💡 Use `while` when you don't know how many iterations you need. Use `for` when you do.

### 5.3 for...of — Arrays & Iterables

```javascript
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit); // Apple, Banana, Mango
}

// Works on strings too
for (let char of "Hello") {
  console.log(char); // H e l l o
}
```

### 5.4 for...in — Objects

```javascript
let person = { name: "Rahul", age: 25, city: "Delhi" };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// name: Rahul
// age: 25
// city: Delhi
```

### 5.5 break and continue

```javascript
// break — exit loop immediately
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i); // 0 1 2 3 4
}

// continue — skip current iteration, move to next
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1 3 5 7 9 — only odd numbers
}
```

### Practice Problems
1. Print multiplication table of 7 (1–10)
2. Sum of all numbers from 1 to 100
3. Find the longest word in an array using `for...of`

```javascript
// Solution 1
for (let i = 1; i <= 10; i++) console.log(`7 x ${i} = ${7 * i}`);

// Solution 2
let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
console.log("Sum:", sum); // 5050

// Solution 3
let words = ["cat", "elephant", "dog", "hippopotamus", "ant"];
let longest = "";
for (let word of words) {
  if (word.length > longest.length) longest = word;
}
console.log("Longest:", longest); // "hippopotamus"
```

---

## Module 6 — Functions

### 6.1 Function Declaration

```javascript
// Hoisted — can be called BEFORE it's defined
greet(); // ✅ "Hello!" — works because of hoisting

function greet() {
  console.log("Hello!");
}

// With parameters and return value
function add(a, b) {
  return a + b;
}
console.log(add(5, 3)); // 8
```

### 6.2 Function Expression

```javascript
// NOT hoisted — must define BEFORE calling
const multiply = function(a, b) {
  return a * b;
};
console.log(multiply(4, 5)); // 20
```

### 6.3 Arrow Functions (ES6) ⭐

```javascript
// Traditional function
function square(n) { return n * n; }

// Arrow — full form
const square = (n) => { return n * n; };

// Arrow — single param, implicit return (no braces = auto return)
const square = n => n * n;

// Arrow — multiple params
const add = (a, b) => a + b;

// Arrow — no params
const greet = () => "Hello!";

// Arrow — returning an object (MUST wrap in parentheses)
const getUser = () => ({ name: "Rahul", age: 25 });
```

> 💡 **Arrow functions do NOT have their own `this`** — they inherit `this` from the surrounding scope. This is important in objects and event listeners.

### 6.4 Default Parameters

```javascript
function greet(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

greet()                    // "Hello, Guest!"
greet("Rahul")             // "Hello, Rahul!"
greet("Priya", "Hi")       // "Hi, Priya!"
```

### 6.5 Rest Parameters and Spread

```javascript
// Rest — collects extra arguments into an array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3, 4, 5); // 15

// Spread — expands an array into individual values
const nums = [3, 1, 4, 1, 5, 9];
Math.max(...nums); // 9
```

### 6.6 IIFE — Immediately Invoked Function Expression

```javascript
// Runs immediately when defined — doesn't pollute global scope
(function() {
  console.log("Runs immediately!");
})();

// Arrow IIFE
(() => {
  console.log("Arrow IIFE!");
})();
```

### Practice Problems
1. Function to check if a number is prime
2. Arrow function for rectangle area
3. Function with rest params to find max

```javascript
// Solution 1
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false

// Solution 2
const area = (l, w) => l * w;
console.log(area(5, 3)); // 15

// Solution 3
const findMax = (...nums) => Math.max(...nums);
console.log(findMax(3, 7, 1, 9, 4)); // 9
```

---

## Module 7 — Arrays

### 7.1 Creating Arrays

```javascript
let fruits = ["Apple", "Banana", "Mango"];
let mixed  = [1, "hello", true, null, { name: "Rahul" }];
let matrix = [[1, 2], [3, 4]]; // 2D array

// Accessing
fruits[0]              // "Apple"
fruits[fruits.length - 1] // "Mango" — last element
fruits.at(-1)          // "Mango" — modern shorthand (ES2022)
```

### 7.2 Array CRUD Methods

```javascript
let arr = [1, 2, 3];

// ── ADD ──
arr.push(4);           // Add to END    → [1, 2, 3, 4]
arr.unshift(0);        // Add to START  → [0, 1, 2, 3, 4]
arr.splice(2, 0, 99);  // Insert at index 2 → [0, 1, 99, 2, 3, 4]

// ── REMOVE ──
arr.pop();             // Remove from END   → returns removed item
arr.shift();           // Remove from START → returns removed item
arr.splice(2, 1);      // Remove 1 item at index 2

// ── SEARCH ──
arr.indexOf(2);        // index of value (or -1 if not found)
arr.includes(3);       // true / false
arr.find(n => n > 2);      // first matching VALUE
arr.findIndex(n => n > 2); // index of first match

// ── COPY / MERGE ──
let copy   = [...arr];           // spread copy
let part   = arr.slice(1, 3);   // new array from index 1 to 2
let merged = [...arr, ...copy];  // merge two arrays
```

### 7.3 Iteration Methods ⭐ — Most Important

```javascript
let numbers = [1, 2, 3, 4, 5];

// forEach — loop through, no return value
numbers.forEach(n => console.log(n));

// map — transform every element, returns NEW array
let doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter — keep elements that pass the test
let evens = numbers.filter(n => n % 2 === 0);
// [2, 4]

// reduce — combine all elements into single value
let sum = numbers.reduce((acc, n) => acc + n, 0);
// 15 (acc starts at 0)

// some — true if ANY element passes
numbers.some(n => n > 4);  // true

// every — true if ALL elements pass
numbers.every(n => n > 0); // true

// flat — flatten nested arrays
[[1, 2], [3, 4]].flat();           // [1, 2, 3, 4]
[1, [2, [3, [4]]]].flat(Infinity); // [1, 2, 3, 4]

// sort — alphabetical by default
["Zebra", "Apple"].sort();            // ["Apple", "Zebra"]

// sort numbers — ALWAYS pass comparator function
[10, 1, 5, 2].sort((a, b) => a - b); // ascending  [1, 2, 5, 10]
[10, 1, 5, 2].sort((a, b) => b - a); // descending [10, 5, 2, 1]
```

> ⚠️ **Never sort numbers without `(a, b) => a - b`** — default sort converts to strings and gives wrong results.

### Practice Problems
1. From students array, get names of those who scored above 75
2. Calculate average using `reduce`
3. Flatten `[[1,2],[3,4],[5,6]]` and find the sum

```javascript
// Solution 1
let students = [
  { name: "Rahul", score: 85 },
  { name: "Priya", score: 60 },
  { name: "Amit",  score: 90 },
  { name: "Sara",  score: 70 },
];
let topStudents = students
  .filter(s => s.score > 75)
  .map(s => s.name);
console.log(topStudents); // ["Rahul", "Amit"]

// Solution 2
let scores = [85, 60, 90, 70, 95];
let avg = scores.reduce((sum, n) => sum + n, 0) / scores.length;
console.log("Average:", avg); // 80

// Solution 3
let nested = [[1, 2], [3, 4], [5, 6]];
let total  = nested.flat().reduce((acc, n) => acc + n, 0);
console.log(total); // 21
```

---

## Module 8 — Objects

### 8.1 Object Basics

```javascript
let person = {
  name: "Rahul",
  age: 25,
  city: "Delhi",
  "job title": "Developer",  // key with space — needs quotes
  isStudent: false
};

// Accessing
person.name           // "Rahul" — dot notation
person["job title"]   // bracket notation — required for special keys

// Dynamic key access
let key = "age";
person[key]           // 25
```

### 8.2 Object Methods

```javascript
let car = {
  brand: "Toyota",
  speed: 0,

  // Method (function inside an object)
  accelerate(amount) {
    this.speed += amount;         // 'this' refers to car
    console.log(`Speed: ${this.speed}`);
  },

  brake(amount) {
    this.speed = Math.max(0, this.speed - amount);
    console.log(`Speed: ${this.speed}`);
  }
};

car.accelerate(60); // Speed: 60
car.brake(20);      // Speed: 40
```

### 8.3 Built-in Object Methods

```javascript
let user = { name: "Rahul", age: 25, city: "Delhi" };

Object.keys(user)    // ["name", "age", "city"]
Object.values(user)  // ["Rahul", 25, "Delhi"]
Object.entries(user) // [["name","Rahul"], ["age",25], ["city","Delhi"]]

// Merge / copy objects (spread — most common way)
let defaults = { theme: "light", lang: "en" };
let userPrefs = { theme: "dark" };
let settings = { ...defaults, ...userPrefs };
// { theme: "dark", lang: "en" } — userPrefs overrides

// Check if property exists
"name" in user              // true
user.hasOwnProperty("age")  // true

// Delete a property
delete user.city;
```

### 8.4 Destructuring

```javascript
// Basic destructuring
let { name, age, city = "Unknown" } = user; // default value if undefined

// Rename while destructuring
let { name: fullName } = user;
console.log(fullName); // "Rahul"

// Nested destructuring
let student = {
  name: "Priya",
  address: { city: "Mumbai", zip: "400001" }
};
let { address: { city: studentCity } } = student;
console.log(studentCity); // "Mumbai"

// Function parameter destructuring
function display({ name, age = 0 }) {
  console.log(`${name}, ${age}`);
}
display({ name: "Rahul", age: 25 }); // "Rahul, 25"
```

### Practice Problems
1. Bank account with `deposit`, `withdraw`, `getBalance` methods
2. Merge two objects using spread and log all entries

```javascript
// Solution 1
let account = {
  owner: "Rahul",
  balance: 1000,

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited ₹${amount}. Balance: ₹${this.balance}`);
    }
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient funds!");
    } else {
      this.balance -= amount;
      console.log(`Withdrew ₹${amount}. Balance: ₹${this.balance}`);
    }
  },

  getBalance() {
    return `Balance: ₹${this.balance}`;
  }
};

account.deposit(500);           // ₹1500
account.withdraw(200);          // ₹1300
console.log(account.getBalance()); // ₹1300
```

---

## Module 9 — String Methods

```javascript
let str = "Hello, World!";

// Case
str.toUpperCase()    // "HELLO, WORLD!"
str.toLowerCase()    // "hello, world!"

// Trim whitespace
"  hello  ".trim()       // "hello"
"  hello  ".trimStart()  // "hello  "
"  hello  ".trimEnd()    // "  hello"

// Search
str.includes("World")    // true
str.startsWith("Hello")  // true
str.endsWith("!")        // true
str.indexOf("o")         // 4  (first occurrence)
str.lastIndexOf("o")     // 8  (last occurrence)

// Extract
str.slice(0, 5)          // "Hello"
str.slice(-6)            // "orld!"  (from end)
str.at(-1)               // "!"

// Replace
"Hello".replace("Hello", "Hi")   // "Hi"
"aabbcc".replaceAll("b", "x")    // "aaxxcc"

// Split & Join
"a,b,c".split(",")        // ["a", "b", "c"]
["a","b","c"].join("-")   // "a-b-c"

// Pad & Repeat
"5".padStart(3, "0")     // "005"   (useful for time: 09:05)
"Hi".padEnd(5, "!")      // "Hi!!!"
"Ha".repeat(3)           // "HaHaHa"

// Template Literals
let name = "Rahul";
`Hello, ${name}! 2+2=${2+2}` // "Hello, Rahul! 2+2=4"

// Multiline string
let html = `
  <div>
    <h1>${name}</h1>
  </div>
`;
```

---

## Module 10 — DOM Manipulation

### 10.1 Selecting Elements

```javascript
// Single element
document.getElementById("title")           // by ID (fastest)
document.querySelector(".btn")             // by CSS selector (first match)
document.querySelector("#hero h1")         // nested selector

// Multiple elements (returns NodeList)
document.querySelectorAll(".card")         // all matching elements
document.querySelectorAll("p")

// Older methods (avoid — use querySelector instead)
document.getElementsByClassName("card")    // HTMLCollection
document.getElementsByTagName("li")        // HTMLCollection
```

### 10.2 Reading and Modifying Elements

```javascript
let el = document.querySelector("#title");

// Get/set text
el.textContent         // reads plain text
el.textContent = "New Title";    // sets plain text (safe)
el.innerHTML = "<b>Bold</b>";    // sets HTML (careful with user input — XSS risk!)

// Attributes
el.setAttribute("class", "highlight");
el.getAttribute("id");
el.removeAttribute("class");

// Classes
el.classList.add("active");
el.classList.remove("active");
el.classList.toggle("dark");       // adds if absent, removes if present
el.classList.contains("active");   // true / false

// Inline styles
el.style.color = "red";
el.style.fontSize = "24px";
el.style.backgroundColor = "#333";
```

### 10.3 Creating and Removing Elements

```javascript
// Create
let card = document.createElement("div");
card.textContent = "New Card";
card.classList.add("card");

// Add to DOM
document.body.appendChild(card);     // at end of body
document.body.prepend(card);         // at start of body
el.insertAdjacentHTML("beforeend", "<p>New paragraph</p>");

// Remove
card.remove();                      // remove itself
parent.removeChild(child);          // remove a specific child
```

### 10.4 Events

```javascript
let btn = document.querySelector("#myBtn");

// addEventListener — preferred way
btn.addEventListener("click", function(event) {
  console.log("Clicked!", event.target);
});

// Event object
btn.addEventListener("click", (e) => {
  e.preventDefault();   // stop default behavior (form submit, link navigation)
  e.stopPropagation();  // stop event from bubbling up to parent
  console.log(e.target, e.type, e.clientX, e.clientY);
});

// Common events:
// Mouse: click, dblclick, mousedown, mouseup, mouseover, mouseout, mousemove
// Keyboard: keydown, keyup, keypress
// Form: change, input, submit, focus, blur
// Page: load, DOMContentLoaded, resize, scroll
```

### 10.5 Event Delegation — One Listener for Many Elements

```javascript
// Instead of adding listener to each <li>, add ONE to parent <ul>
document.querySelector("#todo-list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked item:", e.target.textContent);
    e.target.classList.toggle("done");
  }
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
  }
});
```

> ⭐ **Event delegation is powerful** — works even for elements added to DOM dynamically after the listener is set up.

### Practice Problems
1. Counter app with +, -, Reset buttons
2. Add/remove items from a to-do list

```html
<!-- Solution 1: Counter App -->
<h1 id="count">0</h1>
<button id="dec">-</button>
<button id="reset">Reset</button>
<button id="inc">+</button>

<script>
  let count = 0;
  const display = document.getElementById("count");

  document.getElementById("inc").addEventListener("click", () => {
    display.textContent = ++count;
  });
  document.getElementById("dec").addEventListener("click", () => {
    display.textContent = --count;
  });
  document.getElementById("reset").addEventListener("click", () => {
    count = 0;
    display.textContent = count;
  });
</script>
```

---

## Module 11 — Scope & Hoisting

### 11.1 Scope Types

```javascript
// 1. Global Scope — accessible everywhere
let globalVar = "I'm global";
function test() { console.log(globalVar); } // ✅ works

// 2. Function (Local) Scope — only inside the function
function myFunc() {
  let localVar = "I'm local";
}
// console.log(localVar); // ❌ ReferenceError

// 3. Block Scope — let/const stay inside {}
{
  let blockLet = "block scoped";
  var leaked    = "I leak!";
}
// console.log(blockLet); // ❌ Error
console.log(leaked);      // ✅ "I leak!" — var ignores blocks
```

### 11.2 Hoisting

```javascript
// Function DECLARATIONS are fully hoisted
sayHello(); // ✅ Works — called before definition
function sayHello() { console.log("Hello!"); }

// var is hoisted but set to undefined
console.log(x); // undefined — not an error
var x = 5;
console.log(x); // 5

// let and const — hoisted but NOT initialized (Temporal Dead Zone)
// console.log(y); // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 10;

// Function EXPRESSIONS are NOT hoisted
// greet(); // ❌ TypeError: greet is not a function
var greet = function() { console.log("Hi!"); };
```

> 💡 **Temporal Dead Zone (TDZ):** The period between when `let`/`const` is hoisted and when it's initialized. Accessing it in this zone throws a ReferenceError.

---

## Module 12 — Closures

### What is a Closure?

> A closure is a function that **remembers the variables from its outer scope** even after the outer function has finished executing.

```javascript
function outer() {
  let count = 0; // this is "closed over" by inner

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer(); // outer() finishes, but count is preserved!
counter(); // 1
counter(); // 2
counter(); // 3
```

### Real-World Use Cases

```javascript
// 1. Private variables
function createCounter(start = 0) {
  let count = start; // private — not accessible from outside

  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount:  () => count,
    reset:     () => { count = start; }
  };
}

const counter = createCounter(10);
counter.increment(); // 11
counter.increment(); // 12
counter.getCount();  // 12
// counter.count    // undefined — it's PRIVATE

// 2. Function factory
function multiplier(factor) {
  return (number) => number * factor; // 'factor' is closed over
}

const double   = multiplier(2);
const triple   = multiplier(3);
double(5);  // 10
triple(5);  // 15

// 3. Memoization — cache expensive results
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key] !== undefined) {
      console.log("From cache!");
      return cache[key];
    }
    cache[key] = fn(...args);
    return cache[key];
  };
}

const slowSquare = n => n * n;
const fastSquare = memoize(slowSquare);
fastSquare(5); // 25 — computed
fastSquare(5); // 25 — from cache!
```

### Practice Problems

```javascript
// 1. makeAdder(x) — returns a function that adds x
function makeAdder(x) {
  return y => x + y;
}
const add5  = makeAdder(5);
const add10 = makeAdder(10);
add5(3);   // 8
add10(3);  // 13

// 2. Private score tracker
function createScoreTracker(playerName) {
  let score   = 0;
  let history = [];

  return {
    addPoints(pts)    { score += pts; history.push(`+${pts}`); return score; },
    deductPoints(pts) { score = Math.max(0, score - pts); history.push(`-${pts}`); return score; },
    getScore:    () => score,
    getHistory:  () => [...history] // return copy, not original
  };
}

const player = createScoreTracker("Rahul");
player.addPoints(10);    // 10
player.addPoints(20);    // 30
player.deductPoints(5);  // 25
player.getHistory();     // ["+10", "+20", "-5"]
```

---

## Module 13 — Higher Order Functions

### What is a Higher Order Function?

A function that either **takes a function as an argument** OR **returns a function**.

```javascript
// Takes a function as argument (callback)
function applyOperation(a, b, operation) {
  return operation(a, b);
}

applyOperation(5, 3, (a, b) => a + b); // 8
applyOperation(5, 3, (a, b) => a * b); // 15

// Returns a function
function withLogging(fn) {
  return function(...args) {
    console.log(`Calling ${fn.name} with`, args);
    const result = fn(...args);
    console.log("Result:", result);
    return result;
  };
}

const loggedAdd = withLogging((a, b) => a + b);
loggedAdd(3, 4);
// "Calling with [3, 4]"
// "Result: 7"
```

### Function Composition

```javascript
// pipe — left to right (most readable)
const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

const double  = x => x * 2;
const addOne  = x => x + 1;
const square  = x => x * x;

const transform = pipe(double, addOne, square);
transform(3); // ((3*2)+1)^2 = 49
```

---

## Module 14 — Prototype & OOP

### 14.1 ES6 Classes ⭐

```javascript
class Animal {
  constructor(name, sound) {
    this.name  = name;
    this.sound = sound;
  }

  // Instance method
  speak() {
    return `${this.name} says ${this.sound}!`;
  }

  // Static method — called on CLASS, not instance
  static create(name, sound) {
    return new Animal(name, sound);
  }

  // Getter — accessed like a property
  get info() {
    return `${this.name} (${this.sound})`;
  }
}

// Inheritance
class Dog extends Animal {
  constructor(name) {
    super(name, "Woof"); // call parent constructor first
    this.tricks = [];
  }

  learn(trick) {
    this.tricks.push(trick);
    return `${this.name} learned ${trick}!`;
  }

  // Override parent method
  speak() {
    return `${super.speak()} 🐕`; // call parent method with super
  }
}

const dog = new Dog("Bruno");
dog.speak();        // "Bruno says Woof! 🐕"
dog.learn("sit");   // "Bruno learned sit!"
dog.info;           // "Bruno (Woof)"

dog instanceof Dog;    // true
dog instanceof Animal; // true — inheritance chain
```

### 14.2 Prototype Chain (How it works under the hood)

```javascript
// Classes are syntactic sugar over prototypes
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function() {
  return `Hi, I'm ${this.name}`;
};

const p = new Person("Rahul");
p.greet(); // "Hi, I'm Rahul"

// When you access p.greet:
// 1. JS checks p object → not found
// 2. JS checks Person.prototype → found! ✅
// This chain continues up to Object.prototype → null
```

---

## Module 15 — Asynchronous JavaScript

### 15.1 Why Async?

JavaScript is **single-threaded** — it can only do one thing at a time. Async lets it start a task (like fetching data) and continue without waiting.

### 15.2 Callbacks — The Old Way

```javascript
// Problem: Callback Hell / Pyramid of Doom
getData(function(data) {
  getUser(data.userId, function(user) {
    getOrders(user.id, function(orders) {
      console.log(orders); // 3 levels deep — hard to read and maintain
    });
  });
});
```

### 15.3 Promises

```javascript
// Creating a Promise
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: "Rahul" });
      else reject(new Error("Invalid ID"));
    }, 1000);
  });
}

// Using a Promise
fetchUser(1)
  .then(user => {
    console.log("User:", user);
    return fetchUser(2); // chain
  })
  .then(user2 => console.log("User 2:", user2))
  .catch(err  => console.error("Error:", err.message))
  .finally(()  => console.log("Done!"));

// Promise combinators
Promise.all([fetchUser(1), fetchUser(2)])          // wait for ALL — fails if any fails
  .then(users => console.log(users));

Promise.allSettled([fetchUser(1), fetchUser(-1)])  // wait for ALL — never fails
  .then(results => results.forEach(r => console.log(r.status)));

Promise.race([fetchUser(1), fetchUser(2)])         // first to resolve/reject wins
  .then(first => console.log("First:", first));

Promise.any([fetchUser(-1), fetchUser(2)])         // first to RESOLVE
  .then(first => console.log("First resolved:", first));
```

### 15.4 Async / Await ⭐ — The Modern Way

```javascript
async function getUser(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const user = await response.json();
    return user;
  } catch (error) {
    console.error("Failed:", error.message);
    throw error; // re-throw if caller needs to handle it
  }
}

// Parallel requests — much faster than sequential
async function getMultipleUsers() {
  const [user1, user2] = await Promise.all([getUser(1), getUser(2)]);
  console.log(user1.name, user2.name);
}

getMultipleUsers();
```

### 15.5 Fetch API

```javascript
// GET
async function getPosts() {
  const res  = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return data;
}

// POST
async function createPost(title, body) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId: 1 })
  });
  return await res.json();
}

// PUT (update)
async function updatePost(id, data) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
}

// DELETE
async function deletePost(id) {
  await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { method: "DELETE" });
  console.log(`Post ${id} deleted`);
}
```

### Practice Problems

```javascript
// 1. Promise that resolves after 2 seconds
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function simulate() {
  console.log("Loading...");
  await delay(2000);
  return { status: "success", data: [1, 2, 3] };
}
simulate().then(console.log);

// 2. Fetch and display first 5 post titles
async function showPosts() {
  try {
    const res   = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    posts.slice(0, 5).forEach(p => console.log(p.title));
  } catch (err) {
    console.error("Error:", err);
  }
}
showPosts();
```

---

## Module 16 — Error Handling

```javascript
// try / catch / finally
try {
  let result = JSON.parse("invalid json"); // throws SyntaxError
} catch (error) {
  console.error(error.name);    // "SyntaxError"
  console.error(error.message); // "Unexpected token..."
  console.error(error.stack);   // full stack trace
} finally {
  console.log("Always runs"); // cleanup, close connections, etc.
}

// Built-in error types
new Error("Generic error")
new TypeError("Wrong type")
new RangeError("Out of range")
new ReferenceError("Undefined variable")
new SyntaxError("Invalid syntax")

// Custom Error Classes
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name  = "ValidationError";
    this.field = field;
  }
}

class NetworkError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name       = "NetworkError";
    this.statusCode = statusCode;
  }
}

// Using custom errors
function validateAge(age) {
  if (typeof age !== "number") throw new TypeError("Age must be a number");
  if (age < 0 || age > 150)   throw new RangeError("Age must be 0–150");
  return true;
}

try {
  validateAge("twenty");
} catch (err) {
  if (err instanceof TypeError)  console.log("Type error:",  err.message);
  if (err instanceof RangeError) console.log("Range error:", err.message);
}
```

---

## Module 17 — ES6+ Modern Features

### 17.1 Destructuring

```javascript
// Array destructuring
const [a, b, , d] = [1, 2, 3, 4];          // skip 3rd element
const [first, ...rest] = [1, 2, 3, 4];     // rest = [2, 3, 4]

// Object destructuring with defaults and renaming
const { name, age, role = "user" } = profile;       // default value
const { name: userName } = profile;                  // rename

// Nested
const { address: { city } } = user;

// In function params
function display({ name, age = 0 }) {
  console.log(`${name}, ${age}`);
}
```

### 17.2 Spread and Rest

```javascript
// Spread in arrays
const combined = [...arr1, ...arr2];       // merge
const copy      = [...arr1];               // clone

// Spread in objects
const merged = { ...obj1, ...obj2 };       // obj2 overrides obj1

// Rest in functions
function sum(first, ...others) {
  return first + others.reduce((a, b) => a + b, 0);
}
```

### 17.3 Optional Chaining and Nullish Coalescing

```javascript
// Optional chaining ?. — safe access (returns undefined instead of error)
user?.profile?.name    // undefined if profile or user is null/undefined
user?.getName?.()      // safe method call
arr?.[0]              // safe index access

// Nullish coalescing ?? — fallback only for null/undefined
const port  = process.env.PORT ?? 3000;
const theme = user.theme ?? "light";
```

### 17.4 ES Modules

```javascript
// math.js — named exports
export const PI = 3.14159;
export function add(a, b) { return a + b; }

// user.js — default export (one per file)
export default class User {
  constructor(name) { this.name = name; }
}

// app.js — importing
import User         from "./user.js";        // default import
import { PI, add }  from "./math.js";         // named imports
import { add as sum } from "./math.js";       // rename on import
import * as math    from "./math.js";         // import everything
```

### 17.5 Map and Set

```javascript
// Map — key-value pairs, any type as key
const map = new Map();
map.set("name", "Rahul");
map.set(1, "one");
map.set(true, "yes");
map.get("name");  // "Rahul"
map.has(1);       // true
map.size;         // 3
map.delete("name");

// Iterating a Map
for (let [key, val] of map) console.log(key, val);

// Set — unique values only
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log([...set]); // [1, 2, 3]
set.add(4);
set.delete(1);
set.has(2);            // true
set.size;              // 3

// Practical: Remove duplicates from array
const unique = [...new Set([1, 2, 2, 3, 3])]; // [1, 2, 3]
```

---

## Module 18 — Browser APIs & Storage

### 18.1 LocalStorage and SessionStorage

```javascript
// localStorage — persists after browser close
localStorage.setItem("user", JSON.stringify({ name: "Rahul", age: 25 }));
const user = JSON.parse(localStorage.getItem("user"));
localStorage.removeItem("user");
localStorage.clear();

// sessionStorage — clears when the TAB closes
sessionStorage.setItem("token", "abc123");
const token = sessionStorage.getItem("token");

// Safe get with fallback
function getFromStorage(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}
```

### 18.2 setTimeout and setInterval

```javascript
// setTimeout — run ONCE after delay
const timer = setTimeout(() => {
  console.log("After 2 seconds");
}, 2000);
clearTimeout(timer); // cancel it

// setInterval — run REPEATEDLY every X ms
const interval = setInterval(() => {
  console.log("Every 1 second");
}, 1000);
clearInterval(interval); // stop it

// Countdown timer example
let seconds = 10;
const countdown = setInterval(() => {
  console.log(seconds--);
  if (seconds < 0) {
    clearInterval(countdown);
    console.log("Time's up!");
  }
}, 1000);
```

### 18.3 Other Useful APIs

```javascript
// Clipboard API
navigator.clipboard.writeText("Copied!");
navigator.clipboard.readText().then(text => console.log(text));

// URL API
const url = new URL("https://example.com/search?q=js&page=2");
url.hostname                      // "example.com"
url.pathname                      // "/search"
url.searchParams.get("q")         // "js"
url.searchParams.get("page")      // "2"

// Intersection Observer — lazy loading, scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // stop observing once visible
    }
  });
}, { threshold: 0.1 }); // trigger when 10% visible

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
```

---

## Module 19 — JavaScript Design Patterns

### 19.1 Module Pattern — Private State

```javascript
const ShoppingCart = (() => {
  let items = []; // private

  return {
    addItem(item)    { items.push(item); },
    removeItem(id)   { items = items.filter(i => i.id !== id); },
    getItems()       { return [...items]; }, // return copy
    total()          { return items.reduce((sum, i) => sum + i.price, 0); }
  };
})();

ShoppingCart.addItem({ id: 1, name: "Book", price: 299 });
ShoppingCart.total(); // 299
```

### 19.2 Observer Pattern — Event System

```javascript
class EventEmitter {
  constructor() { this.events = {}; }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
    return this;
  }

  off(event, listener) {
    this.events[event] = this.events[event]?.filter(l => l !== listener);
    return this;
  }

  emit(event, ...args) {
    this.events[event]?.forEach(listener => listener(...args));
    return this;
  }
}

const emitter = new EventEmitter();
emitter.on("login", user => console.log(`${user} logged in`));
emitter.emit("login", "Rahul"); // "Rahul logged in"
```

### 19.3 Factory Pattern

```javascript
function createUser(type) {
  const base = { createdAt: new Date() };
  const roles = {
    admin:  { ...base, role: "admin",  permissions: ["read", "write", "delete"] },
    editor: { ...base, role: "editor", permissions: ["read", "write"] },
    viewer: { ...base, role: "viewer", permissions: ["read"] }
  };
  return roles[type] || roles.viewer;
}

const admin  = createUser("admin");
const editor = createUser("editor");
```

### 19.4 Singleton Pattern

```javascript
class Config {
  static instance = null;

  constructor() {
    if (Config.instance) return Config.instance;
    this.settings = {};
    Config.instance = this;
  }

  set(key, value) { this.settings[key] = value; }
  get(key)        { return this.settings[key]; }
}

const config1 = new Config();
const config2 = new Config();
config1 === config2; // true — same instance!
```

---

## Module 20 — Capstone Projects

| # | Project | Key Concepts | Difficulty |
|---|---------|-------------|------------|
| 1 | To-Do App | DOM, Events, LocalStorage, CRUD | 🟢 |
| 2 | Calculator | DOM, Logic, Edge cases | 🟢 |
| 3 | Quiz App | Arrays, Objects, DOM, Timers | 🟡 |
| 4 | Weather App | Fetch, Async/Await, Geolocation API | 🟡 |
| 5 | Expense Tracker | LocalStorage, filter/reduce, Charts | 🟡 |
| 6 | GitHub Profile Finder | Fetch API, DOM, Error Handling | 🟡 |
| 7 | Infinite Scroll Blog | Intersection Observer, Pagination | 🔴 |
| 8 | Drag & Drop Kanban | Drag API, LocalStorage, OOP | 🔴 |
| 9 | Real-Time Chat UI | EventEmitter, Observer Pattern | 🔴 |
| 10 | Mini State Manager | Closures, DOM diffing, Events | 🔴 |

---

### Project 1 — To-Do App (Complete Solution)

```javascript
class TodoApp {
  constructor() {
    this.todos  = JSON.parse(localStorage.getItem("todos")) || [];
    this.filter = "all";
    this.init();
  }

  init() {
    this.form      = document.getElementById("todo-form");
    this.input     = document.getElementById("todo-input");
    this.list      = document.getElementById("todo-list");
    this.filterBtns = document.querySelectorAll("[data-filter]");

    this.form.addEventListener("submit", e => {
      e.preventDefault();
      this.addTodo(this.input.value.trim());
      this.input.value = "";
    });

    this.filterBtns.forEach(btn =>
      btn.addEventListener("click", () => this.setFilter(btn.dataset.filter))
    );

    this.render();
  }

  addTodo(text) {
    if (!text) return;
    this.todos.push({ id: Date.now(), text, done: false });
    this.save();
    this.render();
  }

  toggleTodo(id) {
    this.todos = this.todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    this.save();
    this.render();
  }

  deleteTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save();
    this.render();
  }

  setFilter(filter) { this.filter = filter; this.render(); }

  getFiltered() {
    switch (this.filter) {
      case "active": return this.todos.filter(t => !t.done);
      case "done":   return this.todos.filter(t => t.done);
      default:       return this.todos;
    }
  }

  save() { localStorage.setItem("todos", JSON.stringify(this.todos)); }

  render() {
    this.list.innerHTML = this.getFiltered().map(todo => `
      <li class="${todo.done ? "done" : ""}">
        <input type="checkbox" ${todo.done ? "checked" : ""}
               onchange="app.toggleTodo(${todo.id})">
        <span>${todo.text}</span>
        <button onclick="app.deleteTodo(${todo.id})">🗑</button>
      </li>
    `).join("");
  }
}

const app = new TodoApp();
```

---

## 📅 Learning Roadmap

```
Week 1–2  → Modules 1–5   (Basics: Variables, Operators, Control Flow, Loops)
Week 3–4  → Modules 6–8   (Functions, Arrays, Objects)
Week 5–6  → Modules 9–10  (String Methods + DOM)
Week 7    → Modules 11–13 (Scope, Closures, Higher Order Functions)
Week 8–9  → Modules 14–16 (OOP, Async JS, Error Handling)
Week 10   → Modules 17–19 (ES6+, Browser APIs, Design Patterns)
Week 11–12 → Module 20   (Capstone Projects — build all 10)
```

---

## 📚 Resources

| Resource | What It's Good For |
|----------|-------------------|
| [MDN Web Docs](https://developer.mozilla.org) | Official reference — most reliable |
| [javascript.info](https://javascript.info) | Best tutorial site — clear examples |
| [freeCodeCamp](https://freecodecamp.org) | Free structured practice |
| [LeetCode (Easy)](https://leetcode.com) | DSA problem practice |
| [Eloquent JavaScript](https://eloquentjavascript.net) | Free book — in-depth concepts |

---

## ⚡ Quick Reference Cheat Sheet

```javascript
// ── VARIABLES ──────────────────────────────
const x = 5;       // constant — prefer this
let y = 10;        // reassignable
// var             // avoid!

// ── ARROW FUNCTIONS ─────────────────────────
const fn  = x => x * 2;                    // single param, implicit return
const fn2 = (a, b) => a + b;               // multiple params
const fn3 = () => ({ key: "value" });       // returning object

// ── DESTRUCTURING ────────────────────────────
const { a, b } = obj;
const [x, y]   = arr;
const { a: renamed, b = "default" } = obj;

// ── SPREAD / REST ────────────────────────────
const newArr = [...arr, 4, 5];
const newObj = { ...obj, key: "val" };
function fn(...args) {}  // rest

// ── ARRAY METHODS ────────────────────────────
arr.map(fn)                // transform → new array
arr.filter(fn)             // keep matching → new array
arr.reduce(fn, initial)    // accumulate → single value
arr.find(fn)               // first match
arr.some(fn)               // any match?
arr.every(fn)              // all match?
arr.flat()                 // flatten
arr.sort((a, b) => a - b) // sort numbers ascending

// ── ASYNC ────────────────────────────────────
const data = await fetch(url).then(r => r.json());
try { await asyncFn(); } catch(e) { console.error(e); }
Promise.all([p1, p2, p3]);

// ── CLASSES ──────────────────────────────────
class Child extends Parent {
  constructor() { super(); }
  method() { return super.method(); }
}

// ── MODULES ──────────────────────────────────
export default MyClass;
export { fn1, fn2 };
import MyClass from './file';
import { fn1 } from './file';

// ── OPTIONAL CHAINING / NULLISH ──────────────
obj?.prop?.nested    // safe access
val ?? "default"     // fallback for null/undefined only

// ── USEFUL PATTERNS ──────────────────────────
const unique  = [...new Set(arr)];              // remove duplicates
const copy    = JSON.parse(JSON.stringify(obj)); // deep clone
const isEmpty = obj => Object.keys(obj).length === 0;
const sleep   = ms => new Promise(r => setTimeout(r, ms));
```

---

*📌 Last Updated: June 2026 | Web Development Workshop*  
*🎯 Total Modules: 20 | Practice Problems: 50+ | Projects: 10*