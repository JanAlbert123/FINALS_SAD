let total = 0;

document.querySelectorAll(".coffee-card").forEach(function (card) {
    let quantity = card.querySelector(".quantity");

    card.querySelector(".plus").onclick = function () {
        quantity.textContent = Number(quantity.textContent) + 1;
    };

    card.querySelector(".minus").onclick = function () {
        if (Number(quantity.textContent) > 1) {
            quantity.textContent = Number(quantity.textContent) - 1;
        }
    };

    card.querySelector(".add-order").onclick = function () {
        let name = card.querySelector("h3").textContent;
        let price = Number(card.dataset.price) * Number(quantity.textContent);
        let item = document.createElement("li");
        item.textContent = name + " x " + quantity.textContent + " - ₱" + price;
        document.querySelector("#orders").appendChild(item);
        total += price;
        document.querySelector("#total").textContent = total;
    };
});

document.querySelector("#place-order").onclick = function () {
    let payment = Number(document.querySelector("#payment").value);
    let message = document.querySelector("#order-message");

    if (total === 0) {
        message.textContent = "Add a coffee to your order first.";
        return;
    }

    if (payment < total) {
        message.textContent = "Please enter enough payment.";
        return;
    }

    let receiptOrders = document.querySelector("#receipt-orders");
    receiptOrders.innerHTML = "";
    document.querySelectorAll("#orders li").forEach(function (order) {
        let item = document.createElement("li");
        item.textContent = order.textContent;
        receiptOrders.appendChild(item);
    });

    document.querySelector("#receipt-date").textContent = new Date().toLocaleString();
    document.querySelector("#receipt-total").textContent = total;
    document.querySelector("#receipt-paid").textContent = payment;
    document.querySelector("#receipt-change").textContent = payment - total;
    document.querySelector("#receipt").hidden = false;
    message.textContent = "Payment received. Your receipt is below.";
    console.assert(typeof total === "number", "CI Test Failed: Total must be a number");
};
