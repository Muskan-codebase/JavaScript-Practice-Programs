// Create a Promise that rejects with the message "Something went wrong".

function Task1() {

    let task1 = false;

    return new Promise((resolve, reject) => {

        if (task1) {
            setTimeout(() => {
                resolve("Success");
            }, 5000)
        } else {
            reject("Something went wrong!");
        }
    })
}

Task1().then((data) => {
    console.log(data);
}).catch((err) => {
    console.log(err);
})