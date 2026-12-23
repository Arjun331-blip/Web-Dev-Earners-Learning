class User{
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    login(){console.log("login")}
    logOut(){console.log("logout")}
    static sendEmail(){}
}
class Customer extends User{
    cart = [];
    constructor(name, email, password){
        super(name, email)
        this.password = password;
    }
    buyProduct(){console.log("buy product")}
    addToCart(item){console.log(this.cart.push(item))}
    showCart(){console.log(this.cart)}
}

class Seller extends User{
    constructor(name, email){
        super(name, email)
    }
    addProduct(){console.log("add product")}
}

class Admin extends User{
    constructor(name, email){
        super(name, email)
    }
    hideProduct(){console.log("hide product")}
}

class PremiumCustomer extends Customer{
    constructor(name, email, password){
        super(name, email, password);
    }
    getDdiscount(){}
}

const c1 = new Customer("Arjun", "arjun@gmail.com", "arjun@123");
const s1 = new Seller("devendra", "devendra@gmail.com");
const a1 = new Admin("lovely", "lovely@gmail.com");
// console.log(c1);
// console.log(s1);
// console.log(a1);
// c1.buyProduct();
// c1.addToCart("Laptop");
// c1.showCart();

const p1 = new PremiumCustomer("Haarshita", "harshita@gmail.com", "harshita@123");
console.log(p1);