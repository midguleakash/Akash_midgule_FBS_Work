const API_URL = "https://dummyjson.com/products";

async function getProducts() {
    try {
        const response = await fetch(`${API_URL}?limit=0`);
        const data = await response.json();

        displayProducts(data.products);

    } catch (error) {
        console.error("Error:", error);
    }
}

function displayProducts(products) {
    const productList = document.getElementById("productList");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Price: $${product.price}</p>
            <p>Category: ${product.category}</p>
            <p>Rating: ${product.rating}</p>
        </div>
    `).join("");
}

getProducts();