import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import useDynamicTitle from "../hooks/useDynamicTitle";

const ToyDetails = () => {
  useDynamicTitle("Toy Details");
  const { id } = useParams();
  const [toy, setToy] = useState(null);

  useEffect(() => {
    fetch("/toys.json")
      .then((res) => res.json())
      .then((data) => setToy(data.find((t) => t.toyId === parseInt(id))));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Request submitted successfully!");
  };

  if (!toy) return <div className="loading loading-spinner"></div>;

  return (
    <div className="container mx-auto p-4">
      <div className="card bg-base-100 shadow-xl">
        <figure><img src={toy.pictureURL} alt={toy.toyName} className="h-64 w-full object-cover" /></figure>
        <div className="card-body bg-white">
          <h2 className="card-title text-3xl">{toy.toyName}</h2>
          <p><strong>Seller:</strong> {toy.sellerName}</p>
          <p><strong>Email:</strong> {toy.sellerEmail}</p>
          <p><strong>Price:</strong> ${toy.price}</p>
          <p><strong>Rating:</strong> {toy.rating} ⭐</p>
          <p><strong>Quantity:</strong> {toy.availableQuantity}</p>
          <p><strong>Description:</strong> {toy.description}</p>
          <p><strong>Category:</strong> {toy.subCategory}</p>
          <form onSubmit={handleSubmit} className="form-control mt-4">
            <input type="text" placeholder="Name" className="input input-bordered mb-2 bg-white" required />
            <input type="email" placeholder="Email" className="input input-bordered mb-2 bg-white" required />
            <button type="submit" className="btn btn-primary">Try Now</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;