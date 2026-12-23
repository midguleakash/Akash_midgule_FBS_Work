document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");

    if (navbar) {
        navbar.innerHTML = `
            <nav class="navbar">
                <h2>Product Manager</h2>

                <div class="nav-links">
                    <a href="index.html">Home</a>
                    <a href="products.html">All Products</a>
                    <a href="add-product.html">Add Product</a>
                    <a href="delete-product.html">Delete Product</a>
                    <a href="search-product.html">Search Product</a>
                </div>
            </nav>
        `;
    }
});