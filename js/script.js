
// ======================================
// PIXEL COFFEE - JAVASCRIPT
// ======================================

// DATA MENU
const products = [
    { id: 1, name: "Classic Latte", category: "Coffee", price: 25000, icon: "☕", description: "Espresso dengan susu creamy." },
    { id: 2, name: "Iced Americano", category: "Coffee", price: 22000, icon: "🧊", description: "Kopi espresso dengan sensasi dingin." },
    { id: 3, name: "Cappuccino", category: "Coffee", price: 27000, icon: "🥤", description: "Perpaduan espresso dan foam susu." },
    { id: 4, name: "Caramel Macchiato", category: "Coffee", price: 30000, icon: "🍮", description: "Kopi susu dengan sentuhan karamel." },
    { id: 5, name: "Matcha Latte", category: "Non-Coffee", price: 28000, icon: "🍵", description: "Matcha pilihan dengan susu segar." },
    { id: 6, name: "Chocolate Milk", category: "Non-Coffee", price: 26000, icon: "🍫", description: "Minuman cokelat yang lembut." },
    { id: 7, name: "French Fries", category: "Food", price: 18000, icon: "🍟", description: "Kentang goreng renyah." },
    { id: 8, name: "Chocolate Croissant", category: "Food", price: 22000, icon: "🥐", description: "Pastry renyah dengan cokelat." },
    { id: 9, name: "Waffle", category: "Food", price: 25000, icon: "🧇", description: "Waffle lembut dengan rasa manis." }
];


// DATA KERANJANG
let cart = JSON.parse(localStorage.getItem("pixelCart")) || [];


// FORMAT RUPIAH
function formatRupiah(price) {
    return "Rp " + price.toLocaleString("id-ID");
}


// SIMPAN KERANJANG
function saveCart() {
    localStorage.setItem("pixelCart", JSON.stringify(cart));
    updateCartCount();
}


// UPDATE JUMLAH KERANJANG
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}


// ======================================
// HALAMAN MENU
// ======================================

const productList = document.getElementById("productList");
const emptyMessage = document.getElementById("emptyMessage");
let selectedCategory = "Semua";


// TAMPILKAN MENU
function displayProducts(menuItems) {
    if (!productList) return;

    productList.innerHTML = "";

    if (menuItems.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    menuItems.forEach(product => {
        const card = document.createElement("div");
        card.className = "col-lg-4 col-md-6";

        card.innerHTML = `
            <div class="menu-card">
                <div class="product-icon">${product.icon}</div>
                <span class="menu-category">${product.category}</span>
                <h5>${product.name}</h5>
                <p>${product.description}</p>
                <div class="product-price">${formatRupiah(product.price)}</div>
                <button class="add-cart-btn" data-id="${product.id}">
                    + TAMBAH KE KERANJANG
                </button>
            </div>
        `;

        productList.appendChild(card);
    });
}


// FILTER DAN CARI MENU
function filterProducts() {
    if (!productList) return;

    const keyword = $("#searchInput").val().toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchCategory =
            selectedCategory === "Semua" ||
            product.category === selectedCategory;

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
    });

    displayProducts(filteredProducts);
}


// TAMBAHKAN MENU KE KERANJANG
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    alert(product.name + " berhasil ditambahkan ke keranjang!");
}


// EVENT HALAMAN MENU
if (productList) {

    $("#searchInput").on("keyup", function () {
        filterProducts();
    });

    $(".category-btn").on("click", function () {
        $(".category-btn").removeClass("active");
        $(this).addClass("active");

        selectedCategory = $(this).data("category");
        filterProducts();
    });

    productList.addEventListener("click", function (event) {
        const button = event.target.closest(".add-cart-btn");

        if (button) {
            addToCart(Number(button.dataset.id));
        }
    });

    displayProducts(products);
}


// ======================================
// HALAMAN CHECKOUT
// ======================================

const checkoutItems = document.getElementById("checkoutItems");
const emptyCart = document.getElementById("emptyCart");
const summaryItems = document.getElementById("summaryItems");
const summaryTotal = document.getElementById("summaryTotal");


// HITUNG TOTAL PESANAN
function calculateTotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}


// TAMPILKAN KERANJANG
function displayCart() {
    if (!checkoutItems) return;

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        emptyCart.style.display = "block";
    } else {
        emptyCart.style.display = "none";

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "checkout-item";

            row.innerHTML = `
                <div class="checkout-item-info">
                    <h5>${item.name}</h5>
                    <p>${formatRupiah(item.price)} × ${item.quantity}</p>
                    <strong>${formatRupiah(item.price * item.quantity)}</strong>
                </div>

                <div class="checkout-item-actions">
                    <button class="quantity-btn" data-action="minus" data-id="${item.id}">−</button>
                    <span class="quantity-number">${item.quantity}</span>
                    <button class="quantity-btn" data-action="plus" data-id="${item.id}">+</button>
                    <button class="remove-btn" data-action="remove" data-id="${item.id}">×</button>
                </div>
            `;

            checkoutItems.appendChild(row);
        });
    }

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    summaryItems.textContent = totalItems;
    summaryTotal.textContent = formatRupiah(calculateTotal());

    updateCartCount();
}


// UBAH JUMLAH ATAU HAPUS MENU
if (checkoutItems) {
    checkoutItems.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const productId = Number(button.dataset.id);
        const action = button.dataset.action;

        const item = cart.find(product => product.id === productId);

        if (!item) return;

        if (action === "plus") {
            item.quantity++;
        }

        if (action === "minus") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(product => product.id !== productId);
            }
        }

        if (action === "remove") {
            cart = cart.filter(product => product.id !== productId);
        }

        saveCart();
        displayCart();
    });

    displayCart();
}


// ======================================
// PROSES CHECKOUT
// ======================================

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Keranjang masih kosong. Silakan pilih menu terlebih dahulu.");
            return;
        }

        const buyerName = document.getElementById("buyerName").value.trim();
        const buyerPhone = document.getElementById("buyerPhone").value.trim();
        const orderNote = document.getElementById("orderNote").value.trim();

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const order = {
            id: "PIXEL-" + Date.now(),
            buyerName: buyerName,
            buyerPhone: buyerPhone,
            note: orderNote,
            items: cart,
            total: calculateTotal(),
            date: new Date().toLocaleString("id-ID")
        };

        let orderHistory = JSON.parse(localStorage.getItem("pixelOrders")) || [];

        orderHistory.push(order);

        localStorage.setItem("pixelOrders", JSON.stringify(orderHistory));

        alert(
            "Pesanan berhasil dibuat!\n\n" +
            "Nomor Pesanan: " + order.id + "\n" +
            "Nama Pembeli: " + buyerName + "\n" +
            "Total Pembayaran: " + formatRupiah(order.total)
        );

        cart = [];
        saveCart();

        checkoutForm.reset();
        displayCart();
    });
}


// UPDATE KERANJANG SAAT HALAMAN DIBUKA
updateCartCount();

// ======================================
// HALAMAN RIWAYAT PESANAN
// ======================================

const orderHistory = document.getElementById("orderHistory");
const emptyHistory = document.getElementById("emptyHistory");

function displayOrderHistory() {
    if (!orderHistory) return;

    const orders = JSON.parse(localStorage.getItem("pixelOrders")) || [];

    orderHistory.innerHTML = "";

    if (orders.length === 0) {
        emptyHistory.style.display = "block";
        return;
    }

    emptyHistory.style.display = "none";

    orders.slice().reverse().forEach(order => {
        const orderCard = document.createElement("div");

        orderCard.className = "history-card";

        let productHTML = "";

        order.items.forEach(item => {
            productHTML += `
                <div class="history-product">
                    <span>${item.name} × ${item.quantity}</span>
                    <strong>${formatRupiah(item.price * item.quantity)}</strong>
                </div>
            `;
        });

        orderCard.innerHTML = `
            <div class="history-card-header">
                <div>
                    <h5>${order.id}</h5>
                    <span class="history-date">${order.date}</span>
                </div>
                <span class="history-status">BERHASIL</span>
            </div>

            <div class="history-products">
                ${productHTML}
            </div>

            <div class="history-total">
                <span>Total Pembayaran</span>
                <span>${formatRupiah(order.total)}</span>
            </div>

            <p class="history-date mt-3 mb-0">
                Nama Pembeli: ${order.buyerName}
            </p>
        `;

        orderHistory.appendChild(orderCard);
    });
}

// TAMPILKAN RIWAYAT SAAT HALAMAN DIBUKA
displayOrderHistory();