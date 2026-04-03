export default function Footer() {
  return (
    <footer className="bg-[#1e3932] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 tracking-tighter">sweetgreen</h3>
            <p className="text-sm text-gray-300">
              Building healthier communities by connecting people to real food.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Our Story</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Investors</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Food</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="/menu" className="hover:text-white">Menu</a></li>
              <li><a href="#" className="hover:text-white">Nutrition</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Support</a></li>
              <li><a href="#" className="hover:text-white">Locations</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/20 text-sm text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Sweetgreen Clone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
