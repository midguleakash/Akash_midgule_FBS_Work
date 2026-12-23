const API_URL = "https://dummyjson.com/products";

document.getElementById("addForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const product = {
        title: document.getElementById("title").value,
        price: Number(document.getElementById("price").value),
        description: document.getElementById("description").value
    };

    try {
        const response = await fetch(`${API_URL}/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Unable to add product");
        }

        const data = await response.json();

        document.getElementById("message").textContent =
            `Product added successfully! ID: ${data.id}`;

        e.target.reset();

        console.log(data);

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
});