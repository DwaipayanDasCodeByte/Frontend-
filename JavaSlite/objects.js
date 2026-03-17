//object = a collection of related properties and/or methods
// can represent real world objects (people, products)
// object = {
//     key:Value,
//     function()
// }


const person1 = {
    firstname: "Spongebob",
    lastname: "Squarepants",
    age: 30,
    isEmployed: true,
    sayHello : function(){
        console.log("Hi Im spongebob")
    },
}

console.log(person1.firstname)  //dot operator 
console.log(person1.lastname)
console.log(person1.age)
console.log(person1.isEmployed)
person1.sayHello()
const person2 = {
    firstname: "Patrick",
    lastname: "Star",
    age: 42,
    isEmployed: false,
}

console.log(person2.firstname)  //dot operator 
console.log(person2.lastname)
console.log(person2.age)
console.log(person2.isEmployed)


//this (keyword) -> reference to the object wheree THIS is used 
// (the object depends on the immediate context)
// person.name = this.name

const person3 = {
    name: "Spongebob",
    // lastname: "Squarepants",
    favFood:'hamburgers',
    // age: 30,
    // isEmployed: true,
    sayHello : function(){
        console.log(`Hi Im ${this.name}`)
        console.log(`I like ${this.favFood}`)   // arrow functions doesnot wworks with this key word try to avoid it 
    },
}

person3.sayHello()

// constructors - special method for defining the properties and methods of objects

function Car(make, model, year, color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color,
    this.drive = function(){
        console.log(`you drive the ${this.model}`)
    }
}

const car1 = new Car("ford","Mustang","1979","black")
const car2 = new Car("ferrari","gt6","1989","red")

console.log(car1.make)

console.log(car1.model)

console.log(car1.year)

console.log(car1.color)

car1.drive()


// class = (ES6 feature ) provides a more structured and cleaner way to work with objects compared to traditional constructor function
// ex - static keyword, encapsulation , inheritance 

//inside a class we dont need function keyword
class product  {
    constructor(name,price){
        this.name = name;
        this.price = price
    }

    displayProduct(){
        console.log(`Product : ${this.name}.`)
        console.log( `Price : $${this.price}`)
    }

    calculateTotal(saleTax){
        return this.price + (this.price * saleTax)
    }
}

const product1 = new product("Beer",9.99)

const product2 = new product("Shirt",24.4)

const product3 = new product("Hair Dryer",50)


product1.displayProduct()
console.log(product1.calculateTotal(0.05))
product2.displayProduct()
product3.displayProduct()

//static = keyword that defines properties or method that belong to a class itself rather than the objects created from that class (class owns
//anything static,not the objects)

class MathUtil {
    static PI = 3.14159

    static getDiameter(radius){
        return radius / 2
    }
    static getCircumference(radius){
        return 2* this.PI * radius

    }

    static getArea(radius){
        return this.PI * radius * radius
    }
}

console.log(MathUtil.PI)
console.log(MathUtil.getDiameter(16))
console.log(MathUtil.getCircumference(4))
console.log(MathUtil.getArea(4))


class User{
    static userCount = 0

    constructor(username){
        this.username = username
        User.userCount++
    }
}

const user1 = new User("Dwaipayan Das")
const user2 = new User("Debarpan Das")
const user3 = new User("Don")

console.log(User.userCount)

//inheritance allows a new class to inherit properties and methods from an
// existing class (parent -> child )
//helps with code reusability

class Animal{
    alive = true

    eat(){
        console.log(`This ${this.name} is eating`)
    }

    sleep(){
        console.log(`This ${this.name} is sleeping`)
    }
}

class Rabbit extends Animal{
    name = "rabbit"
}

class Fish extends Animal{
    name = "fish"
}

class Hawk extends Animal{
    name = "hawk"
}

const rabbit = new Rabbit();
rabbit.alive = false
console.log(rabbit.alive)

rabbit.eat()
rabbit.sleep()

