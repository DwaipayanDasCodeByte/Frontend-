//super -> keyword is used in classes to call the constructor or access the properties
//and methods of a parent (superclass)
// this -> this object 
// super -> the parent


//In JavaScript, a child class is not allowed to touch this until it has called super().
// Parent is empty? You still need super().

// Parent doesn't even have a constructor? You still need super().

// Parent is just a shell? You still need super().

class Animal {
    constructor(name, age) {
        this.name = name
        this.age = age

    }
}

class Rabbit extends Animal {
    constructor(name, age, runSpeed) {
        super(name, age)
        this.runSpeed = runSpeed

    }
}
class Fish extends Animal {
    constructor(name, age, swimSpeed) {
        super(name, age)
        this.swimSpeed = swimSpeed
    }
}

const rabbit = new Rabbit('rabbit', 2, 25)
const fish = new Fish('fish', 4, 22)

console.log(rabbit.name)
console.log(rabbit.age)
console.log(rabbit.runSpeed)

console.log(fish.name)
console.log(fish.age)
console.log(fish.swimSpeed)

// getter -> special method that makes a property readable 
// setter -> special methood thtat makes a property writeable

//validate and modify a value when reading/writing a property


class Rectangle {
    constructor(width, height) {
        this.width = width
        this.height = height
    }

    set width(newWidth) {
        if (newWidth > 0) {
            this._width = newWidth    //here _width and _height are private 

        } else {
            console.error("Width must be a  positive number ")
        }
    }

    set height(newHeight) {
        if (newHeight > 0) {
            this._height = newHeight

        } else {
            console.error("height must be apositive number ")
        }
    }

    get width(){
        return this._width
    }
    get height(){
        return this._height
    }

    get area(){
        return this._width * this._height
    }
}


const rectangle = new Rectangle(100, 18)
rectangle.width = 250
rectangle.height = 180
console.log(rectangle.width)
console.log(rectangle.height)
console.log(rectangle.area)



class person{
    constructor(firstName ,lastName, age){
        this.firstName = firstName
        this.lastName = lastName
        this.age = age 
    }


    set firstName(newFirst){
        if(typeof newFirst === 'string'  && newFirst.length >0){
            this._firstName = newFirst

        }else{
            console.error("First name must be a non empty string")
        }
    }

    set lastName(newLast){
        if(typeof newLast === 'string'  && newLast.length >0){
            this._lastName = newLast

        }else{
            console.error("Last name must be a non empty string")
        }
    }

    set age(Age){
        if(Age > 0 && typeof Age === 'number'){
            this._age = Age
        }else{
            console.error("Age can not be negative")

        }
    }

    get firstName(){
        return this._firstName
    }


    get lastNameName(){
        return this._lastName
    }

    get age(){
        return this._age
    }

    get fullname(){
        return this._firstName + ' ' + this._lastName
    }
}

