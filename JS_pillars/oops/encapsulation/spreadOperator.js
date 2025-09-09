const product = {
    name: "Product 1",
    price: 100,
    description: "Description for Product 1"
};

const clonedProduct = { ...product };

console.log(clonedProduct);