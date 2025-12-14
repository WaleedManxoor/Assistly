import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


export default function Cart() {
const { cart, removeFromCart, clearCart } = useContext(CartContext);
const navigate = useNavigate();


const checkout = () => {
clearCart();
navigate("/success");
};


return (
<div className="p-6">
<h1 className="text-xl font-bold">Your Cart</h1>
{cart.map((item) => (
<div key={item.id} className="border p-2 mt-2">
<h2>{item.title}</h2>
<p>{item.date} at {item.time}</p>
<button
onClick={() => removeFromCart(item.id)}
className="text-red-500"
>
Remove
</button>
</div>
))}
{cart.length > 0 && (
<button
onClick={checkout}
className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
>
Checkout
</button>
)}
</div>
);
}