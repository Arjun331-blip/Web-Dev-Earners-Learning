// function outer(){
//     const random = () => {
//         console.log(this);
//     }
//     random();
// }
// outer();

// let run = () => {
//     console.log(this);
// }
// run();

// console.log(this);

// make class in javascript before ES6
// function product(name, price){
//     this.name = name;
//     this.price = price;
//     return this;
// }

// const p1 = new product("iphone", 76589);
// const p2 = new product("sumsung", 8743);
// console.log(p1, p2)


// make class in javascript after ES6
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
// User.printName();


class BankAccount {
    #balance;
    static totalAccount = 1;
    constructor(initialaBalance){
        this.balance = initialaBalance;
        BankAccount.totalAccount++;
    }

    get(){
        console.log(this.#balance);
    }

    withdraw(amount){
        if(amount > this.#balance){
            console.log("Beta itne paise na hai tere pass");
            return
        }
        this.#balance = this.#balance - amount;
    }

    deposit(amount){
        if(amount <= 0){
            console.log("Beta hum pagal na hai");
            return;
        }
        this.#balance = this.#balance + amount;
    }

    static calculateTax(){
        console.log("calculation tax....");
    }
}

let acc1 = new BankAccount(500);
let acc2 = new BankAccount(500);
let acc3 = new BankAccount(500);
let acc4 = new BankAccount(500);

acc1.get();
acc1.withdraw(500);
acc1.get();
acc1.deposit(14322);
acc1.withdraw(14000);
acc1.get();

acc1.get()

acc1.deposit(-111)
acc1.get()
// acc1.calculateTax() // acc1.calculateTax is not a function
// BankAccount.calculateTax 
console.log(BankAccount.totalBankAccount);