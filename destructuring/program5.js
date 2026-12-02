// Given a nested object containing user details and an address, extract the city using nested destructuring

let person = {
    name: "Stacy",
    age: 24,
    address: {
        city: "Pune",
        state: "Maharashtra",
        country: "India"
    }
}

let { city } = person.address;

console.log(city);

