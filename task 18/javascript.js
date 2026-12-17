//11-Task: Write an expression using Boolean operators that evaluates to true only if two variables are both true.

const isRoaa = true;
const isDeveloper = true;

console.log(isRoaa && isDeveloper);

//12-Task: Prompt the user for their age and log a message based on whether they are a minor or an adult.

const age = Number(prompt("enter your age please"));
if (age >= 18) {
  console.log("you are adult");
} else {
  console.log("you are minor yet!");
}

//13-Task: Use the logical OR operator to provide a default value if a variable is falsy.

const DefaultYear = "";
const Year = DefaultYear || 2026;
console.log(Year);

//14-Task: Write a switch statement that logs a different message for different days of the week.

const WeekDay = "happy day";
switch (WeekDay) {
  case "sunday":
    console.log("its sunday");
    break;
  case "monday":
    console.log("its monday");
    break;
  case "tuesday":
    console.log("its tuesday");
    break;
  case "wednesday":
    console.log("its wednesday");
    break;
  case "thursday":
    console.log("its thursday");
    break;
  case "friday":
    console.log("its friday");
    break;
  case "saturday":
    console.log("its saturday");
    break;
  default:
    console.log("it's a happy day :) ");
}

//15-Task: Use the conditional (ternary) operator to log a message based on a variable's value.

const BloodSugar = 120;
console.log(
  `your blood sugar ${
    BloodSugar >= 100 ? "above the normal range !!" : "is normal"
  }`,
);

//16-Task: Use a ternary operator to set a variable status to 'online' or 'offline' based on another variable isConnected.

const isConnected = true;
const Status = isConnected ? "online..." : "offline";
console.log(`he was ${Status}`);

//17-Task : calculation

const num1 = Number(prompt("enter first number"));
const num2 = Number(prompt("enter second number"));
const operator = prompt("enter operator");

const output = calculation(num1, num2, operator);
console.log("result is =", output);

function calculation(num1,num2,operator){

if(operator  === '+'){
const addition = num1 + num2;
return addition;
}
else if(operator  === '-'){
const subtraction = num1 - num2;
return subtraction ;
}

else if(operator  === '*'){
const impact = num1 * num2;
return impact ;
}


else if(operator  === '/'){
const division = num1 / num2;
return division ;
}
else{
  return "invalid operator";
}
}

