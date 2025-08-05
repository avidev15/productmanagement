// productManager.js - Handles CRUD operations via REST API

class ProductManager {
    constructor(baseUrl = 'http://localhost:8000') {
        this.baseUrl = baseUrl;
        this.products = []; // Cache for products
    }

    // Helper method for API calls
    async apiCall(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API call failed:', error);
            throw error;
        }
    }

    // Get all products
    async getAllProducts() {
        try {
            const data = await this.apiCall('/products');
            this.products = data.products || data; // Handle different response formats
            return [...this.products];
        } catch (error) {
            throw new Error(`Failed to fetch products: ${error.message}`);
        }
    }

    // Get filtered products (client-side filtering for now)
    async getFilteredProducts(filterValue = "") {
        await this.getAllProducts(); // Ensure we have latest data
        return this.products.filter(product =>
            product.name.toLowerCase().includes(filterValue.toLowerCase())
        );
    }

    // Get product by ID
    async getProductById(id) {
        try {
            const data = await this.apiCall(`/products/${id}`);
            return data.product || data;
        } catch (error) {
            throw new Error(`Failed to fetch product: ${error.message}`);
        }
    }

    // Get product by index (from cached products)
    getProductByIndex(index) {
        return this.products[index];
    }

    // Add new product
    async addProduct(name, price) {
        // Client-side validation
        if (!name || name.trim() === "") {
            throw new Error("Product name is required");
        }

        if (isNaN(price) || price <= 0) {
            throw new Error("Please enter a valid price");
        }

        try {
            const data = await this.apiCall('/products', {
                method: 'POST',
                body: JSON.stringify({
                    name: name.trim(),
                    price: parseFloat(price)
                })
            });

            const newProduct = data.product || data;
            
            // Update local cache
            await this.getAllProducts();
            
            return newProduct;
        } catch (error) {
            throw new Error(`Failed to add product: ${error.message}`);
        }
    }

    // Update product by index
    async updateProductByIndex(index, name, price) {
        if (index < 0 || index >= this.products.length) {
            throw new Error("Invalid product index");
        }

        // Client-side validation
        if (!name || name.trim() === "") {
            throw new Error("Product name is required");
        }

        if (isNaN(price) || price <= 0) {
            throw new Error("Please enter a valid price");
        }

        const product = this.products[index];
        if (!product) {
            throw new Error("Product not found");
        }

        try {
            const data = await this.apiCall(`/products/${product.id}`, {
                method: 'PUT',
                body: JSON.stringify({
                    name: name.trim(),
                    price: parseFloat(price)
                })
            });

            const updatedProduct = data.product || data;
            
            // Update local cache
            this.products[index] = updatedProduct;
            
            return updatedProduct;
        } catch (error) {
            throw new Error(`Failed to update product: ${error.message}`);
        }
    }

    // Delete product by index
    async deleteProductByIndex(index) {
        if (index < 0 || index >= this.products.length) {
            throw new Error("Invalid product index");
        }

        const product = this.products[index];
        if (!product) {
            throw new Error("Product not found");
        }

        try {
            await this.apiCall(`/products/${product.id}`, {
                method: 'DELETE'
            });

            // Update local cache
            const deletedProduct = this.products.splice(index, 1)[0];
            
            return deletedProduct;
        } catch (error) {
            throw new Error(`Failed to delete product: ${error.message}`);
        }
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