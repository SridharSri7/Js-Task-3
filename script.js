// Task-1

let name1 = prompt("Enter your age")

console.log(Number(name1) + 10)

// Task-2

let num1 = prompt("Enter age-1")
let num2 = prompt("Enter age-2")

console.log(Number(num1) + Number(num2));

// Task-3

let input1 = prompt("True or false using number")
console.log(Boolean(input1));

// Task-4

let value1  = "123"
console.log(Number(value1) * 5);

// Task-5

console.log(Number(true) + " " + Number(false));

// Task-6

let people1 = "hello"
console.log(Boolean(people1));

// Task-7

let num3 = "100"
let num4 = "50"
console.log(Number(num3) - Number(num4));

// Task-8

console.log(Number(null) + " " + Number(undefined) + " " + Number(""));

// Task-9

console.log("10" + 20);
// REASON:
//        sting + anthing = string

// Task-10

console.log(Number("25") > 20);

// Task-11

let Userage1 = 18
if(Userage1){
    console.log("Elligible");
}else{
    console.log("Not-Elligible");
}

// Task-12

let number = 10

if(number >= 1){
    console.log("Positive");
}else{
    console.log("Negative");
}

// Task-13

// let number = 6

// if(number % 2 === 0){
//     console.log("Even Number");
// }else{
//     console.log("Odd Number"); 
// }

// Task-14

// let a = 5
// let b = 100
// let c = 15

// if (a > b && a > c){
//     console.log("A is a greater number");
// }else if (b > a && b > c){
//     console.log("B is a greater number");
// }else{
//     console.log("C is a greater number");
// }

// Task-15

// let temp = 40

// if( temp > 35){
//     console.log("Hot day");
// }else if( temp < 20 ){
//     console.log("Cold day");
// }else{
//     console.log("Normal day");
// }

// Task-16

// let studentMark = 35

// if( studentMark >= 35){
//     console.log("Pass");
// }else{
//     console.log("Fail");
// }

// Task-17

// let Username = prompt("enter username")
// let Password = prompt("enter the password")

// if( Username === "sridhar"){
//     if(Password === "111"){
//         console.log("Login Successfully ");
        
//     }else{
//         console.log("wrong Password");
//     }

// }else{
//     console.log("Incorrect username");
// }

// Task-18

// let year = 2026

// if( (year % 4 === 0 && year % 100 !== 0 ) || year % 400 === 0 ){
//     console.log("Leap year");
// }else{
//     console.log("Not a Leapyear");
// }

// Task-19

// let time = prompt("enter the time")

// if(time >= 5 && time < 12){
//     console.log("Morning");
// }else if(time >= 12 && time < 17){
//     console.log("Afternoon");
// }else if(time >= 17 && time < 21){
//     console.log("Evening");
// }else{
//     console.log("Night");   
// }

// Task-20

// let salary = prompt("Enter your salary")

// if(salary >= 50000){
//     console.log("20% Tax");
// }else if( salary >= 20000){
//     console.log("10% Tax");
// }else{
//     console.log("No Tax");
// }

// Task-21

// for( i=1 ; i<=10 ; i++ ){
//     console.log(i); 
// }

// Task-22

// let i = 10

// while(i){
//     console.log(i);
//     i--    
// }

// Task-23

// for(i=1 ; i <= 50 ; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }

// Task-24

// for(i=1 ; i <= 50 ; i++){
//     if(i % 2 !== 0){
//         console.log(i);
//     }
// }

// Task-25

// let num = 2

// for(let i = 1 ; i <= 10 ; i++ ){
//     console.log(`${num} * ${i} = ${num*i}`);
// }

// Task-26

// let sum = 0;

// for (let i = 1 ; i <= 100 ; i++){
//     sum += i
// }

// console.log(sum);

// Task-27

// let num = 3

// let fact = 1

// for( let i = 1 ; i<= num ; i++){
//     fact *= i
// }

// console.log(fact);

// Task-28

// let num = 0

// for (let i=1 ; i <= 100 ; i++){
//      if(i % 5 === 0){
//         num++
//      }
// }

// console.log(num);

// Task-29

// for (let i = 1 ; i<= 10 ; i++){
//     console.log(i*i);
// }

// Task-30

// let num = "12345"
// let reversed = ""

// for(let i = num.length-1 ; i>= 0 ; i-- ){
//     reversed += num[i]
// }
// console.log(reversed);

// Task-31

// let fruit = ["apple", "banana", "orange", "grape", "mango"]

// for(let a of fruit){
//     console.log(a);
// }

// Task-32

// let fruit = ["apple", "banana", "orange", "grape", "mango"]

// console.log(fruit.length);

// Task-33

// let number = [10, 20, 30, 40, 50]

// let largest = number[0]

// for(let i = 1 ; i < number.length ; i++){
//     if(number[i] > largest){
//         largest = number[i]
//     }
// }
// console.log(largest);

// Task-34

// let number = [10, 20, 30, 40, 50]
// let sum = 0

// for(let i = 0 ; i < number.length ; i++){
//     sum += number[i]
// }
// console.log(sum);

// Task-35

// let number = [10, 20, 33, 4, 5]

// for(let i = 0 ; i <= number.length; i++){
//     if(number[i] % 2 ===0){
//         console.log(number[i]);
//     }
// }

// Task-36

// let object = {
//     name1 : "Sridhar",
//     age : 25,
//     city: "Namakkal"
// }

// for(let a in object){
//     console.log(a + ":" + object[a]);  
// }

// Task-37

//  let person = {
//      name1 : "Sridhar",
//      age : 25,
//      city: "Namakkal"
//  }

//  console.log(Object.keys(person).length);
 
// Task-38

//  let person = {
//      name1 : "Sridhar",
//      age : 25,
//      city: "Namakkal"
//  }

// console.log("salary" in person);

// Task-39

//  let person = {
//      name1 : "Sridhar",
//      age : 25,
//      city: "Namakkal"
//  }

// for (let a in person){
//     console.log(person[a]);
// }
 
// Task-40

//  let person = {
//      name1 : "Sridhar",
//      age : 25,
//      city: "Namakkal"
//  }

// for (let a in person){
//     console.log(a);
    
// }