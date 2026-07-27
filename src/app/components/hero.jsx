"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

export default function VipPromo() {
  const [plan, setPlan] = useState("monthly");
  const [products, setProducts] = useState([]); // renamed for clarity
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
  "https://api.escuelajs.co/api/v1/products"
);
        setProducts(res.data);
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="bg-gradient-to-b from-black via-[#1a0b14] to-black px-4 py-16 text-center">
      
      {/* Header */}
      <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-200">
        Cancel<span className="text-pink-600">00,000</span> OTHERS
      </h1>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-200">
        ON NO HESI VIP
      </h1>

      <p className="mt-4 text-gray-400">
        Enhance your No Hesi experience with VIP
      </p>

      {/* Products */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <p className="text-gray-400">Loading products...</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="bg-[#111] p-4 rounded-xl border border-gray-700"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 mx-auto object-contain"
              />

              <h3 className="text-white font-semibold mt-3">
                {product.title}
              </h3>

              <p className="text-pink-500 font-bold">
                ${product.price}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {product.description.slice(0, 60)}...
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}