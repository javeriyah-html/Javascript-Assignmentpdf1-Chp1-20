///////////// Chp no 1 Alerts
/* Q no 1
alert ("Welcome to our website!");

var username = prompt ("Enter your Name");
alert ("Welcome to our website, " + username + "!");
*/

/* Q no 2
document.writeln("<h1><b>Welcome to our website!</b></h1>");
*/

/* Q no 3
alert (`"Welcome to Javscript Webpage..." 
"The code is very tough"`);
*/

/* Q no 4
alert("Welcome to Javscript Webpage...");
alert("The code is very tough");
alert("But in sha allah we'll do our best");
*/

/* miss sy pochna hai ya ////////////////////////////////////
document.getElementById("myalert").style.display="block";
function closeAlert(){}
document.getElementById("myAlert").style.display= "none";
*/ ///////////////////////////////////////////////////////


/* Q no 5
alert("Hello... I can run JS through my web browser's console")
console.log("Hello... I can run JS through my web browser's console")
*/

/* Qno 6 answer is in html file */

/* Q no 7
a) Head
*/

///////////// Chp no 2 Variables For Strings

/* Q no 1
var username;
let username;
*/

/* Q no 2
var myName = "Javeriyah Fatima";
let myName = "Javeriyah Fatima";

console.log(myName);
*/

/* Q no 3
var message;
message= "Hello Pretty Peoples";
alert(message);

console.log(message);
*/

/* Q no 4
var studentName = " Javeriyah Fatima"
var studentAge = " 20 years old";
var studentCourse = " Web and App Development";
var studentInstitute = " SMIT"

alert("Student Name;" + studentName);
alert("Student Age;" + studentAge);
alert("Student Course;" + studentCourse);
alert("Student Institute;" + studentInstitute);

console.log(studentName + studentAge + studentCourse + studentInstitute);
*/

/* Q no 5
var message = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(message);
*/

/* Q no 6
var email = " javeriyah389@gmail.com";
alert("My email address is" + email);

console.log(email);
*/

/* Q no 7
var book = " A smarter way to learn JAVASCRIPT";
alert("I'm trying to learn from the Book" + book);
*/

/* Q no 8
document.writeln("<b>Yeah! I can write HTML content through JAVASCRIPT</b>")
*/

/* Q no 9
var text = "Yeah! I can write HTML content through JAVASCRIPT";
alert(text);

document.writeln(text);
*/

///////////// Chp no 3 Variables For Numbers

/* Q no 1
var age = 19;
alert("I am " + age + " years old");

console.log(age)
*/

/* Q no 2
var count = 14;
alert("You have visited this site " + count + " times")
*/

/* Q no 3
var birthYear = 2006;
document.writeln("My birth year is " + birthYear + "<br>");

document.writeln("Data type of my declared variable is " + typeof birthYear)
*/

/* Q no 4
var visitorName = "John Doe";
var productTitle = "T-shirt's";
var quantity = 5;

document.writeln(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store.");
*/

///////////// Chp no 4 Variables Names: Legal and Illegal

/* Q no 1
var name = "Javeriyah" , age = "19" , city = "Karachi";

let name = "Javeriyah" , age = "19" , city = "Karachi";

const name = "Javeriyah" , age = "19" , city = "Karachi";
*/

/* Q no 2
// Legal variables
var name;
var username;
var _age;
var $price;
var marks153;

// Illegal variables
// let 123name;      // cannot start with number
// let user-name;    // hyphen not allowed
// let var;          // reserved keyword
// let first name    // space not allowed
// let @email        // special characters not allowed
*/

/* Q no 3
a) document.writeln("<b>Rules for naming JS variables</b>" + "<br>" + "<br>");

b) document.writeln("Variable names can only contain letters, digits, underscore(_), and dollar sign$." + "<br>");

c) document.writeln("Variable must begin with a letter, underscore(_), or dollar sign$." + "<br>");

d) document.writeln("Variable names are case sensitive." + "<br>")

e) document.writeln("Variable names should not be JS keywords." + "<br>");
*/

///////////// Chp no 5 Math Expressions

/* Q no 1 Addition
var num1 = 5;
var num2 = 9;

var sum = num1 + num2;

document.writeln("Sum of " + num1 + " and " + num2 + " is " + sum);
*/

/* Subtraction Q no 2
var num1 = 5;
var num2 = 9;

var sum = num1 - num2;

document.writeln("Sum of " + num1 + " and " + num2 + " is " + sum )
*/

/* Multiplication
var num1 = 5;
var num2 = 9;

var sum = num1 * num2;

document.writeln("Multiplicatin of " + num1 + " and " + num2 + " is " + sum)
*/

/* Division
var num1 = 5;
var num2 = 9;

var sum = num1 / num2;

document.writeln("Division of " + num1 + " and " + num2 + " is " + sum)
*/

/* Q no 3
// a. Declare a variable
let num;

// b. Show the value after declaration 
document.writeln("Value after variable declaration is: " + num + "<br>");

// c. Initialize the variable with some number
num = 4;

// d. Show the initial value
document.writeln("Initial value: " + num + "<br>");

// e. Increment the value
num++;

// f. Show the value after increment
document.writeln("Value after increment is: " + num + "<br>");

// g. Add 7 to the variable
num += 7;

// h. Show the value after addition
document.writeln("Value after addition is: " + num + "<br>");

// i. Decrement the value
num --;

// j. Show the value after decrement
document.writeln("Value after decrement is: " + num + "<br>");

// k. Show the remainder after dividing by 3
var remainder = num % 3;

// l. Display the remainder in required format
document.writeln("The remainder is: " + remainder);
*/

/* Q no 4
let price = 600;
let totalCost = price * 5

document.writeln("The cost of buying 5 movie tickets is: " + totalCost + "PKR")
*/

/* Q no 5
for (let i=1; i<=10; i++){
    document.writeln(`4 X ${i} = ${i * 4}` + "<br>")
}
*/

/* Q no 6
// a. Store a Celsius temperature
let celsius = 25;

// b. Convert Celsius to Fahrenheit
let fahrenheit = (celsius * 9/5) + 32;
document.writeln(celsius + "°C is " + fahrenheit + "°F <br>");

// c. Store a Fahrenheit temperature
let fahrenheitTemp = 70;

// d. Convert Fahrenheit to Celsius
let celsiusTemp = (fahrenheitTemp - 32) * 5/9;
document.writeln(fahrenheitTemp + "°F is " + celsiusTemp + "°C");
*/   

/* Q no 7
// Store product details
let productName = "Laptop";
let price = 50000;      // price per item
let quantity = 2;       // number of items
let taxRate = 0.10;     // 10% tax
let shippingCharges = 500;

// Calculate subtotal
let subtotal = price * quantity;

// Calculate tax
let tax = subtotal * taxRate;

// Calculate total amount
let totalAmount = subtotal + tax + shippingCharges;

// Display checkout details
console.log("Product: " + productName);
console.log("Price per item: Rs " + price);
console.log("Quantity: " + quantity);
console.log("Subtotal: Rs " + subtotal);
console.log("Tax (10%): Rs " + tax);
console.log("Shipping Charges: Rs " + shippingCharges);
console.log("Total Amount to Pay: Rs " + totalAmount);
*/

///////////// Chp no 12 nd 13 If...Else and Else If statement, Testing set of conditions

/* Q no 1 pochna hai ya bii miss sy
// Take a character input
let input = prompt("Enter a single character:");

// Get ASCII code of the character
let ascii = input.charCodeAt(0);

// Check conditions using ASCII ranges
if (ascii >= 48 && ascii <= 57) {
    console.log("It is a Number.");
}
else if (ascii >= 65 && ascii <= 90) {
    console.log("It is an Uppercase Letter.");
}
else if (ascii >= 97 && ascii <= 122) {
    console.log("It is a Lowercase Letter.");
}
else {
    console.log("It is neither a number nor a letter.");
}
*/

/* Q no 2
// Take two integer inputs
let num1 = prompt("Enter first integer:");
let num2 = prompt("Enter second integer:");

// Compare numbers
if (num1 > num2) {
    console.log("First number is larger: " + num1);
}
else if (num2 > num1) {
    console.log("Second number is larger: " + num2);
}
else {
    console.log("Both numbers are equal.");
}
*/

/* Q no 3
// Take input from user
let number = prompt("Enter a number:");

// Check whether the number is positive, negative, or zero
if (number > 0) {
    alert("The number is positive.");
} else if (number < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}
*/

/* Q no 4
function isVowel(char) {
    // Convert to lowercase to handle uppercase letters
    char = char.toLowerCase();
    
    if (char.length !== 1) {
        return false; // Not a single character
    }

    return char === 'a' || 
           char === 'e' || 
           char === 'i' || 
           char === 'o' || 
           char === 'u';
}

// Example usage:
console.log(isVowel('a')); // true
console.log(isVowel('B')); // false
console.log(isVowel('e')); // true
*/

/* Q no 5
// a. Store correct password in a JS variable
var correctPassword = "javeriyah123";

// b. Ask user to enter his/her password
var userPassword = prompt("Enter your password:");

// c. Validate the two passwords

// i. Check if user has entered password
if (userPassword) {
    alert("Please enter your password");
} 
// ii. Check if both passwords are same
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} 
else {
    alert("Incorrect password");
}
*/

/* Q no 6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

console.log(greeting);
*/

/* Q no 7
let time = prompt("Enter time in 24-hour format (e.g., 1900):");
time = parseInt(time);

if (time >= 0 && time < 1200) {
    if (time === 0) {
        console.log("12:00 AM");
    } else if (time < 100) {
        console.log("12:" + (time < 10 ? "0" + time : time) + " AM");
    } else {
        let hour = Math.floor(time / 100);
        let minutes = time % 100;
        console.log(hour + ":" + (minutes < 10 ? "0" + minutes : minutes) + " AM");
    }
} 
else if (time >= 1200 && time < 2400) {
    if (time === 1200) {
        console.log("12:00 PM");
    } else {
        let hour = Math.floor(time / 100) - 12;
        let minutes = time % 100;
        console.log(hour + ":" + (minutes < 10 ? "0" + minutes : minutes) + " PM");
    }
} 
else {
    console.log("Invalid time format");
}
*/

///////////// Chp no 14 - 16 Arrays

/* 
// 1. Declare an empty array using JS literal notation
var studentNames = [];


// 2. Declare an empty array using JS object notation
var studentNamesObj = new Array();


// 3. Declare and initialize a strings array
var fruits = ["Apple", "Banana", "Mango", "Orange"];


// 4. Declare and initialize a numbers array
var numbers = [10, 20, 30, 40, 50];


// 5. Declare and initialize a boolean array
var flags = [true, false, true, false];


// 6. Declare and initialize a mixed array
var mixedArray = ["Javeriyah", 21, true, "Karachi"];


// 7. Declare and initialize an array of education qualifications in Pakistan
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// Display in browser
document.writeln("<h2>Qualifications:</h2>");

document.writeln("<ol>");

for (var i = 0; i < qualifications.length; i++) {
    document.writeln("<li>" + qualifications[i] + "</li>");
}
document.writeln("</ol>");
*/

/* Q no 8
// Store student names
var studentNames = ["Michael", "John", "Tony"];

// Store scores of students
var scores = [320, 230, 480];

// Total marks
var totalMarks = 500;

// Display scores and percentages
for (var i = 0; i < studentNames.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    
    document.write("Score of " + studentNames[i] + " is " + scores[i] + 
    ". Percentage: " + percentage + "%<br>");
}
*/

/*
// 9. Initialize an array with color names
var colors = ["Red", "Green", "Blue"];
document.writeln("<b>Initial Array:</b> " + colors + "<br><br>");

// a. Add color to the beginning
var addBeginning = prompt("Which color do you want to add to the beginning?");
colors.unshift(addBeginning);
document.writeln("<b>After adding to beginning:</b> " + colors + "<br><br>");

// b. Add color to the end
var addEnd = prompt("Which color do you want to add to the end?");
colors.push(addEnd);
document.writeln("<b>After adding to end:</b> " + colors + "<br><br>");

// c. Add two more colors to the beginning
colors.unshift("Yellow", "Purple");
document.writeln("<b>After adding two more colors to beginning:</b> " + colors + "<br><br>");

// d. Delete the first color
colors.shift();
document.writeln("<b>After deleting first color:</b> " + colors + "<br><br>");

// e. Delete the last color
colors.pop();
document.writeln("<b>After deleting last color:</b> " + colors + "<br><br>");

var colors = ["Red", "Green", "Blue", "Yellow"];
document.writein("<b>Current Array:</b> " + colors + "<br><br>");

// f. Add color at desired index
var addIndex = +prompt("At which index do you want to add a color?");
var addColor = prompt("Enter the color name you want to add:");

colors.splice(addIndex, 0, addColor);

document.writeln("<b>After adding color at index " + addIndex + ":</b> " 
+ colors + "<br><br>");

// g. Delete color(s) from desired index
var deleteIndex = +prompt("At which index do you want to delete color(s)?");
var deleteCount = +prompt("How many colors do you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.writeln("<b>After deleting " + deleteCount + 
" color(s) from index " + deleteIndex + ":</b> " 
+ colors + "<br>");
*/

/* Q no 10
// Store student scores in an array
var scores = [320, 230, 480, 120, 450];

// Display original array
document.write("<b>Original Scores:</b> " + scores + "<br><br>");

// Sort the array in ascending order
scores.sort(function(a, b) {
    return a - b;   // Numeric ascending sort
});

// Display sorted array
document.write("<b>Sorted Scores (Ascending Order):</b> " + scores);
*/

/* Q no 11
// Initialize an array with city names
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// Display original array
document.write("<b>Cities List:</b> " + cities + "<br><br>");

// Copy 3 elements from cities array to selectedCities array
var selectedCities = cities.slice(0, 3);

// Display selected cities
document.write("<b>Selected Cities:</b> " + selectedCities);
*/

/* Q no 12
// Given array
var arr = ["This", "is", "my", "cat"];

// Display array
document.write("<b>Array:</b> " + arr + "<br><br>");

// Create a single string using join()
var singleString = arr.join(" ");

// Display result
document.write("<b>String:</b> " + singleString);
*/

///////////// Chp no 17-20 Arrays and Loop

/* Q no 1
// Declare and initialize an empty multidimensional array
var multiArray = [[], [], []];

// Display the array
document.writeln("Multidimensional Array: " + multiArray);

var multiArray = new Array(
    new Array(),
    new Array(),
    new Array()
);
*/

/* Q no 2
// Declare and initialize a 3x3 matrix
var matrix = [
    [0, 1, 2],
    [1, 0, 1],
    [2, 1, 0]
];

// Display the matrix
for (var i = 0; i < matrix.length; i++) {
    document.writeln(matrix[i].join(" ") + "<br>");
}
*/

/* Q no 3
// Print numeric counting from 1 to 10
for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}
*/

/* Q no 4
// Ask user for the table number
var tableNum = +prompt("Enter the number for multiplication table:");

// Ask user for the length of the table
var tableLength = +prompt("Enter the length of the table:");

// Display table heading
document.write("<h3>Multiplication Table of " + tableNum + ":</h3>");

// Generate multiplication table using for loop
for (var i = 1; i <= tableLength; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
*/

/* Q no 5
// Initialize the array
var fruits = ["apple", "mango", "banana", "strawberry"];

// Print heading
document.write("<h3>Fruits List:</h3>");

// Loop through the array and display each fruit
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}
*/

/* Q no 6
document.write("<h3>Counting:</h3>");
for (let i = 1; i <= 15; i++) {
    document.write(i + (i < 15 ? ", " : ""));
}

document.write("<h3><br>Reverse counting:</h3>");
for (let i = 10; i >= 1; i--) {
    document.write(i + (i > 1 ? ", " : ""));
}

document.write("<h3><br>Even:</h3>");
for (let i = 0; i <= 20; i += 2) {
    document.write(i + (i < 20 ? ", " : ""));
}

document.write("<h3><br>Odd:</h3>");
for (let i = 1; i < 20; i += 2) {
    document.write(i + (i < 19 ? ", " : ""));
}

document.write("<h3><br>Series:</h3>");
for (let i = 2; i <= 20; i += 2) {
    document.write(i + "k" + (i < 20 ? ", " : ""));
}
*/

///////////// Chp no 6-9 Math Expressions

/* Q no 1
var a = 10;

document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("........................................<br><br>");

// Pre-increment
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Post-increment
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Pre-decrement
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Post-decrement
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");
*/

/* Q no 3
// Ask user for their name
var userName = prompt("Enter your name:");

// Greet the user
alert("Hello, " + userName + "! Welcome!");

// Also display in the browser
document.write("<h3>Hello, " + userName + "! Welcome!</h3>");
*/

/* Q no 5
// Ask user for a number
var num = prompt("Enter a number for multiplication table:");

// If user leaves input empty, default to 5
if (num === "" || num === null) {
    num = 5;
} else {
    num = +num; // Convert input to number
}

// Display heading
document.write("<h3>Multiplication Table of " + num + ":</h3>");

// Display multiplication table up to 10
for (var i = 1; i <= 10; i++) {
    document.write(num + " × " + i + " = " + (num * i) + "<br>");
}
*/

/* Q no 6
// a) Take three subject names from user
var subject1 = prompt("Enter name of first subject:");
var subject2 = prompt("Enter name of second subject:");
var subject3 = prompt("Enter name of third subject:");

// b) Total marks for each subject
var totalMarks = 100;

// c & d) Take obtained marks for each subject
var marks1 = +prompt("Enter obtained marks for " + subject1 + ":");
var marks2 = +prompt("Enter obtained marks for " + subject2 + ":");
var marks3 = +prompt("Enter obtained marks for " + subject3 + ":");

// e) Calculate total obtained marks and percentage
var totalObtained = marks1 + marks2 + marks3;
var percentage = (totalObtained / (totalMarks * 3)) * 100;

// Display result in browser using table
document.write("<h3>Student Marks Sheet</h3>");
document.write("<table border='1' cellpadding='5' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td></tr>");
document.write("<tr><th>Total</th><th>" + (totalMarks * 3) + "</th><th>" + totalObtained + "</th></tr>");
document.write("<tr><th colspan='2'>Percentage</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");
*/

///////////// Chp no 9-11 User input and Conditional Statement

/* Q no 1
// Ask user for city name
var city = prompt("Enter your city name:");

// Check if the city is Karachi
if (city === "Karachi") {
    alert("Welcome to city of lights");
} else {
    alert("Welcome to " + city);
}
*/

/* Q no 2
// Ask user for gender
var gender = prompt("Enter your gender (male/female):");

// Convert input to lowercase to handle variations like "Male" or "FEMALE"
gender = gender.toLowerCase();

// Check gender and show appropriate message
if (gender === "male") {
    alert("Good Morning Sir");
} else if (gender === "female") {
    alert("Good Morning Ma'am");
} else {
    alert("Good Morning");
}
*/

/* Q no 3
// Ask user for traffic signal color
var color = prompt("Enter the color of the traffic signal (red/yellow/green):");

// Convert input to lowercase to handle different cases
color = color.toLowerCase();

// Check the color and show appropriate message
if (color === "red") {
    alert("Stop");
} else if (color === "yellow") {
    alert("Get Ready / Slow Down");
} else if (color === "green") {
    alert("Go");
} else {
    alert("Invalid color! Please enter red, yellow, or green.");
}
*/

/* Q no 4
// Ask the user for remaining fuel in the car
var fuel = prompt("Enter the remaining fuel in your car (in litres):");

// Convert the input to a number
fuel = parseFloat(fuel);

// Check if the fuel is less than 0.25 litres
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
} else {
    alert("You have enough fuel.");
}
*/

// Q no 5 A
//var a = 4; 
//if (++a === 5) { 
//    alert("given condition for variable a is true");
//}

// B
//var b = 82;
//if (b++ === 83) {
//    Alert("given condition for variable b is true");
//}

// C
//var c = 12;

//if (c++ === 13) {
//    alert("condition 1 is true");
//}

//if (c === 13){
//    alert("condition 2 is true");
//}

//if (++c < 14){
//    alert("condition 3 is true");
//}

//if (c === 14){
//    alert("condition 4is true");
//}

// D
//var materialCost = 20000;
//var laborCost = 2000;
//var totalCost = materialCost + laborCost;

//if (totalCost === laborCost + materialCost){
//    alert("the cost equals");
//}

// E
//if (true){ alert("True"); }
//if (false){ alert("False"); }

// F
//if ("car" < "cat"){ alert("car is smaller than cat"); }

