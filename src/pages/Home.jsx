import { services } from "../data/services";
import { Link } from "react-router-dom";


export default function Home() {
return (
<div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
{services.map((service) => (
<div key={service.id} className="border p-4 rounded shadow">
<h2 className="text-xl font-bold">{service.title}</h2>
<p>{service.description}</p>
<p className="font-semibold">${service.price}</p>
<Link
to={`/service/${service.id}`}
className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded"
>
View Details
</Link>
</div>
))}
</div>
);
}