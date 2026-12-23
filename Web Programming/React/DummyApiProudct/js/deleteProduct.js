const API_URL = "https://dummyjson.com/products";

document.getElementById("deleteForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("productId").value;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Product not found or delete failed");
        }

        const data = await response.json();

        document.getElementById("message").textContent =
            `Product ${data.id} deleted successfully!`;

        e.target.reset();

        console.log(data);

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
});