import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";


export default function Navbar() {
return (
<nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
<Link to="/" className="text-xl font-bold">ServiceBook</Link>
<Link to="/cart" className="flex items-center gap-2">
<FaShoppingCart /> Cart
</Link>
</nav>
);
}