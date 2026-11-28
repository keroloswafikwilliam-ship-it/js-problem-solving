var userName = prompt("enter your name");
var age = prompt("enter your age");


console.log(`Hello ${userName}! You are ${age} years old and you were born around ${2026-age}`);







var egp = Number(prompt("enter EGP"));
var usd = egp / 47.22;
var eur = egp / 54.35;
var gbp = egp / 61.95;


console.log(`${egp} EGP = $${usd .toFixed(2)} USD, €${eur .toFixed(2)} EUR, £${gbp .toFixed(2)} GBP`);






var num = Number(prompt("Enter a number"));

if (num % 2 == 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}








var hour = Number(prompt("Enter hour"));

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}











var score1 = Number(prompt("Enter first score"));
var score2 = Number(prompt("Enter second score"));
var score3 = Number(prompt("Enter third score"));

var average = (score1 + score2 + score3) / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}









var num = Number(prompt("Enter a number:"));
var result = "";

for (var i = 1; i <= 10; i++) {
    result += num + " x " + i + " = " + (num * i) + "\n";
}

console.log(result);






for (var i = 2; i <= 10; i += 2) {
    console.log(i);
}





var result = 1;

for (var i = 1; i <= 5; i++) {
    result = result * i;
}

console.log(result);




var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);





var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);







var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have a ticket?");

var canEnter = age >= 18 || hasTicket === "yes";

console.log("Access granted: " + canEnter);







var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));

var largest;

if (a >= b) {
    if (a >= c) {
        largest = a;
    } else {
        largest = c;
    }
} else {
    if (b >= c) {
        largest = b;
    } else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);







var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular;
var overtime;
var total;

if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
} else {
    regular = hours * rate;
    overtime = 0;
}

total = regular + overtime;

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);




var weight = Number(prompt("Enter your weight (kg):"));
var height = Number(prompt("Enter your height (m):"));

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);




var amount = Number(prompt("Enter purchase amount:"));

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);








let operation = Number(prompt());

if (operation === 1) {
    let currentBalance = Number(prompt());
    console.log(`Your balance is: $${currentBalance}`);
} else {
    let amount = Number(prompt());
    let currentBalance = Number(prompt());

    switch (operation) {
        case 2:
            if (amount > currentBalance) {
                console.log("Insufficient funds");
            } else {
                let newBalance = currentBalance - amount;
                console.log(`Withdrew $${amount}. New balance: $${newBalance}`);
            }
            break;
        case 3:
            let newBalance = currentBalance + amount;
            console.log(`Deposited $${amount}. New balance: $${newBalance}`);
            break;
        default:
            console.log("Invalid operation");
    }
}




let result = [];

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        result.push("FizzBuzz");
    } else if (i % 3 === 0) {
        result.push("Fizz");
    } else if (i % 5 === 0) {
        result.push("Buzz");
    } else {
        result.push(i);
    }
}

console.log(result.join(" "));









let rows = Number(prompt());
let result = [];

for (let i = 1; i <= rows; i++) {
    let rowStr = "";
    
    for (let j = 0; j < rows - i; j++) {
        rowStr += " ";
    }
    
    for (let k = 0; k < i; k++) {
        rowStr += "*";
    }
    
    result.push(rowStr);
}

console.log(result.join("\n"));