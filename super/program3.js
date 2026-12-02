// Create a parent class Vehicle with properties brand and speed. Extend it with a child class Car that adds a model property.

class Vehicle {

    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
}

class Car extends Vehicle {

    constructor(brand, speed, model) {
        super(brand, speed);
        this.model = model;
    }

    displayCarInfo() {

        console.log(`Brand: ${this.brand}`);
        console.log(`Speed: ${this.speed}`);
        console.log(`Model: ${this.model}`);
    }
}

let car1 = new Car("Ford", "GT (roadgoing)", "216 mph");
car1.displayCarInfo();
