import { useParams, useNavigate } from "react-router-dom";
import { services } from "../data/services";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";


export default function Booking() {
const { id } = useParams();
const service = services.find((s) => s.id == id);
const { addToCart } = useContext(CartContext);
const navigate = useNavigate();


const [date, setDate] = useState("");
const [time, setTime] = useState("");


const handleBooking = () => {
addToCart({ ...service, date, time });
navigate("/cart");
};


return (
<div className="p-6">
<h1 className="text-xl font-bold">Book {service.title}</h1>
<input type="date" className="border p-2 block mt-2" onChange={(e) => setDate(e.target.value)} />
<input type="time" className="border p-2 block mt-2" onChange={(e) => setTime(e.target.value)} />
<button
onClick={handleBooking}
className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
>
Add to Cart
</button>
</div>
);
}