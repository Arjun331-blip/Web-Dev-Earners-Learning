// let user = {
//     name: "Arjun",
//     age: 18
// };
// console.log(user)

// let arr = [1,2,3];
// console.log(arr);
// console.log(arr.__proto__.__proto__ === user.__proto__)
// Array.prototype.printItem = function (){
//     for(let i=0;i<this.length;i++){
//         console.log(this[i]);
//     }
// }
// console.log(arr.__proto__);
// let color = ["red", "blue", "green"];
// color.printItem();
// arr.printItem()

// String.prototype.arjun = function(){
//     console.log("ye mene banaya hai");
// }
// "Hello".arjun();


// String.prototype.firstTwoCharacter = function(){
//     return this[0]+this[1]
// }
// console.log("arjun".firstTwoCharacter());

// Object.prototype.allInOne = function(){
//     console.log("this is an object prototype")
// }
// "kjdklfj".allInOne();
// [1,2,3,4].allInOne();
// Object({name: "arjun"}).allInOne();
// function random(){

// }
// random.allInOne();
// Number(1).allInOne();


// shadowing

// let user = {
//     name: "Arjun",
    // toString(){
    //     console.log("Ye apna method hai");
    // }
// }

// user.toString()
// console.log(user.toString())

// let animal = {
//     eating(){
//         console.log("eating....")
//     }
// }

// let person = Object.create(animal);
// person.walk = function (){
//     console.log("walking....")
// }

// let student = Object.create(person);
// student.study = function(){
//     console.log("study......")
// }

// Object.setPrototypeOf(person, () {
//     Hello();
// })
// console.log(Object.getPrototypeOf(student))
// console.log(Object.getPrototypeOf(Object.getPrototypeOf(student)))
// console.log(student.__proto__)
// console.log(student.__proto__.__proto__)
// console.log(person);
// console.log(student);
// student.eating();
// console.log(student.hasOwnProperty("study"));
// console.log(student.hasOwnProperty("eating"));


// class User{
//     country = "india";
//     constructor(name, price){
//         this.name = name;
//         this.price = price;
//     }

//     printName(){
//         console.log(this.name, this.country);
//     }

// }

// const u1 = new User("Iphone", 76559);
// const u2 = new User("sumsung", 10559);

// console.log(u1)
// console.log(u2)

// u1.printName();
// u2.printName();

// console.log(u1.printName() === u2.printName());  // true
// console.log(u1 instanceof User);   // true
// console.log(String instanceof Object)  // true
// console.log(new Number(1) instanceof Object)  // true
// console.log(Number(1) instanceof Object) //false