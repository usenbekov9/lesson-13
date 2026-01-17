// // HOISTING - JavaScript behavior where variable and function declarations
// // are moved to the top of their scope before code execution

// // 1. FUNCTION HOISTING - Functions are fully hoisted
// console.log("--- Function Hoisting ---");
// sayHi(); // Works! Function is hoisted

// function sayHi() {
//   console.log("Hi!");
// }

// // 2. VAR HOISTING - Variables are hoisted but initialized as 'undefined'
// console.log("--- Var Hoisting ---");
// console.log(x); // undefined (not an error!)
// var x = 5;
// console.log(x); // 5

// // Above code is interpreted as:
// // var x;
// // console.log(x); // undefined
// // x = 5;
// // console.log(x);

// // 3. LET & CONST - NOT hoisted (Temporal Dead Zone)
// console.log("--- Let & Const (Temporal Dead Zone) ---");
// try {
//   console.log(y); // ReferenceError!
// } catch(e) {
//   console.log("Error:", e.message);
// }
// let y = 10;

// // 4. FUNCTION EXPRESSION - NOT hoisted
// console.log("--- Function Expression Not Hoisted ---");
// try {
//   greet(); // TypeError: greet is not a function
// } catch(e) {
//   console.log("Error:", e.message);
// }
// var greet = function() {
//   console.log("Hello!");
// };

// // 5. HOISTING WITH SCOPE
// console.log("--- Hoisting with Function Scope ---");
// function test() {
//   console.log(z); // undefined (hoisted within function scope)
//   var z = 100;
// }
// test();

// // Key Takeaway:
// // - Use 'let' and 'const' to avoid hoisting confusion
// // - Declare variables at the top of their scope
// // - Arrow functions behave like function expressions (not hoisted) 




// // Scope - область видимости
// // Global scope - глобальная область видимости
// var a = 10
// var a = 40

// if(true) {
//   // local variable
//   var a = 30
// }
// console.log(a);


// function printB(){
//   // Local scope - локальная область видимости
//   var a = 20
//   console.log(a);
// }
// printB()

// // console.log(x); // Can not access 'x' before initialization
// console.log(x); // undefined

// Hoisting var  x = 5 // let const
// console.log(x); // 5

// 1 function declaration Hoisting
// 2 function expression
// 3 arrow function
// const sum = function (a, b) {
//   console.log(a + b);
// }
// sum (30, 40)

// Closure - замыкание
// замыкание - это функция вместе с лексическим окружением, в котором она была объявлена
// Лексическое окружение - это совокупность всех переменных, доступных функции в момент её создания


function makeCounter() {
    let count = 0;
    return () => {
    //    console.log("fn ");
         console.log(count++);
        
    };
}
const counter = makeCounter();
counter();
counter();
const counter2 = makeCounter();
counter2();
counter2(); 

// console.log(this);

const azamat = {
    name: "Azamat",
    info: function() {
        console.log(this);
        console.log(`My name is ${this.name}`);
    }
}
azamat.info();

Promise.resolve(10).then(number => {
    console.log( number);  
    return number * 2;
})
.then(number => {
    console.log(number);
})


// function outer() {
//   var a = 10;
//     function inner() {
//         console.log(a);
//     }
//     return inner;
// }

// var closureFunc = outer();
// closureFunc(); // 10
// // inner функция замкнута на переменную a из outer функции
// // Замыкания позволяют создавать приватные переменные и методы
// function counter() {
//   var count = 0; // приватная переменная
//     return function() {
//         count++;
//         console.log(count);
//     }
// }
// var increment = counter();
// increment();
// increment();
// increment();
// // count недоступна из глобальной области видимости
// // console.log(count); // Error


fetch("https://devkg.com/api/pages/jobs?page=2")
  .then(response => response.json())
  .then(jobs => {
    console.log(jobs.result.list);
    for (const job of jobs.result.list) {
      console.log(job.position);
      document.write(`<h4>${job.position}</h4> ` + "<br>")
      document.write(`<h4>${job.city == "Bishkek" ? "БИШКЕК" : job.city}</h4> ` + "<br>")
    }
  })
// getJobs()
// async function getJobs() {
//   const res = await fetch("https://devkg.com/api/pages/jobs?page=2")
//   const jobs = await res.json()

//   for (const job of jobs.result.list) {
//     console.log(job.position);
//     document.write(`<h4>${job.position}</h4> ` + "<br>")
//     document.write(`<h4>${job.city == "Bishkek" ? "БИШКЕК" : job.city}</h4> ` + "<br>")
//   }
// }