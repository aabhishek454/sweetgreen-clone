"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Footer from "@/components/Footer";

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        // filter out custom components to only show actual bowls in menu
        setProducts(res.data.filter(p => !p.isCustomComponent));
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filteredProducts = filter === "All" ? products : products.filter(p => p.category === filter);

  if (loading) return <div className="p-20 text-center">Loading menu...</div>;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-8">Menu</h1>
        
        {/* Filters */}
        <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full border text-sm font-medium transition-colors ${filter === cat ? 'bg-sg-green text-white border-sg-green' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((item, idx) => (
            <motion.div 
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
            >
              <div className="h-64 bg-gray-100 relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                  <span className="font-semibold text-lg">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">{item.calories} Cal</p>
                <p className="text-gray-600 mb-6 flex-1 text-sm">{item.description}</p>
                
                <button 
                  onClick={() => addToCart({ ...item, cartId: Date.now() })}
                  className="w-full py-3 bg-sg-green text-white rounded-full font-medium flex justify-center items-center gap-2 hover:bg-[#005f3e] transition-colors"
                >
                  <Plus className="w-5 h-5" /> Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
