//Task: Write a function addToArray that takes an array and an element as arguments, adds the element to the array, and returns the new array.
//
const array = ['a','b','c']; //array
console.log(array); //output : ['a', 'b', 'c']

const addToArray = function(array,element){

array.push(element);
return array ;
}

const newArray = addToArray(array, 'd'); //newArray
console.log(newArray); // new output: ['a', 'b', 'c', 'd']

//Task: Write a function removeFromArray that takes an array and an element as arguments, removes the element from the array using indexOf and splice, and returns the new array.
//
const names = ['roaa','rula','sara']; //array
console.log(names); //output : ['roaa','rula','sara']
const RemoveFromArray = function(array,element){
const index = array.indexOf(element);
array.pop();
return array;
}

console.log(RemoveFromArray(names,'sara'));

//Task: Write a function addToFront that takes an array and an element as arguments, adds the element to the front of the array using unshift, and returns the new array.
//


const array2 = [2,3,4,5,6,7,8,9]; //array
console.log(array2); //output : [2,3,4,5,6,7,8,9]

const addToFront = function(array,element){

array.unshift(element);
return array ;
}

const newarray = addToFront(array2, 1); //newArray
console.log(newarray); // new output: [1,2,3,4,5,6,7,8,9]



//Task: Write a function removeFromEnd that takes an array as an argument, removes the last element from the array using pop, and returns the removed element.
//

const array3 = ['red', 'yellow', 'green', 'white', 'purple', 'black'];

const removeFromEnd = function(array) {
  const removedElement = array.pop(); 
  return removedElement;     
}

const removed = removeFromEnd(array3);

console.log(removed); // output: 'black' 
console.log(array3);  //new output: ['red', 'yellow', 'green', 'white', 'purple'] 



//Task: Write a function addToEnd that takes an array and an element as arguments, adds the element to the end of the array using push, and returns the new array.

const array4 = ['h','e','l','l']; //array
console.log(array4); //output : ['h','e','l','l']

const addToEnd = function(array,element){

array.push(element);
return array ;
}
const NewArray = addToEnd(array4, 'o'); //newArray
console.log(NewArray); // new output: ['h','e','l','l','o']

//Task: Write a function findElement that takes an array and an element as arguments and returns the index of the element using indexOf. If the element is not found, return -1.
const countries = ['turkey','syria','iraq','egypt']; //array
console.log(countries);
const findElement = function(array,element){

return array.indexOf(element);
}

console.log(findElement(countries, 'turkey')); // output: 0

const result = findElement(countries, 'korea');
console.log(result); // output: -1




//Task: Write a function elementExists that takes an array and an element as arguments and returns true if the element is found in the array using includes, otherwise false.

const letters = ['a','b','c','d','e','f','g','h']; //array
console.log(letters);//output : ['a','b','c','d','e','f','g','h']

const elementExists = function(array,element){

return array.includes(element);
}

console.log(elementExists(letters, 'e')); // true
console.log(elementExists(letters, 'z')); // false

//Task: Write a function isArrayEmpty that takes an array as an argument and returns true if the array is empty, otherwise false.

const empty = [];
console.log(empty); // Output: []

const isArrayEmpty = function(array) {
    return array.length === 0; 
}

if (isArrayEmpty(empty)) {
    console.log(true); 
} else {
    console.log(false);
}



//Task: Write a function checkFirstElement that takes an array and an element as arguments and checks if the first element of the array is equal to the given element. Return true if they are equal, otherwise false.
const array_first = ['one', 'tow', 'three', 'four'];
console.log(array_first);

const checkFirstElement = function(array, element) {
    return array[0] === element; 
}

if (checkFirstElement(array_first, 'one')) {
    console.log("true");  //first element 'one' so it is true
} else {
    console.log("false");
}

//Task: Write a function getDayName that takes a number between 0 and 6 as an argument and returns the corresponding day of the week using a switch statement

const getDayName = function(dayNumber) {
    switch (dayNumber) {
        case 0: return 'sunday';
        case 1: return 'monday';
        case 2: return 'tuesday';
        case 3: return 'wednesday';
        case 4: return 'thursday';
        case 5: return 'friday';
        case 6: return 'saturday';
        default: return 'no day at this index';
    }
};


console.log(getDayName(2)); // Output: tuesday
console.log(getDayName(7)); // Output: no day at this index
console.log(getDayName(4)); // Output: thursday