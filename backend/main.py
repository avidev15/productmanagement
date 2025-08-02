from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from pathlib import Path

app = FastAPI()

# Add CORS middleware - MUST be added before routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods
    allow_headers=["*"],  # Allows all headers
)

DATA_FILE = Path("backend/products.json")

class Product(BaseModel):
    id: int
    name: str
    price: float  # Changed from int to float for decimal prices

class ProductCreate(BaseModel):
    name: str
    price: float

class ProductUpdate(BaseModel):
    name: str
    price: float

# Helper function to read products from file
def read_products():
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except FileNotFoundError:
        # Create empty products file if it doesn't exist
        DATA_FILE.parent.mkdir(exist_ok=True)
        with open(DATA_FILE, "w") as f:
            json.dump([], f)
        return []

# Helper function to write products to file
def write_products(products):
    with open(DATA_FILE, "w") as f:
        json.dump(products, f, indent=2)

@app.get("/products")
def get_products():
    products = read_products()
    return {"products": products}

@app.get("/products/{product_id}")
def get_product(product_id: int):
    products = read_products()
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail=f"Product with id {product_id} not found")
    return {"product": product}

@app.post("/products")
def add_product(product_data: ProductCreate):
    products = read_products()
    
    # Generate new ID (find max ID and add 1)
    new_id = max([p["id"] for p in products], default=0) + 1
    
    # Check for duplicate names
    if any(p["name"].lower() == product_data.name.lower() for p in products):
        raise HTTPException(status_code=400, detail="A product with this name already exists")
    
    new_product = {
        "id": new_id,
        "name": product_data.name,
        "price": product_data.price
    }
    
    products.append(new_product)
    write_products(products)
    
    return {"message": "Product added successfully", "product": new_product}

@app.put("/products/{product_id}")
def update_product(product_id: int, product_data: ProductUpdate):
    products = read_products()

    found = False
    for i, p in enumerate(products):
        if p["id"] == product_id:
            # Check for duplicate names (excluding current product)
            if any(existing_p["name"].lower() == product_data.name.lower() and existing_p["id"] != product_id for existing_p in products):
                raise HTTPException(status_code=400, detail="A product with this name already exists")
            
            products[i]["name"] = product_data.name
            products[i]["price"] = product_data.price
            found = True
            break

    if not found:
        raise HTTPException(status_code=404, detail=f"Product with id {product_id} not found")

    write_products(products)
    return {"message": "Product updated successfully", "product": products[i]}

@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    products = read_products()
    
    found = False
    removed_product = None
    for i, p in enumerate(products):
        if p["id"] == product_id:
            removed_product = products.pop(i)
            found = True
            break
    
    if not found:
        raise HTTPException(status_code=404, detail=f"Product with id {product_id} not found")
    
    write_products(products)
    return {"message": "Product deleted successfully", "product": removed_product}

# Health check endpoint
@app.get("/")
def root():
    return {"message": "Product API is running ..."}

# Run the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)