//### Values and Variables

// 1. let kullanarak bir değişken tanımlayın ve ona sayısal bir değer atayın.
// 1. Declare a variable using let and assign it a numeric value.
console.log("-------- task 1-----------");
let graduateYear = 2026;
console.log("task 1 =", graduateYear);

// 2. const kullanarak bir sabit tanımlayın ve ona metinsel (string) bir değer atayın.
// 2. Declare a constant using const and assign it a string value.
console.log("-------- task 2-----------");
const ReminderMessage = "hi don't forget to drink water !";
console.log("task 2 =", ReminderMessage);

// 3. let ile tanımlanan bir değişkene yeniden değer atayın.
// 3. Reassign a value to a variable declared with let.
console.log("-------- task 3-----------");
graduateYear = 2026 + 22;
console.log("task 3 =", graduateYear);

// 4. Bir sabite yeniden değer atamayı deneyin ve oluşan hatayı gözlemleyin.
// 4. Try to reassign a value to a constant and observe the resulting error.
console.log("-------- task 4-----------");
//ReminderMessage = "hello how are you?";
//console.log("task 4 =",ReminderMessage);  //TypeError: Assignment to constant variable. at javascript.js:22:17
//
console.log(
  "task 4 output = //TypeError: Assignment to constant variable. at javascript.js:22:17 ",
);
//### Data Types
// 5. String, number, boolean, null, undefined, object ve array gibi farklı veri türlerinde değişkenler oluşturun.
// 5. Create variables with different data types, such as string, number, boolean, null, undefined, object, and array.
console.log("-------- task 5-----------");
let name = "roaa"; //string
let age = 22; //number
let isGraduate = true; //boolean
let nullValue = null; //null
let test1; //undifined
let Objectt = {
  friendName: "lelas",
  job: "web developer",
}; //object
let array_colors = [
  "red",
  "blue",
  "yellow",
  "black",
  "white",
  "purple",
  "pink",
];
// 6. Her değişkenin veri türünü konsola yazdırmak için typeof kullanın.
// 6. Use typeof to log the data type of each variable to the console.
console.log("-------- task 6 typeof outputs-----------");
console.log("data type of name = ", typeof name);
console.log("data type of age = ", typeof age);
console.log("data type of isGraduate = ", typeof isGraduate);
console.log("data type of nullValue = ", typeof nullValue);
console.log("data type of test1  = ", typeof test1);
console.log("data type of objectt  = ", typeof Objectt);
console.log("data type of array_colors = ", typeof array_colors);
// 7. Bir sayıyı string (metin) veri türüne dönüştürün ve sonucu konsola yazdırın.
// 7. Convert a number to a string and log the result to the console.
console.log("-------- task 7-----------");

let number = 555;
console.log("number value = ", number);

console.log("convert number to string = ", String(number));

// 8. Bir string (metin) değerini number (sayı) veri türüne dönüştürün ve sonucu konsola yazdırın.
// 8. Convert a string value to a number and log the result to the console.
console.log("-------- task 8-----------");
const String_value = "34434";
console.log("String value = ", String_value);
console.log("convert string to number = ", Number(String_value));
// 9. Özellikleri farklı veri türlerinden oluşan bir nesne (object) oluşturun.
// 9. Create an object with properties of different data types.
console.log("-------- task 9-----------");
let object = {
  Sister_name: "rula",
  TaskNumber: 45,
  isFinish: false,
  friends: ["rana", "han", "alaa", "çilen"],
};

console.log("object output with different data type = ", object);

//### let, const and var

// 10. Bir fonksiyonun içinde var kullanarak bir değişken tanımlayın ve bu değişkene fonksiyonun dışından erişip konsola yazdırın.
// 10. Declare a variable using var inside a function, then try to access it from outside the function and log it to the console.
console.log("-------- task 10-----------");

let result = additionNumbers(33, 40);
console.log("result = ", result);
// outside the function
//console.log(add); // Uncaught ReferenceError: add is not defined
//because it was out of function scope , we  can rich a var if it in the function scope only .

function additionNumbers(number1, number2) {
  var add = number1 + number2;
  return add;
}

// 11. Bir blok içinde let kullanarak bir değişken tanımlayın ve bu değişkene bloğun dışından erişip konsola yazdırın.
// 11. Declare a variable using let inside a block, then try to access it from outside the block and log it to the console.
console.log("-------- task 11-----------");
{
  let message = "hello welcome to my website";
  console.log("block message :", message); // output : hello welcome to my website
}

//console.log("out block message  = ", message); //Uncaught ReferenceError: message is not defined

// 12. const kullanarak bir değişken tanımlayın ve değerini değiştirmeyi deneyin.
/// 12. Declare a variable using const and try to change its value.
console.log("-------- task 12-----------");
//befor modified const value
const thisYear = 2026;
console.log("output = ", thisYear); // output =   2026
//after modified const value (error)
//thisYear = 2027;
//console.log("output after const value modified = ", thisYear);//javascript.js:109 Uncaught TypeError: Assignment to constant variable.at javascript.js:109:10

// 13. Tek bir let ifadesi kullanarak birden fazla değişken tanımlayın.
// 13. Declare multiple variables using a single let statement.
//         ------- task 13-----------
let height = 156,
  weight = 55,
  Age = 23,
  Name = "sara";
// 14. const kullanarak bir dizi (array) tanımlayın ve diziye push() ile yeni bir eleman ekleyin.
// 14. Declare an array using const and add a new element to it with push().
console.log("-------- task 14-----------");
const booksArray = [
  "math",
  "scince",
  "history",
  "pyscology",
  "scare",
  "romance",
];

console.log("array before push a new element =  ", booksArray);
booksArray.push("coding");
console.log("array after push a new element =  ", booksArray);

//### Basic Operators
console.log("-------- task 15-----------");

// 15. İki sayı üzerinde toplama, çıkarma, çarpma ve bölme işlemlerini gerçekleştirin.
// 15. Perform addition, subtraction, multiplication, and division on two numbers.

let number1 = 45;
let number2 = 9;

let addition = number1 + number2;
console.log("addition (+) = ", addition); //addition (+) =  54

let subtraction = number1 - number2;
console.log("subtraction (-) = ", subtraction); //subtraction (-) =  36
let multiplication = number1 * number2;
console.log("multiplication (*) = ", multiplication); //multiplication (*) =  405
let division = number1 / number2;
console.log("division (/) = ", division); //division (/) =  5

// 16. Bir bölme işleminin kalanını bulmak için mod (%) operatörünü kullanın.
// 16. Use the modulo (%) operator to find the remainder of a division.

console.log("-------- task 16-----------");

const mod = 8 % 2;
console.log("result with no mod =  ", mod); // mod result = 0  =>  8/2 = 4 /2  => 2/2 = 0 mod => 0

const mod2 = 8 % 3;
console.log("result with mod =  ", mod2); // mod result = 2   => 8/3 = 2  and mod result = 2..

// 17. Bir değişkenin değerini 1 artırmak için artırma (++) operatörünü kullanın.
// 17. Use the increment (++) operator to increase a variable's value by 1.
console.log("-------- task 17-----------");

let numbers = 99;
console.log("result before (++) operator =  ", numbers); // 99

numbers++; // 1 added to 99
console.log("result after (++) operator =  ", numbers); // ++ -->  100

// 18. Bir değişkenin değerini 1 azaltmak için azaltma (--) operatörünü kullanın.
// 18. Use the decrement (--) operator to decrease a variable's value by 1.

console.log("-------- task 18-----------");

let applesCount = 401;
console.log("result before (--) operator =  ", applesCount); // 401

applesCount--; // 1 --
console.log("result after (--) operator =  ", applesCount); // -- --> 400

// 19. Değişkenler üzerinde birleşik atama operatörlerini (+=, -=, *=, /=) kullanın.
// 19. Use compound assignment operators (+=, -=, *=, /=) on variables.
console.log("-------- task 19-----------");

let x = 40;
console.log("before operator x =  ", x); //40
x += 4;
console.log("after operator (+=) =  ", x); // 40 +4 = 44

x -= 4;
console.log("after operator (-=) =  ", x); //44 -4 = 40

x *= 4;
console.log("after operator (*=) =  ", x); //40*4 = 160
x /= 4;
console.log("after operator (/=) =  ", x); //160/4 = 40

let y = 50;
console.log("before operator y =  ", y); //50
y += 5;
console.log("after operator (+=) =  ", y); //50+5 = 55

y -= 5;
console.log("after operator (-=) =  ", y); // 55-5 = 50

y *= 5;
console.log("after operator (*=) =  ", y); // 50*5 = 250
y /= 5;
console.log("after operator (/=) =  ", y); // 250/5 = 50

let z = 60;

console.log("before operator z =  ", z); //60
z += 6;
console.log("after operator (+=) =  ", z); // 60+6 = 66

z -= 6;
console.log("after operator (-=) =  ", z); //66-6 = 60

z *= 6;
console.log("after operator (*=) =  ", z); // 60 *6 = 360
z /= 6;
console.log("after operator (/=) =  ", z); // 360 /6 =   60

let w = 70;
console.log("before operator w =  ", w); //70
w += 7;
console.log("after operator (+=) =  ", w); //70 + 7 = 77

w -= 7;
console.log("after operator (-=) =  ", w); // 77-7 = 70

w *= 7;
console.log("after operator (*=) =  ", w); // 70 * 7 = 490
w /= 7;
console.log("after operator (/=) =  ", w); // 490/7 = 70

//### Strings and Template Literals

//20. Create a string using single quotes, double quotes, and backticks.
// 20. Tek tırnak, çift tırnak ve ters tırnak kullanarak dizeler oluşturun.
console.log("-------- task 20-----------");

let message1 = 'single quotes';
let message2 = "double quotes";
let message3 = `hello this message using ${message1} , ${message2} and backticks !`;
console.log("messages output = ", message3);

// 21. Bir metnin içine değişkenleri yerleştirmek için template literal (şablon metin) kullanın.
// 21. Use a template literal to insert variables into a string.
console.log("-------- task 21-----------");

const myName = "roaa";
const Job = "web developer";
const birthYear = 2004;
const Year = 2026;

const msg = `hello my name is ${myName} and my age ${Year-birthYear} years old , my job is ${Job} !!`;
console.log(msg);

// 22. + operatörünü kullanarak iki metni birleştirin.
// 22. Concatenate two strings using the + operator.
console.log("-------- task 22-----------");
let  hobbies = "coding, drawing fashion design closes, reading books";

let favColor = 'green';

let message =  "hello my name is roaa , let me tell you some things about me  " + "my hobbies is = " + hobbies + " and my favorite color is :  "+ favColor ;

console.log(message);


// 23. .length özelliğini kullanarak bir metnin uzunluğunu bulun.
// 23. Find the length of a string using the .length property.
console.log("-------- task 23-----------");
const  msg_lenght = " h e l l o m y n a m e i s r o a a ";
console.log("message lenght is = ", msg_lenght.length);// 35 with spacees.

// 24. substring() metodunu kullanarak bir metnin belirli bir bölümünü çıkarın.
// 24. Extract a specific part of a string using the substring() method.
console.log("-------- task 24-----------");
let long_text = "aaaaaaabouttttttttt";
console.log("substring method = ", long_text.substring(6,11));//11 not take only 6 to 10.index
//
//### if else Statements

// 25. Bir değişkenin 10'dan büyük olması durumunda bir mesajı konsola yazdıran bir if koşulu yazın.
// 25. Write an if statement that logs a message if a variable is greater than 10.
console.log("-------- task 25-----------");
const m = 50;
if(m > 10){
    console.log("this value is bigger than 10 ");
}

// 26. Değişken 10'dan büyük değilse farklı bir mesajı konsola yazdıran bir else koşulu yazın.
// 26. Write an else statement that logs a different message if the variable is not greater than 10
console.log("-------- task 26-----------");
const c = 3;
if(c > 10){
    console.log("this value is bigger than 10 ");
}
else{
      console.log("this value is smaller than 10 !! ");
}
// 27. Bir sayının çift mi yoksa tek mi olduğunu kontrol etmek için if-else koşulu yazın.
// 27. Write an if-else statement to check whether a number is even or odd.
console.log("-------- task 27-----------");
const evenNumber = Number(prompt("task 27 enter a number check whether a number is even or odd. : "));
if(evenNumber % 2 === 0 ){
  console.log("this number is even");
} 
else{
  console.log("this number is odd");
}

// 28. Bir metnin (string) boş olup olmadığını kontrol etmek için if-else koşulu yazın.
// 28. Write an if-else statement to check whether a string is empty.
console.log("-------- task 28-----------");
const text = "";

if(text.length ===0){
  console.log("this string message is empty");
}
    
else{
  console.log("this message is not empty ");
}
// 29. Bir sayının pozitif, negatif veya sıfır olduğunu kontrol etmek için if-else koşulu yazın.
// 29. Write an if-else statement to check whether a number is positive, negative, or zero.
console.log("-------- task 29----------");
const checkNumber = Number(prompt("task 29 check whether a number is positive, negative, or zero enter a number for check : "));

if (checkNumber > 0) {
  console.log("this number is positive");
} else if (checkNumber < 0) {
  console.log("this number is negative");
} else {
  console.log("this number is zero");
}
//### Multi if else Statements
// 30. Bir sayının hangi aralıkta olduğunu kontrol etmek için çoklu if-else yapısı yazın
// (örneğin: 0-10, 11-20 vb.).
// 30. Write a multiple if-else structure to check which range a number belongs to (for example, 0-10, 11-20, etc.).
console.log("-------- task 30--------");
let numberRange = 53;
if (numberRange >= 0 && numberRange <= 10) {
  console.log("this number is in 0-10 range");
} else if (numberRange >= 11 && numberRange <= 20) {
  console.log("this number is in 11-20 range");
} else {
  console.log("this is in another range"); //output 53
}

// 31. Bir puana göre notu belirlemek için çoklu if-else yapısı yazın.
// 31. Write a multiple if-else structure to determine a grade based on a score.

console.log("-------- task 31--------");
let grade= 78;
if(grade >= 90 && grade <= 100){
  console.log("AA (Excellent)");
}
else if(grade >= 85 && grade <= 89){
  console.log("BA (Very good)");
}

else if(grade >= 75 && grade <= 84){
  console.log("BB (good)");
}

else if(grade >= 65 && grade <= 74){
  console.log("CB (Average-good)");
}
else if(grade >= 60 && grade <= 64){
  console.log("cC (pass)");
}
else if(grade >= 50 && grade <= 59){
  console.log("DC (Conditional pass)");
}
else if(grade >= 45 && grade <= 49){
  console.log("DD (Conditional pass)");
}

else{
    console.log("FF 0-44 (Fail)");
}

// 32. Günün hangi zaman diliminde olduğunu belirlemek için çoklu if-else yapısı yazın
// (sabah, öğleden sonra, akşam).

// 32. Write a multiple if-else structure to determine the time of day (morning, afternoon, evening).

console.log("-------- task 32--------");
let hour = 16;

if (hour >= 9 && hour <= 12) {
  console.log("morning");
} else if (hour >= 13 && hour <= 18) {
  console.log("afternoon");
} else {
  console.log("hour (18-24) evening !");
}

// 33. Yaş kategorisini belirlemek için çoklu if-else yapısı yazın
//child, teenager, adult, senior).
// 33. Write a multiple if-else structure to determine an age category (child, teenager, adult, senior).
console.log("-------- task 33--------");

let ageCheck = 23;

if (ageCheck >= 0 && ageCheck <= 12) {
  console.log(ageCheck ,"  you are child");
} else if (ageCheck >= 13 && ageCheck <= 17) {
  console.log( ageCheck +"  you are teenager");
} 

else if (ageCheck >= 18 && ageCheck <= 64) {
  console.log(ageCheck +' you are adult');
}
else {
  console.log(ageCheck +" your age (65 and above...) you are senior !");
}
// 34. Bir tişörtün bedenini belirlemek için çoklu if-else yapısı yazın
// (küçük (Small), orta (Medium), büyük (Large)).
// 34. Write a multiple if-else structure to determine a T-shirt size (small, medium, large).
console.log("-------- task 34--------");

let tshirtSize = 50;

if (tshirtSize >= 36 && tshirtSize <= 38) {
  console.log(tshirtSize ,"  Small (s) ");
} else if (tshirtSize >= 40 && tshirtSize <= 42) {
  console.log( tshirtSize +" Medium (M)");
} 

else if (tshirtSize >= 44 && tshirtSize <= 46) {
  console.log(tshirtSize +' Large (L)');
}
else {
  console.log(tshirtSize +" your t-shirt size is in range of (xxl)");
}
//### Type Conversion
// 35. Bir boolean (mantıksal) değeri string (metin) türüne dönüştürün ve sonucu konsola yazdırın.
// 35. Convert a boolean value to a string and log the result to the console.
console.log("-------- task 35--------");

let isGood = true;
console.log("boolean value = ",isGood);
console.log("convert to string value = ",String(isGood));


// 36. Bir string (metin) değerini boolean (mantıksal) türüne dönüştürün ve sonucu konsola yazdırın.
// 36. Convert a string value to a boolean and log the result to the console.
console.log("-------- task 36--------");
let stringValue = "false";

console.log("string value = ", stringValue);

console.log("convert too boolean value = ", Boolean(stringValue));//true because was a value in this.
// 37. Bir sayıyı boolean (mantıksal) türüne dönüştürün ve sonucu konsola yazdırın.
// 37. Convert a number to a boolean and log the result to the console.
console.log("-------- task 37--------");

const numb = 45;

console.log("Number value = ", numb);
console.log("convert too boolean value = ", Boolean(numb));//true because was a value in this.


// 38. Metni Number() ile tamsayıya çevirme
// 38. Convert a string to an integer using Number().
console.log("-------- task 38--------");

let stringInt = "42";
let numberInt = Number(stringInt);

console.log("result :", numberInt);         // 42



// 39. Metni Number() ile ondalıklı sayıya çevirme
// 39. Convert a string to a decimal number using Number().
console.log("-------- task 39--------");

let stringFloat = "18.5";
let numberFloat = Number(stringFloat);

console.log("result :", numberFloat);       // 18.5

// ### Truthy ve Falsy Değerler

// 40. Verilen bir değerin truthy (doğru kabul edilen) veya falsy (yanlış kabul edilen) olup olmadığını konsola yazdıran bir fonksiyon yazın.
// 40. Write a function that logs whether a given value is truthy or falsy.
console.log("-------- task 40--------");

function valueCheck(val) {
  if (val) {
    console.log(val+ " = truthy value");
  } else {
    console.log(val+ " = falsy value");
  }
}

valueCheck("coding time"); // truthy
valueCheck("");        //falsy  empty value
valueCheck(109);        // truthy 
valueCheck(0);         // falsy 
valueCheck(null);      // falsy 
valueCheck(undefined); // falsy 


// 41. JavaScript'teki tüm falsy (false olarak değerlendirilen) değerleri listeleyin.
// 41. List all falsy values in JavaScript.
console.log("-------- task 41--------");
let falsyValue = false;
console.log("false value = "+ Boolean(falsyValue));

let zero = 0;
console.log("0 value = "+Boolean(zero));

let  undifinedValue;
console.log("undifined value = " + Boolean(undifinedValue));

let emptyValue = "";
console.log("emptystring value = " +Boolean(emptyValue));

let nulValue = null;
console.log("null value = " +Boolean(nullValue));

let nan = "hello" - 2; 

console.log("nan value = " + Boolean(nan));
// 42. Truthy (true olarak değerlendirilen) bir değeri kontrol etmek için if koşulunu kullanın.
// 42. Use an if statement to check a truthy value.
console.log("-------- task 42--------");
let truthyVal= "thruthy value here";
if (Boolean(truthyVal)) {
  console.log("yes it's truthy value ..");
}
else{
    console.log("no it is not truthy ..");
}

// 43. Falsy bir değeri kontrol etmek için ternary (üçlü koşul) operatörünü kullanın.
// 43. Use the ternary operator to check a falsy value.
console.log("-------- task 43--------");
let falsyVal= "";
let resultFalsy = !falsyVal ? "yes,it is falsy value" : "no, it is truthy value..";
console.log(resultFalsy);

// 44. Falsy bir değere sahip bir değişken oluşturun ve bu değeri truthy bir değerle değiştirin.
// 44. Create a variable with a falsy value and change it to a truthy value.
console.log("-------- task 44--------");
let nanValue = "string" -33;
console.log("before modifing falsy to truthly = "+ Boolean(nanValue));
nanValue = "string" + "modifing to truthly";
console.log("after modifing falsy to truthly = "+ Boolean(nanValue));
// ### Eşitlik Operatörleri == ve === ve prompt Fonksiyonu

// 45. İki değişkeni == ve === operatörlerini kullanarak karşılaştırın ve sonuçları konsola yazdırın.
// 45. Compare two variables using the == and === operators and log the results to the console.
console.log("-------- task 45--------");

const stringNum = "123";
const realNum = 123;

console.log("==  ", stringNum == realNum);   // true

console.log("===  ", stringNum === realNum); // false
// 46. Kullanıcıdan prompt ile girdi alın ve bu girdiyi == kullanarak önceden tanımlanmış bir değerle karşılaştırın.
// 46. Get input from the user using prompt and compare it with a predefined value using ==.
console.log("-------- task 46--------");
let userValue = Number(prompt("task 46 enter a number please to compare it with a predefined value using "));
if (userValue == 23){
  console.log("yes you was choose a right number :) ") ;
}
else{
  console.log("no it is not a right number please try again !!");
}
// 47. Kullanıcıdan prompt ile girdi alın ve bu girdiyi === kullanarak önceden tanımlanmış bir değerle karşılaştırın.
// 47. Get input from the user using prompt and compare it with a predefined value using ===.

console.log("-------- task 47--------");
let userValue2 = Number(prompt("task 47 enter a number please to compare it with a predefined value using "));
if (userValue2 === 1){
  console.log("yes you was choose a right number :) ") ;
}
else{
  console.log("no it is not a number please try again !!");
}

// 48. == ve === arasındaki farkı bir yorum satırında açıklayın.
// 48. Explain the difference between == and === in a comment.
console.log("-------- task 48--------");

console.log(" == : Compares values only. Converts different data types to a common type before comparing .");
// Example: "5" == 5     -->  true
 console.log("=== : Compares values and data types. Does not perform type coercion.");
 // Example: "5" === 5     -->   false (string vs number).


// 49. == operatörünü kullanarak farklı veri türlerine sahip iki değeri karşılaştırın ve sonucu konsola yazdırın.
// 49. Compare two values of different data types using == and log the result to the console.
console.log("-------- task 49--------");
let diffrentValues = "23";
let numberValue = 23;
let compare = diffrentValues == numberValue ;
console.log("result = " + compare);
//### Logical Operators
//50. Use && to combine two boolean expressions and log the result.
// 50. İki mantıksal ifadeyi birleştirmek ve sonucu konsola yazdırmak için && operatörünü kullanın.
console.log("-------- task 50--------");
const a = 55;
const b= 66;
if(a == 55 && b == 66){
  console.log("both  value true");
}
else{
  console.log("false");
}

//51. Use || to combine two boolean expressions and log the result.
// 51. İki mantıksal ifadeyi birleştirmek ve sonucu konsola yazdırmak için || operatörünü kullanın.
console.log("-------- task 51--------");
const e = "roaa";
const f="rula";
if(e == "roaa" || f == "rana"){
  console.log("true");
}
else{
  console.log("false");
}

// 52. ! operatörünü kullanarak bir boolean (mantıksal) değerin tersini alın ve sonucu konsola yazdırın.
// 52. Use the ! operator to invert a boolean value and log the result to the console.
console.log("-------- task 52--------");
let isActive = true;
console.log("boolean value : " + isActive);
console.log("invert a boolean value : " + !isActive);



// 53. Tek bir ifade içinde && ve || operatörlerini birleştirin ve sonucu konsola yazdırın.
// 53. Combine the && and || operators in a single expression and log the result to the console.
console.log("-------- task 53--------");

let total = 400;
let discount =  50;
if ( (total == 400 && discount == 50) || discount == 100){
console.log("it is right ...");
}
else{
  console.log("false..");
}

// 54. İki boolean (mantıksal) değer alan ve bunların mantıksal VE (AND) sonucunu döndüren bir fonksiyon yazın.
// 54. Write a function that takes two boolean values and returns their logical AND result.
console.log("-------- task 54--------");

function BooleanPrinter(boolean1,boolean2){
let andOperator = boolean1 && boolean2;
return andOperator;
}

console.log("result 1 : " ,BooleanPrinter(true,true));
console.log("result 2 : " ,BooleanPrinter(true,false));
console.log("result 3 : " ,BooleanPrinter(false,true));
console.log("result 4 : " ,BooleanPrinter(false,false));

//
//### The switch Statement
// 55. Bir değişkenin değerini kontrol etmek ve farklı mesajlar yazdırmak için switch ifadesi yazın.
// 55. Write a switch statement to check a variable's value and log different messages.
console.log("-------- task 55--------");

let favSeason = "winter";
switch(favSeason){
case 'summer' : console.log("it is summer");
break;
case 'spring' : console.log("it is spring");
break;

case 'autumn' : console.log("it is autumn");
break;

case 'winter' : console.log("it is winter");
break;

default : console.log("i do not like any season");
}

// 56. Bir sayıyı farklı aralıklara ayırmak için switch kullanın.
// 56. Use switch to divide a number into different ranges.
console.log("-------- task 56--------");
let n = 45;

switch(true){

case (n >= 0 && n <= 20):
    console.log("0- 20 range");
    break;

  case (n >= 21 && n <= 50):
    console.log("21 - 50 range");
    break;

  case (n >= 51 && n <= 100):
    console.log("51 - 100 range");
    break;

  default:
    console.log("100 and above false");

}

// 57. Bir sayıya göre haftanın gününü kontrol etmek için switch kullanın.
// 57. Use switch to determine the day of the week based on a number.
console.log("-------- task 57--------");

const weekNumber =  5;
switch(weekNumber){

case 1 : console.log("sunday");
break;

case 2 : console.log("monday");
break;


case 3 : console.log("tuesday");
break;


case 4 : console.log("wednesday");
break;

case 5 : console.log("thursday");
break;

case 6 : console.log("friday");
break;

case 7 : console.log("saturday");
break;
}

// 58. default (varsayılan) durumu içeren bir switch ifadesi yazın.
// 58. Write a switch statement that includes a default case.
console.log("-------- task 58--------");

let Dice = 7;
switch(Dice){
case 1 : console.log("face 1");
break;

case 2 : console.log("face 2 ");
break;

case 3 : console.log("face 3");
break;

case 4 : console.log("face 4");
break;

case 5 : console.log("face 5");
break;

case 6 : console.log("face 6");
break;

default: console.log("there is no face 7 in Dice !!! ");
}



// 59. Ayın numarasına göre ayın adını konsola yazdırmak için switch kullanın.
// 59. Use switch to log the name of a month based on its number.
console.log("-------- task 59--------");


let month_Number = 5;
switch(month_Number){

case 1 : console.log(month_Number +"january");
break;

case 2 : console.log(month_Number+"February");
break;

case 3 : console.log(month_Number+"March");
break;

case 4 : console.log(month_Number+"April");
break;

case 5 : console.log(month_Number+" May");
break;

case 6 : console.log(month_Number+"June");
break;


case 7 : console.log(month_Number+"July");
break;

case 8 : console.log(month_Number+"August");
break;

case 9 : console.log(month_Number+"September");
break;

case 10 : console.log(month_Number+"October");
break;

case 11 : console.log(month_Number+"November");
break;

case 12 : console.log(month_Number+"December");
break;


}




//### The Conditional Ternary Operator

// 60. Bir sayının pozitif olup olmadığını kontrol etmek için ternary operatörünü kullanın.
// 60. Use the ternary operator to check whether a number is positive.
console.log("-------- task 60--------");

let nmb = -40;
console.log(`${nmb > 0 ? 'this number is positive'
 : 'this number is negative'
}`);






// 61. Bir metnin boş olup olmadığını kontrol etmek için ternary operatörünü kullanın.
// 61. Use the ternary operator to check whether a string is empty.
console.log("-------- task 61--------");

let empty_text = "";
console.log(`${empty_text.length == 0 ? 'this string is empty'
 : 'there is a string message'
}`);



// 62. Bir koşula bağlı olarak değer atamak için ternary operatörünü kullanın.
// 62. Use the ternary operator to assign a value based on a condition.
console.log("-------- task 62--------");
let lessonPassed = true;

let statusMessage = lessonPassed 
  ? "yes, passed this lesson" 
  : "no, failed this lesson";

console.log(statusMessage);


// 63. Birden fazla koşulu kontrol etmek için iç içe (nested) ternary operatörleri kullanın.
// 63. Use nested ternary operators to check multiple conditions.
console.log("-------- task 63--------");
let score = 85;

let grades = score >= 90 ? "AA"
          : score >= 80 ? "BA"
          : score >= 70 ? "BB"
          : "FF";

console.log("Your grade: ", grades); // "BA"


// 64. Bir boolean değere göre ternary operatörünü kullanarak "yes" veya "no" döndüren bir fonksiyon yazın.
// 64. Write a function that uses the ternary operator to return "yes" or "no" based on a boolean value.
console.log("-------- task 64--------");
function checkBoolean(isTrue) {
  return isTrue ? "yes" : "no";
}

let isSummer = true;
console.log("result :", checkBoolean(isSummer)); // yes
console.log("result :", checkBoolean(false));    // no


//### Functions
//65. Write a function that takes two numbers and returns their sum.
// 65. İki sayı alan ve toplamlarını döndüren bir fonksiyon yazın.
console.log("-------- task 65--------");

 function sumNumbers(num1,num2){
  let sum  = num1 + num2 ;
  return sum;
 }

console.log("sum numbers : ", sumNumbers(33,2334));



//66. Write a function that takes a string and returns it in uppercase.

// 66. Bir metin alan ve onu büyük harflere dönüştürerek döndüren bir fonksiyon yazın.
console.log("-------- task 66--------");

 function uppercaseString(str){
   
  return str.toUpperCase();
 }

console.log("string to uppercase : "+ uppercaseString("hello there was be uppercase message"));




//67. Write a function that takes an array and returns its length.
// 67. Bir dizi alan ve uzunluğunu döndüren bir fonksiyon yazın.
console.log("-------- task 67--------");



function lenghtArray(arr){
return arr.length;
}

let array_lenght = [1,2,3,4,5];
console.log('array length is = ' , lenghtArray(array_lenght));

// 68. Bir sayı alan ve bu sayının karesini döndüren bir fonksiyon yazın.
// 68. Write a function that takes a number and returns its square.
console.log("-------- task 68--------");
function  squareNumber(sqr){
return sqr**2;
}

let sqrnumber =6;
console.log("square of number = ", squareNumber(sqrnumber));
// 69. Hiçbir parametre almayan ve bir mesajı konsola yazdıran bir fonksiyon yazın.
// 69. Write a function that takes no parameters and logs a message to the console.
console.log("-------- task 69--------");
function  noArguments(){
  let msg=  "hello there";
  return msg;
}

console.log("only message is = " ,  noArguments());
// ### Fonksiyon Tanımlamaları (Function Declarations) ve Fonksiyon İfadeleri (Function Expressions)


// 70. Function declaration (fonksiyon bildirimi) kullanarak bir fonksiyon tanımlayın.
// 70. Define a function using a function declaration.
console.log("-------- task 70--------");

// Function Declaration (Fonksiyon Bildirimi):
function makeFruitSalad(fruit1, fruit2, fruit3) {
  return `fav fruites is: ${fruit1}, ${fruit2}, and ${fruit3}`;
}

console.log(makeFruitSalad("banana", "watermelon", "orange"));


// 71. Function expression (fonksiyon ifadesi) kullanarak bir fonksiyon tanımlayın.
// 71. Define a function using a function expression.
console.log("-------- task 71--------");
const colors =  function (color1 ,color2 ,color3){
  const color = `my favorite 3 color =   ${color1} , ${color2}, ${color3}`;
  return color;
}

console.log(colors("green","red","black"));
// 72. Function declaration ve function expression arasındaki davranış farklarını karşılaştırın.
// 72. Compare the behavioral differences between function declarations and function expressions.
console.log("-------- task 72--------");
//Function Declaration  Can be called before it is defined example--> function test() {}

// Function Declaration 
/*greet(); 
function greet() { 
  console.log("Hello"); 
}
*/

//Function Expression can not be called before it is defined  example --> const test = function() {}

// Function Expression 
/*
bb(); 
const bb = function() { 
  console.log("bye"); 
};
*/


// 73. İsimsiz (anonymous) bir fonksiyon oluşturmak için function expression kullanın.
// 73. Use a function expression to create an anonymous function.
console.log("-------- task 73--------");
const mesaj = function() { 
  console.log("Goodbye"); 
};

mesaj();


// 74. İsimli (named) bir fonksiyon oluşturmak için function declaration kullanın.
// 74. Use a function declaration to create a named function.
console.log("-------- task 74--------");


function namedFunction(){
console.log("named function..."); 
}

namedFunction();

// ### Ok Fonksiyonları (Arrow Functions)

// 75. Arrow function (ok fonksiyonu) sözdizimini kullanarak bir fonksiyon yazın.
// 75. Write a function using arrow function syntax.

console.log("-------- task 75--------");
const ageFound = bYear => 2026 - bYear ;
console.log("your age : " ,ageFound(2004));

// 76. Normal bir fonksiyonu arrow function biçimine dönüştürün.
// 76. Convert a regular function into an arrow function.
console.log("-------- task 76--------");
/*
function addTow(x){
return x +2 ;
}

console.log("result is = " ,addTow(98)); //output: result is = 100
 */
const addTow = (x) => x + 2;
console.log("result is = " ,addTow(98));

// 77. Parametre almayan bir arrow function kullanın.
// 77. Use an arrow function that takes no parameters.
console.log("-------- task 77--------");
const greeting = () => "hello welcome!";

console.log(greeting());



// 78. Tek bir parametre alan bir arrow function kullanın.
// 78. Use an arrow function that takes a single parameter.
console.log("-------- task 78--------");

const sqareExample = z => z * z ;
console.log(sqareExample(12));


// 79. Birden fazla parametre alan bir arrow function kullanın.
// 79. Use an arrow function that takes multiple parameters.
console.log("-------- task 79--------");

const multiArgumnet = (n,r) => n / r ;
console.log(multiArgumnet(36,9));

// ### Diğer Fonksiyonları Çağıran Fonksiyonlar

// 80. İçinde başka bir fonksiyonu çağıran bir fonksiyon yazın.
// 80. Write a function that calls another function inside it.
console.log("-------- task 80--------");

function addNum(x){
return x+1;
}



function oddToEven(y){
  const num = addNum(y);
return num;
}

console.log(oddToEven(7));

// 81. Argüman olarak bir fonksiyon alan ve bu fonksiyonu çağıran bir fonksiyon yazın.
// 81. Write a function that takes another function as an argument and calls it.

console.log("-------- task 81--------");


// arguent function: تستقبل دالة كـ parameter وتنفذها
function letterComplate(l) {
  return l(); 
}

// Callback Function: الدالة المراد تمريرها
function msgCoplate() {
  return "o";
}

// نمرر الدالة بدون أقواس ()  --> لنمرر الدالة نفسها وليس نتيجتها
console.log("hell" + letterComplate(msgCoplate)); //output "hello"

// 82. Başka bir fonksiyon döndüren bir fonksiyon yazın.
// 82. Write a function that returns another function.
console.log("-------- task 82--------");

function boxContent(m1,m2,m3){
return [m1,m2,m3];
}


function boxIn(){
 const content = boxContent("teddy","game","circle");
 return content;
}

console.log(boxIn());
// 83. Kendisini çağıran bir fonksiyon yazın (özyineleme / recursion).
// 83. Write a function that calls itself (recursion).
console.log("-------- task 83--------");

function factorial(x) {
  
  if (x <= 1) {
    return 1;
  }
  return x * factorial(x - 1);
}

console.log("recursion number : " + factorial(5)); // 120

// 84. Bir diziyi işlemek için üst düzey bir fonksiyon (higher-order function) kullanın.
// 84. Use a higher-order function to process an array.
console.log("-------- task 84--------");


// ### Fonksiyonları Gözden Geçirme (Reviewing Functions)

// 85. Bir fonksiyonu inceleyin ve performansını artırmak için yeniden yazın.
// 86. Bir fonksiyonu inceleyin ve okunabilirliğini artırmak için yeniden yazın.
// 87. Bir fonksiyonun amacını açıklayan yorum satırları ekleyin.
// 88. Bir fonksiyonu farklı bir yaklaşım veya algoritma kullanarak yeniden düzenleyin (refactor).
// 89. Başka bir fonksiyonun doğruluğunu kontrol etmek için bir test fonksiyonu yazın.
//yaz zooma gitmeden önce sana soracaklar bunları 
//### Reviewing Functions
//85. Review and rewrite a function to improve its performance.
//86. Review and rewrite a function to improve its readability.
//87. Review and add comments to a function explaining its purpose.
// This function adds two numbers.
/*
function calculateSum(firstNumber, secondNumber) {
    return firstNumber + secondNumber; //
}

console.log(calculateSum(4, 6)); //output 10
*/
//88. Refactor a function to use a different approach or algorithm.
//89. Write a test function to check the correctness of another function.


// ### Dizilere Giriş (Introduction to Arrays)

// 90. Elemanları farklı veri türlerinden oluşan bir dizi oluşturun.
// 90. Create an array containing elements of different data types.
console.log("-------- task 90--------");

const arr = ["roaa" ,33, true,null,("rana" - 1 )];
console.log( "array result : ", arr);

// 91. Bir dizinin ilk ve son elemanlarına erişin.
// 91. Access the first and last elements of an array.
console.log("-------- task 91--------");
const arr2 = [1,2,3,4,5,6];
console.log("first element in array : ", arr2[0]);
console.log("first element in array : ", arr2[5]);//arr.length -1

// 92. Bir dizinin sonuna yeni bir eleman ekleyin.
// 92. Add a new element to the end of an array.
console.log("-------- task 92--------");
const arr3 = ["A","B","C","D","E","F"];
console.log("array : ", arr3);
arr3.push("G");
console.log("Add new element to array : ", arr3);
// 93. Bir dizinin ilk elemanını kaldırın.
// 93. Remove the first element of an array.
console.log("-------- task 93--------");
const arr4 = ["","A","B","C","D"];
console.log("array : ", arr4);
arr4.shift();
console.log("remove first element in array : ", arr4);

// 94. Bir dizinin uzunluğunu bulun.
// 94. Find the length of an array.
console.log("-------- task 94--------");
const arr5 = ["1","2","3","4","5","6","7","8"];
console.log("array lenght : ", arr5.length);

// ### Temel Dizi İşlemleri (Basic Array Operations)

// 95. Bir diziye eleman eklemek için push metodunu kullanın.
// 95. Use the push method to add an element to an array.
console.log("-------- task 95--------");
const arr6 = ["roaa","rula","rana","lelas","sana","razan"];
console.log("array : ", arr6);
arr6.push("nur");
console.log("Add new element to array : ", arr6);
// 96. Bir dizinin son elemanını kaldırmak için pop metodunu kullanın.
// 96. Use the pop method to remove the last element of an array.
console.log("-------- task 96--------");
const arr7 = [1,2,3,4,5,6,7,8,9,10,11];
console.log("array : ", arr7);
arr7.pop();
console.log("remove last element in array : ", arr7);
// 97. Bir dizinin ilk elemanını kaldırmak için shift metodunu kullanın.
// 97. Use the shift method to remove the first element of an array.
console.log("-------- task 97--------");
const arr8 = [0,1,2];
console.log("array : ", arr8);
arr8.shift();
console.log("remove first element in array : ", arr8);


// 98. Bir dizinin başına eleman eklemek için unshift metodunu kullanın.
// 98. Use the unshift method to add an element to the beginning of an array.
console.log("-------- task 98--------");
const arr9 = ['e','l','l','o'];
console.log("array : ", arr9);
arr9.unshift('H');
console.log("add first element to array : ", arr9);

// 99. Bir elemanın dizideki indeksini bulmak için indexOf metodunu kullanın.
// 99. Use the indexOf method to find the index of an element in an array.
console.log("-------- task 99--------");
const findLetter= [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 
  'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 
  'u', 'v', 'w', 'x', 'y', 'z'
];
console.log("array : ", findLetter);
console.log("find index of element in array : ", findLetter.indexOf("k"));

// 100. Bir dizinin belirli bir elemanı içerip içermediğini kontrol etmek için includes metodunu kullanın.
// 100. Use the includes method to check whether an array contains a specific element.
console.log("-------- task 100--------");
const findNumber= [
 1,2,3,4,5,6,7,8,9,
 10,11,12,13,14,15,
 16,17,18,19,20
];

console.log("array : ", findNumber);
console.log("find  element in array : ", findNumber.includes(26));
// ### Nesnelere Giriş (Introduction to Objects)

// 101. Farklı özelliklere sahip bir nesne oluşturun.
// 101. Create an object with different properties.
console.log("-------- task 101--------");
const obj1 = {
name : "roaa",
age : 22,
job : "web developer",
isGraduate: true
};
console.log("object is : ",obj1);
// 102. Nokta gösterimini (dot notation) kullanarak bir nesnenin özelliğine erişin.
// 102. Access an object's property using dot notation.
console.log("-------- task 102--------");
const obj2 = {
name : "roaa",
job : "web developer"
};

console.log( obj2.name,"'s job : " , obj2.job);
// 103. Köşeli parantez gösterimini (bracket notation) kullanarak bir nesnenin özelliğine erişin.
// 103. Access an object's property using bracket notation.
console.log("-------- task 103--------");
const obj ={ name : "roaa" , firstName : "alali"
};

console.log("[] use for reach element : ", obj["firstName"]);
// 104. Bir nesneye yeni bir özellik ekleyin.
// 104. Add a new property to an object.
console.log("-------- task 104--------");
const obj3 = {
name : "roaa",
lastName : "alali",
job : "web developer"
};
console.log("object before add new thing : ", obj3);

obj3.favColor = "green";
console.log("object after add new thing : ", obj3);


// 105. Bir nesnenin bir özelliğini silin.
// 105. Delete a property from an object.

console.log("-------- task 105--------");
const obj4 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green"
};
console.log("object before delete thing : ", obj4);

delete obj4.lastName;
console.log("object after delete thing : ", obj4);

// ### For Döngüsü (For Loop)

// 106. Bir dizinin elemanları üzerinde gezinmek ve her elemanı konsola yazdırmak için for döngüsü yazın.
// 106. Write a for loop to iterate over an array and log each element to the console.
console.log("-------- task 106--------");

let array= ["red","blue","yellow","black","white"];
for(let i = 0; i< array.length; i++){
console.log(array[i]);
}


// 107. 1'den 10'a kadar sayıları dolaşmak ve her sayıyı konsola yazdırmak için for döngüsü yazın.
// 107. Write a for loop to iterate from 1 to 10 and log each number to the console.
console.log("-------- task 107--------");
for(let i = 1; i<= 10; i++){
console.log(i);
}

// 108. Bir nesnenin özellikleri üzerinde gezinmek için for döngüsü yazın.
// 108. Write a for loop to iterate over an object's properties.
console.log("-------- task 108--------");

let objee= {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green",
isHealthy: true
}
;
for(let key in objee){
console.log(key + ":"+ objee[key]);
}
// 109. Bir dizideki sayıların toplamını bulmak için for döngüsü kullanın.
// 109. Use a for loop to find the sum of the numbers in an array.
console.log("-------- task 109--------");

const array2= [1,2,3,4,5,6,7,8,9];
let totall =0;
for(let x=0; x < array2.length ; x++){
 totall += array2[x]; // total = total +array2[x]
}

console.log("total is = ",totall);

// 110. Kareleri alınmış sayılardan oluşan yeni bir dizi oluşturmak için for döngüsü kullanın.
// 110. Use a for loop to create a new array containing the squares of the numbers.
console.log("-------- task 110--------");
const array3= [1,2,3,4,5,6,7,8,9];
console.log("array is = ",array3);// [1,2,3,4,5,6,7,8,9]
let squareArray = [];
for(let x=0; x < array3.length ; x++){
 squareArray.push(array3[x] * array3[x]); // 1*1 ......
}
console.log("square array is = ", squareArray);//[1,4,9,16,25,36,49,64,81]

// ### While Döngüsü (While Loop)

// 111. 1'den 10'a kadar sayıları konsola yazdırmak için while döngüsü yazın.
// 111. Write a while loop to log the numbers from 1 to 10 to the console.
console.log("-------- task 111--------");
let vv= 1 ;
while(vv<=10){
console.log(vv);
vv++;
}

// 112. Bir koşul sağlanana kadar bir dizinin elemanları üzerinde gezinmek için while döngüsü yazın.
// 112. Bir koşul sağlanana kadar bir dizinin elemanları üzerinde gezinmek için while döngüsü yazın.
console.log("-------- task 112--------");
let arrayCondition= [1,2,3,4,5,6,7,8];
let i=0;
while(i < arrayCondition.length){
console.log(arrayCondition[i]);


if(arrayCondition[i]== 7){
  console.log("7 reach !!");
    break;
}
i++;
}

// 113. Bir dizideki en büyük sayıyı bulmak için while döngüsü kullanın.
// 113. Bir dizideki en büyük sayıyı bulmak için while döngüsü kullanın.
console.log("-------- task 113--------");

let numberArray = [9, 10, 11, 15, 12, 13, 14];

let maxNumber = numberArray[0]; 
let q = 1;

while (q < numberArray.length) {

  if (numberArray[q] > maxNumber) {
    maxNumber = numberArray[q];
  }

  q++; 
}

console.log("max value is :", maxNumber); // 15

// 114. Bir metindeki her karakteri konsola yazdırmak için while döngüsü kullanın.

// 114. Bir metindeki her karakteri konsola yazdırmak için while döngüsü kullanın.
console.log("-------- task 114--------");

let text_Character= "welcome roaa alali  !";
let ca=0;
while(ca< text_Character.length){
console.log(text_Character[ca]);
ca++;
}



// 115. 10'dan 1'e doğru geriye saymak için while döngüsü yazın.
// 115. 10'dan 1'e doğru geriye saymak için while döngüsü yazın.
console.log("-------- task 115--------");

let aa= 10 ;
while(aa>=1){
console.log(aa);
aa--;
}









// ### Do-While Döngüsü (Do-While Loop)

// 116. 1'den 10'a kadar sayıları konsola yazdırmak için do-while döngüsü yazın.
// 116. 1'den 10'a kadar sayıları konsola yazdırmak için do-while döngüsü yazın.
console.log("-------- task 116--------");

let example = 1;

do{
  console.log(example);
  example++;
}

while(example <=10);





// 117. Bir koşul sağlanana kadar bir dizinin elemanları üzerinde gezinmek için do-while döngüsü yazın.
// 117. Bir koşul sağlanana kadar bir dizinin elemanları üzerinde gezinmek için do-while döngüsü yazın.
console.log("-------- task 117--------");

let exmpArray = [19,20,21,22,23,24,25];
let exmp =0;

do{
  console.log("array elements : " ,exmpArray[exmp]);
if(exmpArray[exmp] === 23){
  console.log("element found !!!" ,exmpArray[exmp]);
  break;
}
  exmp++;
}

while(exmp < exmpArray.length);





// 118. Bir dizideki en küçük sayıyı bulmak için do-while döngüsü kullanın.
// 118. Bir dizideki en küçük sayıyı bulmak için do-while döngüsü kullanın.
console.log("-------- task 118--------");


let numbArray = [9, 10, 11, 15, 12, 13, 14];

let minNumber = numbArray[0];
let min = 1;

do{

  if (numbArray[min] < minNumber) {
    minNumber = numbArray[min];
  }

  min++; 
}

while (min < numberArray.length);
console.log("min number is: ", minNumber); // 9





// 119. Bir metindeki her karakteri konsola yazdırmak için do-while döngüsü kullanın.
// 119. Bir metindeki her karakteri konsola yazdırmak için do-while döngüsü kullanın.

console.log("-------- task 119--------");


let Character= "welcome roaa alali  !";
let ch=0;
do{
console.log(Character[ch]);
ch++;
}

while(ch< Character.length);






// 120. 1'den 10'a kadar ileriye doğru saymak için do-while döngüsü yazın.
// 120. 1'den 10'a kadar ileriye doğru saymak için do-while döngüsü yazın.
console.log("-------- task 120--------");

let counter = 1;

do{
  console.log(counter);
  counter++;
}

while(counter <=10);



//### For in loop
//121. Write a for-in loop to iterate over an object's properties.
// 121. Bir nesnenin özellikleri üzerinde gezinmek için for-in döngüsü yazın.
console.log("-------- task 121--------");
let objectExample1 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green"
};


for(let key in objectExample1){
console.log(key +" : "+ objectExample1[key]);
}

//122. Use a `for-in` loop to log the keys of an object.
// 122. Bir nesnenin anahtarlarını (keys) konsola yazdırmak için for-in döngüsünü kullanın.
console.log("-------- task 122--------");

let objectExample2 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green"
};

console.log("keys:");
for(let key in objectExample2){
console.log(key);
}



//123. Use a for-in loop to log the values of an object.
// 123. Bir nesnenin değerlerini konsola yazdırmak için for-in döngüsünü kullanın.
console.log("-------- task 123--------");
let objectExample3 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green"
};
console.log("Values :");
for(let key in objectExample3){
console.log(objectExample3[key]);
}

//124. Write a for-in loop to find a property in an object.

// 124. Bir nesnede belirli bir özelliği bulmak için for-in döngüsü yazın.
console.log("-------- task 124--------");
let objectExample4 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green"
};

for(let key in objectExample4){

  if(key === "job"){
    console.log("roaa's job is : " , objectExample4[key]);
  }
}





//125. Write a for-in loop to count the number of properties in an object.
// 125. Bir nesnedeki özelliklerin sayısını bulmak için for-in döngüsü yazın.
console.log("-------- task 125--------");

let objectExample5 = {
name : "roaa",
lastName : "alali",
job : "web developer",
favColor:"green",
hobby :"reading books"
};

let countProperties =0;

for(let key in objectExample5){
  countProperties++;
}

console.log("properities count is = ",countProperties);

//
//### For of loop
//126. Write a for-of loop to iterate over an array and log each element.
// 126. Bir dizinin elemanları üzerinde gezinmek ve her elemanı konsola yazdırmak için for-of döngüsü yazın.
console.log("-------- task 126--------");

let array_list=[11,22,33,44,55,66,77,88,99
];

console.log("array elements : ");
for(let i of array_list){
console.log(i);
}








//127. Use a for-of loop to find the sum of numbers in an array.

// 127. Bir dizideki sayıların toplamını bulmak için for-of döngüsünü kullanın.
console.log("-------- task 127--------");

let array_list2=[10,20,30,40,50,60,70,80,90,100
];
let  sumNumber= 0;

for(let s of array_list2){
   sumNumber += s;
}

console.log("sum numers in array =  ", sumNumber);
//128. Use a for-of loop to log each character of a string.
// 128. Bir metindeki her karakteri konsola yazdırmak için for-of döngüsünü kullanın.
console.log("-------- task 128--------");
let character_msg = "abcdefgbsnskshssk";

for (let c of character_msg) {
  console.log(c);
}

//129. Write a for-of loop to create a new array with doubled numbers.
// 129. Sayıların iki katını içeren yeni bir dizi oluşturmak için for-of döngüsü yazın.
console.log("-------- task 129--------");
let array_list3=[10,20,30,40,50,60,70,80,90,100
];
console.log("before doubled array : ",array_list3);
let doubled = [];


for(let s of array_list3){
doubled.push(s * 2 );
}
console.log("after doubled array : ",doubled);

//130. Write a for-of loop to find a specific element in an array.
// 130. Bir dizide belirli bir elemanı bulmak için for-of döngüsü yazın.
console.log("-------- task 130--------");

let arraylist= ["red","blue","yellow","black","white"];
let find =0;

for(let fi of arraylist){
  if(fi === "yellow"){
    console.log("element found !!!" ,arraylist[find]);
    break;
  }
  find++;
}


//
//### Break and continue
//131. Use break to exit a loop when a condition is met.
// 131. Bir koşul sağlandığında döngüden çıkmak için break kullanın.
console.log("-------- task 131--------");
 let ar = [1,2,3];

for(let i =0; i< ar.length; i++){

if(ar[i] === 2){

  console.log("found element : ", ar[i]);
break;
}
  
}

//132. Use continue to skip an iteration when a condition is met.
// 132. Bir koşul sağlandığında döngünün bir tekrarını atlamak için continue kullanın.
console.log("-------- task 132--------");


for(let i=1 ; i<= 20;  i++){
  if(i === 16){
    continue;
  }

  console.log(i);
}

//133. Write a loop with break to find the first even number in an array.
// 133. Bir dizideki ilk çift sayıyı bulmak için break kullanan bir döngü yazın.
console.log("-------- task 133--------");


let array_list4=[1,2,3,4,5,6,7,8,9
];

for(let i =0 ; i<array_list4.length; i++){
if(array_list4[i] % 2 === 0 ){
  console.log("this number is even", array_list4[i]);
  break;
} 
}

//134. Write a loop with continue to log all odd numbers in an array.
// 134. Bir dizideki tüm tek sayıları konsola yazdırmak için continue kullanan bir döngü yazın.
console.log("-------- task 134--------");
let array_list5=[1,2,3,4,5,6,7,8,9
];

for(let i =0 ; i<array_list5.length; i++){
if(array_list5[i] % 2 === 0 ){
  continue;
} 
  console.log("continue to log all odd numbers", array_list5[i]);
}

//135. Use break in a while loop to exit early.
// 135. Döngüden erken çıkmak için while döngüsünde break kullanın.
console.log("-------- task 135--------");

let numbr = 1;

while(true){
  console.log(numbr);

if(numbr ===2){
  console.log("yes it is the number !",numbr);
    break;
}

numbr++;


}





//
//### Infinite loops
//136. Write a function that causes an infinite loop and explain why it happens.
// 136. Sonsuz döngüye neden olan bir fonksiyon yazın ve bunun neden gerçekleştiğini açıklayın.
console.log("-------- task 136--------");
/*

يستمر التكرار طالما أن قيمة i أصغر من أو تساوي(i <= 5 )  
بدلاً من زيادة القيمة بـ (i++) حتى تصل إلى 5 وتتوقف الحلقة، تم استخدام الإنقاص
for (let i = 1; i <= 5; i--) {
 //يبدأ المتغير i من الرقم 1
    console.log(i); //1, 0, -1, -2, -3...
  }
*/




//137. Fix an infinite loop by adding a termination condition.
// 137. Sonlandırma koşulu ekleyerek sonsuz bir döngüyü düzeltin.
console.log("-------- task 137--------");

for (let i = 1; i <= 5; i++) {
    console.log(i);
  }


//138. Write a loop that increments a counter indefinitely and explain its behavior.
// 138. Bir sayacı süresiz olarak artıran bir döngü yazın ve davranışını açıklayın.
console.log("-------- task 138--------");

/*
let counterr =0;
while(true){
console.log(counterr);
counterr++;
}

1)تكرار لا نهائي: الشرط while(true) يبقى صحيحًا دائمًا، ولا يوجد أي شرط للتوقف (break)
2)زيادة مستمرة: العداد counterr يزداد بلا نهاية (0,1,2,3,.....)
3)يؤدي إلى تجمد المتصفح  + توقفه عن الاستجابة


*/


//139. Write an infinite loop using while and true.
// 139. while ve true kullanarak sonsuz bir döngü yazın.
/*
let counterr =0;
while(true){
console.log(counterr);
counterr++;
}

*/






//140. Write an infinite loop using for and a condition that never becomes false.
// 140. for ve hiçbir zaman false olmayan bir koşul kullanarak sonsuz bir döngü yazın.

/*
console.log("-------- task 140--------");

/*
for (let h = 0; h <= 10; h--) {
  console.log(h);
}
*/



//
//### Nested Loops
//141. Write a nested for loop to log a multiplication table.
// 141. Çarpım tablosunu konsola yazdırmak için iç içe for döngüsü yazın.
console.log("-------- task 141--------");
console.log("multiplication table to 10 : ");
for(let num1 = 1 ; num1 <= 10; num1++){

  for(let num2 = 1 ; num2 <= 10; num2++){
console.log(num1 + "*" +num2 +"=" + (num1 * num2) );
  }
}

//142. Use nested loops to iterate over a 2D array.
// 142. İki boyutlu bir dizinin elemanları üzerinde gezinmek için iç içe döngüler kullanın.
console.log("-------- task 142--------");

let matrix = [
  [10, 20, 30], //0.row
  [40, 50, 60], //1.row
  [70, 80, 90]  //2.row
];


for(let r = 0; r < matrix.length; r++){ //r= row

for(let c=0; c < matrix[r].length; c++){ //c = column

console.log(matrix[r][c]);

}

}


//143. Write a nested loop to find the transpose of a matrix.
// 143. Bir matrisin transpozunu bulmak için iç içe döngü yazın.
console.log("-------- task 143--------");

let original = [
  [1, 2, 3],
  [4, 5, 6]
];
let transposed = [];
for(let aa = 0; aa<original[0].length; aa++){ //a= row
transposed[aa]=[];
for(let bb=0; bb< original.length; bb++){ //b = column
transposed[aa][bb] = original[bb][aa];
}
}
console.log(transposed);

//144. Write a nested loop to log a pattern (e.g., a triangle of stars).
// 144. Bir desen oluşturmak ve konsola yazdırmak için iç içe döngüler yazın (örneğin, yıldızlardan oluşan bir üçgen).
console.log("-------- task 144--------");

for (let i = 1; i <= 5; i++) { // الحلقة الخارجية: للتحكم في عدد الأسطر (من 1 إلى 5)
  let row = ""; // إنشاء نص فارغ لتجميع النجوم للسطر الحالي (وإعادة تصفيره في كل سطر جديد)

  for (let b = 0; b < i; b++) { // الحلقة الداخلية: تكرار إدخال النجوم بعدد رقم السطر الحالي (i)
    row += "*"; // إضافة نجمة بجانب النجمات السابقة في نفس النص
  }

  console.log(row); // طباعة السطر الكامل للنجوم والانتقال لسطر جديد تلقائيا
}





//145. Use nested loops to flatten a 2D array into a 1D array.
// 145. İki boyutlu bir diziyi tek boyutlu bir diziye dönüştürmek için iç içe döngüler kullanın.
console.log("-------- task 145--------");

let d2 = [   // 2d array
  [1, 2, 3],
  [4, 5, 6]
];
console.log("2d array ",d2);
let d1 =[]; // 1d مصفوفة فارغة     array

for(let r = 0; r < d2.length; r++){ //r= row  تتحكم في الأسطر

for(let c=0; c < d2[r].length; c++){ //c = column تحكم في الأعمدة
d1.push(d2[r][c]); // d2 أخذ العنصر الحالي إلى داخل المصفوفة d1
}
}

console.log("1d array :",d1); // [1,2,3,4,5,6]  1d output

//### String Methods charAt toUpperCase toLowerCase includes startsWith endsWith




//146. Use charAt to log the first character of a string.
// 146. Bir metnin ilk karakterini konsola yazdırmak için charAt metodunu kullanın.
console.log("-------- task 146--------");
let str_msg = "roaa alali";
console.log(str_msg.charAt(0));

//147. Use toUpperCase to convert a string to uppercase.
// 147. Bir metni büyük harflere dönüştürmek için toUpperCase metodunu kullanın.
console.log("-------- task 147--------");
let str_msg2 = "roaa";

console.log(str_msg2.toUpperCase());
//148. Use toLowerCase to convert a string to lowercase.
// 148. Bir metni küçük harflere dönüştürmek için toLowerCase metodunu kullanın.
console.log("-------- task 148--------");
let str_msg3 = "HELLO THERE !";

console.log(str_msg3.toLowerCase());
//149. Use includes to check if a string contains a specific substring.
// 149. Bir metnin belirli bir alt metni içerip içermediğini kontrol etmek için includes metodunu kullanın.
console.log("-------- task 149--------");
let str_msg4 = "web developer !!!!!";

console.log(str_msg4.includes("developer"));


//150. Use startsWith to check if a string starts with a specific substring.
// 150. Bir metnin belirli bir alt metinle başlayıp başlamadığını kontrol etmek için startsWith metodunu kullanın.
console.log("-------- task 150--------");
let str_msg5= "my favorite color is green";
console.log(str_msg5.startsWith("my"));




//151. Use endsWith to check if a string ends with a specific substring.
// 151. Bir metnin belirli bir alt metinle bitip bitmediğini kontrol etmek için endsWith metodunu kullanın.

console.log("-------- task 151--------");
let str_msg6= "hello world";
console.log(str_msg5.endsWith("hi"));






//### String Methods Search IndexOf lastIndexOf
//152. Use search to find the position of a substring in a string.
// 152. Bir metindeki alt metnin konumunu bulmak için search metodunu kullanın.
console.log("-------- task 152--------");

let str_msg7= "javascript course task 45";

console.log(str_msg7.search("course"));//index number 11






//153. Use indexOf to find the first occurrence of a substring.
// 153. Bir alt metnin ilk geçtiği konumu bulmak için indexOf metodunu kullanın.

console.log("-------- task 153--------");

let str_msg8= "javascript language";
console.log(str_msg8.indexOf(" "));//(space) index number


//154. Use lastIndexOf to find the last occurrence of a substring.
// 154. Bir alt metnin son geçtiği konumu bulmak için lastIndexOf metodunu kullanın.
console.log("-------- task 154--------");
let str_msg9= "coding so fun";
console.log(str_msg9.lastIndexOf("so"));

//155. Use indexOf to find a character in a string.
// 155. Bir metindeki karakterin konumunu bulmak için indexOf metodunu kullanın.

console.log("-------- task 155--------");
let str_msg10= "coding so fun";
console.log(str_msg10.indexOf("f"));
//156. Use lastIndexOf to find a character in a string from the end.
// 156. Bir metindeki karakterin sondan başlayarak son geçtiği konumu bulmak için lastIndexOf metodunu kullanın.
console.log("-------- task 156--------");
let str_msg11= "coding so fun i love coding";
console.log(str_msg11.lastIndexOf("coding"));








//### String Methods toString, Concat, split
//157. Use toString to convert a number to a string.
// 157. Bir sayıyı metne dönüştürmek için toString metodunu kullanın.
console.log("-------- task 157--------");
let numbersToString = [1,2,3,5,6,7];
console.log("numbers: ", numbersToString);
console.log("convert number to string : ", numbersToString.toString());

//158. Use concat to concatenate two strings.
// 158. İki metni birleştirmek için concat metodunu kullanın.
console.log("-------- task 158--------");
let m1= "hello there";
let m2= "welcome to my website...";

let m3 = m1.concat(" ",m2);

console.log("concatenate two strings : " , m3);


//159. Use split to split a string into an array of substrings.
// 159. Bir metni alt metinlerden oluşan bir diziye ayırmak için split metodunu kullanın.
console.log("-------- task 159--------");
let array_splite = "rula,roaa,sana,bana";

console.log("array of substrings : ", array_splite.split(","));



//160. Use concat to join multiple strings

// 160. Birden fazla metni birleştirmek için concat metodunu kullanın.
console.log("-------- task 160--------");

let m4 = "hello ,my name is roaa";
let friend_names = "rula,alaa,sana,bana";
let  my_age = 22;
let my_fav_color = "green";

let concat_string =  m4.concat(" "+"my friends name: " + friend_names + " i'm "+ my_age + " years old" + "  my favorite color is :  "+ my_fav_color +"!");


console.log(concat_string);




//161. Use split to split a string by spaces.
// 161. Bir metni boşluk karakterlerine göre bölmek için split metodunu kullanın.
console.log("-------- task 161--------");

let string_splite = "hello, this is task 161";

console.log("split a string by spaces : ", string_splite.split(" "));






//
//### String Methods slice, subStr, subString
//162. Use slice to extract a part of a string.
// 162. Bir metnin belirli bir bölümünü çıkarmak için slice metodunu kullanın.
console.log("-------- task 162--------");

let text_slice= " javascript course 2026";

console.log("split a string by spaces : ", text_slice.slice(12,19));//ilk ve son ama ortası dahil 

//163. Use substr to extract a part of a string with a specific length.
// 163. Belirli bir uzunluğa sahip metin bölümünü çıkarmak için substr metodunu kullanın.
console.log("-------- task 163--------");

console.log("extract a part of a string : ",text_slice.substr(18,5));
//164. Use substring to extract a part of a string between two indices.
// 164. İki indeks arasındaki metin bölümünü çıkarmak için substring metodunu kullanın.
console.log("-------- task 164--------");
let string_message =  "2026   course";
console.log(`Extracted spaces: "${string_message.substring(4,7)}"`);

//165. Compare the behavior of slice, substr, and substring.
// 165. slice, substr ve substring metotlarının davranışlarını karşılaştırın.
console.log("-------- task 165--------");

//slice(): يحدد بداية ونهاية الجزء، ويدعم elements السالبة

//substr(): يحدد بداية الجزء وعدد الأحرف المطلوبة، وهو قديم ويفضل عدم استخدامه. (وين يبدا,كم خطوة ممكن يمشي)

//substring(): يحدد بداية ونهاية الجزء، ولا يدعم elements
//  السالبة مثل slice().





//166. Use slice to extract the last 3 characters of a string.
// 166. Bir metnin son üç karakterini çıkarmak için slice metodunu kullanın.
console.log("-------- task 166--------");

let slice_message = "hello roaa welcome...";
console.log("extract the last 3 characters : ", slice_message.slice(18,21));//-3








//### Escape Sequences
//167. Use \n to add a newline in a string.
// 167. Bir metne yeni satır eklemek için \n kullanın.
console.log("-------- task 167--------");
let newline = "add a newline in a \nstring.";
console.log(newline);

//168. Use \t to add a tab in a string.
// 168. Bir metne sekme boşluğu eklemek için \t kullanın.
console.log("-------- task 168--------");

let tab = "add a \ttab in a string."
console.log(tab);

//169. Use \\ to add a backslash in a string.
// 169. Bir metne ters eğik çizgi eklemek için \\ kullanın.
console.log("-------- task 169--------");

let backslash = " add a backslash\\in a string.";
console.log(backslash);




//170. Use \' to add a single quote in a string.
// 170. Bir metne tek tırnak eklemek için \' kullanın.

console.log("-------- task 170--------");
let slash = 'to add \'a single quote\' in a string.';
console.log(slash);

//171. Use \" to add a double quote in a string.
// 171. Bir metne çift tırnak eklemek için \" kullanın.
console.log("-------- task 171--------");

let slash2 = "to add \"a single quote\" in a string.";
console.log(slash2);







//### Object Basics with Dot Bracket Notation
//172. Access an object's property using dot notation.
// 172. Nokta gösterimini kullanarak bir nesnenin özelliğine erişin.
console.log("-------- task 172--------");

let obje ={
name : "jon",
lastName : "jack",
Age : 38,
};

console.log("last name of author: ",obje.lastName);




//173. Access an object's property using bracket notation.
// 173. Köşeli parantez gösterimini kullanarak bir nesnenin özelliğine erişin.
console.log("-------- task 173--------");

let person = {
    name: "Roaa",
    age: 23
};

console.log(person["age"]);

console.log(person["name"]);

//174. Add a new property to an object using dot notation.
// 174. Nokta gösterimini kullanarak bir nesneye yeni bir özellik ekleyin.
console.log("-------- task 174--------");
console.log("before Add a new property to object : ",person);

person.job= "web developer";


console.log("after Add a new property to object : ",person);




//175. Add a new property to an object using bracket notation.
// 175. Köşeli parantez gösterimini kullanarak bir nesneye yeni bir özellik ekleyin.
console.log("-------- task 175--------");

console.log("before Add a new property to object : ",person);

person["fav_color"]= "green";


console.log("after Add a new property to object : ",person);



//176. Delete a property from an object using dot notation.
// 176. Nokta gösterimini kullanarak bir nesnenin özelliğini silin.
console.log("-------- task 176--------");

console.log("before delete a property to object : ",person);

delete person.age;


console.log("after delete a property to object : ",person);


//
//### Adding, Modifying Deleting Properties
// 177. Bir nesneye yeni bir özellik ekleyin.
//177. Add a new property to an object.
console.log("-------- task 177 ---------");

const user = {
  name: "Ali",
  age: 34
};

user.email = "ali12345@gmail.com";

console.log("Add a new property : " , user);



//178. Modify an existing property of an object.

// 178. Bir nesnenin mevcut bir özelliğini değiştirin.
console.log("-------- task 178 ---------");

user.age= 23;

console.log("Update a property : " , user);

//179. Delete a property from an object.
// 179. Bir nesnenin bir özelliğini silin.
console.log("-------- task 179 ---------");

delete user.name;
console.log("delete a property : " , user);


//180. Check if a property exists in an object using in.
// 180. in operatörünü kullanarak bir özelliğin nesnede bulunup bulunmadığını kontrol edin.
console.log("-------- task 180 ---------");

const user2 = {
  name: "rula",
  age: 25, friennds :"sara"
};

console.log("Is email in user2?", "email" in user2); // output: false

//181. Use Object.keys to list all the properties of an object.
// 181. Bir nesnenin tüm özelliklerini listelemek için Object.keys metodunu kullanın.
console.log("-------- task 181 ---------");
for(let val of Object.keys(user2) ){
console.log(val);
}
//
//### Object Methods This Keyword
//182. Create an object with a method that uses this to access its properties.

// 182. Özelliklerine erişmek için this kullanan bir metoda sahip nesne oluşturun.
console.log("-------- task 182 ---------");

let user_info = {
name : "bayan ali",
birthYear : 2002,
job :"student",

findThis : function(){

console.log(`find propeeties by this method : ${this.birthYear} `);
}
,
showFullDetails: function () {
  
    console.log(`User: ${this.name}, ${this.findThis()}`);
  }

};

user_info.findThis();


//183. Use this in a method to call another method of the same object.
// 183. Aynı nesnenin başka bir metodunu çağırmak için bir metotta this kullanın.
console.log("-------- task 183 ---------");

let user_info2 = {
  name: "bana",
  birthmonth: "may",
  job: "student",

  findThis2: function () {
    return `Birth month: ${this.birthmonth}`;
  },

  showFullDetails: function () {
  
    console.log(`User: ${this.name}, ${this.findThis2()}`);
  }
};


user_info2.showFullDetails();





//184. Use this in a method to return a formatted string with object properties.
// 184. Nesnenin özelliklerini biçimlendirilmiş bir metin olarak döndürmek için bir metotta this kullanın.

console.log("-------- task 184 ---------");

let user_info3 = {
  name: "noor",
  country : "turkey",
  job: "student",

  getFormattedInfo: function () {
    return `${this.name} is a ${this.job} she live in ${this.country}.`;
  }
};

console.log(user_info3.getFormattedInfo());








//185. Explain the behavior of this in a comment.
// 185. this anahtar kelimesinin davranışını bir yorum satırında açıklayın
//this : تعني «هذا الكائن»، وتستخدم للوصول إلى خصائصه

//186. Write a function that loses the context of this and explain why.
// 186. this bağlamını kaybeden bir fonksiyon yazın ve bunun nedenini açıklayın.

console.log("-------- task 186 ---------");

const user5 = {
  name: "Roaa",
  greet: function () {
    console.log("Hello, " + this.name);
  }
};

user5.greet(); // output: Hello, Roaa
//فصل الدالة (Method) عن الكائن وتعيينها لمتغير (يفقد سياق this):
const standaloneGreet = user5.greet;
standaloneGreet(); // output: Hello, undefined

//طريقة الاستدعاء: قيمة this تتحدد بكيفية استدعاء الدالة وليس بمكان كتابتها.
//
//user.greet(): الكائن user يكون هو this لأن الاستدعاء تم عن طريق النقطة مباشرة.
//
//standaloneGreet(): عند فصل الدالة ونقلها لمتغير منفصل، تفقد ربطها بـ user وتتحول this إلى النطاق العام (window أو undefined).
//
//النتيجة: عدم وجود name في النطاق العام يرجع النتيجة undefined




//### Traversing Object Entries
//187. Use for-in to iterate over an object's properties.

// 187. Bir nesnenin özellikleri üzerinde gezinmek için for-in kullanın.
console.log("-------- task 187 ---------");
let user6 = {
  name: "rula",
  age: 25, friend :"sara"
};

for(let key in user6){
  console.log(key,user6[key]);
}



//188. Use Object.keys to iterate over an object's keys.
// 188. Bir nesnenin anahtarları üzerinde gezinmek için Object.keys kullanın.
console.log("-------- task 188 ---------");


for (let key of Object.keys(user6)) {
  console.log(key);
}





//189. Use Object.values to iterate over an object's values.
// 189. Bir nesnenin değerleri üzerinde gezinmek için Object.values kullanın.

console.log("-------- task 189 ---------");


for (let key of Object.values(user6)) {
  console.log(key);
}





//190. Use Object.entries to iterate over an object's key-value pairs.
// 190. Bir nesnenin anahtar-değer çiftleri üzerinde gezinmek için Object.entries kullanın.
console.log("-------- task 190 ---------");

for (let [key,value] of Object.entries(user6)) {
  console.log(`${key} : ${value}`);
}


//191. Write a function that logs each key-value pair of an object.

// 191. Bir nesnenin her anahtar-değer çiftini konsola yazdıran bir fonksiyon yazın.
console.log("-------- task 191 ---------");

function KeyValue(obj) {
  for (let [key, value] of Object.entries(obj)) {
    console.log(`${key} : ${value}`);
  }
}

const user7 = {
  name: "roaa",
  age: 22,
  job: "developer"
};

KeyValue(user7);
//### Object Destructuring
//192. Use destructuring to extract properties from an object.
// 192. Bir nesnenin özelliklerini çıkarmak için destructuring kullanın.
console.log("-------- task 192 ---------");
let person3 = {
    names: "Roaa",
    ages: 23
};

let { names, ages } = person3;
console.log(names); // output: Roaa
console.log(ages);  // output: 23

console.log("Extracted values:", names, ages);

//193. Use destructuring to assign default values to properties.
// 193. Destructuring kullanarak özelliklere varsayılan değerler atayın.
console.log("-------- task 193 ---------");
let person4 = {
    nameof: "Roaa",
    ageof: 23
};

let { nameof, ageof , jobof = "Developer"} = person4;//jopof =default value
console.log(nameof); // output: Roaa
console.log(ageof);  // output: 23
console.log(jobof);  // output: 23

console.log("Extracted values:", nameof, ageof,jobof);
//194. Use destructuring to rename properties.
// 194. Destructuring kullanarak özelliklerin adlarını değiştirin.
console.log("-------- task 194 ---------");
let person5 = {
    name2: "Roaa",
    age2: 23,
    job2 : "Developer"
};

let { name2: fullName, age2: userAge, job2: userJob } = person5;
console.log(fullName); // Roaa
console.log(userAge);  // 23
console.log(userJob);  // Developer

console.log("Extracted values:", fullName, userAge, userJob);


// 195. Bir fonksiyon parametresinde destructuring kullanın.
//195. Use destructuring in a function parameter.
console.log("-------- task 195 ---------");
let person6 = {
    name3: "Roaa",
    age3: 23,
    job3 : "Developer",
};
 function destructuring({name3,age3,job3}){
return `${name3}, ${age3}, ${job3}`;
    }

console.log("Extracted values:", destructuring(person6));



//196. Destructure nested objects.
// 196. İç içe geçmiş nesnelerde destructuring kullanın.

console.log("-------- task 196 ---------");
let person7 = {
    name3: "Roaa",
    age3: 23,
    job3 : "Developer",

    person8 : {
friendName2:"bana" , age4 : 24
    }
};


let {name3,age3,job3}= person7;
let {friendName2,age4} =person7.person8;

console.log(name3); // Roaa
console.log(age3);  // 23
console.log(job3);  // Developer

console.log(friendName2); // bana
console.log(age4);  // 24


//
//### Cloning an Object
// 197. Bir nesneyi kopyalamak için spread operatörünü kullanın.
//197. Use the spread operator to clone an object.
console.log("-------- task 197 ---------");
let originalPerson = { name: "Roaa", age: 23 };

let clonedPerson = {};

clonedPerson.name = originalPerson.name;
clonedPerson.age = originalPerson.age;
console.log("cloned object = ",clonedPerson);


//198. Use Object.assign to clone an object.
// 198. Bir nesneyi kopyalamak için Object.assign kullanın.
console.log("-------- task 198 ---------");

const copuser = Object.assign({},originalPerson);
console.log("cloned object by assign  = ",copuser);


// 199. Bir nesnenin derin kopyasını oluşturan bir fonksiyon yazın.
//199. Write a function that performs a deep clone of an object.
console.log("-------- task 199 ---------");


let originalPerson3 = { name: "ali", age: 26 };

function cloned(person) {
    return {
        name: person.name,
        age: person.age
    };
}

let copiedPerson = cloned(originalPerson3);

console.log(copiedPerson);

// Yüzeysel kopyalama ile derin kopyalamanın davranışlarını karşılaştırın.
//200. Compare the behavior of shallow and deep clones
console.log("-------- task 200 ---------");

//لنسخ السطحي : ينسخ الخصائص المباشرة في المستوى الأول فقط، وتظل الكائنات المتداخلة تشترك في نفس المرجع بالذاكرة، مما يعني أن تعديل أي عنصر متداخل في النسخة الجديدة سيغير الكائن الأصلي أيضاً.
// 

//أما النسخ العميق:  فيقوم بنسخ الكائن بجميع مستوياته وكائناته المتداخلة إلى أماكن جديدة تماماً في الذاكرة، مما يضمن استقلالية تامة بحيث لا يؤثر أي تعديل في النسخة الجديدة على الكائن الأصلي مطلقا.
