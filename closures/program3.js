// Create a function that remembers a user's name and returns it whenever the inner function is called.

function Person(name) {

    function rememberUsername() {
        return name;
    }

    return rememberUsername;
}

let person = Person("Muskan Mujavar");
console.log(person());