import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import useDynamicTitle from "../hooks/useDynamicTitle";
//Wishlist
const Wishlist = () => {
  useDynamicTitle("Wishlist");
  const [toys, setToys] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    fetch("/toys.json")
      .then((res) => res.json())
      .then((data) => setToys(data.slice(0, 3)));
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-8 text-center" data-aos="fade-up">My Wishlist</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {toys.map((toy) => (
          <div key={toy.toyId} className="card bg-base-100 shadow-xl" data-aos="fade-up">
            <figure><img src={toy.pictureURL} alt={toy.toyName} className="h-48 w-full object-cover" /></figure>
            <div className="card-body bg-white">
              <h2 className="card-title">{toy.toyName}</h2>
              <p>Price: ${toy.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;