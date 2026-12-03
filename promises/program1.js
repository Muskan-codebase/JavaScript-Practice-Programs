// Create a Promise that resolves with the message "Success" after a successful operation.

function Task1() {

    let task1 = true

    return new Promise((resolve, _) => {

        if (task1) {
            setTimeout(() => {
                resolve("Success");
            })
        }
    })
}

Task1().then((data) => {
    console.log(data);
}).catch((err) => {
    console.log(err);
})