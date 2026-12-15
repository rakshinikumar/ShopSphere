import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, UserRound, LogOut, LayoutDashboard } from "lucide-react";
import { useStore } from "../context/StoreContext";
export default function Navbar() {
  const { user, logout, cartCount } = useStore();
  return <header className="topbar"><div className="nav-wrap">
    <Link className="brand" to="/">shop<span>sphere</span><i>.</i></Link>
    <nav><NavLink to="/">Home</NavLink><NavLink to="/shop">Shop</NavLink>{user && <NavLink to="/orders">My orders</NavLink>}{user?.role === "admin" && <NavLink to="/admin"><LayoutDashboard size={15}/> Admin</NavLink>}</nav>
    <div className="nav-actions"><Link className="icon-link" to="/cart" aria-label="Shopping cart"><ShoppingBag size={19}/><b>{cartCount}</b></Link>{user ? <><span className="welcome">Hi, {user.name.split(" ")[0]}</span><button className="icon-button" onClick={logout} title="Log out"><LogOut size={18}/></button></> : <Link className="login-link" to="/login"><UserRound size={17}/> Sign in</Link>}</div>
  </div></header>;
}