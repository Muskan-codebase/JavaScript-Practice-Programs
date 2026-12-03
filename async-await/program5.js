// Create an async function that executes three asynchronous operations sequentially and displays their results.

const task1 = () => new Promise((resolve, reject) => {

    let t1 = true;

    if (t1) {
        setTimeout(() => {
            resolve("Task 1: Completed ✅")
        }, 5000);
    } else {
        reject("Task 1: Incomplete ❌")
    }
})

const task2 = () => new Promise((resolve, reject) => {

    let t2 = true;

    if (t2) {
        setTimeout(() => {
            resolve("Task 2: Completed ✅")
        }, 2000);
    } else {
        reject("Task 2: Incomplete ❌")
    }
})

const task3 = () => new Promise((resolve, reject) => {

    let t3 = false;

    if (t3) {
        setTimeout(() => {
            resolve("Task 3: Completed ✅")
        }, 1500);
    } else {
        reject("Task 3: Incomplete ❌")
    }
})

async function chores() {

    try {
        let result1 = await task1();
        console.log(result1);

        let result2 = await task2();
        console.log(result2);

        let result3 = await task3();
        console.log(result3);

    } catch (err) {

        console.log(err);
    }
}

chores();