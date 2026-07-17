// // // data type
// // // es5 and es6 concept
// // // conditional statements
// // // looping
// // // array
// // // objects
// // // ans soon

// // // 1. variable - let var, const

// // let number = "unnati khare";
// // number = 10;

// // //  let = cant be re declare but can be reinitialized , block scope
// // //  var = either redeclare or reinitialized, functional scope
// // //  const = neither redeclare nor reinitialized, block scope

// // // 2.  data types=> integer, symbol, string, boolean, float,  bigInt

// // // 3. tpye conversion
// //     // var num1 = 10;
// //     // var num2 = "20";
// //     // var add = num1 + parseInt(num2);
// //     // // console.log(typeof num2)

// //     // console.log(typeof parseInt(num2));
// //     // console.log(add);

// // // 4. arithemetic logics

// //     // let a = 2;
// //     // let b =3;
// //     // console.log("add", a+b) //add
// //     // console.log( "subtraction",a-b) //subtraction
// //     // console.log("multiplication", a*b)
// //     // console.log("division", a/b)
// //     // console.log("modulus", a%b) // reminder
// //     // console.log(a**b) //exponetial
   
// // // 5. increment and decrement => pre and post

// //     // let x = 9;
// //     // console.log(x++) //postincrement
// //     // console.log(x)
    
// //     // console.log(++x) //pre increment

// //     // console.log(x--) //pos decrement
// //     // console.log(x)
    
// //     // console.log(--x) //pre drecrement
// // //


// // //6. comparison

// //     // a. normal comparision => value
// //     // b. strict comparision=> value as well as the type

// //     console.log("5" == 5) // true
// //     console.log("5" === 5) // false

// //     console.log("5" != 5) //false
// //     console.log("5" !== 5) // true






// // let marks = 80;

// // if (marks >= 90) {
// //   console.log("Grade: A+");
// // } else if(marks >=33) {
// //   console.log("Grade: pass");
// // }
// // else {
// //     console.log("Grade : fail")
// // }

// //shorthand

// // syntax => condition ? true : false

// // console.log(marks >= 90 ? "grade:A+" : (marks>=33 )? "grade: pass" : "Grade: Fail")


// let day = "Monday";

// switch (day) {
//   case "Monday":
//     console.log("monday");
//     break;
//   case "Tuesday":
//     console.log("tuesday");
//     break;
//   case "Wednesday":
//     console.log("wednesday");
//     break;
//   case "Thursday":
//     console.log("thursday");
//     break;
//   case "Friday":
//     console.log("Friday");
//     break; // ← ALWAYS add break or it falls through to next case
//   case "Saturday":
//     console.log("Saturday");
//     break;
//   case "Sunday":
//     console.log("funday");
//     break;
//   default:
//     console.log("Invalid day");
// }

// for (let i = 1; i <= 3; i++) {
//   for (let j = 1; j <= 4; j++) {
//     console.log(`${2} x ${j} = ${2 * j}`);
//   }
// }



let fruits = ["Apple", "Banana", "Mango", 1, true, 0.009]; // arrays is the collection of either the similar or the different data type in javascript 

// array first value index is 0 and last value index is length -1



// // for , while 

// for(let i=0; i < fruits.length; i++ ){
//     console.log(fruits[i])
   
// }

//  console.log(fruits.length)

// let i = 0
//  while( i < fruits.length){
//     console.log( " fruits array value ",fruits[i])
// i++;
//  }


// let person = { name: "Rahul", age: 25, city: "Delhi" };


// console.log("before update ",person)

// person.address = "bhopal"



// console.log("after update ",person)




 function greet(){
    console.log("hello")
} // regular function

greet()


//arrow function 
const greet = () =>{
    console.log("hello")
}

greet()


// with parameters

function add (a, b){
    console.log("sum the values", a+b)
}

add(2, 3)

const add =  (a, b) => {
    console.log("sum the values", a+b)
}
