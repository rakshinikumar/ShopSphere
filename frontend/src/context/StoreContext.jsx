import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("shopsphere_user") || "null"));
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("shopsphere_cart") || "[]"));
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  useEffect(() => { localStorage.setItem("shopsphere_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (user) localStorage.setItem("shopsphere_user", JSON.stringify(user)); else localStorage.removeItem("shopsphere_user"); }, [user]);
  const refreshProducts = async () => {
    setLoading(true);
    try { const { data } = await api.get("/products"); setProducts(data); }
    catch (e) { setNotice(e.response?.data?.message || "Could not load products. Check that the backend is running."); }
    finally { setLoading(false); }
  };
  useEffect(() => { refreshProducts(); }, []);
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("shopsphere_token", data.token); setUser(data.user); return data.user;
  };
  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    localStorage.setItem("shopsphere_token", data.token); setUser(data.user); return data.user;
  };
  const logout = () => { localStorage.removeItem("shopsphere_token"); setUser(null); };
  const addToCart = (product) => setCart(old => {
    const found = old.find(item => item._id === product._id);
    if (found) return old.map(item => item._id === product._id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item);
    return [...old, { ...product, quantity: 1 }];
  });
  const updateQty = (id, quantity) => setCart(old => old.map(item => item._id === id ? { ...item, quantity: Math.max(1, Math.min(Number(quantity), item.stock)) } : item));
  const removeFromCart = id => setCart(old => old.filter(item => item._id !== id));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ user, cart, products, loading, notice, setNotice, refreshProducts, login, register, logout, addToCart, updateQty, removeFromCart, clearCart, cartCount, cartTotal }), [user, cart, products, loading, notice]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);