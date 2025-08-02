from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import json
from pathlib import Path

app = FastAPI()
DATA_FILE = Path("backend/products.json")

class Product(BaseModel):
    id: int
    name: str
    price: int

@app.get("/products")
def get_products():
    with open(DATA_FILE, "r") as f:
        products = json.load(f)
    return products

@app.post("/products")
def add_product(product: Product):
    with open(DATA_FILE, "r") as f:
        products = json.load(f)
    # Check for duplicate id
    if any(p["id"] == product.id for p in products):
        raise HTTPException(status_code=400, detail="Product with this id already exists")
    products.append(product.dict())
    with open(DATA_FILE, "w") as f:
        json.dump(products, f, indent=2)
    return {"message": "Product added successfully", "product": product}

@app.put("/products/{product_id}")
def update_product(product_id: int, product: Product):
    with open(DATA_FILE, "r") as f:
        products = json.load(f)

    found = False
    for i, p in enumerate(products):
        if p["id"] == product_id:
            products[i]["name"] = product.name
            products[i]["price"] = product.price
            found = True
            break

    if not found:
        raise HTTPException(status_code=404, detail=f"Product with id {product_id} not found")

    with open(DATA_FILE, "w") as f:
        json.dump(products, f, indent=2)
    return {"message": "Product updated successfully", "product": product}

@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    with open(DATA_FILE, "r") as f:
        products = json.load(f)
    
    found = False
    for i, p in enumerate(products):
        if p["id"] == product_id:
            removed_product = products.pop(i)
            found = True
            break
    
    if not found:
        raise HTTPException(status_code=404, detail=f"Product with id {product_id} not found")
    
    with open(DATA_FILE, "w") as f:
        json.dump(products, f, indent=2)
    return {"message": "Product deleted successfully", "product": removed_product}

# Run the server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)