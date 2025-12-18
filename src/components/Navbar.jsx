import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import logo from "../assets/logo.png";   

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 
    bg-gradient-to-r from-black via-blue-950 to-blue-900 
    text-white shadow-lg">
      
      {/* Logo */}
      <Link to="/" className="flex items-center">
        <img 
          src={logo} 
          alt="Assistly Logo" 
          className="h-14 w-auto"
        />
      </Link>

      {/* Cart */}
      <Link
        to="/cart"
        className="flex items-center gap-2 text-xl font-semibold 
        hover:text-cyan-300 transition"
      >
        <FaShoppingCart className="text-2xl" />
        Cart
      </Link>

    </nav>
  );
}
