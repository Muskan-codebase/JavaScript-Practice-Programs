// Create a function that maintains a private balance and provides methods to deposit and withdraw money.

function Bank(balance) {

    function deposit(amount) {
        balance += amount;
        console.log(balance);
    }

    function withdraw(amount) {
        balance -= amount;
        console.log(balance);
    }

    return { deposit, withdraw };
}

let bank = Bank(120000);
bank.deposit(25000);
bank.withdraw(4000);
