window.addEventListener("DOMContentLoaded", () => {
    const catalogList = document.getElementById("catalogList");
    const totalPriceEl = document.getElementById("totalPrice");

    // 1️⃣ Get selected car IDs from localStorage
    const selectedIds = JSON.parse(localStorage.getItem("selectedCars") || "[]");

    // 2️⃣ Get full car data from main catalog (loaded in one.js)
    const catalog = window.carData || []; // assuming your one.js exposes car data as carData

    // Filter only selected cars
    const cars = catalog.filter(c => selectedIds.includes(c.id));

    let total = 0;

    if(cars.length === 0){
        catalogList.innerHTML = `<p style="color:#aaa;text-align:center;">No cars selected for checkout.</p>`;
        totalPriceEl.textContent = `Total: ₹0`;
        return;
    }

    catalogList.innerHTML = "";

    cars.forEach(car => {
        const priceInr = Math.round((parseFloat(car.price)||0) * 83); // USD -> INR
        total += priceInr;

        const div = document.createElement("div");
        div.className = "catalog-item";
        div.innerHTML = `
            <img src="${car.image}" alt="${car.model}">
            <h4>${car.brand} ${car.model}</h4>
            <p><b>Fuel:</b> ${car.raw?.["Fuel Types"] || "N/A"}</p>
            <p><b>Engine:</b> ${car.raw?.Engines || "N/A"}</p>
            <p><b>Price:</b> ₹${priceInr.toLocaleString("en-IN")}</p>
        `;
        catalogList.appendChild(div);
    });

    totalPriceEl.textContent = `Total: ₹${total.toLocaleString("en-IN")}`;

    // WhatsApp button click — prefill message with selected cars
    const whatsappBtn = document.getElementById("whatsappBtn");
    whatsappBtn.addEventListener("click", () => {
        const models = cars.map(c => `${c.brand} ${c.model}`).join(", ");
        const message = encodeURIComponent(`Hello, I'm interested in the following cars: ${models}`);
        whatsappBtn.href = `https://wa.me/9870149876text=${message}`;
    });

    // Chatbot button — placeholder
    const chatbotBtn = document.getElementById("chatbotBtn");
    chatbotBtn.addEventListener("click", () => {
        alert("Chatbot functionality coming soon!");
    });
});
