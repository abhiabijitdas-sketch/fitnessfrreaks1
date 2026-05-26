import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const trainers = [
  {
    name: "Marcus Johnson",
    role: "Head Strength Coach",
    experience: "10+ Years",
    specialty: "Powerlifting & Bodybuilding",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d75753197?w=400&h=500&fit=crop",
  },
  {
    name: "Sarah Chen",
    role: "HIIT & Cardio Specialist",
    experience: "8+ Years",
    specialty: "Fat Loss & Conditioning",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1594381898411-2f603a2afdf9?w=400&h=500&fit=crop",
  },
  {
    name: "David Rodriguez",
    role: "CrossFit Head Coach",
    experience: "12+ Years",
    specialty: "Functional Fitness",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop",
  },
  {
    name: "Emma Williams",
    role: "Yoga & Recovery Expert",
    experience: "7+ Years",
    specialty: "Flexibility & Mindfulness",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1598618356794-eb1720430c4f?w=400&h=500&fit=crop",
  },
];

export function Trainers() {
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
      id="trainers"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-black relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-rose-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-rose-500 font-bold text-sm uppercase tracking-widest">
            Elite Team
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-4 mb-6">
            <span className="text-white">Meet Your</span>{" "}
            <span className="text-rose-500">Coaches</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            World-class trainers dedicated to pushing you beyond your limits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-white text-sm font-bold">
                    {trainer.rating}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {trainer.name}
                </h3>
                <p className="text-rose-400 text-sm font-medium mb-2">
                  {trainer.role}
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  <span className="px-2 py-1 bg-white/10 rounded-full">
                    {trainer.experience}
                  </span>
                  <span className="px-2 py-1 bg-white/10 rounded-full">
                    {trainer.specialty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}