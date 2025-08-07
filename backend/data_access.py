import json
from pathlib import Path

DATA_FILE = Path("backend/products.json")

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