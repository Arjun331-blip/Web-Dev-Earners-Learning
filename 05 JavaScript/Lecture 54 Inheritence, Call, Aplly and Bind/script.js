let user1 = {
    name: "arjun",
    age: 18,
    // print(){
    //     console.log(`Hii, i am ${this.name}`);
    // }
}

let user2 = {
    name: "mansi",
    age: 18,
}

let user3 = {
    name: "Harshita",
    age: 18,
}

function printName(country, state){
    // console.log(this)
    console.log(`Hii, i am ${this.name}, from ${country}, ${state}`);
}

// user1.print();
// user2.print();
// user1.print.call(user2);
// user1.print.call(user3);
// printName.call(user1, "india");
// printName.call(user2, "Australia");
// printName.call(user3, "Srilanka");


// printName.apply(user1, ["India", "Delhi"]);
// printName.apply(user2, ["Australia", "Melbourne"]);
// printName.apply(user3, ["Srilanka", "Colombia"]);


const newFun1 = printName.bind(user1, "India", "Delhi");
const newFun2 = printName.bind(user2, "Australia", "Melbourne");
const newFun3 = printName.bind(user3, "Srilanka", "Colombia");

// console.log(newFun1)
// console.log(newFun2)
// console.log(newFun3)
newFun1();
newFun2();
newFun3();