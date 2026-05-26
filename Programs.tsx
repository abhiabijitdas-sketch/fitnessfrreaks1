import { useEffect, useRef, useState } from "react";
import { Clock, Users, Star } from "lucide-react";

const programs = [
  {
    title: "Strength Training",
    description:
      "Build raw power and muscle mass with our comprehensive strength programs using top-tier equipment.",
    duration: "60 min",
    level: "All Levels",
    intensity: "High",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3188?w=600&h=400&fit=crop",
  },
  {
    title: "HIIT Cardio",
    description:
      "Maximum calorie burn in minimum time. High-intensity intervals designed to boost metabolism.",
    duration: "45 min",
    level: "Intermediate",
    intensity: "Extreme",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
  },
  {
    title: "CrossFit",
    description:
      "Functional fitness combining strength, cardio, and gymnastics for real-world performance.",
    duration: "60 min",
    level: "Advanced",
    intensity: "Extreme",
    image:
      "https://images.unsplash.com/photo-1526506117086-3e0b2b5ba7f7?w=600&h=400&fit=crop",
  },
  {
    title: "Yoga & Recovery",
    description:
      "Restore flexibility, reduce stress, and enhance recovery with guided yoga sessions.",
    duration: "50 min",
    level: "All Levels",
    intensity: "Low",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
  },
  {
    title: "Personal Training",
    description:
      "One-on-one coaching tailored to your specific goals with elite certified trainers.",
    duration: "Custom",
    level: "All Levels",
    intensity: "Custom",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
  },
  {
    title: "Group Classes",
    description:
      "Train with motivation in our energizing group fitness classes led by expert instructors.",
    duration: "45-60 min",
    level: "All Levels",
    intensity: "Medium-High",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac6b10?w=600&h=400&fit=crop",
  },
];

export function Programs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-zinc-950 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-rose-500 font-bold text-sm uppercase tracking-widest">
            Our Programs
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-4 mb-6">
            <span className="text-white">Train Like A</span>{" "}
            <span className="text-rose-500">Champion</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Diverse training programs designed for every fitness level and goal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5 hover:border-rose-500/50 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-rose-500/20 text-rose-400 text-xs font-bold rounded-full uppercase">
                    {program.intensity} Intensity
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-500 transition-colors">
                  {program.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {program.description}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{program.level}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}