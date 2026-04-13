import { useState, useEffect, useCallback } from "react";

// ─── ICONS (inline SVG to avoid dependencies) ───────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const paths = {
    dashboard: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
    box: "M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.83 1H5.42l.82-1zM5 19V8h14v11H5z",
    inbound: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5 3v4h3l-4 4-4-4h3V9h2z",
    outbound: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5 3l4 4h-3v4h-2v-4h-3l4-4z",
    sales: "M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17.2 7.2 17H19v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H17c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z",
    supplier: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
    report: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z",
    users: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
    bell: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
    menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
    close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
    edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
    search: "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    alert: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
    check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
    arrow_up: "M7 14l5-5 5 5z",
    arrow_down: "M7 10l5 5 5-5z",
    logout: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
    invoice: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
    warehouse: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3l5 4H7l5-4zm-5 5h2v2H7v-2zm0 4h2v2H7v-2zm4-4h2v2h-2v-2zm0 4h2v2h-2v-2zm4-4h2v2h-2v-2zm0 4h2v2h-2v-2z",
    trending_up: "M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z",
    trending_down: "M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z",
    download: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d={paths[name] || paths.box} />
    </svg>
  );
};

// ─── MOCK DATABASE ────────────────────────────────────────────────────────────
const generateId = () => Math.random().toString(36).substr(2, 9).toUpperCase();

const initialData = {
  user: { name: "Ahmad Rizky", role: "Admin", email: "admin@gudangku.id" },
  products: [
    { id: "P001", sku: "SKU-001", name: "Laptop ASUS VivoBook", category: "Elektronik", unit: "Unit", cost: 7500000, price: 9500000, stock: 45, minStock: 10, location: "A-01" },
    { id: "P002", sku: "SKU-002", name: "Mouse Wireless Logitech", category: "Aksesori", unit: "Unit", cost: 150000, price: 220000, stock: 8, minStock: 20, location: "B-03" },
    { id: "P003", sku: "SKU-003", name: "Keyboard Mechanical Rexus", category: "Aksesori", unit: "Unit", cost: 450000, price: 620000, stock: 32, minStock: 15, location: "B-04" },
    { id: "P004", sku: "SKU-004", name: "Monitor LG 24 inch", category: "Elektronik", unit: "Unit", cost: 1800000, price: 2400000, stock: 18, minStock: 5, location: "A-02" },
    { id: "P005", sku: "SKU-005", name: "Headset Gaming HyperX", category: "Aksesori", unit: "Unit", cost: 600000, price: 850000, stock: 3, minStock: 10, location: "C-01" },
    { id: "P006", sku: "SKU-006", name: "SSD Samsung 1TB", category: "Komponen", unit: "Unit", cost: 850000, price: 1200000, stock: 55, minStock: 20, location: "D-01" },
    { id: "P007", sku: "SKU-007", name: "RAM DDR4 16GB Corsair", category: "Komponen", unit: "Unit", cost: 500000, price: 720000, stock: 40, minStock: 15, location: "D-02" },
    { id: "P008", sku: "SKU-008", name: "Kabel HDMI 3m", category: "Kabel", unit: "Pcs", cost: 35000, price: 65000, stock: 4, minStock: 30, location: "E-01" },
  ],
  categories: ["Elektronik", "Aksesori", "Komponen", "Kabel", "Periferal", "Jaringan"],
  suppliers: [
    { id: "S001", name: "PT Maju Teknologi", contact: "Budi Santoso", phone: "021-5551234", email: "budi@majutek.co.id", address: "Jl. Sudirman No. 123, Jakarta", balance: 0 },
    { id: "S002", name: "CV Digital Prima", contact: "Siti Rahayu", phone: "022-5552345", email: "siti@digitalprima.com", address: "Jl. Asia Afrika No. 45, Bandung", balance: 0 },
    { id: "S003", name: "PT Global Komputer", contact: "Andi Wijaya", phone: "031-5553456", email: "andi@globalkomp.co.id", address: "Jl. Pemuda No. 78, Surabaya", balance: 0 },
  ],
  customers: [
    { id: "C001", name: "PT Karya Mandiri", contact: "Dewi Lestari", phone: "021-7771234", email: "dewi@karyamandiri.co.id", address: "Jl. Gatot Subroto No. 56, Jakarta", type: "Perusahaan" },
    { id: "C002", name: "CV Sinar Abadi", contact: "Hendra Gunawan", phone: "022-7772345", email: "hendra@sinarabadi.com", address: "Jl. Braga No. 12, Bandung", type: "CV" },
    { id: "C003", name: "Toko Komputer Jaya", contact: "Rizal Fauzi", phone: "021-7773456", email: "rizal@kompjaya.com", address: "Jl. Mangga Dua No. 89, Jakarta", type: "Toko" },
    { id: "C004", name: "Universitas Nusantara", contact: "Prof. Bambang", phone: "0274-7774567", email: "pengadaan@uninusa.ac.id", address: "Jl. Malioboro No. 100, Yogyakarta", type: "Instansi" },
  ],
  inbounds: [
    { id: "IN001", date: "2025-04-01", supplierId: "S001", supplierName: "PT Maju Teknologi", items: [{ productId: "P001", name: "Laptop ASUS VivoBook", qty: 10, cost: 7500000 }, { productId: "P004", name: "Monitor LG 24 inch", qty: 5, cost: 1800000 }], total: 84000000, notes: "PO Bulanan April" },
    { id: "IN002", date: "2025-04-03", supplierId: "S002", supplierName: "CV Digital Prima", items: [{ productId: "P002", name: "Mouse Wireless Logitech", qty: 30, cost: 150000 }, { productId: "P003", name: "Keyboard Mechanical Rexus", qty: 20, cost: 450000 }], total: 13500000, notes: "Restok aksesori" },
    { id: "IN003", date: "2025-04-07", supplierId: "S003", supplierName: "PT Global Komputer", items: [{ productId: "P006", name: "SSD Samsung 1TB", qty: 25, cost: 850000 }, { productId: "P007", name: "RAM DDR4 16GB Corsair", qty: 30, cost: 500000 }], total: 36250000, notes: "Restock komponen" },
  ],
  outbounds: [
    { id: "OUT001", date: "2025-04-02", customerId: "C001", customerName: "PT Karya Mandiri", items: [{ productId: "P001", name: "Laptop ASUS VivoBook", qty: 5, price: 9500000 }], total: 47500000, notes: "Pengiriman order #1023" },
    { id: "OUT002", date: "2025-04-05", customerId: "C002", customerName: "CV Sinar Abadi", items: [{ productId: "P003", name: "Keyboard Mechanical Rexus", qty: 8, price: 620000 }, { productId: "P002", name: "Mouse Wireless Logitech", qty: 8, price: 220000 }], total: 6720000, notes: "Distribusi toko" },
    { id: "OUT003", date: "2025-04-08", customerId: "C003", customerName: "Toko Komputer Jaya", items: [{ productId: "P006", name: "SSD Samsung 1TB", qty: 10, price: 1200000 }, { productId: "P007", name: "RAM DDR4 16GB Corsair", qty: 10, price: 720000 }], total: 19200000, notes: "Order rutin" },
  ],
  sales: [
    { id: "INV001", date: "2025-04-02", customerId: "C001", customerName: "PT Karya Mandiri", items: [{ productId: "P001", name: "Laptop ASUS VivoBook", qty: 5, cost: 7500000, price: 9500000 }], subtotal: 47500000, tax: 4750000, total: 52250000, profit: 10000000, status: "Lunas" },
    { id: "INV002", date: "2025-04-05", customerId: "C002", customerName: "CV Sinar Abadi", items: [{ productId: "P003", name: "Keyboard Mechanical Rexus", qty: 8, cost: 450000, price: 620000 }, { productId: "P002", name: "Mouse Wireless Logitech", qty: 8, cost: 150000, price: 220000 }], subtotal: 6720000, tax: 672000, total: 7392000, profit: 1920000, status: "Lunas" },
    { id: "INV003", date: "2025-04-08", customerId: "C003", customerName: "Toko Komputer Jaya", items: [{ productId: "P006", name: "SSD Samsung 1TB", qty: 10, cost: 850000, price: 1200000 }, { productId: "P007", name: "RAM DDR4 16GB Corsair", qty: 10, cost: 500000, price: 720000 }], subtotal: 19200000, tax: 1920000, total: 21120000, profit: 5700000, status: "Menunggu" },
    { id: "INV004", date: "2025-04-10", customerId: "C004", customerName: "Universitas Nusantara", items: [{ productId: "P001", name: "Laptop ASUS VivoBook", qty: 10, cost: 7500000, price: 9200000 }], subtotal: 92000000, tax: 9200000, total: 101200000, profit: 17000000, status: "Lunas" },
  ],
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
const fmtNum = (n) => new Intl.NumberFormat("id-ID").format(n);

// ─── MINI CHART COMPONENT ─────────────────────────────────────────────────────
const BarSparkline = ({ data, color = "#6366f1", height = 48 }) => {
  const max = Math.max(...data);
  const w = 100 / data.length;
  return (
    <svg width="100%" height={height} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
      {data.map((v, i) => (
        <rect key={i} x={i * w + 0.5} y={height - (v / max) * (height - 4)} width={w - 1} height={(v / max) * (height - 4)} fill={color} rx="1" opacity="0.85" />
      ))}
    </svg>
  );
};

const LineSparkline = ({ data, color = "#6366f1", height = 60 }) => {
  const max = Math.max(...data); const min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${height - ((v - min) / (max - min || 1)) * (height - 8) - 4}`).join(" ");
  const area = `M ${pts.replace(/,/g, " ").split(" ").map((v, i) => (i % 2 === 0 && i > 0 ? `L ${v}` : v)).join(" ")} L 100 ${height} L 0 ${height} Z`;
  return (
    <svg width="100%" height={height} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
      <defs><linearGradient id={`g${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.3"/><stop offset="100%" stopColor={color} stopOpacity="0.02"/></linearGradient></defs>
      <path d={area} fill={`url(#g${color.replace("#","")})`}/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// ─── MODAL ────────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children, size = "md" }) => {
  const widths = { sm: 420, md: 560, lg: 760, xl: 960 };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 16, width: "100%", maxWidth: widths[size], maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: "var(--text)" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 8, color: "var(--text-muted)", display: "flex" }}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
};

// ─── FORM COMPONENTS ──────────────────────────────────────────────────────────
const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 14 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "var(--text-muted)" }}>{label}</label>}
    <input {...props} style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 14, outline: "none", ...props.style }} />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div style={{ marginBottom: 14 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6, color: "var(--text-muted)" }}>{label}</label>}
    <select {...props} style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 14, outline: "none", ...props.style }}>
      {options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
    </select>
  </div>
);

const Btn = ({ children, variant = "primary", icon, onClick, style: s, size = "md", disabled }) => {
  const styles = {
    primary: { background: "var(--accent)", color: "#fff", border: "none" },
    secondary: { background: "transparent", color: "var(--text)", border: "1px solid var(--border)" },
    danger: { background: "#ef4444", color: "#fff", border: "none" },
    ghost: { background: "transparent", color: "var(--accent)", border: "none" },
  };
  const sizes = { sm: { padding: "6px 12px", fontSize: 12 }, md: { padding: "9px 16px", fontSize: 14 }, lg: { padding: "12px 24px", fontSize: 15 } };
  return (
    <button onClick={onClick} disabled={disabled} style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 8, cursor: disabled ? "not-allowed" : "pointer", fontWeight: 500, transition: "all 0.15s", opacity: disabled ? 0.6 : 1, ...styles[variant], ...sizes[size], ...s }}>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} color="currentColor" />}
      {children}
    </button>
  );
};

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: { bg: "#eff6ff", text: "#2563eb" }, green: { bg: "#f0fdf4", text: "#16a34a" },
    red: { bg: "#fef2f2", text: "#dc2626" }, yellow: { bg: "#fefce8", text: "#d97706" },
    purple: { bg: "#f5f3ff", text: "#7c3aed" }, gray: { bg: "#f3f4f6", text: "#6b7280" },
  };
  const c = colors[color] || colors.gray;
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 0.3, background: c.bg, color: c.text }}>{children}</span>;
};

// ─── TABLE ────────────────────────────────────────────────────────────────────
const Table = ({ cols, rows, onAction, emptyMsg = "Tidak ada data" }) => (
  <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid var(--border)" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
      <thead>
        <tr style={{ background: "var(--bg-secondary)" }}>
          {cols.map(c => <th key={c.key} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>{c.label}</th>)}
          {onAction && <th style={{ padding: "10px 14px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Aksi</th>}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr><td colSpan={cols.length + (onAction ? 1 : 0)} style={{ textAlign: "center", padding: 40, color: "var(--text-muted)", fontSize: 14 }}>{emptyMsg}</td></tr>
        ) : rows.map((row, i) => (
          <tr key={row.id || i} style={{ borderBottom: i < rows.length - 1 ? "1px solid var(--border-light)" : "none" }}>
            {cols.map(c => <td key={c.key} style={{ padding: "11px 14px", color: "var(--text)", verticalAlign: "middle" }}>{c.render ? c.render(row) : row[c.key]}</td>)}
            {onAction && <td style={{ padding: "11px 14px", textAlign: "right", whiteSpace: "nowrap" }}>{onAction(row)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── STAT CARD ────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, sub, icon, color = "#6366f1", trend, spark, sparkData }) => (
  <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: color + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={20} color={color} />
      </div>
      {trend !== undefined && (
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: trend >= 0 ? "#16a34a" : "#dc2626" }}>
          <Icon name={trend >= 0 ? "trending_up" : "trending_down"} size={14} color={trend >= 0 ? "#16a34a" : "#dc2626"} />
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{value}</div>
    <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: sparkData ? 8 : 0 }}>{title}</div>
    {sub && <div style={{ fontSize: 11, color: color, fontWeight: 600 }}>{sub}</div>}
    {sparkData && (
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, opacity: 0.6 }}>
        {spark === "bar" ? <BarSparkline data={sparkData} color={color} height={40} /> : <LineSparkline data={sparkData} color={color} height={40} />}
      </div>
    )}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
const Dashboard = ({ data }) => {
  const lowStock = data.products.filter(p => p.stock <= p.minStock);
  const totalStockValue = data.products.reduce((s, p) => s + p.stock * p.cost, 0);
  const totalSales = data.sales.reduce((s, i) => s + i.total, 0);
  const totalProfit = data.sales.reduce((s, i) => s + i.profit, 0);
  const monthlyIn = [12, 19, 8, 22, 15, 28, 18, 25, 30, 22, 35, 28];
  const monthlyOut = [8, 14, 6, 18, 12, 22, 15, 20, 25, 18, 28, 22];
  const salesTrend = [45, 52, 38, 61, 55, 72, 65, 78, 82, 70, 95, 88];
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Dashboard</h1>
        <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Selamat datang kembali! Berikut ringkasan gudang Anda hari ini.</p>
      </div>

      {/* Alert Banner */}
      {lowStock.length > 0 && (
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <Icon name="alert" size={18} color="#dc2626" />
          <span style={{ fontSize: 13, color: "#dc2626", fontWeight: 500 }}>
            <strong>{lowStock.length} barang</strong> dengan stok menipis: {lowStock.map(p => p.name).join(", ")}
          </span>
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard title="Total Produk" value={fmtNum(data.products.length)} sub={`${lowStock.length} stok menipis`} icon="box" color="#6366f1" trend={5} sparkData={[20,22,19,25,23,28,24,26,25,28,30,28]} />
        <StatCard title="Nilai Stok" value={fmt(totalStockValue)} sub="Estimasi harga beli" icon="warehouse" color="#0ea5e9" trend={12} sparkData={[60,65,62,70,68,75,72,78,76,80,85,82]} />
        <StatCard title="Total Penjualan" value={fmt(totalSales)} sub="Bulan ini" icon="sales" color="#10b981" trend={8} sparkData={salesTrend} />
        <StatCard title="Total Profit" value={fmt(totalProfit)} sub="Margin bersih" icon="trending_up" color="#f59e0b" trend={15} sparkData={[20,25,22,30,28,35,32,38,36,42,45,43]} />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {/* Barang Masuk vs Keluar */}
        <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "var(--text)" }}>Pergerakan Stok (12 Bulan)</h3>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-muted)" }}>Barang masuk vs keluar per bulan</p>
          </div>
          <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 3, background: "#6366f1" }} /><span style={{ fontSize: 12, color: "var(--text-muted)" }}>Masuk</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 3, background: "#10b981" }} /><span style={{ fontSize: 12, color: "var(--text-muted)" }}>Keluar</span></div>
          </div>
          <div style={{ position: "relative", height: 100 }}>
            {/* Stacked bars */}
            <svg width="100%" height="100" viewBox="0 0 300 100" preserveAspectRatio="none">
              {monthlyIn.map((v, i) => (<rect key={i} x={i*25+1} y={100-v*2.5} width={10} height={v*2.5} fill="#6366f1" rx="2" opacity="0.85"/>))}
              {monthlyOut.map((v, i) => (<rect key={i} x={i*25+13} y={100-v*2.5} width={10} height={v*2.5} fill="#10b981" rx="2" opacity="0.85"/>))}
            </svg>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            {["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agt","Sep","Okt","Nov","Des"].map(m => <span key={m} style={{ fontSize: 9, color: "var(--text-muted)" }}>{m}</span>)}
          </div>
        </div>

        {/* Sales Trend */}
        <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "var(--text)" }}>Tren Penjualan</h3>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--text-muted)" }}>Nilai penjualan per bulan (juta IDR)</p>
          </div>
          <div style={{ height: 100 }}><LineSparkline data={salesTrend} color="#10b981" height={100} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            {["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agt","Sep","Okt","Nov","Des"].map(m => <span key={m} style={{ fontSize: 9, color: "var(--text-muted)" }}>{m}</span>)}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Low Stock Alert */}
        <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "var(--text)" }}>⚠️ Stok Menipis</h3>
          {lowStock.length === 0 ? <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Semua stok aman</p> : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {lowStock.map(p => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "#fef2f2", borderRadius: 8, border: "1px solid #fee2e2" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#dc2626" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "#ef4444" }}>SKU: {p.sku}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#dc2626" }}>{p.stock}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af" }}>min: {p.minStock}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "var(--text)" }}>Transaksi Terbaru</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[...data.inbounds.slice(-2).map(i => ({ ...i, type: "in" })), ...data.outbounds.slice(-2).map(i => ({ ...i, type: "out" }))].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5).map(t => (
              <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "var(--bg-secondary)", borderRadius: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: t.type === "in" ? "#eff6ff" : "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={t.type === "in" ? "inbound" : "outbound"} size={16} color={t.type === "in" ? "#3b82f6" : "#10b981"} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{t.id}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.date}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: t.type === "in" ? "#3b82f6" : "#10b981" }}>
                  {t.type === "in" ? "+" : "-"}{fmt(t.total)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── PRODUK ────────────────────────────────────────────────────────────────────
const Products = ({ data, setData }) => {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [catFilter, setCatFilter] = useState("Semua");

  const filtered = data.products.filter(p =>
    (catFilter === "Semua" || p.category === catFilter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  const openAdd = () => { setForm({ sku: "SKU-" + generateId().slice(0,3), stock: 0, minStock: 10, cost: 0, price: 0 }); setModal("add"); };
  const openEdit = (p) => { setForm({ ...p }); setModal("edit"); };
  const openDelete = (p) => { setForm(p); setModal("delete"); };

  const save = () => {
    if (!form.name || !form.sku) return;
    if (modal === "add") {
      setData(d => ({ ...d, products: [...d.products, { ...form, id: "P" + generateId().slice(0,3) }] }));
    } else {
      setData(d => ({ ...d, products: d.products.map(p => p.id === form.id ? form : p) }));
    }
    setModal(null);
  };

  const del = () => {
    setData(d => ({ ...d, products: d.products.filter(p => p.id !== form.id) }));
    setModal(null);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Manajemen Barang</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>{data.products.length} produk terdaftar</p>
        </div>
        <Btn icon="plus" onClick={openAdd}>Tambah Barang</Btn>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }}><Icon name="search" size={16} color="var(--text-muted)" /></span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau SKU..." style={{ width: "100%", boxSizing: "border-box", padding: "9px 12px 9px 34px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 14, outline: "none" }} />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Semua", ...data.categories].map(c => (
            <button key={c} onClick={() => setCatFilter(c)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border)", background: catFilter === c ? "var(--accent)" : "var(--bg)", color: catFilter === c ? "#fff" : "var(--text)", fontSize: 13, cursor: "pointer", fontWeight: catFilter === c ? 600 : 400 }}>{c}</button>
          ))}
        </div>
      </div>

      <Table
        cols={[
          { key: "sku", label: "SKU", render: r => <code style={{ fontSize: 11, background: "var(--bg-secondary)", padding: "2px 6px", borderRadius: 4, color: "var(--accent)" }}>{r.sku}</code> },
          { key: "name", label: "Nama Barang", render: r => <div><div style={{ fontWeight: 600, color: "var(--text)" }}>{r.name}</div><div style={{ fontSize: 11, color: "var(--text-muted)" }}>{r.location}</div></div> },
          { key: "category", label: "Kategori", render: r => <Badge color="blue">{r.category}</Badge> },
          { key: "stock", label: "Stok", render: r => <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontWeight: 700, color: r.stock <= r.minStock ? "#dc2626" : "var(--text)", fontSize: 15 }}>{fmtNum(r.stock)}</span><span style={{ fontSize: 11, color: "var(--text-muted)" }}>{r.unit}</span>{r.stock <= r.minStock && <Icon name="alert" size={14} color="#dc2626" />}</div> },
          { key: "cost", label: "Harga Beli", render: r => <span style={{ color: "var(--text-muted)" }}>{fmt(r.cost)}</span> },
          { key: "price", label: "Harga Jual", render: r => <span style={{ fontWeight: 600, color: "#10b981" }}>{fmt(r.price)}</span> },
          { key: "margin", label: "Margin", render: r => <Badge color={((r.price - r.cost) / r.price * 100) > 20 ? "green" : "yellow"}>{Math.round((r.price - r.cost) / r.price * 100)}%</Badge> },
        ]}
        rows={filtered}
        onAction={row => (
          <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
            <Btn size="sm" variant="secondary" icon="edit" onClick={() => openEdit(row)}>Edit</Btn>
            <Btn size="sm" variant="danger" icon="trash" onClick={() => openDelete(row)}>Hapus</Btn>
          </div>
        )}
        emptyMsg="Tidak ada barang ditemukan"
      />

      {/* Add/Edit Modal */}
      {(modal === "add" || modal === "edit") && (
        <Modal title={modal === "add" ? "Tambah Barang Baru" : "Edit Barang"} onClose={() => setModal(null)} size="md">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Nama Barang *" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Masukkan nama barang" style={{ gridColumn: "1 / -1" }} />
            <Input label="SKU / Kode *" value={form.sku || ""} onChange={e => setForm({ ...form, sku: e.target.value })} placeholder="SKU-XXX" />
            <Select label="Kategori" value={form.category || data.categories[0]} options={data.categories} onChange={e => setForm({ ...form, category: e.target.value })} />
            <Select label="Satuan" value={form.unit || "Unit"} options={["Unit", "Pcs", "Kg", "Liter", "Box", "Karton"]} onChange={e => setForm({ ...form, unit: e.target.value })} />
            <Input label="Lokasi Rak" value={form.location || ""} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Contoh: A-01" />
            <Input label="Harga Beli (IDR)" type="number" value={form.cost || ""} onChange={e => setForm({ ...form, cost: Number(e.target.value) })} placeholder="0" />
            <Input label="Harga Jual (IDR)" type="number" value={form.price || ""} onChange={e => setForm({ ...form, price: Number(e.target.value) })} placeholder="0" />
            <Input label="Stok Awal" type="number" value={form.stock ?? ""} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} placeholder="0" />
            <Input label="Stok Minimum Alert" type="number" value={form.minStock || ""} onChange={e => setForm({ ...form, minStock: Number(e.target.value) })} placeholder="10" />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Batal</Btn>
            <Btn onClick={save}>Simpan</Btn>
          </div>
        </Modal>
      )}

      {modal === "delete" && (
        <Modal title="Konfirmasi Hapus" onClose={() => setModal(null)} size="sm">
          <p style={{ color: "var(--text)", fontSize: 14 }}>Apakah Anda yakin ingin menghapus <strong>{form.name}</strong>? Tindakan ini tidak dapat dibatalkan.</p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Batal</Btn>
            <Btn variant="danger" onClick={del}>Hapus</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── BARANG MASUK ──────────────────────────────────────────────────────────────
const Inbound = ({ data, setData }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], supplierId: "", items: [{ productId: "", qty: 1, cost: 0 }], notes: "" });

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { productId: "", qty: 1, cost: 0 }] }));
  const updateItem = (i, field, val) => setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [field]: val, ...(field === "productId" ? { cost: data.products.find(p => p.id === val)?.cost || 0 } : {}) } : item) }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const total = form.items.reduce((s, item) => s + (Number(item.qty) * Number(item.cost)), 0);

  const save = () => {
    if (!form.supplierId || form.items.some(i => !i.productId)) return;
    const supplier = data.suppliers.find(s => s.id === form.supplierId);
    const newInbound = {
      id: "IN" + generateId().slice(0,3),
      date: form.date,
      supplierId: form.supplierId,
      supplierName: supplier?.name,
      items: form.items.map(i => ({ ...i, name: data.products.find(p => p.id === i.productId)?.name })),
      total,
      notes: form.notes,
    };
    setData(d => ({
      ...d,
      inbounds: [...d.inbounds, newInbound],
      products: d.products.map(p => {
        const item = form.items.find(i => i.productId === p.id);
        return item ? { ...p, stock: p.stock + Number(item.qty) } : p;
      }),
    }));
    setModal(false);
    setForm({ date: new Date().toISOString().split("T")[0], supplierId: "", items: [{ productId: "", qty: 1, cost: 0 }], notes: "" });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Barang Masuk</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Pencatatan penerimaan barang dari supplier</p>
        </div>
        <Btn icon="plus" onClick={() => setModal(true)}>Input Barang Masuk</Btn>
      </div>

      <Table
        cols={[
          { key: "id", label: "No. Penerimaan", render: r => <code style={{ fontSize: 12, background: "var(--bg-secondary)", padding: "3px 8px", borderRadius: 6, color: "#6366f1" }}>{r.id}</code> },
          { key: "date", label: "Tanggal" },
          { key: "supplierName", label: "Supplier", render: r => <span style={{ fontWeight: 600 }}>{r.supplierName}</span> },
          { key: "items", label: "Item", render: r => <span style={{ color: "var(--text-muted)" }}>{r.items.length} jenis barang</span> },
          { key: "total", label: "Total Nilai", render: r => <span style={{ fontWeight: 700, color: "#6366f1" }}>{fmt(r.total)}</span> },
          { key: "notes", label: "Keterangan", render: r => <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.notes}</span> },
        ]}
        rows={[...data.inbounds].reverse()}
      />

      {modal && (
        <Modal title="Input Barang Masuk" onClose={() => setModal(false)} size="lg">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Tanggal" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            <Select label="Supplier *" value={form.supplierId} options={[{ value: "", label: "-- Pilih Supplier --" }, ...data.suppliers.map(s => ({ value: s.id, label: s.name }))]} onChange={e => setForm({ ...form, supplierId: e.target.value })} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-muted)" }}>Item Barang *</label>
              <Btn size="sm" variant="secondary" icon="plus" onClick={addItem}>Tambah Item</Btn>
            </div>
            <div style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead><tr style={{ background: "var(--bg-secondary)" }}>
                  <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-muted)", fontSize: 12 }}>Barang</th>
                  <th style={{ padding: "8px 12px", textAlign: "center", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 100 }}>Qty</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 140 }}>Harga Beli</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 140 }}>Subtotal</th>
                  <th style={{ width: 36 }}></th>
                </tr></thead>
                <tbody>
                  {form.items.map((item, i) => (
                    <tr key={i} style={{ borderTop: "1px solid var(--border-light)" }}>
                      <td style={{ padding: "6px 8px" }}>
                        <select value={item.productId} onChange={e => updateItem(i, "productId", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13 }}>
                          <option value="">-- Pilih Barang --</option>
                          {data.products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: "6px 8px" }}><input type="number" value={item.qty} min={1} onChange={e => updateItem(i, "qty", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "center" }} /></td>
                      <td style={{ padding: "6px 8px" }}><input type="number" value={item.cost} onChange={e => updateItem(i, "cost", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "right" }} /></td>
                      <td style={{ padding: "6px 12px", textAlign: "right", fontWeight: 600, color: "#6366f1", fontSize: 13 }}>{fmt(item.qty * item.cost)}</td>
                      <td style={{ padding: "6px 4px" }}>{form.items.length > 1 && <button onClick={() => removeItem(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", display: "flex", padding: 4 }}><Icon name="close" size={14} /></button>}</td>
                    </tr>
                  ))}
                  <tr style={{ borderTop: "2px solid var(--border)", background: "var(--bg-secondary)" }}>
                    <td colSpan={3} style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>TOTAL:</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 15, color: "#6366f1" }}>{fmt(total)}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <Input label="Keterangan" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Catatan tambahan..." />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(false)}>Batal</Btn>
            <Btn onClick={save}>Simpan Penerimaan</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── BARANG KELUAR ─────────────────────────────────────────────────────────────
const Outbound = ({ data, setData }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], customerId: "", items: [{ productId: "", qty: 1, price: 0 }], notes: "" });

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { productId: "", qty: 1, price: 0 }] }));
  const updateItem = (i, field, val) => setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [field]: val, ...(field === "productId" ? { price: data.products.find(p => p.id === val)?.price || 0 } : {}) } : item) }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const total = form.items.reduce((s, item) => s + (Number(item.qty) * Number(item.price)), 0);

  const save = () => {
    if (!form.customerId || form.items.some(i => !i.productId)) return;
    const customer = data.customers.find(c => c.id === form.customerId);
    const newOut = { id: "OUT" + generateId().slice(0,3), date: form.date, customerId: form.customerId, customerName: customer?.name, items: form.items.map(i => ({ ...i, name: data.products.find(p => p.id === i.productId)?.name })), total, notes: form.notes };
    setData(d => ({
      ...d,
      outbounds: [...d.outbounds, newOut],
      products: d.products.map(p => {
        const item = form.items.find(i => i.productId === p.id);
        return item ? { ...p, stock: Math.max(0, p.stock - Number(item.qty)) } : p;
      }),
    }));
    setModal(false);
    setForm({ date: new Date().toISOString().split("T")[0], customerId: "", items: [{ productId: "", qty: 1, price: 0 }], notes: "" });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Barang Keluar</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Pencatatan pengeluaran barang ke customer</p>
        </div>
        <Btn icon="plus" onClick={() => setModal(true)}>Input Barang Keluar</Btn>
      </div>

      <Table
        cols={[
          { key: "id", label: "No. Pengeluaran", render: r => <code style={{ fontSize: 12, background: "var(--bg-secondary)", padding: "3px 8px", borderRadius: 6, color: "#10b981" }}>{r.id}</code> },
          { key: "date", label: "Tanggal" },
          { key: "customerName", label: "Customer", render: r => <span style={{ fontWeight: 600 }}>{r.customerName}</span> },
          { key: "items", label: "Item", render: r => <span style={{ color: "var(--text-muted)" }}>{r.items.length} jenis, {r.items.reduce((s, i) => s + Number(i.qty), 0)} unit</span> },
          { key: "total", label: "Total Nilai", render: r => <span style={{ fontWeight: 700, color: "#10b981" }}>{fmt(r.total)}</span> },
          { key: "notes", label: "Keterangan", render: r => <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.notes}</span> },
        ]}
        rows={[...data.outbounds].reverse()}
      />

      {modal && (
        <Modal title="Input Barang Keluar" onClose={() => setModal(false)} size="lg">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Tanggal" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            <Select label="Customer *" value={form.customerId} options={[{ value: "", label: "-- Pilih Customer --" }, ...data.customers.map(c => ({ value: c.id, label: c.name }))]} onChange={e => setForm({ ...form, customerId: e.target.value })} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-muted)" }}>Item Barang *</label>
              <Btn size="sm" variant="secondary" icon="plus" onClick={addItem}>Tambah Item</Btn>
            </div>
            <div style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead><tr style={{ background: "var(--bg-secondary)" }}>
                  <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-muted)", fontSize: 12 }}>Barang</th>
                  <th style={{ padding: "8px 12px", textAlign: "center", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 80 }}>Stok</th>
                  <th style={{ padding: "8px 12px", textAlign: "center", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 90 }}>Qty</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 130 }}>Harga Jual</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 130 }}>Subtotal</th>
                  <th style={{ width: 36 }}></th>
                </tr></thead>
                <tbody>
                  {form.items.map((item, i) => {
                    const prod = data.products.find(p => p.id === item.productId);
                    return (
                      <tr key={i} style={{ borderTop: "1px solid var(--border-light)" }}>
                        <td style={{ padding: "6px 8px" }}>
                          <select value={item.productId} onChange={e => updateItem(i, "productId", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13 }}>
                            <option value="">-- Pilih Barang --</option>
                            {data.products.map(p => <option key={p.id} value={p.id}>{p.name} (Stok: {p.stock})</option>)}
                          </select>
                        </td>
                        <td style={{ padding: "6px 8px", textAlign: "center", fontSize: 12, color: prod?.stock <= 5 ? "#dc2626" : "var(--text-muted)" }}>{prod?.stock || "-"}</td>
                        <td style={{ padding: "6px 8px" }}><input type="number" value={item.qty} min={1} max={prod?.stock} onChange={e => updateItem(i, "qty", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "center" }} /></td>
                        <td style={{ padding: "6px 8px" }}><input type="number" value={item.price} onChange={e => updateItem(i, "price", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "right" }} /></td>
                        <td style={{ padding: "6px 12px", textAlign: "right", fontWeight: 600, color: "#10b981", fontSize: 13 }}>{fmt(item.qty * item.price)}</td>
                        <td style={{ padding: "6px 4px" }}>{form.items.length > 1 && <button onClick={() => removeItem(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", display: "flex", padding: 4 }}><Icon name="close" size={14} /></button>}</td>
                      </tr>
                    );
                  })}
                  <tr style={{ borderTop: "2px solid var(--border)", background: "var(--bg-secondary)" }}>
                    <td colSpan={4} style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>TOTAL:</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 15, color: "#10b981" }}>{fmt(total)}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <Input label="Keterangan" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Catatan tambahan..." />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(false)}>Batal</Btn>
            <Btn onClick={save}>Simpan Pengeluaran</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── PENJUALAN ─────────────────────────────────────────────────────────────────
const Sales = ({ data, setData }) => {
  const [modal, setModal] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], customerId: "", items: [{ productId: "", qty: 1, cost: 0, price: 0 }], notes: "", taxRate: 10 });

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { productId: "", qty: 1, cost: 0, price: 0 }] }));
  const updateItem = (i, field, val) => setForm(f => ({ ...f, items: f.items.map((item, idx) => idx === i ? { ...item, [field]: val, ...(field === "productId" ? { cost: data.products.find(p => p.id === val)?.cost || 0, price: data.products.find(p => p.id === val)?.price || 0 } : {}) } : item) }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const subtotal = form.items.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0);
  const tax = subtotal * (form.taxRate / 100);
  const total = subtotal + tax;
  const profit = form.items.reduce((s, i) => s + Number(i.qty) * (Number(i.price) - Number(i.cost)), 0);

  const save = () => {
    if (!form.customerId || form.items.some(i => !i.productId)) return;
    const customer = data.customers.find(c => c.id === form.customerId);
    const newSale = { id: "INV" + String(data.sales.length + 1).padStart(3, "0"), date: form.date, customerId: form.customerId, customerName: customer?.name, items: form.items.map(i => ({ ...i, name: data.products.find(p => p.id === i.productId)?.name })), subtotal, tax, total, profit, status: "Menunggu" };
    setData(d => ({
      ...d, sales: [...d.sales, newSale],
      products: d.products.map(p => { const item = form.items.find(i => i.productId === p.id); return item ? { ...p, stock: Math.max(0, p.stock - Number(item.qty)) } : p; }),
    }));
    setModal(null);
    setForm({ date: new Date().toISOString().split("T")[0], customerId: "", items: [{ productId: "", qty: 1, cost: 0, price: 0 }], notes: "", taxRate: 10 });
  };

  const markPaid = (id) => setData(d => ({ ...d, sales: d.sales.map(s => s.id === id ? { ...s, status: "Lunas" } : s) }));
  const totalRevenue = data.sales.reduce((s, i) => s + i.total, 0);
  const totalProfit = data.sales.reduce((s, i) => s + i.profit, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Penjualan</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Manajemen transaksi penjualan dan invoice</p>
        </div>
        <Btn icon="plus" onClick={() => setModal("form")}>Buat Invoice</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard title="Total Transaksi" value={data.sales.length} icon="invoice" color="#6366f1" />
        <StatCard title="Total Pendapatan" value={fmt(totalRevenue)} icon="sales" color="#10b981" />
        <StatCard title="Total Profit" value={fmt(totalProfit)} icon="trending_up" color="#f59e0b" />
        <StatCard title="Menunggu Bayar" value={data.sales.filter(s => s.status === "Menunggu").length} icon="alert" color="#ef4444" />
      </div>

      <Table
        cols={[
          { key: "id", label: "No. Invoice", render: r => <code style={{ fontSize: 12, background: "#f5f3ff", padding: "3px 8px", borderRadius: 6, color: "#7c3aed" }}>{r.id}</code> },
          { key: "date", label: "Tanggal" },
          { key: "customerName", label: "Customer", render: r => <span style={{ fontWeight: 600 }}>{r.customerName}</span> },
          { key: "total", label: "Total", render: r => <span style={{ fontWeight: 700 }}>{fmt(r.total)}</span> },
          { key: "profit", label: "Profit", render: r => <span style={{ color: "#10b981", fontWeight: 600 }}>{fmt(r.profit)}</span> },
          { key: "status", label: "Status", render: r => <Badge color={r.status === "Lunas" ? "green" : "yellow"}>{r.status}</Badge> },
        ]}
        rows={[...data.sales].reverse()}
        onAction={row => (
          <div style={{ display: "flex", gap: 6 }}>
            <Btn size="sm" variant="secondary" icon="invoice" onClick={() => setInvoice(row)}>Invoice</Btn>
            {row.status === "Menunggu" && <Btn size="sm" variant="primary" icon="check" onClick={() => markPaid(row.id)}>Lunas</Btn>}
          </div>
        )}
      />

      {/* Invoice Form Modal */}
      {modal === "form" && (
        <Modal title="Buat Invoice Penjualan" onClose={() => setModal(null)} size="lg">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Tanggal" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            <Select label="Customer *" value={form.customerId} options={[{ value: "", label: "-- Pilih Customer --" }, ...data.customers.map(c => ({ value: c.id, label: c.name }))]} onChange={e => setForm({ ...form, customerId: e.target.value })} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-muted)" }}>Item Penjualan *</label>
              <Btn size="sm" variant="secondary" icon="plus" onClick={addItem}>Tambah Item</Btn>
            </div>
            <div style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead><tr style={{ background: "var(--bg-secondary)" }}>
                  <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-muted)", fontSize: 12 }}>Barang</th>
                  <th style={{ padding: "8px 12px", textAlign: "center", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 80 }}>Qty</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 130 }}>Harga Jual</th>
                  <th style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, color: "var(--text-muted)", fontSize: 12, width: 130 }}>Subtotal</th>
                  <th style={{ width: 36 }}></th>
                </tr></thead>
                <tbody>
                  {form.items.map((item, i) => (
                    <tr key={i} style={{ borderTop: "1px solid var(--border-light)" }}>
                      <td style={{ padding: "6px 8px" }}>
                        <select value={item.productId} onChange={e => updateItem(i, "productId", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13 }}>
                          <option value="">-- Pilih Barang --</option>
                          {data.products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                      </td>
                      <td style={{ padding: "6px 8px" }}><input type="number" value={item.qty} min={1} onChange={e => updateItem(i, "qty", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "center" }} /></td>
                      <td style={{ padding: "6px 8px" }}><input type="number" value={item.price} onChange={e => updateItem(i, "price", e.target.value)} style={{ width: "100%", padding: "7px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "right" }} /></td>
                      <td style={{ padding: "6px 12px", textAlign: "right", fontWeight: 600, color: "#6366f1", fontSize: 13 }}>{fmt(item.qty * item.price)}</td>
                      <td style={{ padding: "6px 4px" }}>{form.items.length > 1 && <button onClick={() => removeItem(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#ef4444", display: "flex", padding: 4 }}><Icon name="close" size={14} /></button>}</td>
                    </tr>
                  ))}
                  <tr style={{ borderTop: "1px solid var(--border)", background: "var(--bg-secondary)" }}>
                    <td colSpan={3} style={{ padding: "8px 12px", textAlign: "right", fontSize: 13, color: "var(--text-muted)" }}>Subtotal</td>
                    <td style={{ padding: "8px 12px", textAlign: "right", fontWeight: 600, fontSize: 13 }}>{fmt(subtotal)}</td><td></td>
                  </tr>
                  <tr style={{ background: "var(--bg-secondary)" }}>
                    <td colSpan={2} style={{ padding: "6px 12px", textAlign: "right", fontSize: 13, color: "var(--text-muted)" }}>PPN</td>
                    <td style={{ padding: "6px 8px" }}><input type="number" value={form.taxRate} onChange={e => setForm({ ...form, taxRate: Number(e.target.value) })} style={{ width: "100%", padding: "5px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--text)", fontSize: 13, textAlign: "center" }} /></td>
                    <td style={{ padding: "6px 12px", textAlign: "right", fontSize: 13, color: "var(--text-muted)" }}>{fmt(tax)}</td><td></td>
                  </tr>
                  <tr style={{ borderTop: "2px solid var(--border)", background: "var(--bg-secondary)" }}>
                    <td colSpan={3} style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 14 }}>TOTAL</td>
                    <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 16, color: "#6366f1" }}>{fmt(total)}</td><td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 10, padding: "10px 14px", background: "#f0fdf4", borderRadius: 8, border: "1px solid #bbf7d0" }}>
              <span style={{ fontSize: 13, color: "#15803d" }}>Estimasi profit: <strong>{fmt(profit)}</strong> ({Math.round(profit / (total || 1) * 100)}%)</span>
            </div>
          </div>
          <Input label="Catatan" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Catatan tambahan..." />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Batal</Btn>
            <Btn onClick={save}>Buat Invoice</Btn>
          </div>
        </Modal>
      )}

      {/* Invoice View */}
      {invoice && (
        <Modal title={`Invoice ${invoice.id}`} onClose={() => setInvoice(null)} size="md">
          <div style={{ border: "2px solid var(--border)", borderRadius: 12, padding: 24, fontFamily: "monospace" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#6366f1", letterSpacing: -1 }}>GUDANGKU</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Warehouse Management System</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>{invoice.id}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{invoice.date}</div>
                <Badge color={invoice.status === "Lunas" ? "green" : "yellow"}>{invoice.status}</Badge>
              </div>
            </div>
            <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px dashed var(--border)" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>TAGIHAN KEPADA:</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{invoice.customerName}</div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginBottom: 16 }}>
              <thead><tr style={{ borderBottom: "1px solid var(--border)" }}>
                <th style={{ padding: "6px 4px", textAlign: "left", color: "var(--text-muted)" }}>Barang</th>
                <th style={{ padding: "6px 4px", textAlign: "center", color: "var(--text-muted)" }}>Qty</th>
                <th style={{ padding: "6px 4px", textAlign: "right", color: "var(--text-muted)" }}>Harga</th>
                <th style={{ padding: "6px 4px", textAlign: "right", color: "var(--text-muted)" }}>Total</th>
              </tr></thead>
              <tbody>
                {invoice.items.map((item, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <td style={{ padding: "6px 4px", color: "var(--text)" }}>{item.name}</td>
                    <td style={{ padding: "6px 4px", textAlign: "center", color: "var(--text-muted)" }}>{item.qty}</td>
                    <td style={{ padding: "6px 4px", textAlign: "right", color: "var(--text-muted)" }}>{fmt(item.price)}</td>
                    <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600, color: "var(--text)" }}>{fmt(item.qty * item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ borderTop: "1px dashed var(--border)", paddingTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4, color: "var(--text-muted)" }}><span>Subtotal</span><span>{fmt(invoice.subtotal)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8, color: "var(--text-muted)" }}><span>PPN 10%</span><span>{fmt(invoice.tax)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700, color: "#6366f1" }}><span>TOTAL</span><span>{fmt(invoice.total)}</span></div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── SUPPLIER & CUSTOMER ──────────────────────────────────────────────────────
const Contacts = ({ data, setData, type }) => {
  const isSupplier = type === "supplier";
  const list = isSupplier ? data.suppliers : data.customers;
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const openAdd = () => { setForm({ type: isSupplier ? "" : "Perusahaan" }); setModal("add"); };
  const openEdit = (r) => { setForm({ ...r }); setModal("edit"); };
  const openDel = (r) => { setForm(r); setModal("delete"); };

  const save = () => {
    if (!form.name) return;
    const key = isSupplier ? "suppliers" : "customers";
    if (modal === "add") {
      setData(d => ({ ...d, [key]: [...d[key], { ...form, id: (isSupplier ? "S" : "C") + generateId().slice(0,3) }] }));
    } else {
      setData(d => ({ ...d, [key]: d[key].map(r => r.id === form.id ? form : r) }));
    }
    setModal(null);
  };

  const del = () => {
    const key = isSupplier ? "suppliers" : "customers";
    setData(d => ({ ...d, [key]: d[key].filter(r => r.id !== form.id) }));
    setModal(null);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>{isSupplier ? "Supplier" : "Customer"}</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>{list.length} {isSupplier ? "supplier" : "customer"} terdaftar</p>
        </div>
        <Btn icon="plus" onClick={openAdd}>Tambah {isSupplier ? "Supplier" : "Customer"}</Btn>
      </div>

      <Table
        cols={[
          { key: "id", label: "ID", render: r => <code style={{ fontSize: 11, background: "var(--bg-secondary)", padding: "2px 6px", borderRadius: 4, color: "var(--accent)" }}>{r.id}</code> },
          { key: "name", label: "Nama", render: r => <span style={{ fontWeight: 600 }}>{r.name}</span> },
          { key: "contact", label: "Kontak" },
          { key: "phone", label: "Telepon", render: r => <span style={{ color: "var(--text-muted)" }}>{r.phone}</span> },
          { key: "email", label: "Email", render: r => <span style={{ color: "#6366f1", fontSize: 12 }}>{r.email}</span> },
          ...(!isSupplier ? [{ key: "type", label: "Tipe", render: r => <Badge color="blue">{r.type}</Badge> }] : []),
        ]}
        rows={list}
        onAction={row => (
          <div style={{ display: "flex", gap: 6 }}>
            <Btn size="sm" variant="secondary" icon="edit" onClick={() => openEdit(row)}>Edit</Btn>
            <Btn size="sm" variant="danger" icon="trash" onClick={() => openDel(row)}>Hapus</Btn>
          </div>
        )}
      />

      {(modal === "add" || modal === "edit") && (
        <Modal title={`${modal === "add" ? "Tambah" : "Edit"} ${isSupplier ? "Supplier" : "Customer"}`} onClose={() => setModal(null)}>
          <Input label="Nama Perusahaan/Toko *" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} />
          <Input label="Nama Kontak" value={form.contact || ""} onChange={e => setForm({ ...form, contact: e.target.value })} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Input label="Telepon" value={form.phone || ""} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <Input label="Email" type="email" value={form.email || ""} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <Input label="Alamat" value={form.address || ""} onChange={e => setForm({ ...form, address: e.target.value })} />
          {!isSupplier && <Select label="Tipe" value={form.type || "Perusahaan"} options={["Perusahaan", "CV", "Toko", "Instansi", "Individu"]} onChange={e => setForm({ ...form, type: e.target.value })} />}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Batal</Btn>
            <Btn onClick={save}>Simpan</Btn>
          </div>
        </Modal>
      )}
      {modal === "delete" && (
        <Modal title="Konfirmasi Hapus" onClose={() => setModal(null)} size="sm">
          <p style={{ fontSize: 14, color: "var(--text)" }}>Hapus <strong>{form.name}</strong> dari daftar {isSupplier ? "supplier" : "customer"}?</p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Btn variant="secondary" onClick={() => setModal(null)}>Batal</Btn>
            <Btn variant="danger" onClick={del}>Hapus</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── LAPORAN ───────────────────────────────────────────────────────────────────
const Reports = ({ data }) => {
  const [tab, setTab] = useState("stok");
  const totalSalesValue = data.sales.reduce((s, i) => s + i.total, 0);
  const totalProfit = data.sales.reduce((s, i) => s + i.profit, 0);
  const totalInValue = data.inbounds.reduce((s, i) => s + i.total, 0);
  const totalOutValue = data.outbounds.reduce((s, i) => s + i.total, 0);

  const tabs = [
    { id: "stok", label: "Laporan Stok" },
    { id: "mutasi", label: "Mutasi Barang" },
    { id: "penjualan", label: "Laporan Penjualan" },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Laporan</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Analisis dan ringkasan data gudang</p>
        </div>
        <Btn icon="download" variant="secondary">Export Excel</Btn>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
        <StatCard title="Total Barang Masuk" value={fmt(totalInValue)} icon="inbound" color="#6366f1" />
        <StatCard title="Total Barang Keluar" value={fmt(totalOutValue)} icon="outbound" color="#0ea5e9" />
        <StatCard title="Total Penjualan" value={fmt(totalSalesValue)} icon="sales" color="#10b981" />
        <StatCard title="Total Profit Bersih" value={fmt(totalProfit)} icon="trending_up" color="#f59e0b" />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "var(--bg-secondary)", padding: 4, borderRadius: 10, width: "fit-content" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: tab === t.id ? "var(--bg)" : "transparent", color: tab === t.id ? "var(--text)" : "var(--text-muted)", fontWeight: tab === t.id ? 600 : 400, cursor: "pointer", fontSize: 13, boxShadow: tab === t.id ? "0 1px 4px rgba(0,0,0,0.1)" : "none" }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stok" && (
        <Table
          cols={[
            { key: "sku", label: "SKU", render: r => <code style={{ fontSize: 11, background: "var(--bg-secondary)", padding: "2px 6px", borderRadius: 4 }}>{r.sku}</code> },
            { key: "name", label: "Nama Barang", render: r => <span style={{ fontWeight: 600 }}>{r.name}</span> },
            { key: "category", label: "Kategori", render: r => <Badge color="blue">{r.category}</Badge> },
            { key: "stock", label: "Stok", render: r => <span style={{ fontWeight: 700, color: r.stock <= r.minStock ? "#dc2626" : "var(--text)" }}>{fmtNum(r.stock)} {r.unit}</span> },
            { key: "minStock", label: "Min. Stok" },
            { key: "cost", label: "Harga Beli", render: r => fmt(r.cost) },
            { key: "stockValue", label: "Nilai Stok", render: r => <span style={{ fontWeight: 600, color: "#6366f1" }}>{fmt(r.stock * r.cost)}</span> },
            { key: "status", label: "Status", render: r => <Badge color={r.stock <= r.minStock ? "red" : r.stock <= r.minStock * 2 ? "yellow" : "green"}>{r.stock <= r.minStock ? "Kritis" : r.stock <= r.minStock * 2 ? "Menipis" : "Aman"}</Badge> },
          ]}
          rows={data.products}
        />
      )}

      {tab === "mutasi" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Riwayat Barang Masuk</h3>
            <Table
              cols={[
                { key: "id", label: "ID", render: r => <code style={{ fontSize: 11 }}>{r.id}</code> },
                { key: "date", label: "Tanggal" },
                { key: "supplierName", label: "Supplier", render: r => <span style={{ fontSize: 12 }}>{r.supplierName}</span> },
                { key: "total", label: "Total", render: r => <span style={{ color: "#6366f1", fontWeight: 600, fontSize: 12 }}>{fmt(r.total)}</span> },
              ]}
              rows={[...data.inbounds].reverse()}
            />
          </div>
          <div>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>Riwayat Barang Keluar</h3>
            <Table
              cols={[
                { key: "id", label: "ID", render: r => <code style={{ fontSize: 11 }}>{r.id}</code> },
                { key: "date", label: "Tanggal" },
                { key: "customerName", label: "Customer", render: r => <span style={{ fontSize: 12 }}>{r.customerName}</span> },
                { key: "total", label: "Total", render: r => <span style={{ color: "#10b981", fontWeight: 600, fontSize: 12 }}>{fmt(r.total)}</span> },
              ]}
              rows={[...data.outbounds].reverse()}
            />
          </div>
        </div>
      )}

      {tab === "penjualan" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 20 }}>
            <div style={{ padding: "16px 20px", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Transaksi Lunas</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#10b981" }}>{data.sales.filter(s => s.status === "Lunas").length}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{fmt(data.sales.filter(s => s.status === "Lunas").reduce((s, i) => s + i.total, 0))}</div>
            </div>
            <div style={{ padding: "16px 20px", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Menunggu Bayar</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#f59e0b" }}>{data.sales.filter(s => s.status === "Menunggu").length}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{fmt(data.sales.filter(s => s.status === "Menunggu").reduce((s, i) => s + i.total, 0))}</div>
            </div>
            <div style={{ padding: "16px 20px", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12 }}>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Avg. Profit Margin</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#6366f1" }}>{Math.round(totalProfit / (totalSalesValue || 1) * 100)}%</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>dari total penjualan</div>
            </div>
          </div>
          <Table
            cols={[
              { key: "id", label: "Invoice", render: r => <code style={{ fontSize: 11, color: "#7c3aed" }}>{r.id}</code> },
              { key: "date", label: "Tanggal" },
              { key: "customerName", label: "Customer", render: r => <span style={{ fontWeight: 600 }}>{r.customerName}</span> },
              { key: "subtotal", label: "Subtotal", render: r => fmt(r.subtotal) },
              { key: "tax", label: "PPN", render: r => <span style={{ color: "var(--text-muted)" }}>{fmt(r.tax)}</span> },
              { key: "total", label: "Total", render: r => <span style={{ fontWeight: 700 }}>{fmt(r.total)}</span> },
              { key: "profit", label: "Profit", render: r => <span style={{ color: "#10b981", fontWeight: 600 }}>{fmt(r.profit)}</span> },
              { key: "status", label: "Status", render: r => <Badge color={r.status === "Lunas" ? "green" : "yellow"}>{r.status}</Badge> },
            ]}
            rows={[...data.sales].reverse()}
          />
        </div>
      )}
    </div>
  );
};

// ─── DATABASE ERD ─────────────────────────────────────────────────────────────
const DatabaseERD = () => (
  <div>
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>Desain Database</h1>
      <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Entity Relationship Diagram & Struktur Tabel</p>
    </div>
    <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 24, marginBottom: 20 }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: "var(--text)" }}>📊 Struktur Tabel Database</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {[
          { name: "products", color: "#6366f1", fields: ["id (PK)", "sku UNIQUE", "name", "category_id (FK)", "unit", "cost_price", "sell_price", "stock", "min_stock", "location", "created_at"] },
          { name: "categories", color: "#0ea5e9", fields: ["id (PK)", "name", "description", "created_at"] },
          { name: "suppliers", color: "#10b981", fields: ["id (PK)", "name", "contact_person", "phone", "email", "address", "balance", "created_at"] },
          { name: "customers", color: "#f59e0b", fields: ["id (PK)", "name", "contact_person", "phone", "email", "address", "type", "created_at"] },
          { name: "inbound_orders", color: "#8b5cf6", fields: ["id (PK)", "order_number UNIQUE", "supplier_id (FK)", "date", "total_value", "status", "notes", "created_by (FK)", "created_at"] },
          { name: "inbound_items", color: "#8b5cf6", fields: ["id (PK)", "inbound_id (FK)", "product_id (FK)", "quantity", "unit_cost", "subtotal"] },
          { name: "outbound_orders", color: "#ef4444", fields: ["id (PK)", "order_number UNIQUE", "customer_id (FK)", "date", "total_value", "status", "notes", "created_by (FK)", "created_at"] },
          { name: "outbound_items", color: "#ef4444", fields: ["id (PK)", "outbound_id (FK)", "product_id (FK)", "quantity", "unit_price", "subtotal"] },
          { name: "sales_invoices", color: "#ec4899", fields: ["id (PK)", "invoice_number UNIQUE", "customer_id (FK)", "date", "subtotal", "tax_rate", "tax_amount", "total", "profit", "status", "notes", "created_by (FK)", "created_at"] },
          { name: "sales_items", color: "#ec4899", fields: ["id (PK)", "invoice_id (FK)", "product_id (FK)", "quantity", "unit_cost", "unit_price", "subtotal", "profit"] },
          { name: "users", color: "#6b7280", fields: ["id (PK)", "name", "email UNIQUE", "password_hash", "role (admin/staff/sales)", "is_active", "created_at"] },
          { name: "stock_movements", color: "#14b8a6", fields: ["id (PK)", "product_id (FK)", "type (in/out/adj)", "quantity", "reference_id", "reference_type", "notes", "created_by (FK)", "created_at"] },
        ].map(t => (
          <div key={t.name} style={{ border: `2px solid ${t.color}30`, borderRadius: 10, overflow: "hidden" }}>
            <div style={{ padding: "8px 12px", background: t.color + "15", borderBottom: `1px solid ${t.color}30` }}>
              <code style={{ fontSize: 13, fontWeight: 700, color: t.color }}>{t.name}</code>
            </div>
            <div style={{ padding: "8px 0" }}>
              {t.fields.map(f => (
                <div key={f} style={{ padding: "3px 12px", fontSize: 12, color: f.includes("PK") ? "#6366f1" : f.includes("FK") ? "#f59e0b" : "var(--text-muted)", fontFamily: "monospace", display: "flex", alignItems: "center", gap: 6 }}>
                  {f.includes("PK") && <span style={{ fontSize: 10, background: "#eff6ff", color: "#3b82f6", padding: "1px 4px", borderRadius: 3, fontWeight: 700 }}>PK</span>}
                  {f.includes("FK") && <span style={{ fontSize: 10, background: "#fefce8", color: "#d97706", padding: "1px 4px", borderRadius: 3, fontWeight: 700 }}>FK</span>}
                  <span>{f.replace(" (PK)", "").replace(" (FK)", "").replace(" UNIQUE", "")}{f.includes("UNIQUE") ? <span style={{ color: "#ef4444", marginLeft: 3, fontSize: 10 }}>*</span> : null}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Tech Stack */}
    <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 14, padding: 24 }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: "var(--text)" }}>🛠 Tech Stack & Arsitektur</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {[
          { layer: "Frontend", tech: ["Next.js 14 (App Router)", "TypeScript", "Tailwind CSS", "React Query / SWR", "Zustand (State)", "React Hook Form + Zod"], color: "#6366f1" },
          { layer: "Backend", tech: ["Node.js + Express / NestJS", "JWT Authentication", "Joi / Zod Validation", "Winston (Logging)", "Multer (File Upload)", "Bull (Queue)", "Nodemailer"], color: "#10b981" },
          { layer: "Database & Infra", tech: ["PostgreSQL 15+", "Prisma ORM", "Redis (Cache/Queue)", "MinIO / S3 (Storage)", "Docker + Docker Compose", "Nginx (Reverse Proxy)", "GitHub Actions CI/CD"], color: "#f59e0b" },
        ].map(s => (
          <div key={s.layer} style={{ padding: 16, border: `1px solid ${s.color}30`, borderRadius: 10, background: s.color + "08" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: s.color, marginBottom: 10 }}>{s.layer}</div>
            {s.tech.map(t => <div key={t} style={{ fontSize: 12, color: "var(--text-muted)", padding: "3px 0", display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 4, height: 4, borderRadius: "50%", background: s.color, display: "inline-block", flexShrink: 0 }} />{t}</div>)}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── USER MANAGEMENT ──────────────────────────────────────────────────────────
const UserMgmt = ({ data }) => {
  const users = [
    { id: "U001", name: "Ahmad Rizky", email: "admin@gudangku.id", role: "Admin", status: "Aktif", lastLogin: "2025-04-13 08:30" },
    { id: "U002", name: "Budi Hartono", email: "budi@gudangku.id", role: "Staff Gudang", status: "Aktif", lastLogin: "2025-04-13 07:45" },
    { id: "U003", name: "Citra Dewi", email: "citra@gudangku.id", role: "Sales", status: "Aktif", lastLogin: "2025-04-12 16:20" },
    { id: "U004", name: "Dani Prasetyo", email: "dani@gudangku.id", role: "Staff Gudang", status: "Nonaktif", lastLogin: "2025-04-01 09:10" },
  ];
  const roleColors = { Admin: "purple", "Staff Gudang": "blue", Sales: "green" };
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "var(--text)" }}>User Management</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-muted)" }}>Kelola akses dan hak pengguna sistem</p>
        </div>
        <Btn icon="plus">Tambah User</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { role: "Admin", count: 1, desc: "Akses penuh ke semua fitur", perms: ["Semua modul", "User management", "Settings", "Export data"], color: "#8b5cf6" },
          { role: "Staff Gudang", count: 2, desc: "Manajemen stok dan transaksi", perms: ["Barang masuk/keluar", "Manajemen produk", "Laporan stok"], color: "#3b82f6" },
          { role: "Sales", count: 1, desc: "Input penjualan dan customer", perms: ["Penjualan & invoice", "Data customer", "Laporan penjualan"], color: "#10b981" },
        ].map(r => (
          <div key={r.role} style={{ padding: 20, background: "var(--bg)", border: `2px solid ${r.color}30`, borderRadius: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <Badge color={r.role === "Admin" ? "purple" : r.role === "Staff Gudang" ? "blue" : "green"}>{r.role}</Badge>
              <span style={{ fontSize: 20, fontWeight: 700, color: r.color }}>{r.count}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>{r.desc}</div>
            {r.perms.map(p => <div key={p} style={{ fontSize: 11, color: "var(--text-muted)", padding: "2px 0", display: "flex", alignItems: "center", gap: 4 }}><Icon name="check" size={12} color={r.color} />{p}</div>)}
          </div>
        ))}
      </div>

      <Table
        cols={[
          { key: "id", label: "ID" },
          { key: "name", label: "Nama", render: r => <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#6366f120", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#6366f1" }}>{r.name.charAt(0)}</div>
            <span style={{ fontWeight: 600 }}>{r.name}</span>
          </div> },
          { key: "email", label: "Email", render: r => <span style={{ color: "#6366f1", fontSize: 13 }}>{r.email}</span> },
          { key: "role", label: "Role", render: r => <Badge color={roleColors[r.role] || "gray"}>{r.role}</Badge> },
          { key: "status", label: "Status", render: r => <Badge color={r.status === "Aktif" ? "green" : "red"}>{r.status}</Badge> },
          { key: "lastLogin", label: "Login Terakhir", render: r => <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.lastLogin}</span> },
        ]}
        rows={users}
        onAction={row => (
          <div style={{ display: "flex", gap: 6 }}>
            <Btn size="sm" variant="secondary" icon="edit">Edit</Btn>
          </div>
        )}
      />
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [data, setData] = useState(initialData);
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const lowStockCount = data.products.filter(p => p.stock <= p.minStock).length;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "products", label: "Barang", icon: "box" },
    { id: "inbound", label: "Barang Masuk", icon: "inbound" },
    { id: "outbound", label: "Barang Keluar", icon: "outbound" },
    { id: "sales", label: "Penjualan", icon: "sales" },
    { id: "suppliers", label: "Supplier", icon: "supplier" },
    { id: "customers", label: "Customer", icon: "users" },
    { id: "reports", label: "Laporan", icon: "report" },
    { id: "database", label: "Database ERD", icon: "warehouse" },
    { id: "users", label: "Users", icon: "users" },
  ];

  const theme = {
    "--bg": isDark ? "#1a1a2e" : "#ffffff",
    "--bg-secondary": isDark ? "#16213e" : "#f8fafc",
    "--text": isDark ? "#e2e8f0" : "#0f172a",
    "--text-muted": isDark ? "#94a3b8" : "#64748b",
    "--border": isDark ? "#2d3748" : "#e2e8f0",
    "--border-light": isDark ? "#1e293b" : "#f1f5f9",
    "--accent": "#6366f1",
    "--input-bg": isDark ? "#0f172a" : "#ffffff",
  };

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard data={data} />;
      case "products": return <Products data={data} setData={setData} />;
      case "inbound": return <Inbound data={data} setData={setData} />;
      case "outbound": return <Outbound data={data} setData={setData} />;
      case "sales": return <Sales data={data} setData={setData} />;
      case "suppliers": return <Contacts data={data} setData={setData} type="supplier" />;
      case "customers": return <Contacts data={data} setData={setData} type="customer" />;
      case "reports": return <Reports data={data} />;
      case "database": return <DatabaseERD />;
      case "users": return <UserMgmt data={data} />;
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "'Inter', -apple-system, sans-serif", ...theme }}>
      <style>{`* { box-sizing: border-box; } ::-webkit-scrollbar { width: 6px; height: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #94a3b830; border-radius: 3px; } ::-webkit-scrollbar-thumb:hover { background: #94a3b860; } input[type=number]::-webkit-outer-spin-button, input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; } input::placeholder { color: var(--text-muted); opacity: 0.7; }`}</style>

      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? 220 : 60, flexShrink: 0, background: isDark ? "#0f172a" : "#1e1b4b", transition: "width 0.2s ease", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Logo */}
        <div style={{ padding: "18px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="warehouse" size={18} color="#fff" />
          </div>
          {sidebarOpen && <div><div style={{ fontSize: 15, fontWeight: 800, color: "#fff", letterSpacing: -0.5 }}>GudangKu</div><div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: -2 }}>Warehouse MS</div></div>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "12px 8px" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, border: "none", background: page === item.id ? "rgba(99,102,241,0.2)" : "transparent", color: page === item.id ? "#818cf8" : "rgba(255,255,255,0.55)", cursor: "pointer", transition: "all 0.15s", marginBottom: 2, position: "relative", textAlign: "left" }}>
              <Icon name={item.icon} size={18} color={page === item.id ? "#818cf8" : "rgba(255,255,255,0.55)"} />
              {sidebarOpen && <span style={{ fontSize: 13, fontWeight: page === item.id ? 600 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>}
              {item.id === "products" && lowStockCount > 0 && (
                <span style={{ marginLeft: "auto", background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 5px", borderRadius: 10, flexShrink: 0 }}>{lowStockCount}</span>
              )}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px" }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>A</div>
            {sidebarOpen && <div><div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{data.user.name}</div><div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{data.user.role}</div></div>}
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--bg-secondary)" }}>
        {/* Topbar */}
        <div style={{ height: 58, flexShrink: 0, background: "var(--bg)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 20px", gap: 12 }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 8, color: "var(--text-muted)", display: "flex" }}>
            <Icon name="menu" size={20} />
          </button>
          <div style={{ flex: 1 }} />
          {/* Notif */}
          <div style={{ position: "relative" }}>
            <button onClick={() => setNotifOpen(!notifOpen)} style={{ background: "none", border: "1px solid var(--border)", cursor: "pointer", padding: "6px 8px", borderRadius: 8, color: "var(--text-muted)", display: "flex", position: "relative" }}>
              <Icon name="bell" size={18} />
              {lowStockCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, background: "#ef4444", borderRadius: "50%", fontSize: 9, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{lowStockCount}</span>}
            </button>
            {notifOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, width: 300, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", zIndex: 100 }}>
                <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", fontSize: 13, fontWeight: 600, color: "var(--text)" }}>Notifikasi ({lowStockCount})</div>
                {data.products.filter(p => p.stock <= p.minStock).map(p => (
                  <div key={p.id} style={{ padding: "10px 16px", borderBottom: "1px solid var(--border-light)", display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="alert" size={16} color="#dc2626" /></div>
                    <div><div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>Stok Menipis: {p.name}</div><div style={{ fontSize: 11, color: "var(--text-muted)" }}>Sisa {p.stock} unit (min: {p.minStock})</div></div>
                  </div>
                ))}
                {lowStockCount === 0 && <div style={{ padding: "20px 16px", textAlign: "center", fontSize: 13, color: "var(--text-muted)" }}>Tidak ada notifikasi</div>}
              </div>
            )}
          </div>
          {/* Dark mode toggle */}
          <button onClick={() => setIsDark(!isDark)} style={{ background: "none", border: "1px solid var(--border)", cursor: "pointer", padding: "6px 10px", borderRadius: 8, color: "var(--text-muted)", fontSize: 14 }}>
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }} onClick={() => setNotifOpen(false)}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
