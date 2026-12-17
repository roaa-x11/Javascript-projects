//1-Task: Create two variables named myAge and myFriendAge and assign your own age and your friend's age to them, respectively. Print both variables to the console.


let myAge = 23; //myAge 

let myFriendAge = 25; //myFriendAge

console.log(myAge); //console output

console.log(myFriendAge); //console output

//

//2-Task: Declare a variable named city, but do not assign a value to it; then assign the name of your favorite city. Print the variable before and after assigning a value.

let city; //city variable defined without value

console.log(city); //console output (undefined)

city= "Istanbul"; //favoriteCity variable

console.log(city); //console output

//3-Task: Declare a variable using var, let, and const. Try to reassign a value to each one and note the behavior.



let name = "roaa";//let variable

console.log(name); // output roaa

name = "rula"; //let variable reassigned 

console.log(name); // output rula new value

const number = 110; //const variable

console.log(number); // output 110 

//number = 120; // javascript.js:29 Uncaught TypeError: Assignment to constant variable.   at javascript.js:29:8

//console.log(number); //const variable reassigned (this will throw an error)

var z = 580; //var variables

console.log(z); //output 580

z = 600; //var variable reassigned

console.log(z); // output 600 new value

//4-Task: Calculate the area of a rectangle with a width of 5 and a height of 8 using arithmetic operators. Save the result in a variable and print it.

let width = 5; //width variable

let height = 8; //height variable

let RectangleArea = width * height; //RectangleArea variable calculated using arithmetic operator

console.log(RectangleArea); //output 40

//5-Task: Use the increment operator to increase a variable counter by 1 and print the result.

let counter = 1; //counter variable

console.log(counter);//output -->  1

counter++; // +1 counter

console.log(counter); //output --> 2

//6-Task: Create a template literal containing a variable name and a greeting message.

const job = "web developer"; //job variable

const firstName = "roaa"; //firstName variable

const message =  `Hello my name is ${firstName}, I'm a ${job} !`; //message variable using template literal

console.log(message); //output --> Hello, my name is roaa this is my first task in javascript

// 7-Task: Concatenate two strings using the + operator and a template literal.



const hobby = "Read Books"; //hobby variable

const favDrink = "Coffee"; //favDrink variable

const myMessage = "My best time" + ' is when i ' + hobby + ' & ' +'drink '+ favDrink +'!'; //myMessage variable using + operator to concatenate two strings

console.log(myMessage); //output --> I am a web developer! I love coding

//8-Task: Write an if/else statement that logs a message depending on whether the isMember variable is true or false.

let isMember = true; //isMember variable

if(isMember == true){ //if statement to check if isMember is true

    console.log("He is a member"); //output if isMember is true

}

else{

console.log("He is not a member"); //output if isMember is false

}

//9-Task: Write a function that logs a different message depending on whether the given value is true or false.

let color = "red"; //color variable

if(color == "red"){ //if statement to check if color is red

    console.log("The color is red"); //output if color is red

}

else{

    console.log("The color is not red"); //output if color is not red

}

//10-Task: Compare two variables using the == and === operators and save the results. Explain the difference between them in comments.

let  month = 5; //month variable

let day = "5"; //day variable

console.log(month == day); //output true because == operator only checks for value equality

console.log(month === day); //output false because === operator checks for both value and type equality

