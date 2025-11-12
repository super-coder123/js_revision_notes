// var a=5;
// var a=10;  //redeclaring var is allowed
//var is function scoped for example..
// function testVar(){
//     for(var i=0;i<5;i++){   
//         console.log(i);
//     }   
//     console.log("outside loop:",i);  //i is accessible here
// }
// testVar();

//let is block scoped for example..
// let b=10;
// b=20;  //reassigning let is allowed
// let b=20; //redeclaring let is not allowed and will give error
// function testLet(){
//     for(let i=0;i<5;i++){
//         console.log(i);
//     }   
//     console.log("outside loop:",i);  //i is not accessible here and will give error
// }
// testLet();

// const is block scoped and cannot be reassigned for example..
// const pi=3.14;
// pi=3.15;  //will give error
// console.log(pi);


//let b=[1,2,3,4,3,4,5,3,53]
// b.forEach((element)=>{ 
//      console.log(element+=1);
// });


// for(var i=0;i<b.length;i++)
//  {
//     console.log(b[i]);
//  }


//normal function
// function greet(name){
//     return "hello "+name;
// }

// greet("abhishek");


/*for in loop example*/
// const person = { 
//     name: "Abhishek", 
//     age: 22 
// };

// for (let key in person) {
//   console.log(key + ":", person[key]);
// }


//arrow function
// const sum=(a,b)=> {return a+b};

// sum(3,4);

//callback function
// setTimeout(() => {
//     console.log("hello world");
// }, 2000);

//repeat on regular time interval.....
// setInterval(() => {
//     console.log("hello");
// }, 1000);

//map function
// let arr=[1,2,3,4,5];
// let newArr=arr.map((value)=>{ newValue=value%2; return newValue; });
// console.log(newArr);

//filter function
// let arr=[1,2,3,4,5,6,7,8,9];
// let newArr=arr.filter((value)=>{ return value>5; });
// console.log(newArr);

//reduce function
// let arr=[1,2,3,4,5];
// let sum=arr.reduce((sum,val)=>{ return sum+val; },0);
// console.log(sum);

//primitive and reference data types
// let x=10;
// let y=x;
// x=20;
// console.log(x);  //20
// console.log(y);  //10

//reference data types  can be in form of arrays and objects like [],{},();
// let arr=[1,2,3];
// let arr1=arr;
// arr1.push(4);
// console.log(arr);


//spread operator
// let arr1=[1,2,3];
// let arr2=[4,5,6];
// let arr3=[...arr1,...arr2]; it spreads the elements of arr1 and arr2 into arr3 and its data type is primitive 
//means changing in arr3 will not affect arr1 and arr2 
//Without ..., you would get a nested array like [ [1,2,3], [4,5,6] ].
// console.log(arr3);
// arr3.push(7);
// console.log(arr3);  //[1,2,3,4,5,6,7]
// console.log(arr1);  //[1,2,3]
// console.log(arr2);  //[4,5,6]

//rest operator is used to combine multiple values into an array 
// function sum(...numbers){
//     let total=0;
//     for(let number of numbers){
//         total+=number;
//     }
//     return total;
// }
// console.log(sum(1,2,3,4,5));

//destructuring
// let person={name:"Abhishek",age:22,city:"Delhi"};
// let {name,age,city}=person;
// console.log(name);
// console.log(age);
// console.log(city);
// console.log(person);

//array destructuring
// let arr=[1,2,3,4,5];
// let [a,b,c,d,e]=arr;
// console.log(a);      

// async function fetchData(){
//     try{
//         let response= await fetch('https://jsonplaceholder.typicode.com/posts');
//         let data= await response.json();
//         console.log(data);
//     }       
//     catch(error){
//         console.log('Error:',error);
//     }
// }
// fetchData();  
//Learning from async/await function 
/* -> async function always returns a promise.
   -> await keyword is used to wait for a promise to resolve.
   -> It can only be used inside an async function.
   -> It makes asynchronous code look and behave like synchronous code.
   -> for syntax purpose we cannot use await without async function.
   -> but can use async function without await keyword. which will further gives some error data not loaded 
    or something because we are not waiting for the promise to resolve before moving to next line of code.
    -> try and catch blocks are used for error handling in async/await functions.
*/

//call apply and bind
//call directly call a function with individual value 
//apply calls a function with array of values
//bind creates a new function with a specific this value which can be used anytime later
//examples..
// function numbersare(a,b,c){
//     console.log(this)
//    console.log(a);
//    console.log(b);
//    console.log(c);
// }
// // numbersare.call("call",1,2,3);
// // numbersare.apply("apply",[1,2,3]);
// let seenum=numbersare.bind("bind",4,5,6);

// seenum();

//Localstorage concepts 
//syntaxes 

// storing single values...
// localStorage.setItem('username','abhishek');
// localStorage.setItem('age','22');

// let username=localStorage.getItem('username');
// let age=localStorage.getItem('age');
// console.log(username);
// console.log(age);


//storing arrays and objects...
// let user={name:"abhishek",age:22,city:"delhi"};
// localStorage.setItem('user',JSON.stringify(user)); //JSON.stringify converts object to string

// let retrievedUser=localStorage.getItem('user');
// let parsedUser=JSON.parse(retrievedUser); //json.parse converts string to object
// console.log(parsedUser);

//classes and inheritance
// class User {
//   constructor(name) {// constuctor syntax
//     this.name = name;
//   }
//   greet() {
//     console.log("Hello " + this.name); //method syntax here this refers to the current object
//   }
// }
// class Admin extends User {  //inheritance syntax using extends keyword
//   greet() {
//     console.log("Welcome Admin " + this.name);
//   }
// }
// const user = new User("Abhishek");
// const admin = new Admin("Abhi");
// user.greet();  // Hello Abhishek
// admin.greet(); // Welcome Admin Abhi


//promises are used to handle asynchronous operations in javascript it can have 3 states
//1.pending 2.resolved 3.rejected
// let myPromise=new Promise((resolve,reject)=>{
//     let condition=true; //change it to false to see reject case      
//     if(condition){
//         resolve("Promise resolved successfully");
//     }else{
//         reject("Promise rejected");
//     }
// });
// myPromise.then((message)=>{ //runs when promise is resolved
//     console.log(message);
// }).catch((message)=>{       //runs when promise is rejected
//     console.log(message);
// });



//fetch api
// fetch('https://jsonplaceholder.typicode.com/posts')
//   .then(response => response.json()) //response.json() is a method that converts the response to json format
//  .then(data => console.log(data)) 
//   .catch(error => console.log('Error:', error));
// .catch is used to handle errors if any occurs during the fetch operation

//hoisting in javascript
// console.log(a); //undefined due to hoisting
// var a=10;

// num=10; // by default it is var type
// console.log(a); //10 due to hoisting not applicable for let and const
// var a=10;