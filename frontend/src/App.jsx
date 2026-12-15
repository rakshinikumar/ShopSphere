import { Routes,Route,Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import { useStore } from "./context/StoreContext";
function Protected({children,admin=false}){const {user}=useStore();if(!user)return <div className="empty-state"><h2>Please sign in</h2><Link className="primary-button" to="/login">Sign in</Link></div>;if(admin&&user.role!=="admin")return <div className="empty-state"><h2>Admin access only</h2></div>;return children;}
export default function App(){const {notice,setNotice}=useStore();return <><Navbar/>{notice&&<button className="toast" onClick={()=>setNotice("")}>{notice} ×</button>}<main><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Protected><Checkout/></Protected>}/><Route path="/orders" element={<Protected><Orders/></Protected>}/><Route path="/admin" element={<Protected admin><Admin/></Protected>}/><Route path="*" element={<div className="empty-state"><h1>Page not found</h1><Link to="/">Go home</Link></div>}/></Routes></main><footer><Link className="brand" to="/">shop<span>sphere</span><i>.</i></Link><p>Good finds. Everyday prices. Made for your day.</p><small>© {new Date().getFullYear()} ShopSphere. Learning project.</small></footer></>;}