// Create two Promises and use Promise.all() to execute them together and display their results.

const fetchUser = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("User: Priya");
    }, 1000);
});

const fetchPosts = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Posts: 12 articles");
    }, 2000);
});

Promise.all([fetchUser, fetchPosts])
    .then((results) => {
        console.log("All tasks finished!");
        console.log(results); // Output: ["User: Priya", "Posts: 12 articles"]
    })
    .catch((error) => {
        console.error("One of the promises failed:", error);
    });
