function test() {
  var x = 10;
  if (true) {
    var x = 20;
    console.log(x);  //20
  }
  console.log(x);  //20
}
test();


function example() {
  let y = 5;
  if (true) {
    let y = 10;
    console.log(y); //10 
  }
  console.log(y); //5
}
example();


function run() {
  if (true) {
    var a = 100;
    let b = 200;
    const c = 300;
  }
  console.log(a);  //100
  console.log(typeof b);  //undefined
}
run();


var x = 1;
function outer() {
  console.log(x);  //undefined
  var x = 2;
}
outer();


let x = 10;
{
  let x = 20;
  {
    let x = 30;
    console.log(x);  //30
  }
  console.log(x);  //20
}
console.log(x);  //10


{
  var a = 1;
  let b = 2;
  const c = 3;
}
console.log(a);  //1
console.log(typeof b); //undefined
console.log(typeof c);  //undefined


for (var i = 0; i < 3; i++) {}
console.log(i);  //3


for (let j = 0; j < 3; j++) {}
console.log(typeof j);  //undefined


function demo() {
  console.log(a); //undefined
  var a = 50;
  console.log(a);  //50
}
demo();


function blockTest() {
  const value = 5;
  if (true) {
    const value = 10;
    console.log(value);  //10
  }
  console.log(value);  //5
}
blockTest();


function testScope() {
  if (true) {
    var x = "var inside";
    let y = "let inside";
  }
  console.log(x);  //var inside
  console.log(typeof y);  //undefined
}
testScope();

// ----------------------------------------------------

// Write a program that checks a student's marks and prints:
// "Grade A" if marks > 80
// "Grade B" if marks between 60–80
// "Grade C" if marks between 40–60
// "Fail" otherwise


marks =+ prompt("enter your marks")
if (marks >= 80){
    console.log("Grade A")
}
else if (marks >= 60 && marks < 80 ){
    console.log("Grade B")
}
else if (marks >= 40 && marks < 60){
    console.log("Grade C")
}
else{
    console.log("Fail")
}


// Use a switch case to print the day name when given a number (1–7).
switch (prompt("enter number")){
    case '1':
        console.log("sunday")
        break;
    case '2':
        console.log("monday")
        break;
    case '3':
        console.log("Tuesday")
        break;
    case '4':
        console.log("Wednesday")
        break;
    case '5':
        console.log("Thursday")
        break;
    case '6':
        console.log("Friday")
        break;
    case '7':
        console.log("Saturday")
        break;
    default:
        console.log("enter valid number")
    
}

// Create a simple calculator using switch case (add, sub, mul, div).
// a = prompt("enter a value")
// b = prompt("enter b value")

switch (prompt("enter operator")){
    case '+':
        console.log(a +  b)
        break;
    case '-':
        console.log(a - b)
        break;
    case '*':
        console.log(a * b)
        break;
    case '/':
        if (a > b){
            console.log(a / b)
        }
        else{
            console.log("division by zero")
        }
        break;    
}

// Using if...else if, check a person’s age group:
// below 13 → "Child"
// 13–19 → "Teen"
// 20–59 → "Adult"
// 60+ → "Senior"

age = prompt("enter age")
if (age > 13){
    console.log("child")
}
else if(age >= 19){
    console.log("Teen")
}
else if(age < 60){
    console.log("Adult")
}
else{
    console.log("senior")
}

// Use switch to print a message for traffic light colors (red → stop, yellow → wait, green → go).
color =String(prompt('enter color'))
switch ("color"){
    case 'red':
        console.log("stop")
        break;
    case 'yellow':
        console.log("wait")
    case 'green':
        console.log("go")
}





// -------------------------------------------------


let a = 0;
if (a) console.log("Truthy");
else console.log("Falsy");  //falsy


let value = null ?? "default";
console.log(value);  //default


let x;
let y = x ?? 10;
console.log(y);  //10


let name = "";
console.log("" || "Guest");  //Guest
console.log("" ?? "Guest");   //  


let n = NaN;
if (n) console.log("True");
else console.log("False");   //False


let choice = 2;
switch (choice) {
  case 1:
    console.log("One");
  case 2:
    console.log("Two");  //Two
  case 3:
    console.log("Three");  //Three
    break;
  default:
    console.log("Other");
}


let userInput = undefined;
let result = userInput ?? "No Value";
console.log(result); //No value


let num = "5";
if (num == 5) console.log("== works");   //== works
if (num === 5) console.log("=== works");


let test = 0 || "fallback";
let check = 0 ?? "fallback";
console.log(test, check);  //fallback 0


let score = null;
if (score ?? 0 > 50) console.log("Passed");
else console.log("Failed"); //Failed









