class iphone{
    #name;
    #model;
    #price;
    #discount;
    #color;

    constructor(name, model, price, color, discount) {
        this.#name = name;
        this.#model = model;
        this.#price = price;
        this.#color = color;
        this.#discount = discount;
    }



    get name() {
        return this.#name;
    }

    getModel() {
        return this.#model;
    }

    getPrice() {
        return this.#price;
    }

    setPrice(newPrice) {
        this.#price = newPrice;
    }

}

let iphone1 = new iphone("iPhone 13", "A2633", 999, "Black", 10);
let iphone2 = new iphone("iPhone 12", "A2403", 799, "White", 15);

console.log(iphone1.name); // Accessing name using getter