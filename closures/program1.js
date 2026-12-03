// Create a function that returns another function, which prints a greeting message.

function myfunc() {

    let message = "Hello World!";

    function greet() {
        console.log(message);
    }

    return greet;
}

let myfunction = myfunc();
myfunction();