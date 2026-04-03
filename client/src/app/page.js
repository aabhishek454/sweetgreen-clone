"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="relative bg-[#f6f4ea] overflow-hidden">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-[#f6f4ea] sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 h-[90vh] flex items-center">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl tracking-tight font-extrabold text-[#1e3932] sm:text-5xl md:text-6xl"
                >
                  <span className="block xl:inline">Real food,</span>{" "}
                  <span className="block text-sg-green xl:inline">prepared from scratch.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-3 text-base text-gray-700 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0"
                >
                  Healthy, delicious, and responsibly sourced meals. Start your order now and taste the difference.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start"
                >
                  <div className="rounded-full shadow">
                    <Link href="/menu" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-sg-green hover:bg-[#005f3e] md:py-4 md:text-lg md:px-10 transition-all hover:shadow-lg">
                      Order Now
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link href="/builder" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-sg-green bg-green-100 hover:bg-green-200 md:py-4 md:text-lg md:px-10 transition-all">
                      Custom Bowl
                    </Link>
                  </div>
                </motion.div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          {/* We use an Unsplash image instead of local image to avoid missing assets */}
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80"
            alt="Healthy salad bowl"
          />
        </div>
      </div>

      {/* Featured Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Meet our favorites
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Fresh ingredients, boldly flavored, and made just for you.
            </p>
          </div>

          <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Harvest Bowl", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80", cal: 680 },
              { name: "Guacamole Greens", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80", cal: 530 },
              { name: "Crispy Rice Bowl", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80", cal: 610 },
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -10 }}
                className="group relative bg-[#f9f9f9] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 w-full overflow-hidden bg-white">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.cal} Cal</p>
                  <Link href="/menu" className="mt-4 inline-block text-sg-green font-semibold">
                    View in Menu &rarr;
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-[#1e3932] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Sourced with care.
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300">
            We work with farmers who care about the land to bring you locally sourced, fresh ingredients. Because we believe the choices we make about what we eat have a direct impact on our health and the environment.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
