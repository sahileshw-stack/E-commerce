import { useState, useEffect } from "react";
import "./AdminHome.css";

const TABS = ["mobile", "speaker", "home"];
const TAB_ICONS = { mobile: "📱", speaker: "🔊", home: "🏠" };

export default function AdminHome({ setPage }) {
  const [activeTab, setActiveTab] = useState("mobile");
  const [items, setItems] = useState({ mobile: [], speaker: [], home: [] });
  const [darkMode, setDarkMode] = useState(true);

  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [img, setImg] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("adminProducts"));
      if (stored) setItems(stored);
      const savedMode = localStorage.getItem("themeMode");
      if (savedMode) setDarkMode(savedMode === "dark");
    } catch (_) {}
  }, []);

  const toggleMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("themeMode", next ? "dark" : "light");
  };

  const saveData = (data) => {
    setItems(data);
    localStorage.setItem("adminProducts", JSON.stringify(data));
  };

  const resetForm = () => {
    setTitle(""); setBrand(""); setPrice(""); setQty(""); setImg(""); setEditId(null);
  };

  const handleAddOrUpdate = () => {
    if (!title || !brand || !price || !qty || !img) return alert("Fill all fields");
    if (editId) {
      saveData({
        ...items,
        [activeTab]: items[activeTab].map(i =>
          i.id === editId ? { ...i, title, brand, price: +price, qty: +qty, img } : i
        ),
      });
    } else {
      saveData({
        ...items,
        [activeTab]: [...items[activeTab], { id: Date.now(), title, brand, price: +price, qty: +qty, img }],
      });
    }
    resetForm();
  };

  const handleEdit = (item) => {
    setTitle(item.title); setBrand(item.brand || "");
    setPrice(item.price); setQty(item.qty); setImg(item.img); setEditId(item.id);
  };

  const handleDelete = (id) => {
    saveData({ ...items, [activeTab]: items[activeTab].filter(i => i.id !== id) });
  };

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    setPage("adminLogin");
  };

  // Group products by brand
  const groupedByBrand = items[activeTab].reduce((acc, item) => {
    const b = item.brand || "Unbranded";
    if (!acc[b]) acc[b] = [];
    acc[b].push(item);
    return acc;
  }, {});

  return (
    <div className={darkMode ? "page dark" : "page light"}>

      {/* NAVBAR */}
      <div className="navbar">
        <h2 className="logo">⚙ Admin Panel</h2>

        <div className="tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={activeTab === t ? "tab active" : "tab"}
              onClick={() => { setActiveTab(t); resetForm(); }}
            >
              {TAB_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <button className="mode-btn" onClick={toggleMode}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* FORM */}
      <div className="form-box">
        <h3>{editId ? "✏️ Edit Product" : "➕ Add Product"}</h3>
        <div className="form-row">
          <input placeholder="Product Name" value={title} onChange={e => setTitle(e.target.value)} />
          <input placeholder="Brand (e.g. Samsung)" value={brand} onChange={e => setBrand(e.target.value)} />
          <input placeholder="Price (₹)" value={price} onChange={e => setPrice(e.target.value)} />
          <input placeholder="Stock Qty" value={qty} onChange={e => setQty(e.target.value)} />
          <input placeholder="Image URL" value={img} onChange={e => setImg(e.target.value)} />
        </div>
        <div className="form-btns">
          <button className="save-btn" onClick={handleAddOrUpdate}>
            {editId ? "Update" : "Add Product"}
          </button>
          {editId && <button className="cancel-btn" onClick={resetForm}>Cancel</button>}
        </div>
      </div>

      {/* PRODUCT LIST — BRAND WISE */}
      <div className="content">
        {items[activeTab].length === 0 ? (
          <p className="empty">No products yet. Add one above ↑</p>
        ) : (
          Object.entries(groupedByBrand).map(([brandName, brandItems]) => (
            <div key={brandName} className="brand-group">
              <div className="brand-title">
                🏷️ {brandName}
                <span className="brand-count">{brandItems.length} product(s)</span>
              </div>
              <div className="card-grid">
                {brandItems.map(item => (
                  <div className="card" key={item.id}>
                    <img
                      src={item.img}
                      alt={item.title}
                      onError={e => (e.target.style.display = "none")}
                    />
                    <span className="brand-tag">{item.brand}</span>
                    <h4>{item.title}</h4>
                    <p className="price">₹ {Number(item.price).toLocaleString()}</p>
                    <p className="stock">Stock: {item.qty}</p>
                    <div className="card-btns">
                      <button className="edit-btn" onClick={() => handleEdit(item)}>✏ Edit</button>
                      <button className="del-btn" onClick={() => handleDelete(item.id)}>🗑 Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
