import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export function Location() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-black relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-rose-500 font-bold text-sm uppercase tracking-widest">
            Find Us
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-4 mb-6">
            <span className="text-white">Visit Our</span>{" "}
            <span className="text-rose-500">Facility</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            State-of-the-art gym located in the heart of the city.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div
            className={`lg:col-span-2 rounded-3xl overflow-hidden border border-white/10 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="aspect-video relative bg-zinc-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.8!2d88.3639!3d22.5726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzIxLjQiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0, filter: "grayscale(100%) invert(92%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Fitness Freaks Location"
              />
              <div className="absolute inset-0 pointer-events-none border-4 border-zinc-900 rounded-lg" />
            </div>
          </div>

          {/* Contact Info */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Address</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Fitness Freaks Gym
                    <br />
                    Premium Fitness Center
                    <br />
                    Kolkata, West Bengal, India
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Hours</h3>
                  <p className="text-gray-400 text-sm">
                    Open 24 Hours
                    <br />
                    7 Days a Week
                    <br />
                    <span className="text-rose-400 font-medium">
                      Always Here For You
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Phone</h3>
                  <p className="text-gray-400 text-sm">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-zinc-900 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">Email</h3>
                  <p className="text-gray-400 text-sm">info@fitnessfreaks.com</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/YTcnMpZG6XJhdXGD7?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full text-center transition-all hover:shadow-lg hover:shadow-rose-500/25"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}