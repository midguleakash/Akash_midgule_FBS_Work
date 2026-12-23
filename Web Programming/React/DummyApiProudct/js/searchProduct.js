const API_URL = "https://dummyjson.com/products";

document.getElementById("searchBtn").addEventListener("click", searchProduct);

async function searchProduct() {
    const query = document.getElementById("searchInput").value.trim();

    const result = document.getElementById("searchResult");

    if (!query) {
        result.textContent = "Please enter a product name.";
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/search?q=${encodeURIComponent(query)}`
        );

        const data = await response.json();

        if (data.products.length === 0) {
            result.textContent = "No products found.";
            return;
        }

        result.innerHTML = data.products.map(product => `
            <div class="product-card">
                <img src="${product.thumbnail}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>Price: $${product.price}</p>
                <p>ID: ${product.id}</p>
            </div>
        `).join("");

    } catch (error) {
        result.textContent = "Something went wrong.";
    }
}