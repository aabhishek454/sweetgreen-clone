"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="bg-[#f9f9f9] min-h-screen pt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Bag</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm">
            <p className="text-lg text-gray-500 mb-6">Your bag is empty.</p>
            <Link href="/menu" className="inline-block bg-sg-green text-white px-8 py-3 rounded-full font-medium hover:bg-[#005f3e] transition-colors">
              Start an Order
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <h2 className="text-xl font-bold">Items</h2>
                  <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Clear all</button>
                </div>
                
                {cart.map((item, index) => (
                  <div key={item.cartId || index} className="flex gap-4 py-4 border-b last:border-0 last:pb-0">
                    <img src={item.image || "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                          <span className="font-semibold">${item.price.toFixed(2)}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                      </div>
                      <button onClick={() => removeFromCart(index)} className="text-sm text-red-500 font-medium self-start flex items-center gap-1 mt-2">
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-80">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-4 pb-4 border-b">Order Summary</h2>
                <div className="space-y-3 text-gray-600 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 pt-4 border-t text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="w-full block text-center bg-sg-green text-white py-4 rounded-full font-bold text-lg hover:bg-[#005f3e] transition-colors shadow-md">
                  Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
