// Create a class Temperature with a static method to convert Celsius into Fahrenheit.

class Temperature {
  static celsiusToFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
  }
}

console.log(Temperature.celsiusToFahrenheit(0));   // Output: 32
console.log(Temperature.celsiusToFahrenheit(25));  // Output: 77
console.log(Temperature.celsiusToFahrenheit(100)); // Output: 212