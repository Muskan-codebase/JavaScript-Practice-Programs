// Create a class BankAccount with a getter to retrieve the current balance.

class BankAccount {

    constructor(name, accountType, balance) {
        this.name = name;
        this.accountType = accountType;
        this.balance = balance;
    }

    set balance(newBalance) {

        if (newBalance < 0) {
            console.error("Balance cannot be a negative number!")
        } else if (typeof newBalance !== "number") {
            console.error("Balance must be a number!")
        } else {
            this._balance = newBalance;
        }
    }

    get balance() {
        return this._balance;
    }
}

let obj = new BankAccount("Muskan Mujavar", "Savings A/C", 10000);
console.log(obj.balance);