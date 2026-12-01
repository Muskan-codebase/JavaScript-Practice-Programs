// Parent class
class Shape {
  constructor(name) {
    this.name = name;
  }

  // Base method intended to be overridden by child classes
  calculateArea() {
    throw new Error("Method 'calculateArea()' must be implemented.");
  }
}

// Child class: Circle
class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * Math.pow(this.radius, 2);
  }
}

// Child class: Rectangle
class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }
}

// Example Usage
const myCircle = new Circle(5);
console.log(`${myCircle.name} Area:`, myCircle.calculateArea().toFixed(2)); // Circle Area: 78.54

const myRectangle = new Rectangle(4, 6);
console.log(`${myRectangle.name} Area:`, myRectangle.calculateArea()); // Rectangle Area: 24
