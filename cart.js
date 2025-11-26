document.addEventListener("DOMContentLoaded", () => {
    const cartItems = document.getElementById("cart-items");
    const totalPriceElement = document.getElementById("total-price");

    // Update total price when quantity changes
    cartItems.addEventListener("input", (event) => {
        if (event.target.classList.contains("quantity-input")) {
            const quantity = parseInt(event.target.value);
            const price = parseFloat(event.target.getAttribute("data-price"));
            const row = event.target.closest("tr");
            const totalCell = row.querySelector(".total-price");

            // Update total for the row
            const rowTotal = (quantity * price).toFixed(2);
            totalCell.textContent = `€${rowTotal}`;

            // Update overall total
            updateTotalPrice();
        }
    });

    // Remove item from the cart
    cartItems.addEventListener("click", (event) => {
        if (event.target.classList.contains("remove-button")) {
            const row = event.target.closest("tr");
            row.remove();
            updateTotalPrice();
        }
    });

    // Function to update total price
    function updateTotalPrice() {
        let total = 0;
        const rows = cartItems.querySelectorAll("tr");
        rows.forEach((row) => {
            const totalCell = row.querySelector(".total-price").textContent;
            total += parseFloat(totalCell.replace("€", ""));
        });
        totalPriceElement.textContent = `Total Price: €${total.toFixed(2)}`;
    }
});