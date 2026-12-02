// Given an object containing name, age, and city, extract these properties using object destructuring.

let person = {
    name: "Muskan Mujavar",
    age: 24,
    city: "Pune"
}

let { name, age, city } = person;

console.log(name);
console.log(age);
console.log(city);