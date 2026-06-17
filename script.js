const products = [
    { id: 1, name: "เสื้อเชิ้ต Extra Fine Cotton", category: "men", price: 990, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400" },
    { id: 2, name: "กางเกงขาห้าส่วน Smart Comfort", category: "men", price: 1290, img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400" },
    { id: 3, name: "เดรสพรีเมียม Linen Blend", category: "women", price: 1490, img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400" },
    { id: 4, name: "เสื้อยืดคอกลม Uniqlo U", category: "women", price: 390, img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400" }
];

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupCartListeners();
});

// 1. ฟังก์ชันแสดงสินค้า
function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
                <h4>${p.name}</h4>
                <p style="color:var(--uniqlo-red); font-weight:700;">THB ${p.price.toLocaleString()}</p>
                <button class="btn-add" onclick="addToCart(${p.id})">เพิ่มลงตะกร้า</button>
            </div>
        </div>
    `).join('');
}

// 2. ระบบกรองสินค้า
function filterBy(cat) {
    const filtered = products.filter(p => p.category === cat);
    document.getElementById('category-name').innerText = `สินค้าสำหรับ ${cat === 'men' ? 'ผู้ชาย' : 'ผู้หญิง'}`;
    renderProducts(filtered);
}

// 3. ระบบตะกร้าสินค้า
function addToCart(id) {
    const p = products.find(x => x.id === id);
    const inCart = cart.find(x => x.id === id);
    
    if (inCart) {
        inCart.qty += 1;
    } else {
        cart.push({...p, qty: 1});
    }
    updateUI();
    openCart();
}

function updateUI() {
    const body = document.getElementById('cartBody');
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const count = cart.reduce((sum, i) => sum + i.qty, 0);

    document.querySelectorAll('.cart-badge, #cartCount').forEach(el => el.innerText = count);
    document.getElementById('cartTotal').innerText = total.toLocaleString();

    body.innerHTML = cart.map(i => `
        <div class="cart-item">
            <img src="${i.img}" width="60">
            <div>
                <p style="font-weight:600; font-size:14px;">${i.name}</p>
                <p>จำนวน: ${i.qty}</p>
                <p style="color:var(--uniqlo-red)">${(i.price * i.qty).toLocaleString()} THB</p>
            </div>
        </div>
    `).join('');
}

// 4. ระบบสั่งซื้อ (Checkout)
function openCheckout() {
    if(cart.length === 0) return alert("ยังไม่มีสินค้าในตะกร้า");
    document.getElementById('checkoutModal').style.display = 'flex';
    document.getElementById('finalPrice').innerText = document.getElementById('cartTotal').innerText;
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function confirmOrder() {
    alert("ระบบได้รับคำสั่งซื้อเรียบร้อยแล้ว! ขอบคุณที่ร่วมงานกับเรา");
    cart = [];
    updateUI();
    closeCheckout();
    closeCart();
}

// 5. เปิด/ปิด Sidebar
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').style.display = 'none';
}

function setupCartListeners() {
    document.getElementById('cartToggle').onclick = openCart;
    document.getElementById('closeCart').onclick = closeCart;
    document.getElementById('cartOverlay').onclick = closeCart;
}