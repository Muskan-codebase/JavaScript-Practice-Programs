// Create a parent class Animal with a method eat(). Create a child class Dog that inherits from it.

class Animal {

    eat() {

        console.log(`The ${this.name} is eating`);
    }
}

class Dog extends Animal {

    name = "Dog"
}

let dog = new Dog();
dog.eat();