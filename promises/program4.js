// Use .then() and .catch() to handle the result of a Promise.

function Task1() {

    let t1 = true;

    return new Promise((resolve, reject) => {

        if (t1) {
            setTimeout(() => {
                resolve("Task 1: Completed ✅")
            }, 5000);
        } else {
            reject("Task 1: Incomplete ❌")
        }
    })
}

function Task2() {

    let t2 = false;

    return new Promise((resolve, reject) => {

        if (t2) {
            setTimeout(() => {
                resolve("Task 2: Completed ✅")
            }, 3000);
        } else {
            reject("Task 2: Incomplete ❌")
        }
    })
}

function Task3() {

    let t3 = true;

    return new Promise((resolve, reject) => {

        if (t3) {
            setTimeout(() => {
                resolve("Task 3: Completed ✅")
            }, 1000);
        } else {
            reject("Task 3: Incomplete ❌")
        }
    })
}

Task1().then((data) => {
    console.log(data);
    return Task2();
}).then((data) => {
    console.log(data);
    return Task3();
}).then((data) => {
    console.log(data);
}).catch((err) => {
    console.log(err);
})