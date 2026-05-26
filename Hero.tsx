import { useEffect, useRef, useState } from "react";
import { Play, Users, Clock, Trophy } from "lucide-react";
import { MembershipModal } from "./MembershipModal";

const stats = [
  { icon: Users, value: "5000+", label: "Active Members" },
  { icon: Clock, value: "24/7", label: "Gym Access" },
  { icon: Trophy, value: "50+", label: "Expert Trainers" },
];

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a28?w=1920&q=80"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-man-training-at-the-gym-5764/1080p.mp4"
              type="video/mp4"
            />
          </video>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-zinc-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-400 text-sm font-bold uppercase tracking-widest mb-6">
              Premium Fitness Experience
            </span>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-6">
              <span className="text-white">Train Like A</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">
                FREAK
              </span>
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
              Transform your body, elevate your mind. Join Kolkata's most
              premium fitness destination with world-class equipment and expert
              trainers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full transition-all hover:shadow-lg hover:shadow-rose-500/25 hover:scale-105"
              >
                Start Your Journey
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/20 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Tour
              </button>
            </div>
          </div>

          {/* Stats */}
          <div
            className={`mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-rose-500" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <MembershipModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={{ name: "Pro", price: "2,999", period: "/month" }}
      />
    </>
  );
}