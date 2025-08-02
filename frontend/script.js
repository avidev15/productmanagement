// script.js - Handles UI interactions

// Initialize ProductManager
const productManager = new ProductManager();
let filterValue = "";

// DOM elements
const addProduct = document.getElementById("addProductBtn");

function displayProducts() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    try {
        const filteredProducts = productManager.getFilteredProducts(filterValue);
        const allProducts = productManager.getAllProducts();

        filteredProducts.forEach((product) => {
            const index = productManager.findIndexById(product.id);
            
            const row = document.createElement('tr');

            const nameCell = document.createElement('td');
            nameCell.textContent = product.name;

            const priceCell = document.createElement('td');
            priceCell.textContent = `$${product.price.toFixed(2)}`;

            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.className = 'edit-btn';
            editBtn.id = `edit-btn-${index}`;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';
            deleteBtn.id = `delete-btn-${index}`;

            deleteBtn.addEventListener('click', function() {
                try {
                    productManager.deleteProductByIndex(index);
                    displayProducts();
                } catch (error) {
                    alert(error.message);
                }
            });

            editBtn.addEventListener('click', function(){
                showEditForm(index);
            });

            const actionCell = document.createElement('td');
            actionCell.appendChild(editBtn);
            actionCell.appendChild(deleteBtn);

            row.appendChild(nameCell);
            row.appendChild(priceCell);
            row.appendChild(actionCell);

            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error displaying products:', error);
        alert('Error displaying products: ' + error.message);
    }
}

function showEditForm(index) {
    const formDiv = document.getElementById("formDiv"); 
    formDiv.innerHTML = "";
    
    const product = productManager.getProductByIndex(index);
    if (!product) {
        alert("Product not found");
        return;
    }
    
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Product Name";
    nameInput.value = product.name;

    const priceInput = document.createElement("input");
    priceInput.type = "number";
    priceInput.placeholder = "Product price";
    priceInput.step = "0.01";
    priceInput.value = product.price;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    saveBtn.setAttribute("class", "save-btn");
    
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.setAttribute("class", "cancel-btn");
    
    formDiv.appendChild(nameInput);
    formDiv.appendChild(priceInput);
    formDiv.appendChild(saveBtn);
    formDiv.appendChild(cancelBtn);

    saveBtn.addEventListener("click", function() {
        try {
            const productName = nameInput.value.trim();
            const productPrice = parseFloat(priceInput.value);

            productManager.updateProductByIndex(index, productName, productPrice);
            displayProducts();
            formDiv.innerHTML = "";
        } catch (error) {
            alert(error.message);
        }
    });

    cancelBtn.addEventListener("click", function() {
        formDiv.innerHTML = "";
    });
}

function showAddForm() {
    const formDiv = document.getElementById("formDiv"); 
    formDiv.innerHTML = "";
    
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Product Name";

    const priceInput = document.createElement("input");
    priceInput.type = "number";
    priceInput.placeholder = "Product price";
    priceInput.step = "0.01";

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    saveBtn.setAttribute("class", "save-btn");
    
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.setAttribute("class", "cancel-btn");
    
    formDiv.appendChild(nameInput);
    formDiv.appendChild(priceInput);
    formDiv.appendChild(saveBtn);
    formDiv.appendChild(cancelBtn);

    saveBtn.addEventListener("click", function() {
        try {
            const productName = nameInput.value.trim();
            const productPrice = parseFloat(priceInput.value);

            productManager.addProduct(productName, productPrice);
            displayProducts();
            formDiv.innerHTML = "";
        } catch (error) {
            alert(error.message);
        }
    });

    cancelBtn.addEventListener("click", function() {
        formDiv.innerHTML = "";
    });
}

function addNewProduct(addProductBtn) {
    addProductBtn.addEventListener("click", function() {
        showAddForm();
    });
}

function setupFilter() {
    const filterInput = document.getElementById("filterInput");
    if (filterInput) {
        filterInput.addEventListener("input", function() {
            filterValue = filterInput.value;
            displayProducts();
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    addNewProduct(addProduct);
    setupFilter();
});