/*************** first question ****************/
/*
var userName=prompt("What is your name?");
var Age=prompt("What is your age?");
var BirthYear=2026-Age;
console.log("Hello " + userName + ", you are " + Age + " years old! You were born around " + BirthYear + ".");
*/





/*************** second question *******************/
/*
var egp=prompt("enter the amount in EGP");
var usd=egp/54;
var eur=egp/58.67;
var gbp=egp/70.20;
console.log(egp + " EGP = $" + usd.toFixed(2) + " USD , €" + eur.toFixed(2) + " EUR , £" + gbp.toFixed(2) + " GBP");
*/





/*************** third question ********************/
/*
var number=prompt("Enter a number");
if(number%2==0){
    console.log(number + " is an even number");
}else{
    console.log(number + " is an odd number");
}
*/





/*************** fourth question *******************/
/*
var hour=prompt("Enter an hour in between 0 and 23");
if(hour>=0 && hour<=11){
    console.log("Good Morning");
}else if(hour>=12 && hour<=17){
    console.log("Good Afternoon");
}else{
    console.log("Good Evening");
}
*/




/************** fifth question ********************/
/*
var score1=Number(prompt("enter socre1"));
var score2=Number(prompt("enter socre2"));
var score3=Number(prompt("enter socre3"));
var avg=(score1+score2+score3)/3
var Statu;
if(avg>=50){
    Statu="pass";
}else{
    Statu="fail";
}
console.log("Average :" + avg + " ,Status= "+ Statu );
*/




/**************** sixth question ******************/
/*
var num1 = Number(prompt("enter num1"))
var num2 = Number(prompt("enter num2"))
var operation = prompt("enter operator(+, - , /,*)")
var result;
switch (operation) {
    case "+":
        result = num1 + num2;
        console.log(num1 + " + " + num2 + " = " + result);
        break;
    case "-":
        result = num1 - num2;
        console.log(num1 + " - " + num2 + " = " + result);
        break;
    case "*":
        result = num1 * num2;
        console.log(num1 + " * " + num2 + " = " + result);
        break;
    case "/":
        result = num1 / num2;
        console.log(num1 + " / " + num2 + " = " + result);
        break;
    default:
        result = "Invalid operator";
}
*/





/**************** seventh question ******************/
/*
var num=Number(prompt("enter number"));
for(var i=1; i<=10;i++){
    console.log(num+" x "+i +" = "+ num*i );
}
*/





/**************** eighth question ******************/
/*
var output = "";                     
for (var i = 2; i <= 10; i += 2) {
    output += i;                      
}
console.log(output);                  
*/





/**************** ninth question ******************/
/*
var num = 1;
for (var i = 5; i > 0; i--) {
    num *= i;
}
console.log(num);
*/






/**************** tenth question ******************/
/*
var n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);
*/





/**************** eleventh question ******************/
/*
var number1=Number(prompt("enter number1"));
var number2=Number(prompt("enter number2"));
number1=number1+number2;
number2=number1-number2;
number1=number1-number2;
console.log("After Swapping: number1= "+ number1+", number2= "+number2)
*/




/**************** twelfth question ******************/
/*
var age=Number(prompt("enter your age"));
var hasTicket=prompt("You have a ticket?");
var accessGrade;
if(age>=18||hasTicket==="yes"){
    accessGrade="true";
}else{
    accessGrade="false"
}
console.log("Access Grade: "+ accessGrade)
*/




/**************** thirteenth  question ******************/
/*
var num1 = Number(prompt("enter num1"));
var num2 = Number(prompt("enter num2"));
var num3 = Number(prompt("enter num3"));

if (num1 > num2) {
    if (num1 > num3) {
        console.log("Largest number is: " + num1);
    } else {
        console.log("Largest number is: " + num3);
    }
} else {
    if (num2 > num3) {
        console.log("Largest number is: " + num2);
    } else {
        console.log("Largest number is: " + num3);
    }
}
*/





/**************** fourteenth  question ******************/
/*
var hourWorked = Number(prompt("enter hour worked"));
var hourlyRate = Number(prompt("enter hourly rate"));
var total;
var overtime;
var regular;

if (hourWorked <= 40) {
    regular = hourWorked * hourlyRate;
    console.log("Regular: " + regular + ", overtime: $0" + ", total: " + regular);
} else {
    regular = 40 * hourlyRate;
    overtime = 1.5 * (hourWorked - 40) * hourlyRate;
    total = regular + overtime;
    console.log("Regular: " + regular + ", overtime: " + overtime + ", total: " + total);
}
*/





/**************** fifteenth  question ******************/
/*
var weight = Number(prompt("enter your weight"));
var height = Number(prompt("enter your height"));
var bmi = weight / (height * height)

if (bmi < 18.5) {
    console.log("BMI: " + bmi.toFixed(2) + " - underweight");
} else if (bmi < 24.9) {
    console.log("BMI: " + bmi.toFixed(2) + " - normal weight");
} else if (bmi < 29.9) {
    console.log("BMI: " + bmi.toFixed(2) + " - overweight");
} else {
    console.log("BMI: " + bmi.toFixed(2) + " - obese");
}
*/





/**************** sixteenth  question ******************/
/*
var amount = Number(prompt("enter purchase amount"));
var total;
var discount;
var tax;

if (amount > 100) {
    tax = amount * 0.10;
    discount = amount * 0.05;
    total = amount + tax - discount;
    console.log("amount: " + amount + ", tax: " + tax + ", discount: " + discount + ", total: " + total);
} else {
    tax = amount * 0.10;
    discount = 0;
    total = amount + tax + discount;
    console.log("amount: " + amount + ", tax: " + tax + ", discount: " + discount + ", total: " + total);
}
*/




/**************** seventeenth  question ******************/
/*
var operation = Number(prompt("enter operation(1:Balance, 2:Withdraw, 3:Deposit)"));
var currentBalance = Number(prompt("enter balance"));
switch (operation) {
    case 1:
        console.log("your balance is: " + currentBalance);
        break;
    case 2:
        var amount = Number(prompt("enter the amount"));
        currentBalance -= amount;
        console.log("Withdrew: " + amount + ", New balance: " + currentBalance);
        break;
    case 3:
        var amount = Number(prompt("enter the amount"));
        currentBalance += amount;
        console.log("Deposit: " + amount + ", New balance: " + currentBalance);
        break;
    default:
        console.log("invalid operation");
}
*/





/**************** eighteenth  question ******************/
/*
for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("fizzbuzz");
    } else if (i % 5 === 0) {
        console.log("buzz");
    } else if (i % 3 === 0) {
        console.log("fizz");
    } else {
        console.log(i);
    }
}
*/





/**************** nineteenth  question ******************/
/*
var rowNum = Number(prompt("enter row number"));
for (var i = 1; i <= rowNum; i++) {
    var line = "";
    for (var j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}
*/





/********************* 20  question ********************/
/*
var num = Number(prompt("how many number you will enter"))
var sum=0;
for (var i = 1; i <= num; i++) {
    var numbers = Number(prompt("enter number"))
    sum += numbers;
}

console.log("Sum Of digit: " + sum);
*/