class Product{
    #name;
    #price;
    #description;

    constructor(builder){
        console.log("calling product constructor");
        this.#name = builder.name;
        if(builder.price>0){
            this.#price = builder.price;
        }else{
            return {};
        }
        this.#description = builder.description;
    }

    displayProductInfo(){
        console.log(`Product Name:` , this.#name);
        console.log(`Product Price:` , this.#price);
        console.log(`Product Description:` , this.#description);
    }

    get name(){
        return this.#name;
    }

    get price(){
        return this.#price;
    }

    get description(){
        return this.#description;
    }

    set name(name){
        this.#name = name;
    }   

    set price(price){
        this.#price = price;
    }

    set description(description){
        this.#description = description;
    }

    static get Builder(){
        class Builder{
            name;
            price;
            description;

            constructor(){
                this.name = '';//default name
                this.price = 0;//default price
                this.description = '';//default description
            }

            setName(name){
                this.name = name;
                return this;
            }

            setPrice(price){
                this.price = price;
                return this;
            }

            setDescription(description){
                this.description = description;
                return this;
            }

            build(){
                return new Product(this);
            }
        }
        return Builder;
    }


}

let p1 = new Product.Builder()
    .setName("Product 1")
    .setPrice(100)
    .setDescription("Description for Product 1")
    .build();

p1.displayProductInfo();