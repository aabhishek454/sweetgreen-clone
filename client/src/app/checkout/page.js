"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import axios from "axios";
import { CheckCircle } from "lucide-react";

export default function Checkout() {
  const { cart, clearCart, user } = useStore();
  const [complete, setComplete] = useState(false);
  const router = useRouter();

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal + subtotal * 0.08;

  const handleCheckout = async (e) => {
    e.preventDefault();
    try {
      // In a real app we'd trigger Stripe here
      if (user) {
        await axios.post("http://localhost:5000/api/orders", {
          items: cart.map(item => ({
            product: item._id,
            name: item.name,
            price: item.price,
            quantity: 1
          })),
          totalPrice: total,
          shippingAddress: { street: "123 Main St", city: "NYC", state: "NY", zip: "10001" },
          paymentStatus: "Completed"
        }, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
      }
      // Just simulate success for now
      setComplete(true);
      setTimeout(() => {
        clearCart();
        router.push("/");
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("Error processing order. Please ensure you are logged in if saving order history is enabled.");
    }
  };

  if (complete) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
        <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-xl text-gray-500 max-w-md">Your meal is being prepared. We will notify you when it is ready or out for delivery.</p>
        <p className="mt-8 text-sm text-gray-400">Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
      <form onSubmit={handleCheckout} className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Delivery Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" required className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sg-green" />
            <input type="text" placeholder="Last Name" required className="p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sg-green" />
            <input type="text" placeholder="Address" required className="col-span-2 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sg-green" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Payment Method (Mock)</h2>
          <div className="p-4 border rounded-lg bg-gray-50 text-gray-500 flex items-center gap-3">
            <div className="w-6 h-4 bg-blue-500 rounded-sm flex items-center justify-center text-[8px] text-white font-bold">VISA</div>
            <span>•••• •••• •••• 4242</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">*This is a mock checkout flow. No real charges.</p>
        </div>

        <button type="submit" className="w-full bg-sg-green text-white py-4 rounded-full font-bold text-lg hover:bg-[#005f3e] transition-colors shadow-lg">
          Pay ${total.toFixed(2)}
        </button>
      </form>
    </div>
  );
}
