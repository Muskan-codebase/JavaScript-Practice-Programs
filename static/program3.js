// Create a class User with a static property to maintain the total number of users created.

class User {

    static count = 0;

    constructor(name) {
        this.name = name;
        User.count++;
    }

    static userCount() {
        return this.count;
    }
}

let user1 = new User("Muskan");
let user2 = new User("Stacy");
let user3 = new User("Jessica");
let user4 = new User("Fatima");
console.log(User.userCount());