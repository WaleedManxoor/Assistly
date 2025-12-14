import { createContext, useState, useEffect } from "react";


export const CartContext = createContext();


export function CartProvider({ children }) {
const [cart, setCart] = useState([]);


useEffect(() => {
const stored = JSON.parse(localStorage.getItem("cart"));
if (stored) setCart(stored);
}, []);


useEffect(() => {
localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);


const addToCart = (item) => {
setCart([...cart, item]);
};


const removeFromCart = (id) => {
setCart(cart.filter((item) => item.id !== id));
};


const clearCart = () => setCart([]);


return (
<CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
{children}
</CartContext.Provider>
);
}