// Chap1 
// Ans 1
// function showDateTime() {
//     var currentDate = new Date();
//     document.write(currentDate);
// }
// showDateTime();

// Ans 2
// function greetUser() {
//     var firstName = prompt("Enter your first name:");
//     var lastName = prompt("Enter your last name:");
//     var fullName = firstName + " " + lastName;
//     document.write("Hello " + fullName + "!");
// }
// greetUser();

// Ans 3

// function addNumbers() {
//     var num1 = +prompt("Enter first number:");
//     var num2 = +prompt("Enter second number:");
//     var sum = num1 + num2;
//     return sum;
// }
// document.write("Sum of two numbers: " + addNumbers());

// Ans 4 

// function calculator(num1, num2, operator) {
//     var result;

//     if (operator === "+") {
//         result = num1 + num2;
//     }
//     else if (operator === "-") {
//         result = num1 - num2;
//     }
//     else if (operator === "*") {
//         result = num1 * num2;
//     }
//     else if (operator === "/") {
//         result = num1 / num2;
//     }
//     else {
//         result = "Invalid operator";
//     }

//     return result;
// }

// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var operator = prompt("Enter operator (+, -, *, /):");

// document.write("Result: " + calculator(num1, num2, operator));

// Ans 5 

// function square(num) {
//     return num * num;
// }

// var num = +prompt("Enter a number:");

// document.write("Square of " + num + " is " + square(num));

// Ans 6

// function factorial(num) {
//     var result = 1;

//     for (var i = 1; i <= num; i++) {
//         result = result * i;
//     }

//     return result;
// }

// var num = +prompt("Enter a number:");

// document.write("Factorial of " + num + " is " + factorial(num));

// Ans 7

// function counting(start, end) {
//     for (var i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }

// var start = +prompt("Enter starting number:");
// var end = +prompt("Enter ending number:");

// counting(start, end);

// Ans 8

// function calculateHypotenuse() {

//     var base = +prompt("Enter base:");
//     var perpendicular = +prompt("Enter perpendicular:");

//     function calculateSquare(num) {
//         return num * num;
//     }

//     var hypotenuse = Math.sqrt(
//         calculateSquare(base) + calculateSquare(perpendicular)
//     );

//     return hypotenuse;
// }

// document.write("Hypotenuse = " + calculateHypotenuse());

// Ans 9 

// function calculateArea(width, height) {
//     return width * height;
// }

// var width = +prompt("Enter width:");
// var height = +prompt("Enter height:");

// document.write("Arguments as value: " + calculateArea(width, height) + "<br>");
// document.write("Arguments as variables: " + calculateArea(width, height));

// Ans 10 

// function checkPalindrome(str) {
//     var reverse = "";

//     for (var i = str.length - 1; i >= 0; i--) {
//         reverse += str[i];
//     }

//     if (str === reverse) {
//         return "It is a palindrome.";
//     } else {
//         return "It is not a palindrome.";
//     }
// }

// var word = prompt("Enter a word:");

// document.write(checkPalindrome(word));

// Ans 11

// function capitalizeWords(str) {
//     var result = "";

//     for (var i = 0; i < str.length; i++) {
//         if (i === 0 || str[i - 1] === " ") {
//             result += str[i].toUpperCase();
//         } else {
//             result += str[i];
//         }
//     }

//     return result;
// }

// var text = prompt("Enter a string:");

// document.write(capitalizeWords(text));

// Ans 12 

// function findLongestWord(str) {
//     var words = str.split(" ");
//     var longestWord = "";

//     for (var i = 0; i < words.length; i++) {
//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }

//     return longestWord;
// }

// var text = prompt("Enter a string:");

// document.write("Longest word: " + findLongestWord(text));

// Ans13 

// function countLetter(str, letter) {
//     var count = 0;

//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }

//     return count;
// }

// var text = prompt("Enter a string:");
// var letter = prompt("Enter a letter:");

// document.write("Occurrences: " + countLetter(text, letter));

// Ans 14

// function calcCircumference(radius) {
//     var circumference = 2 * Math.PI * radius;
//     document.write("The circumference is " + circumference + "<br>");
// }

// function calcArea(radius) {
//     var area = Math.PI * radius * radius;
//     document.write("The area is " + area);
// }

// var radius = +prompt("Enter the radius:");

// calcCircumference(radius);
// calcArea(radius);



// CHAP2

// Ans 1
// function power(a, b) {
//     var result = 1;

//     for (var i = 1; i <= b; i++) {
// //         result = result * a;
//     }

//     return result;
// }

// var a = +prompt("Enter the base:");
// var b = +prompt("Enter the power:");

// document.write("Answer: " + power(a, b));

// Ans 2
// function checkLeapYear(year) {
//     if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
//         return "Leap Year";
//     } else {
//         return "Not a Leap Year";
//     }
// }

// var year = +prompt("Enter a year:");

// document.write(checkLeapYear(year));

// Ans 3

// function calculateS(a, b, c) {
//     return (a + b + c) / 2;
// }

// function calculateArea(a, b, c) {
//     var S = calculateS(a, b, c);
//     var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
//     return area;
// }

// var a = +prompt("Enter side a:");
// var b = +prompt("Enter side b:");
// var c = +prompt("Enter side c:");

// document.write("Area of triangle = " + calculateArea(a, b, c));

// Ans 4

// function average(marks1, marks2, marks3) {
//     return (marks1 + marks2 + marks3) / 3;
// }

// function percentage(marks1, marks2, marks3) {
//     var total = marks1 + marks2 + marks3;
//     return (total / 300) * 100;
// }

// function mainFunction() {
//     var marks1 = +prompt("Enter marks of Subject 1:");
//     var marks2 = +prompt("Enter marks of Subject 2:");
//     var marks3 = +prompt("Enter marks of Subject 3:");

//     var avg = average(marks1, marks2, marks3);
//     var percent = percentage(marks1, marks2, marks3);

//     document.write("Average Marks: " + avg + "<br>");
//     document.write("Percentage: " + percent + "%");
// }

// mainFunction();

// Ans 5

// function myIndexOf(text, character) {
//     for (var i = 0; i < text.length; i++) {
//         if (text[i] === character) {
//             return i;
//         }
//     }

//     return -1;
// }

// var text = prompt("Enter a string:");
// var character = prompt("Enter a character:");

// var result = myIndexOf(text, character);

// document.write("Index of '" + character + "' is: " + result);

// Ans 6

// function removeVowels(sentence) {
//     var result = "";

//     for (var i = 0; i < sentence.length; i++) {
//         if (
//             sentence[i] !== "a" &&
//             sentence[i] !== "e" &&
//             sentence[i] !== "i" &&
//             sentence[i] !== "o" &&
//             sentence[i] !== "u" &&
//             sentence[i] !== "A" &&
//             sentence[i] !== "E" &&
//             sentence[i] !== "I" &&
//             sentence[i] !== "O" &&
//             sentence[i] !== "U"
//         ) {
//             result = result + sentence[i];
//         }
//     }

//     return result;
// }

// var sentence = prompt("Enter a sentence:");

// document.write("Sentence without vowels: " + removeVowels(sentence));


// Ans 7

// function countVowels(text) {
//     var count = 0;

//     for (var i = 0; i < text.length - 1; i++) {

//         var pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

//         switch (pair) {
//             case "ae":
//             case "ai":
//             case "ao":
//             case "au":
//             case "ea":
//             case "ei":
//             case "eo":
//             case "eu":
//             case "ia":
//             case "ie":
//             case "io":
//             case "iu":
//             case "oa":
//             case "oe":
//             case "oi":
//             case "ou":
//             case "ua":
//             case "ue":
//             case "ui":
//             case "uo":
//                 document.write(pair + "<br>");
//                 count++;
//                 break;
//         }
//     }

//     document.write("Total occurrences: " + count);
// }

// var sentence = prompt("Enter a sentence:");

// countVowels(sentence);

// Ans 8
// function meter(km) {
//     return km * 1000;
// }

// function feet(km) {
//     return km * 3280.84;
// }

// function inches(km) {
//     return km * 39370.08;
// }

// function centimeters(km) {
//     return km * 100000;
// }

// var distance = +prompt("Enter distance between two cities in kilometers:");

// document.write("Distance in meters: " + meter(distance) + "<br>");
// document.write("Distance in feet: " + feet(distance) + "<br>");
// document.write("Distance in inches: " + inches(distance) + "<br>");
// document.write("Distance in centimeters: " + centimeters(distance));

// Ans 9

// var hours = +prompt("Enter the number of hours worked:");

// if (hours > 40) {
//     var overtimeHours = hours - 40;
//     var overtimePay = overtimeHours * 12;

//     document.write("Overtime Pay: Rs. " + overtimePay);
// } else {
//     document.write("No overtime pay.");
// }

// ans 10
// var amount = +prompt("Enter amount:");

// var notes100 = Math.floor(amount / 100);
// amount = amount % 100;

// var notes50 = Math.floor(amount / 50);
// amount = amount % 50;

// var notes10 = Math.floor(amount / 10);

// document.write("100 rupee notes: " + notes100 + "<br>");
// document.write("50 rupee notes: " + notes50 + "<br>");
// document.write("10 rupee notes: " + notes10);



// CHAPTER EVENT3 

// ANS 3 
// function deleteRow(button) {
//     button.parentNode.parentNode.remove();
// }

// // ANS 4
// function changeImage() {
//     document.getElementById("myImage").src = "space2.jpg";
// }

// function firstImage() {
//     document.getElementById("myImage").src = "space1.jpg";
// }

// // Ans 5

// var count = 0;

// function increase() {
//     count++;
//     document.getElementById("counter").innerHTML = count;
// }

// function decrease() {
//     count--;
//     document.getElementById("counter").innerHTML = count;
// }