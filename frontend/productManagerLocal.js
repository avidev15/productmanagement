// productManager.js - Handles CRUD operations and product data

class ProductManager {
    constructor() {
        this.products = [
            { id: 1, name: "Laptop", price: 999.99 },
            { id: 2, name: "Coffee Mug", price: 12.50 },
            { id: 3, name: "Notebook", price: 5.99 }
        ];
        this.nextId = 4; // Track next available ID
    }

    // Get all products
    getAllProducts() {
        return [...this.products]; // Return a copy to prevent direct manipulation
    }

    // Get filtered products
    getFilteredProducts(filterValue = "") {
        return this.products.filter(product =>
            product.name.toLowerCase().includes(filterValue.toLowerCase())
        );
    }

    // Get product by ID
    getProductById(id) {
        return this.products.find(product => product.id === id);
    }

    // Get product by index
    getProductByIndex(index) {
        return this.products[index];
    }

    // Add new product
    addProduct(name, price) {
        // Validation
        if (!name || name.trim() === "") {
            throw new Error("Product name is required");
        }

        if (isNaN(price) || price <= 0) {
            throw new Error("Please enter a valid price");
        }

        // Check for duplicate names
        const existingProduct = this.products.find(product => 
            product.name.toLowerCase() === name.toLowerCase()
        );

        if (existingProduct) {
            throw new Error("A product with this name already exists");
        }

        const newProduct = {
            id: this.nextId++,
            name: name.trim(),
            price: parseFloat(price)
        };

        this.products.push(newProduct);
        return newProduct;
    }

    // Update product by index
    updateProductByIndex(index, name, price) {
        if (index < 0 || index >= this.products.length) {
            throw new Error("Invalid product index");
        }

        // Validation
        if (!name || name.trim() === "") {
            throw new Error("Product name is required");
        }

        if (isNaN(price) || price <= 0) {
            throw new Error("Please enter a valid price");
        }

        // Check for duplicate names (excluding current product)
        const existingProduct = this.products.find((product, i) => 
            i !== index && product.name.toLowerCase() === name.toLowerCase()
        );

        if (existingProduct) {
            throw new Error("A product with this name already exists");
        }

        this.products[index].name = name.trim();
        this.products[index].price = parseFloat(price);
        
        return this.products[index];
    }

    // Delete product by index
    deleteProductByIndex(index) {
        if (index < 0 || index >= this.products.length) {
            throw new Error("Invalid product index");
        }

        const deletedProduct = this.products.splice(index, 1)[0];
        return deletedProduct;
    }

    // Get product count
    getProductCount() {
        return this.products.length;
    }

    // Find product index by ID
    findIndexById(id) {
        return this.products.findIndex(product => product.id === id);
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductManager;
}