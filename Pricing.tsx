import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { MembershipModal } from "./MembershipModal";

const plans = [
  {
    name: "Starter",
    price: "1,499",
    period: "/month",
    description: "Perfect for beginners starting their fitness journey",
    features: [
      "Access to gym floor",
      "Basic equipment usage",
      "Locker room access",
      "2 Group classes/week",
      "Fitness assessment",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "2,999",
    period: "/month",
    description: "For serious athletes committed to transformation",
    features: [
      "Full gym access 24/7",
      "All equipment & machines",
      "Unlimited group classes",
      "2 Personal training sessions/month",
      "Nutrition consultation",
      "Sauna & steam room",
      "Priority booking",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "4,999",
    period: "/month",
    description: "Ultimate experience for maximum results",
    features: [
      "Everything in Pro",
      "Unlimited personal training",
      "Custom meal plans",
      "Body composition analysis",
      "Recovery massage/month",
      "VIP lounge access",
      "Exclusive events",
    ],
    popular: false,
  },
];

export function Pricing() {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    price: string;
    period: string;
  } | null>(null);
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

  const handleJoinNow = (plan: { name: string; price: string; period: string }) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="pricing"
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
              Membership Plans
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-4 mb-6">
              <span className="text-white">Invest In</span>{" "}
              <span className="text-rose-500">Yourself</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Flexible membership options designed to fit your lifestyle and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl transition-all duration-700 ${
                  plan.popular
                    ? "bg-gradient-to-b from-rose-500/20 to-zinc-900 border-2 border-rose-500 scale-105 z-10"
                    : "bg-zinc-900 border border-white/10"
                } ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-rose-500 text-white text-xs font-bold rounded-full uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-sm text-gray-400">₹</span>
                    <span className="text-5xl font-black text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-rose-500" />
                        </div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleJoinNow(plan)}
                    className={`w-full py-4 rounded-full font-bold transition-all ${
                      plan.popular
                        ? "bg-rose-500 hover:bg-rose-600 text-white hover:shadow-lg hover:shadow-rose-500/25"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                    }`}
                  >
                    Join Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 text-sm mt-12">
            All plans include a 7-day free trial. No commitment required.
          </p>
        </div>
      </section>

      <MembershipModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </>
  );
}