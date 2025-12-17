class Product{
    constructor(id, title, price, category){
        this.id = id;
        this.title = title;
        this.price = price;
        this.category = category;
    }

    describe(){
        return `Toote ID: ${this.id}, Tootenimi: ${this.title}, Hind: ${this.price} EUR, Kategooria: ${this.category}`;
    }
    static discountPrice(price, discount){
        return price - (price * (discount / 100));
    }
}


const laptop = new Product(1, "Sülearvuti", 1200, "Elektroonika");
console.log(laptop.describe());
console.log(Product.discountPrice(laptop.price, 10));

class Cart extends Product{
    addProduct(product, quantity){
        return `${this.product} koguses ${this.quantity} on lisatud ostukorvi.`;
    }
    removeProduct(productId){
        return `Toode ID ${productId} on eemaldatud ostukorvist.`;
    }
    calculateTotal(products){
        let total = 0;
        products.forEach(item => {
            total += item.price * item.quantity;
        });
        return `Ostukorvi kogusumma on ${total} EUR.`;
    }
}
const cart = new Cart();