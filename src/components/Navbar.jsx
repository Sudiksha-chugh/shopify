import { Link } from "react-router-dom";
import { useUI } from "../context/UIContext";
import { useAuth } from "../context/AuthContext";
import { useSelector } from "react-redux";

export default function Navbar(){
  const { drawerOpen, dispatch } = useUI();
  const { user, logout } = useAuth();
  const cartCount = useSelector(s => s.products.cart.length);

  return (
    <nav className="navbar">
      <div className="container inner spread">
        <div className="stack">
          <button className="btn text" aria-label="Open menu" onClick={()=>dispatch({type:"TOGGLE_DRAWER"})}>☰</button>
          <Link to="/" className="stack" style={{fontWeight:700}}>MegaShop</Link>
        </div>
        <div className="stack">
          <Link to="/add" className="btn ghost">Add Product</Link>
          <Link to="/profile" className="btn ghost">Profile</Link>
          <Link to="/cart" className="btn ghost">Cart ({cartCount})</Link>
          {user ? (
            <button className="btn" onClick={logout}>Logout</button>
          ) : (
            <Link to="/login" className="btn">Login</Link>
          )}
        </div>
      </div>

      {/* Drawer + Backdrop */}
      <div className={`drawer ${drawerOpen ? "open" : ""}`} role="dialog" aria-modal="true">
        <div className="stack" style={{flexDirection:"column", gap:".75rem"}}>
          <Link to="/" onClick={()=>dispatch({type:"SET_DRAWER", payload:false})}>Home</Link>
          <Link to="/add" onClick={()=>dispatch({type:"SET_DRAWER", payload:false})}>Add Product</Link>
          <Link to="/profile" onClick={()=>dispatch({type:"SET_DRAWER", payload:false})}>Profile</Link>
        </div>
      </div>
      <div className={`backdrop ${drawerOpen ? "show": ""}`} onClick={()=>dispatch({type:"SET_DRAWER", payload:false})} />
    </nav>
  );
}
