// A. Part 1: Coding Questions (7.5 Grade):
// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// • Output Example: 130
let num = Number("123") + 7;
console.log(num);

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"
let value = "";
if (!value) {
  console.log("Invalid");
}

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9
for (let i = 0; i < 10; i++) {
  if (i % 2) {
    console.log(i);
  }
}

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]
let arr = [1, 2, 11, 23, 24, 32, 38];
arr = arr.filter((i) => !(i % 2));
console.log(arr);

// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [...arr1, ...arr2];
console.log(arr3);

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”
const day = 3;
switch (day) {
  case 1:
    console.log("Saturday");
    break;

  case 2:
    console.log("Sunday");
    break;

  case 3:
    console.log("Monday");
    break;

  case 4:
    console.log("Tuesday");
    break;

  case 5:
    console.log("Wednesday");
    break;

  case 6:
    console.log("Thursday");
    break;

  case 7:
    console.log("Friday");
    break;

  default:
    console.log("Error");
}

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]
const words = ["a", "ab", "abc"];
words.map((i) => console.log(i.length));

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”
let number = 15;
if (!(number % 3) && !(number % 5)) {
  console.log("Divisible by both");
} else if (!(number % 3)) {
  console.log("Divisible by 3");
} else if (!(number % 5)) {
  console.log("Divisible by 5");
} else console.log("not Divisible by both");

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25
const square = (x) => console.log(x ** 2);
square(5);

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'
function formattedstring({ name, age }) {
  return `${name} is ${age} years old`;
}
console.log(formattedstring({ name: "John", age: 25 }));

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15
function getSum(...nums) {
  return nums.reduce((total, num) => total + num, 0);
}
console.log(getSum(1, 2, 3, 4, 5));

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
getMessage().then((message) => {
  console.log(message);
});

// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7
const largest = (arr) => {
  console.log(Math.max(...arr));
};
largest([1, 3, 7, 2, 4]);
// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]
function getKeys(obj) {
  return Object.keys(obj);
}
const person1 = {
  name: "John",
  age: 30,
};
console.log(getKeys(person1));

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]
function splitsString(str) {
  return str.split(" ");
}
console.log(splitsString("The quick brown fox"));

// B. Part 2: Essay Questions (2.5 Grade):
//* 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
//& (forEach) is used to loop through arrays and execute a function for every element.
//& (for...of) is used to loop for the values of an iterable array or object .

//* 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
//& Hoisting means JavaScript moves variable and function declarations to the top before execution.
//& TDZ (Temporal Dead Zone) is the period where let and const variables exist but cannot be accessed before their declaration.

//* 3. What are the main differences between == and ===? (0.5 Grade)
//& (==) is for showing whether values are equal or not only.
//& (===) is for showing whether values are equal or not and their types are also equal.

//* 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
//& (try) is used to execute code that may cause an error.
//& (catch) is used to catch and handle the error without stopping the program.
//& It is important in async operations because it handles API or network errors safely.

//* 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
//& Type conversion is when the i changes a value from one type to another manually.
//& Type coercion is when JavaScript changes the type automatically during an operation.
