/* ==========================================================================
   HASHIR ELECTRONICS - APPLICATION ENGINE & HERO SHOWCASE SLIDER
   ========================================================================== */

// Initial Electronics Inventory Data
const DEFAULT_PRODUCTS = [
    {
        id: "prod-1",
        title: "UltraBook Pro 16 AI (M3 Max)",
        category: "laptops",
        price: 2499.99,
        oldPrice: 2799.99,
        rating: 4.9,
        reviewsCount: 128,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
        specs: ["Apple M3 Max Chip", "32GB Unified RAM", "1TB Liquid SSD", "16.2\" Liquid Retina XDR"],
        description: "The ultimate laptop for creators, developers, and power users. Feature-packed with AI acceleration engine and up to 22 hours of battery life."
    },
    {
        id: "prod-2",
        title: "Galaxy Titan S26 Ultra 5G",
        category: "smartphones",
        price: 1199.99,
        oldPrice: 1299.99,
        rating: 4.8,
        reviewsCount: 94,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
        specs: ["200MP Quad Camera", "Snapdragon 8 Gen 3", "12GB RAM, 512GB", "Built-in S-Pen"],
        description: "Redefining mobile innovation with titanium armor frame, live AI translate, and optical 100x space zoom."
    },
    {
        id: "prod-3",
        title: "AcousticStudio Wireless ANC Headphones",
        category: "audio",
        price: 349.99,
        oldPrice: 399.99,
        rating: 4.7,
        reviewsCount: 210,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        specs: ["Active Noise Cancellation", "40hr Battery Life", "Spatial Audio", "Lossless Audio DAC"],
        description: "Immerse yourself in studio-grade acoustics. Custom 40mm drivers deliver crystalline highs and profound sub-bass."
    },
    {
        id: "prod-4",
        title: "MechStrike RGB Wireless Gaming Keyboard",
        category: "accessories",
        price: 159.99,
        oldPrice: 189.99,
        rating: 4.9,
        reviewsCount: 76,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        specs: ["Hot-Swappable Switches", "Per-Key RGB Lighting", "2.4GHz + BT 5.2", "PBT Keycaps"],
        description: "Engineered for esports competitive precision. Ultra-low 1ms latency wireless response with custom lubricated switches."
    },
    {
        id: "prod-5",
        title: "VisionHub 4K Smart Home Security Console",
        category: "smarthome",
        price: 279.99,
        oldPrice: 329.99,
        rating: 4.6,
        reviewsCount: 52,
        stock: "Low Stock",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
        specs: ["4K HDR Night Vision", "AI Facial Recognition", "Local Encrypted Storage", "Smart Assistant Integration"],
        description: "Keep your home secure 24/7 with real-time AI perimeter detection and instant mobile push alerts."
    },
    {
        id: "prod-6",
        title: "Blade 18 Extreme Gaming Laptop",
        category: "laptops",
        price: 2899.99,
        oldPrice: 3199.99,
        rating: 4.9,
        reviewsCount: 88,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
        specs: ["Core i9-14900HX", "RTX 4090 16GB VRAM", "64GB DDR5, 2TB NVMe", "240Hz QHD+ Display"],
        description: "Desktop power in a portable chassis. Dominate ray-traced AAA games and heavy 3D rendering workflows with ease."
    },
    {
        id: "prod-7",
        title: "PulseFit Pro Smartwatch GT",
        category: "accessories",
        price: 229.99,
        oldPrice: 269.99,
        rating: 4.8,
        reviewsCount: 145,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        specs: ["AMOLED Sapphire Display", "ECG + Blood Oxygen", "Dual-Band GPS", "7-Day Battery"],
        description: "Track your health metrics, workout performance, and notifications with premium titanium watch casing."
    },
    {
        id: "prod-8",
        title: "SoundBar Cinema Pro 5.1 System",
        category: "audio",
        price: 599.99,
        oldPrice: 699.99,
        rating: 4.9,
        reviewsCount: 63,
        stock: "In Stock",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
        specs: ["Dolby Atmos & DTS:X", "Wireless Subwoofer", "800W Peak Power", "HDMI eARC"],
        description: "Transform your living room into a IMAX cinema experience with room-filling spatial surround sound."
    }
];

// Hero Showcase Items
let heroShowcaseIndex = 0;
let autoHeroTimer = null;

// App State
let productsState = [];
let cartState = [];
let wishlistState = [];
let compareState = [];
let promoApplied = false;
let catalogLayout = "grid";
let activeCategoryFilter = "all";
let activeSearchQuery = "";
let maxPriceFilter = 3000;
let currentSortOption = "featured";
let currentCodeLang = "css";

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    initEventListeners();
    applyBannerData();
    renderCatalog();
    renderInventoryTable();
    renderHeroShowcase();
    startHeroAutoSlide();
    updateBadges();
    initCodeEditorDefaults();
});

/* ==========================================================================
   HERO PRODUCT SHOWCASE CAROUSEL ENGINE
   ========================================================================== */
function renderHeroShowcase() {
    const widget = document.getElementById("heroShowcaseWidget");
    if (!widget || productsState.length === 0) return;

    const item = productsState[heroShowcaseIndex % productsState.length];

    widget.innerHTML = `
        <div class="hero-showcase-badge"><i class="fa-solid fa-star"></i> FEATURED TECH</div>
        <div class="hero-showcase-price">$${item.price.toFixed(2)}</div>
        
        <div class="hero-showcase-img-wrap" onclick="openProductModal('${item.id}')" style="cursor: pointer;">
            <img src="${item.image}" alt="${item.title}">
        </div>

        <div class="hero-showcase-details">
            <h3 onclick="openProductModal('${item.id}')" style="cursor: pointer;">${item.title}</h3>
            <div class="hero-showcase-specs">
                ${item.specs.map(s => `<span class="spec-tag">${s}</span>`).join('')}
            </div>
            
            <div class="hero-showcase-footer">
                <button class="btn btn-primary btn-sm" onclick="addToCart('${item.id}')">
                    <i class="fa-solid fa-cart-plus"></i> Quick Add to Cart
                </button>
                
                <div class="hero-slider-ctrls">
                    <button class="slider-arrow-btn" onclick="prevHeroSlide()"><i class="fa-solid fa-chevron-left"></i></button>
                    <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted);">${heroShowcaseIndex + 1}/${productsState.length}</span>
                    <button class="slider-arrow-btn" onclick="nextHeroSlide()"><i class="fa-solid fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    `;
}

function nextHeroSlide() {
    heroShowcaseIndex = (heroShowcaseIndex + 1) % productsState.length;
    renderHeroShowcase();
    restartHeroAutoSlide();
}

function prevHeroSlide() {
    heroShowcaseIndex = (heroShowcaseIndex - 1 + productsState.length) % productsState.length;
    renderHeroShowcase();
    restartHeroAutoSlide();
}

function startHeroAutoSlide() {
    autoHeroTimer = setInterval(() => {
        heroShowcaseIndex = (heroShowcaseIndex + 1) % productsState.length;
        renderHeroShowcase();
    }, 4500);
}

function restartHeroAutoSlide() {
    clearInterval(autoHeroTimer);
    startHeroAutoSlide();
}

/* ==========================================================================
   STORAGE & STATE ENGINE
   ========================================================================== */
function loadStateFromStorage() {
    const savedProducts = localStorage.getItem("hashir_products");
    if (savedProducts) {
        try { productsState = JSON.parse(savedProducts); }
        catch (e) { productsState = [...DEFAULT_PRODUCTS]; }
    } else {
        productsState = [...DEFAULT_PRODUCTS];
        saveProductsToStorage();
    }

    const savedCart = localStorage.getItem("hashir_cart");
    if (savedCart) {
        try { cartState = JSON.parse(savedCart); } catch (e) { cartState = []; }
    }

    const savedWishlist = localStorage.getItem("hashir_wishlist");
    if (savedWishlist) {
        try { wishlistState = JSON.parse(savedWishlist); } catch (e) { wishlistState = []; }
    }

    const savedCompare = localStorage.getItem("hashir_compare");
    if (savedCompare) {
        try { compareState = JSON.parse(savedCompare); } catch (e) { compareState = []; }
    }

    const savedTheme = localStorage.getItem("hashir_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
}

function saveProductsToStorage() {
    localStorage.setItem("hashir_products", JSON.stringify(productsState));
}
function saveCartToStorage() {
    localStorage.setItem("hashir_cart", JSON.stringify(cartState));
}
function saveWishlistToStorage() {
    localStorage.setItem("hashir_wishlist", JSON.stringify(wishlistState));
}
function saveCompareToStorage() {
    localStorage.setItem("hashir_compare", JSON.stringify(compareState));
}

/* ==========================================================================
   VIEW & TAB SWITCHING
   ========================================================================== */
function switchMainView(viewName) {
    const storeView = document.getElementById("storefrontContainer");
    const editorView = document.getElementById("editorStudioContainer");
    const btnStore = document.getElementById("btnStoreView");
    const btnEditor = document.getElementById("btnEditorView");

    if (viewName === "store") {
        storeView.style.display = "block";
        editorView.style.display = "none";
        btnStore.classList.add("active");
        btnEditor.classList.remove("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        storeView.style.display = "none";
        editorView.style.display = "block";
        btnEditor.classList.add("active");
        btnStore.classList.remove("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function switchEditorTab(tabId) {
    document.querySelectorAll(".editor-tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".editor-tab-content").forEach(tab => tab.classList.remove("active"));

    if (tabId === "productEditor") {
        document.querySelector("[onclick=\"switchEditorTab('productEditor')\"]").classList.add("active");
        document.getElementById("tabProductEditor").classList.add("active");
    } else if (tabId === "bannerEditor") {
        document.querySelector("[onclick=\"switchEditorTab('bannerEditor')\"]").classList.add("active");
        document.getElementById("tabBannerEditor").classList.add("active");
    } else if (tabId === "codeEditor") {
        document.querySelector("[onclick=\"switchEditorTab('codeEditor')\"]").classList.add("active");
        document.getElementById("tabCodeEditor").classList.add("active");
    }
}

/* ==========================================================================
   STOREFRONT CATALOG & RENDERERS
   ========================================================================== */
function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const countLabel = document.getElementById("productCount");

    let filtered = productsState.filter(item => {
        const matchesCategory = activeCategoryFilter === "all" || item.category === activeCategoryFilter;
        const matchesSearch = !activeSearchQuery || 
            item.title.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
            item.specs.some(s => s.toLowerCase().includes(activeSearchQuery.toLowerCase()));
        const matchesPrice = item.price <= maxPriceFilter;

        return matchesCategory && matchesSearch && matchesPrice;
    });

    if (currentSortOption === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSortOption === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSortOption === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (currentSortOption === "name") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    countLabel.textContent = `Showing ${filtered.length} of ${productsState.length} products`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 48px; background: var(--bg-card); border-radius: 20px; border: 1px solid var(--border-color);">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 16px;"></i>
                <h3>No matching products found</h3>
                <p style="color: var(--text-secondary); margin-top: 8px;">Try adjusting your search criteria or resetting filters.</p>
                <button class="btn btn-primary" style="margin-top: 16px;" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(product => {
        const isWishlisted = wishlistState.includes(product.id);
        const isCompared = compareState.includes(product.id);

        return `
            <div class="product-card">
                ${product.oldPrice ? `<div class="card-badge">SAVE $${(product.oldPrice - product.price).toFixed(0)}</div>` : ''}
                <button class="card-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${product.id}')" title="Wishlist">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>

                <div class="product-img-box" onclick="openProductModal('${product.id}')" style="cursor: pointer;">
                    <img src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=500'">
                </div>

                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title" onclick="openProductModal('${product.id}')" style="cursor: pointer;">${product.title}</h3>
                    
                    <div class="product-specs">
                        ${product.specs.slice(0, 3).map(s => `<span class="spec-tag">${s}</span>`).join('')}
                    </div>

                    <div style="display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: #f59e0b; margin-bottom: 10px;">
                        <i class="fa-solid fa-star"></i>
                        <strong>${product.rating}</strong>
                        <span style="color: var(--text-muted);">(${product.reviewsCount} reviews)</span>
                    </div>

                    <div class="product-price-row">
                        <div>
                            <span class="product-price">$${product.price.toFixed(2)}</span>
                            ${product.oldPrice ? `<span class="product-old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                        </div>
                        <div style="display: flex; gap: 6px;">
                            <button class="btn btn-ghost btn-sm" onclick="toggleCompare('${product.id}')" title="Compare" style="${isCompared ? 'border-color: var(--accent-blue); color: var(--accent-blue);' : ''}">
                                <i class="fa-solid fa-code-compare"></i>
                            </button>
                            <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">
                                <i class="fa-solid fa-cart-plus"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updatePriceLabel(val) {
    document.getElementById("priceVal").textContent = val;
}

function applyFilters() {
    activeCategoryFilter = document.getElementById("categoryFilter").value;
    maxPriceFilter = parseFloat(document.getElementById("priceRange").value);
    currentSortOption = document.getElementById("sortSelect").value;
    renderCatalog();
}

function resetFilters() {
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("priceRange").value = 3000;
    document.getElementById("priceVal").textContent = "3000";
    document.getElementById("sortSelect").value = "featured";
    document.getElementById("searchInput").value = "";
    activeSearchQuery = "";
    activeCategoryFilter = "all";
    maxPriceFilter = 3000;
    currentSortOption = "featured";

    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.querySelector("[data-category='all']").classList.add("active");
    renderCatalog();
    showToast("Filters reset to default.");
}

function setCatalogLayout(mode) {
    catalogLayout = mode;
    const grid = document.getElementById("productGrid");
    const btnGrid = document.getElementById("viewGridBtn");
    const btnList = document.getElementById("viewListBtn");

    if (mode === "list") {
        grid.classList.add("list-view");
        btnList.classList.add("active");
        btnGrid.classList.remove("active");
    } else {
        grid.classList.remove("list-view");
        btnGrid.classList.add("active");
        btnList.classList.remove("active");
    }
}

function scrollToCatalog() {
    document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   SEARCH & KEYBOARD SHORTCUT (CTRL + K)
   ========================================================================== */
function initEventListeners() {
    const searchInput = document.getElementById("searchInput");
    const clearSearch = document.getElementById("clearSearch");
    const searchDropdown = document.getElementById("searchDropdown");

    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
    });

    searchInput.addEventListener("input", (e) => {
        activeSearchQuery = e.target.value.trim();
        clearSearch.style.display = activeSearchQuery ? "block" : "none";
        
        if (activeSearchQuery.length >= 2) {
            const matches = productsState.filter(p => p.title.toLowerCase().includes(activeSearchQuery.toLowerCase())).slice(0, 5);
            if (matches.length > 0) {
                searchDropdown.innerHTML = matches.map(p => `
                    <div class="search-item" onclick="openProductModal('${p.id}'); hideSearchDropdown();">
                        <img src="${p.image}" alt="">
                        <div>
                            <div style="font-weight: 700; font-size: 0.85rem;">${p.title}</div>
                            <div style="font-size: 0.75rem; color: var(--accent-blue); font-weight: 700;">$${p.price.toFixed(2)}</div>
                        </div>
                    </div>
                `).join('');
                searchDropdown.style.display = "block";
            } else {
                searchDropdown.style.display = "none";
            }
        } else {
            searchDropdown.style.display = "none";
        }
        renderCatalog();
    });

    clearSearch.addEventListener("click", () => {
        searchInput.value = "";
        activeSearchQuery = "";
        clearSearch.style.display = "none";
        searchDropdown.style.display = "none";
        renderCatalog();
    });

    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
            document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            activeCategoryFilter = item.dataset.category;
            document.getElementById("categoryFilter").value = activeCategoryFilter;
            renderCatalog();
        });
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("hashir_theme", nextTheme);
        updateThemeIcon(nextTheme);
        showToast(`Switched to ${nextTheme.toUpperCase()} theme mode.`);
    });
}

function hideSearchDropdown() {
    document.getElementById("searchDropdown").style.display = "none";
}

function updateThemeIcon(theme) {
    const icon = document.getElementById("themeIcon");
    icon.className = theme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
}

/* ==========================================================================
   CART & CHECKOUT ENGINE
   ========================================================================== */
function addToCart(productId) {
    const existing = cartState.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cartState.push({ id: productId, qty: 1 });
    }
    saveCartToStorage();
    updateBadges();
    renderCartDrawer();
    const p = productsState.find(prod => prod.id === productId);
    showToast(`Added "${p ? p.title : 'Item'}" to Shopping Cart!`);
}

function updateCartQty(productId, delta) {
    const item = cartState.find(i => i.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cartState = cartState.filter(i => i.id !== productId);
        }
    }
    saveCartToStorage();
    updateBadges();
    renderCartDrawer();
}

function removeFromCart(productId) {
    cartState = cartState.filter(i => i.id !== productId);
    saveCartToStorage();
    updateBadges();
    renderCartDrawer();
}

function toggleCartDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    const isOpen = drawer.classList.contains("open");

    if (isOpen) {
        drawer.classList.remove("open");
        overlay.style.display = "none";
    } else {
        renderCartDrawer();
        drawer.classList.add("open");
        overlay.style.display = "block";
    }
}

function renderCartDrawer() {
    const list = document.getElementById("cartItemsList");
    const countBadge = document.getElementById("cartDrawerCount");
    
    let subtotal = 0;
    let totalItems = 0;

    if (cartState.length === 0) {
        list.innerHTML = `
            <div style="text-align: center; padding: 36px 12px; color: var(--text-muted);">
                <i class="fa-solid fa-bag-shopping" style="font-size: 2.8rem; margin-bottom: 12px;"></i>
                <p>Your shopping cart is empty</p>
            </div>
        `;
    } else {
        list.innerHTML = cartState.map(item => {
            const prod = productsState.find(p => p.id === item.id);
            if (!prod) return '';
            const lineTotal = prod.price * item.qty;
            subtotal += lineTotal;
            totalItems += item.qty;

            return `
                <div class="cart-item">
                    <img src="${prod.image}" alt="">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${prod.title}</div>
                        <div class="cart-item-price">$${prod.price.toFixed(2)}</div>
                        <div class="cart-qty-ctrl">
                            <button class="cart-qty-btn" onclick="updateCartQty('${prod.id}', -1)">-</button>
                            <span style="font-weight: 700; font-size: 0.85rem;">${item.qty}</span>
                            <button class="cart-qty-btn" onclick="updateCartQty('${prod.id}', 1)">+</button>
                            <button class="icon-btn-sm" style="margin-left: auto; color: var(--danger);" onclick="removeFromCart('${prod.id}')"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    countBadge.textContent = totalItems;
    
    const discount = promoApplied ? subtotal * 0.15 : 0;
    const tax = (subtotal - discount) * 0.05;
    const grandTotal = (subtotal - discount) + tax;

    document.getElementById("cartSubtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("cartDiscount").textContent = `-$${discount.toFixed(2)}`;
    document.getElementById("discountRow").style.display = promoApplied ? "flex" : "none";
    document.getElementById("cartTax").textContent = `$${tax.toFixed(2)}`;
    document.getElementById("cartTotal").textContent = `$${grandTotal.toFixed(2)}`;
    document.getElementById("checkoutTotalVal").textContent = `$${grandTotal.toFixed(2)}`;
}

function applyPromoCode() {
    const val = document.getElementById("promoInput").value.trim().toUpperCase();
    if (val === "HASHIR15" || val === "HASHIR10") {
        promoApplied = true;
        showToast("Promo Code Applied! 15% OFF Discount unlocked.");
        renderCartDrawer();
    } else {
        showToast("Invalid Promo Code. Try HASHIR15", "error");
    }
}

function updateBadges() {
    const cartTotalItems = cartState.reduce((acc, i) => acc + i.qty, 0);
    document.getElementById("cartBadge").textContent = `${cartTotalItems} items`;
    document.getElementById("wishlistBadge").textContent = wishlistState.length;
    document.getElementById("compareBadge").textContent = compareState.length;
}

function openCheckoutModal() {
    if (cartState.length === 0) {
        showToast("Your cart is empty!", "error");
        return;
    }
    toggleCartDrawer();
    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckoutModal() {
    document.getElementById("checkoutModal").style.display = "none";
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    closeCheckoutModal();

    const invNumber = "HE-" + Math.floor(10000 + Math.random() * 90000);
    const dateStr = new Date().toISOString().split('T')[0];
    document.getElementById("invNumber").textContent = invNumber;
    document.getElementById("invDate").textContent = dateStr;

    let subtotal = 0;
    const tableBody = document.getElementById("invoiceTableBody");
    tableBody.innerHTML = cartState.map(item => {
        const p = productsState.find(prod => prod.id === item.id);
        const lineTotal = p ? p.price * item.qty : 0;
        subtotal += lineTotal;
        return `
            <tr>
                <td>${p ? p.title : 'Item'}</td>
                <td>${item.qty}</td>
                <td>$${lineTotal.toFixed(2)}</td>
            </tr>
        `;
    }).join('');

    const discount = promoApplied ? subtotal * 0.15 : 0;
    const grandTotal = (subtotal - discount) * 1.05;
    document.getElementById("invoiceTotalVal").textContent = `$${grandTotal.toFixed(2)}`;

    cartState = [];
    saveCartToStorage();
    updateBadges();

    document.getElementById("invoiceModal").style.display = "flex";
    showToast("Order Placed Successfully! Generating Invoice...");
}

function closeInvoiceModal() {
    document.getElementById("invoiceModal").style.display = "none";
}

/* ==========================================================================
   WISHLIST & COMPARISON MATRIX
   ========================================================================== */
function toggleWishlist(productId) {
    const idx = wishlistState.indexOf(productId);
    if (idx > -1) {
        wishlistState.splice(idx, 1);
        showToast("Removed from Wishlist");
    } else {
        wishlistState.push(productId);
        showToast("Saved to Wishlist!");
    }
    saveWishlistToStorage();
    updateBadges();
    renderCatalog();
}

function openWishlistModal() {
    const body = document.getElementById("wishlistBody");
    if (wishlistState.length === 0) {
        body.innerHTML = "<p style='text-align: center; color: var(--text-muted);'>No saved products in wishlist.</p>";
    } else {
        body.innerHTML = wishlistState.map(id => {
            const p = productsState.find(prod => prod.id === id);
            if (!p) return '';
            return `
                <div style="display: flex; align-items: center; gap: 12px; border-bottom: 1px solid var(--border-color); padding: 10px 0;">
                    <img src="${p.image}" style="width: 50px; height: 50px; object-fit: contain;">
                    <div style="flex: 1;">
                        <div style="font-weight: 700;">${p.title}</div>
                        <div style="color: var(--accent-blue); font-weight: 700;">$${p.price.toFixed(2)}</div>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">Add to Cart</button>
                    <button class="icon-btn-sm" onclick="toggleWishlist('${p.id}'); openWishlistModal();"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
        }).join('');
    }
    document.getElementById("wishlistModal").style.display = "flex";
}

function closeWishlistModal() {
    document.getElementById("wishlistModal").style.display = "none";
}

function toggleCompare(productId) {
    const idx = compareState.indexOf(productId);
    if (idx > -1) {
        compareState.splice(idx, 1);
        showToast("Removed from Comparison list");
    } else {
        if (compareState.length >= 4) {
            showToast("You can compare up to 4 items at once.", "warning");
            return;
        }
        compareState.push(productId);
        showToast("Added to Product Comparison Matrix!");
    }
    saveCompareToStorage();
    updateBadges();
    renderCatalog();
}

function openCompareModal() {
    const body = document.getElementById("compareBody");
    if (compareState.length === 0) {
        body.innerHTML = "<p style='text-align: center; color: var(--text-muted); padding: 24px;'>No items selected for comparison.</p>";
    } else {
        const items = compareState.map(id => productsState.find(p => p.id === id)).filter(Boolean);
        body.innerHTML = `
            <table class="inventory-table" style="text-align: center;">
                <thead>
                    <tr>
                        <th>Feature</th>
                        ${items.map(p => `<th>${p.title}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Price</strong></td>
                        ${items.map(p => `<td style="color: var(--accent-blue); font-weight: 800;">$${p.price.toFixed(2)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td><strong>Rating</strong></td>
                        ${items.map(p => `<td>★ ${p.rating}</td>`).join('')}
                    </tr>
                    <tr>
                        <td><strong>Stock</strong></td>
                        ${items.map(p => `<td>${p.stock}</td>`).join('')}
                    </tr>
                    <tr>
                        <td><strong>Specifications</strong></td>
                        ${items.map(p => `<td>${p.specs.join(', ')}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        `;
    }
    document.getElementById("compareModal").style.display = "flex";
}

function closeCompareModal() {
    document.getElementById("compareModal").style.display = "none";
}

function openProductModal(productId) {
    const p = productsState.find(prod => prod.id === productId);
    if (!p) return;
    const content = document.getElementById("modalProductContent");
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: center;">
            <div style="background: var(--bg-input); padding: 20px; border-radius: 16px; text-align: center;">
                <img src="${p.image}" style="max-width: 100%; max-height: 280px; object-fit: contain;">
            </div>
            <div>
                <span class="product-category">${p.category}</span>
                <h2 style="margin: 8px 0;">${p.title}</h2>
                <div style="color: #f59e0b; margin-bottom: 12px;">★ ${p.rating} (${p.reviewsCount} customer reviews)</div>
                <h2 style="color: var(--accent-blue); margin-bottom: 16px;">$${p.price.toFixed(2)}</h2>
                <p style="color: var(--text-secondary); margin-bottom: 20px; line-height: 1.6;">${p.description}</p>
                <div style="margin-bottom: 20px;">
                    <strong>Technical Specifications:</strong>
                    <ul style="margin-top: 8px; padding-left: 20px; color: var(--text-secondary);">
                        ${p.specs.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                </div>
                <button class="btn btn-primary btn-lg" onclick="addToCart('${p.id}'); closeProductModal();">
                    <i class="fa-solid fa-cart-plus"></i> Add to Shopping Cart
                </button>
            </div>
        </div>
    `;
    document.getElementById("productModal").style.display = "flex";
}

function closeProductModal() {
    document.getElementById("productModal").style.display = "none";
}

/* ==========================================================================
   EDITOR STUDIO: INVENTORY MANAGER
   ========================================================================== */
function renderInventoryTable() {
    const tbody = document.getElementById("inventoryTableBody");
    document.getElementById("inventoryCount").textContent = productsState.length;

    tbody.innerHTML = productsState.map(p => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <img src="${p.image}" style="width: 32px; height: 32px; object-fit: contain; border-radius: 4px;">
                    <strong>${p.title}</strong>
                </div>
            </td>
            <td><span class="spec-tag">${p.category}</span></td>
            <td>$${p.price.toFixed(2)}</td>
            <td><span class="pill-tag">${p.stock}</span></td>
            <td>
                <button class="icon-btn-sm" onclick="editProduct('${p.id}')" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="icon-btn-sm" style="color: var(--danger);" onclick="deleteProduct('${p.id}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function handleProductFormSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const title = document.getElementById("prodTitle").value.trim();
    const category = document.getElementById("prodCategory").value;
    const price = parseFloat(document.getElementById("prodPrice").value);
    const oldPrice = parseFloat(document.getElementById("prodOldPrice").value) || null;
    const stock = document.getElementById("prodStock").value;
    const image = document.getElementById("prodImage").value.trim();
    const specsRaw = document.getElementById("prodSpecs").value.trim();
    const description = document.getElementById("prodDescription").value.trim();

    const specs = specsRaw ? specsRaw.split(',').map(s => s.trim()) : ["High Performance"];

    if (editId) {
        const idx = productsState.findIndex(p => p.id === editId);
        if (idx > -1) {
            productsState[idx] = {
                ...productsState[idx],
                title, category, price, oldPrice, stock, image, specs, description
            };
            showToast(`Updated product "${title}"!`);
        }
    } else {
        const newProduct = {
            id: "prod-" + Date.now(),
            title, category, price, oldPrice, stock, image, specs, description,
            rating: 5.0, reviewsCount: 1
        };
        productsState.unshift(newProduct);
        showToast(`Created new product "${title}"!`);
    }

    saveProductsToStorage();
    renderCatalog();
    renderInventoryTable();
    renderHeroShowcase();
    resetProductForm();
}

function editProduct(productId) {
    const p = productsState.find(prod => prod.id === productId);
    if (!p) return;

    document.getElementById("editProductId").value = p.id;
    document.getElementById("prodTitle").value = p.title;
    document.getElementById("prodCategory").value = p.category;
    document.getElementById("prodPrice").value = p.price;
    document.getElementById("prodOldPrice").value = p.oldPrice || '';
    document.getElementById("prodStock").value = p.stock;
    document.getElementById("prodImage").value = p.image;
    document.getElementById("prodSpecs").value = p.specs.join(', ');
    document.getElementById("prodDescription").value = p.description || '';

    document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Edit Product: ${p.title}`;
    document.getElementById("saveProdBtn").innerHTML = `<i class="fa-solid fa-check"></i> Update Product`;
}

function deleteProduct(productId) {
    if (confirm("Delete product from inventory?")) {
        productsState = productsState.filter(p => p.id !== productId);
        saveProductsToStorage();
        renderCatalog();
        renderInventoryTable();
        renderHeroShowcase();
        showToast("Product deleted.", "warning");
    }
}

function resetProductForm() {
    document.getElementById("productForm").reset();
    document.getElementById("editProductId").value = "";
    document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-plus-circle"></i> Add New Product`;
    document.getElementById("saveProdBtn").innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Product`;
}

function restoreDefaultData() {
    if (confirm("Restore factory default inventory?")) {
        productsState = [...DEFAULT_PRODUCTS];
        saveProductsToStorage();
        renderCatalog();
        renderInventoryTable();
        renderHeroShowcase();
        showToast("Restored factory default inventory.");
    }
}

function exportStoreData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(productsState, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "hashir_electronics_products.json");
    dlAnchorElem.click();
}

/* ==========================================================================
   EDITOR STUDIO: BANNER EDITOR
   ========================================================================== */
function applyBannerData() {
    const saved = localStorage.getItem("hashir_banner_data");
    if (saved) {
        try {
            const banner = JSON.parse(saved);
            if (banner.announcement) document.getElementById("announcementText").innerHTML = banner.announcement;
            if (banner.heroBadge) document.getElementById("heroBadge").textContent = banner.heroBadge;
            if (banner.heroTitle) document.getElementById("heroTitle").textContent = banner.heroTitle;
            if (banner.heroSubtitle) document.getElementById("heroSubtitle").textContent = banner.heroSubtitle;

            document.getElementById("inputAnnouncement").value = banner.announcement;
            document.getElementById("inputHeroBadge").value = banner.heroBadge;
            document.getElementById("inputHeroTitle").value = banner.heroTitle;
            document.getElementById("inputHeroSubtitle").value = banner.heroSubtitle;
        } catch (e) {}
    }
}

function handleBannerFormSubmit(e) {
    e.preventDefault();
    const announcement = document.getElementById("inputAnnouncement").value;
    const heroBadge = document.getElementById("inputHeroBadge").value;
    const heroTitle = document.getElementById("inputHeroTitle").value;
    const heroSubtitle = document.getElementById("inputHeroSubtitle").value;

    const data = { announcement, heroBadge, heroTitle, heroSubtitle };
    localStorage.setItem("hashir_banner_data", JSON.stringify(data));

    document.getElementById("announcementText").innerHTML = announcement;
    document.getElementById("heroBadge").textContent = heroBadge;
    document.getElementById("heroTitle").textContent = heroTitle;
    document.getElementById("heroSubtitle").textContent = heroSubtitle;

    document.getElementById("previewAnnouncementBox").innerHTML = announcement;
    document.getElementById("previewHeroBadge").textContent = heroBadge;
    document.getElementById("previewHeroTitle").textContent = heroTitle;
    document.getElementById("previewHeroSubtitle").textContent = heroSubtitle;

    showToast("Homepage Content Updated!");
}

/* ==========================================================================
   EDITOR STUDIO: LIVE CODE IDE STUDIO
   ========================================================================== */
const DEFAULT_CSS_SNIPPET = `/* Custom Live CSS Override */
.hero-section {
    border: 1px solid rgba(59, 130, 246, 0.4);
    box-shadow: 0 0 35px rgba(59, 130, 246, 0.2);
}

.product-card:hover {
    border-color: #3b82f6;
}
`;

function initCodeEditorDefaults() {
    document.getElementById("codeTextarea").value = DEFAULT_CSS_SNIPPET;
}

function switchCodeLanguage(lang) {
    currentCodeLang = lang;
    document.querySelectorAll(".code-tab").forEach(tab => tab.classList.remove("active"));

    const textarea = document.getElementById("codeTextarea");
    const label = document.getElementById("codeLangLabel");

    if (lang === "css") {
        document.querySelector("[onclick=\"switchCodeLanguage('css')\"]").classList.add("active");
        label.textContent = "Custom CSS Editor";
        textarea.value = DEFAULT_CSS_SNIPPET;
    } else if (lang === "html") {
        document.querySelector("[onclick=\"switchCodeLanguage('html')\"]").classList.add("active");
        label.textContent = "HTML Playground";
        textarea.value = `<div style="padding: 24px; background: #18181b; color: #f4f4f5; border-radius: 12px;">\n  <h2>Custom HTML Snippet</h2>\n  <p>Live interactive HTML editor pane</p>\n</div>`;
    } else if (lang === "js") {
        document.querySelector("[onclick=\"switchCodeLanguage('js')\"]").classList.add("active");
        label.textContent = "JS Script Snippet";
        textarea.value = `console.log("Hello from Hashir Electronics Code Studio!");`;
    }
}

function runLiveCode() {
    const code = document.getElementById("codeTextarea").value;

    if (currentCodeLang === "css") {
        let styleTag = document.getElementById("hashirLiveStyle");
        if (!styleTag) {
            styleTag = document.createElement("style");
            styleTag.id = "hashirLiveStyle";
            document.head.appendChild(styleTag);
        }
        styleTag.textContent = code;
        showToast("Live CSS injected onto Storefront!");
    }

    const iframe = document.getElementById("livePreviewIframe");
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    if (currentCodeLang === "css") {
        doc.write(`<html><head><style>${code}</style></head><body><div style="padding:20px; font-family:sans-serif;"><h3>CSS Applied!</h3></div></body></html>`);
    } else if (currentCodeLang === "html") {
        doc.write(`<html><body style="margin:0; font-family:sans-serif;">${code}</body></html>`);
    } else if (currentCodeLang === "js") {
        doc.write(`<html><body><script>${code}</script><p style="padding:20px; font-family:sans-serif;">JS snippet executed.</p></body></html>`);
    }
    doc.close();
}

function clearLiveCode() {
    document.getElementById("codeTextarea").value = "";
}

/* ==========================================================================
   TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    const iconClass = type === "error" ? "fa-circle-xmark" : type === "warning" ? "fa-triangle-exclamation" : "fa-circle-check";
    toast.innerHTML = `
        <i class="fa-solid ${iconClass}" style="color: ${type === 'error' ? 'var(--danger)' : 'var(--accent-blue)'}; font-size: 1.1rem;"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "slideInRight 0.3s reverse forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
