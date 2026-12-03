// Create an asynchronous function that returns a Promise containing a greeting message.

function message() {

    let greet = "Hello World!"

    return new Promise((resolve, reject) => {

        if (true) {

            setTimeout(() => {
                resolve(greet)
            })
        } else {
            reject("Something went wrong!");
        }
    })
}

async function myfunc() {

    try {

        let result = await message();
        console.log(result);

    } catch (err) {

        console.log(err);

    }
}

myfunc();