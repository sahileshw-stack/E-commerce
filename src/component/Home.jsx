import { useState, useEffect } from "react";
import "./Home.css";

const TABS = ["mobile", "speaker", "home"];
const TAB_ICONS = { mobile: "📱", speaker: "🔊", home: "🏠" };

export default function Home({ setPage }) {
  const [products, setProducts] = useState({ mobile: [], speaker: [], home: [] });
  const [activeTab, setActiveTab] = useState("mobile");
  const [cart, setCart] = useState([]);
  const [qty, setQty] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [step, setStep] = useState("home");
  const [lastTotal, setLastTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [activeBrand, setActiveBrand] = useState("All");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("adminProducts"));
      if (stored) setProducts(stored);
      const savedMode = localStorage.getItem("themeMode");
      if (savedMode) setDarkMode(savedMode === "dark");
    } catch (_) {}
  }, []);

  const toggleMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("themeMode", next ? "dark" : "light");
  };

  const handleTabChange = (t) => {
    setActiveTab(t); setActiveBrand("All"); setSearch("");
  };

  const increaseQty = (id) => setQty(q => ({ ...q, [id]: (q[id] || 1) + 1 }));
  const decreaseQty = (id) => setQty(q => ({ ...q, [id]: Math.max(1, (q[id] || 1) - 1) }));

  const addToCart = (item) => {
    const count = qty[item.id] || 1;
    setCart(c => {
      const exist = c.find(x => x.id === item.id);
      return exist
        ? c.map(x => x.id === item.id ? { ...x, count: x.count + count } : x)
        : [...c, { ...item, count }];
    });
  };

  const removeFromCart = (id) => setCart(c => c.filter(x => x.id !== id));
  const totalPrice = cart.reduce((s, i) => s + Number(i.price) * i.count, 0);

  const handleCheckout = () => {
    setLastTotal(totalPrice);
    setStep("success");
    setCart([]);
    setShowCart(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setPage("login");
  };

  // All brands for current tab
  const allBrands = ["All", ...Array.from(
    new Set(products[activeTab].map(p => p.brand || "Unbranded"))
  )];

  // Filter by search + brand
  const filteredProducts = products[activeTab].filter(p => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.brand || "").toLowerCase().includes(search.toLowerCase());
    const matchBrand = activeBrand === "All" || (p.brand || "Unbranded") === activeBrand;
    return matchSearch && matchBrand;
  });

  // Group by brand
  const groupedByBrand = filteredProducts.reduce((acc, item) => {
    const b = item.brand || "Unbranded";
    if (!acc[b]) acc[b] = [];
    acc[b].push(item);
    return acc;
  }, {});

  /* SUCCESS SCREEN */
  if (step === "success") {
    return (
      <div className={darkMode ? "page dark" : "page light"}>
        <div className="success-box">
          <div className="success-check">✓</div>
          <h2>Order Placed!</h2>
          <p>Thanks for shopping with iStore 💙</p>
          <h3 className="success-amount">₹ {lastTotal.toLocaleString()}</h3>
          <button className="success-btn" onClick={() => setStep("home")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={darkMode ? "page dark" : "page light"}>

      {/* NAVBAR */}
      <div className="navbar">
        <h2 className="logo">🛒 iStore</h2>

        <div className="tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={activeTab === t ? "tab active" : "tab"}
              onClick={() => handleTabChange(t)}
            >
              {TAB_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <button className="mode-btn" onClick={toggleMode}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button className="cart-btn" onClick={() => setShowCart(true)}>
            🛒 Cart ({cart.length})
          </button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="search-bar">
        <input
          className="search-input"
          placeholder={`🔍  Search ${activeTab}s or brands...`}
          value={search}
          onChange={e => { setSearch(e.target.value); setActiveBrand("All"); }}
        />
        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>✕ Clear</button>
        )}
      </div>

      {/* BRAND FILTER PILLS */}
      <div className="brand-pills">
        {allBrands.map(b => (
          <button
            key={b}
            className={activeBrand === b ? "pill active" : "pill"}
            onClick={() => { setActiveBrand(b); setSearch(""); }}
          >
            {b}
          </button>
        ))}
      </div>

      {/* BRAND-WISE PRODUCTS */}
      <div className="content">
        {filteredProducts.length === 0 ? (
          <p className="empty">
            {search ? `No results for "${search}"` : "No products here yet."}
          </p>
        ) : (
          Object.entries(groupedByBrand).map(([brandName, brandItems]) => (
            <div key={brandName} className="brand-group">
              <div className="brand-title">
                🏷️ {brandName}
                <span className="brand-count">{brandItems.length} item(s)</span>
              </div>
              <div className="card-grid">
                {brandItems.map(item => {
                  const quantity = qty[item.id] || 1;
                  return (
                    <div className="card" key={item.id}>
                      <img
                        src={item.img}
                        alt={item.title}
                        onError={e => (e.target.style.display = "none")}
                      />
                      <span className="brand-tag">{item.brand || "Unbranded"}</span>
                      <h4>{item.title}</h4>
                      <p className="price">₹ {Number(item.price).toLocaleString()}</p>

                      <div className="qty-row">
                        <button className="qty-btn" onClick={() => decreaseQty(item.id)}>−</button>
                        <span>{quantity}</span>
                        <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
                      </div>

                      <button className="add-btn" onClick={() => addToCart(item)}>
                        Add to Cart
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* CART PANEL */}
      {showCart && (
        <div className="cart-overlay" onClick={e => e.target === e.currentTarget && setShowCart(false)}>
          <div className="cart-panel">
            <div className="cart-header">
              <h3>🛒 My Cart</h3>
              <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cart.length === 0 && <p className="cart-empty">Your cart is empty.</p>}

            <div className="cart-list">
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <span className="cart-name">{item.title} × {item.count}</span>
                  <div className="cart-right">
                    <span className="cart-price">₹ {(item.price * item.count).toLocaleString()}</span>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="total-price">₹ {totalPrice.toLocaleString()}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
