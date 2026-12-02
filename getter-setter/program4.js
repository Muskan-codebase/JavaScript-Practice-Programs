// Create a class Product with a setter that prevents the price from being negative.

class Product {

    constructor(price) {
        this.price = price;
    }

    set price(newPrice) {

        if (newPrice < 0) {
            console.error("Price must not be a negative number");
        } else if (typeof newPrice !== "number") {
            console.error("Price must be of Numeric type!")
        } else {
            this._price = newPrice;
        }
    }

    get price() {
        return `${this._price} Rs`;
    }
}

let obj = new Product(500);
obj.price = 150;
console.log(obj.price);