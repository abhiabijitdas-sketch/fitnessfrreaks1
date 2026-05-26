import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-black tracking-tighter mb-4">
              <span className="text-rose-500">FITNESS</span>
              <span className="text-white">FREAKS</span>
            </h2>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Transform your body, elevate your mind. Join the elite fitness
              community and unlock your true potential. Premium gym experience
              in Kolkata.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Programs", "Trainers", "Pricing", "Location"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-rose-500 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wide text-sm">
              Hours
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Monday - Friday: 24/7</li>
              <li>Saturday: 24/7</li>
              <li>Sunday: 24/7</li>
              <li className="text-rose-500 font-medium pt-2">
                Always Open For You
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />{" "}
            by Fitness Freaks
          </p>
          <p className="text-gray-500 text-sm">
            © {currentYear} Fitness Freaks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}