// script.js - Handles UI interactions (Updated for async operations)

// Initialize ProductManager
const productManager = new ProductManager('http://localhost:8000'); // Update URL as needed
let filterValue = "";

// DOM elements
const addProduct = document.getElementById("addProductBtn");

async function displayProducts() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    try {
        // Show loading state
        tbody.innerHTML = '<tr><td colspan="3">Loading...</td></tr>';
        
        const filteredProducts = await productManager.getFilteredProducts(filterValue);

        // Clear loading state
        tbody.innerHTML = '';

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

            deleteBtn.addEventListener('click', async function() {
                try {
                    // Disable button during operation
                    deleteBtn.disabled = true;
                    deleteBtn.textContent = 'Deleting...';
                    
                    await productManager.deleteProductByIndex(index);
                    await displayProducts();
                } catch (error) {
                    alert(error.message);
                    deleteBtn.disabled = false;
                    deleteBtn.textContent = 'Delete';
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
        tbody.innerHTML = `<tr><td colspan="3">Error: ${error.message}</td></tr>`;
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

    saveBtn.addEventListener("click", async function() {
        try {
            const productName = nameInput.value.trim();
            const productPrice = parseFloat(priceInput.value);

            // Disable button during operation
            saveBtn.disabled = true;
            saveBtn.textContent = 'Saving...';

            await productManager.updateProductByIndex(index, productName, productPrice);
            await displayProducts();
            formDiv.innerHTML = "";
        } catch (error) {
            alert(error.message);
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save';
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

    saveBtn.addEventListener("click", async function() {
        try {
            const productName = nameInput.value.trim();
            const productPrice = parseFloat(priceInput.value);

            // Disable button during operation
            saveBtn.disabled = true;
            saveBtn.textContent = 'Saving...';

            await productManager.addProduct(productName, productPrice);
            await displayProducts();
            formDiv.innerHTML = "";
        } catch (error) {
            alert(error.message);
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save';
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
        filterInput.addEventListener("input", async function() {
            filterValue = filterInput.value;
            await displayProducts();
        });
    }
}

document.addEventListener('DOMContentLoaded', async function() {
    await displayProducts();
    addNewProduct(addProduct);
    setupFilter();
});