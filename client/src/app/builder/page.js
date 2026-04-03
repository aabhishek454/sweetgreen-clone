"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

const STEPS = ["Bases", "Proteins", "Toppings", "Dressings"];

export default function Builder() {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({ Bases: [], Proteins: [], Toppings: [], Dressings: [] });
  
  const addToCart = useStore((state) => state.addToCart);
  const router = useRouter();

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setComponents(res.data.filter(p => p.isCustomComponent));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchComponents();
  }, []);

  const handleSelect = (item) => {
    const category = item.category;
    const currentSel = selections[category];
    if (currentSel.find(s => s._id === item._id)) {
      setSelections({ ...selections, [category]: currentSel.filter(s => s._id !== item._id) });
    } else {
      setSelections({ ...selections, [category]: [...currentSel, item] });
    }
  };

  const currentCategoryContent = components.filter(c => c.category === STEPS[currentStep]);
  
  const allSelectedItems = Object.values(selections).flat();
  const totalPrice = allSelectedItems.reduce((acc, i) => acc + i.price, 8.95); // Base price $8.95
  const totalCalories = allSelectedItems.reduce((acc, i) => acc + i.calories, 0);

  const handleAddCart = () => {
    addToCart({
      cartId: Date.now(),
      name: "Custom Bowl",
      price: totalPrice,
      calories: totalCalories,
      description: allSelectedItems.map(i => i.name).join(", "),
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
    });
    router.push("/cart");
  };

  if (loading) return <div className="p-20 text-center">Loading builder...</div>;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] overflow-hidden bg-gray-50">
      {/* Builder UI */}
      <div className="w-full md:w-2/3 p-6 md:p-10 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Build Your Bowl</h1>
          <div className="flex gap-2 mt-6">
            {STEPS.map((step, idx) => (
              <button
                key={step}
                onClick={() => setCurrentStep(idx)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentStep === idx ? 'bg-[#1e3932] text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
              >
                {idx + 1}. {step}
              </button>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6">Choose {STEPS[currentStep]}</h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="wait">
            {currentCategoryContent.map((item) => {
              const selected = selections[STEPS[currentStep]].find(s => s._id === item._id);
              return (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => handleSelect(item)}
                  className={`cursor-pointer rounded-2xl border-2 overflow-hidden bg-white transition-all ${selected ? 'border-sg-green shadow-md ring-2 ring-sg-green/20' : 'border-transparent hover:border-gray-200'}`}
                >
                  <div className="h-32 bg-gray-100 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {selected && (
                      <div className="absolute top-2 right-2 bg-sg-green rounded-full p-1 text-white">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-500">{item.calories} Cal</span>
                      <span className="font-medium text-gray-700">{item.price > 0 ? `+$${item.price.toFixed(2)}` : 'Free'}</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-between">
          <button 
            disabled={currentStep === 0} 
            onClick={() => setCurrentStep(c => c - 1)}
            className="px-6 py-2 border border-gray-300 rounded-full font-medium text-gray-700 disabled:opacity-50"
          >
            Back
          </button>
          
          {currentStep < STEPS.length - 1 ? (
             <button 
               onClick={() => setCurrentStep(c => c + 1)}
               className="px-8 py-2 bg-[#1e3932] text-white rounded-full font-medium"
             >
               Next Step
             </button>
          ) : (
             <button 
               onClick={handleAddCart}
               className="px-8 py-3 bg-sg-green text-white rounded-full font-bold shadow-lg hover:bg-[#005f3e] transition-colors"
             >
               Add to Bag
             </button>
          )}
        </div>
      </div>

      {/* Summary Pane */}
      <div className="w-full md:w-1/3 bg-white border-l border-gray-200 p-6 md:p-10 flex flex-col">
        <h2 className="text-xl font-bold mb-6 border-b pb-4">Your Bowl</h2>
        <div className="flex-1 overflow-y-auto space-y-6">
          {STEPS.map(step => (
            <div key={step}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{step}</h3>
              {selections[step].length === 0 ? (
                <p className="text-sm text-gray-400 italic">No {step.toLowerCase()} selected</p>
              ) : (
                <ul className="space-y-2">
                  {selections[step].map(item => (
                    <li key={item._id} className="flex justify-between text-sm text-gray-800">
                      <span>{item.name}</span>
                      <span className="text-gray-500">{item.price > 0 ? `+$${item.price.toFixed(2)}` : ''}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between text-gray-500 text-sm mb-2">
             <span>Base Price</span>
             <span>$8.95</span>
          </div>
          <div className="flex justify-between font-bold text-xl text-gray-900 mb-1">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-500 text-right">{totalCalories} Cal</p>
        </div>
      </div>
    </div>
  );
}
