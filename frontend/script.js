//script.js

let products = [
    { id: 1, name: "Laptop", price: 999.99 },
    { id: 2, name: "Coffee Mug", price: 12.50 },
    { id: 3, name: "Notebook", price: 5.99 }
]

const addProduct = document.getElementById("addProductBtn")
let filterValue = "";

function displayProducts() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(filterValue.toLowerCase())
    );

    filteredProducts.forEach((product, originalIndex) => {
        const index = products.findIndex(p => p.id === product.id);
        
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
            products.splice(index, 1);
            displayProducts();
        });

        editBtn.addEventListener('click', function(){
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
            
            formDiv.appendChild(nameInput);
            formDiv.appendChild(priceInput);
            formDiv.appendChild(saveBtn);

            const index = parseInt(editBtn.id.split('-')[2]);
            nameInput.value = products[index].name;
            priceInput.value = products[index].price;

            saveBtn.addEventListener("click", function() {
                const productName = nameInput.value.trim();
                const productPrice = parseFloat(priceInput.value);

                if (!productName) {
                    alert("Please enter a product name");
                    return;
                }

                if (isNaN(productPrice) || productPrice <= 0) {
                    alert("Please enter a valid price");
                    return;
                }

                products[index].name = productName;
                products[index].price = productPrice;
                displayProducts();
                
                formDiv.innerHTML = "";
            });
        });

        const actionCell = document.createElement('td');
        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });
}

function addNewProduct(addProductBtn) {
    addProductBtn.addEventListener("click", function() {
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
        
        formDiv.appendChild(nameInput);
        formDiv.appendChild(priceInput);
        formDiv.appendChild(saveBtn);

        saveBtn.addEventListener("click", function() {
            const productName = nameInput.value.trim();
            const productPrice = parseFloat(priceInput.value);

            if (!productName) {
                alert("Please enter a product name");
                return;
            }

            if (isNaN(productPrice) || productPrice <= 0) {
                alert("Please enter a valid price");
                return;
            }

            const existingProduct = products.find(product => 
                product.name.toLowerCase() === productName.toLowerCase()
            );

            if (existingProduct) {
                alert("A product with this name already exists");
                return;
            }

            const newProduct = {
                id: products.length + 1,
                name: productName,
                price: productPrice
            };

            products.push(newProduct);
            displayProducts();
            
            formDiv.innerHTML = "";
        });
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