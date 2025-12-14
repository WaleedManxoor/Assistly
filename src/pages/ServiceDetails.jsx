import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";


export default function ServiceDetails() {
const { id } = useParams();
const service = services.find((s) => s.id == id);


return (
<div className="p-6">
<h1 className="text-2xl font-bold">{service.title}</h1>
<p>{service.description}</p>
<p className="font-semibold">Price: ${service.price}</p>
<Link
to={`/booking/${service.id}`}
className="mt-4 inline-block bg-green-600 text-white px-4 py-2 rounded"
>
Book Now
</Link>
</div>
);
}