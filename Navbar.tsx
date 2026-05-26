import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  scrollY: number;
}

export function Navbar({ scrollY }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Programs", "Trainers", "Pricing", "Location"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrollY > 50
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-rose-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl">FF</span>
            </div>
            <span className="text-xl font-black tracking-tighter hidden sm:block">
              <span className="text-rose-500">FITNESS</span>
              <span className="text-white">FREAKS</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-300 hover:text-rose-500 transition-colors font-medium text-sm uppercase tracking-wide"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#pricing"
              className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-rose-500/25"
            >
              Join Now
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block py-3 text-gray-300 hover:text-rose-500 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#pricing"
              className="mt-4 block w-full text-center px-6 py-3 bg-rose-500 text-white font-bold rounded-full"
              onClick={() => setIsOpen(false)}
            >
              Join Now
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}