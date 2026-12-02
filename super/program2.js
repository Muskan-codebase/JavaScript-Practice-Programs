// Create a parent class Animal with a method eat(). Override it in the child class Dog and call the parent method using super.

class Animal {

    eat() {
        console.log(`This animal walks, talks and eats`);
    }
}

class Dog extends Animal {

    animal = "Dog"

    eat() {
        super.eat();
        console.log(`The ${this.animal} walks, barks and eats`);
    }
}

let animal = new Dog();
animal.eat();