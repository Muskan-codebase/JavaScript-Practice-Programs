// Create a parent class Shape with a constructor accepting color. Create a child class Circle that accepts color and radius and initializes both using super().

class Shape {

    constructor(color) {
        this.color = color;
    }
}

class Circle extends Shape {

    constructor(color, radius) {
        super(color);
        this.radius = radius;
    }

    getArea() {

        return this.radius * Math.PI;
    }
}

let circle = new Circle("Blue", 24);
console.log(circle.getArea().toFixed(2));