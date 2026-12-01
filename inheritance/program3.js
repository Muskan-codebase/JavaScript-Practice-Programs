// Create a parent class Vehicle and child classes Car and Bike.

class Vehicle {

    display() {
        console.log(`${this.brand}, ${this.price}`)
    }
}

class Bike extends Vehicle {

    brand = "Hero Splendor";
    price = "₹94,545";

}

class Car extends Vehicle {

    brand = "Maruti Suzuki Brezza";
    price = "Rs. 7.55 – 13.76 Lakh";

}

let car = new Car();
let bike = new Bike();
bike.display();
car.display();