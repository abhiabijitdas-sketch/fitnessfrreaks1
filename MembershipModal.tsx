import { useState } from "react";
import { X, Check } from "lucide-react";

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: {
    name: string;
    price: string;
    period: string;
  } | null;
}

export function MembershipModal({
  isOpen,
  onClose,
  selectedPlan,
}: MembershipModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    emergencyContact: "",
    fitnessGoal: "",
    agreeTerms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        emergencyContact: "",
        fitnessGoal: "",
        agreeTerms: false,
      });
      onClose();
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-zinc-900 border border-white/10 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {isSuccess ? (
          /* Success State */
          <div className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Welcome to Fitness Freaks!
            </h3>
            <p className="text-gray-400 mb-6">
              Your membership registration was successful. We'll contact you shortly with next steps.
            </p>
            <p className="text-rose-500 font-semibold">
              Redirecting...
            </p>
          </div>
        ) : (
          /* Form */
          <>
            {/* Header */}
            <div className="p-8 pb-0">
              <h3 className="text-2xl font-bold text-white mb-2">
                Join Fitness Freaks
              </h3>
              <p className="text-gray-400">
                Complete your registration for the{" "}
                <span className="text-rose-500 font-semibold">
                  {selectedPlan?.name}
                </span>{" "}
                plan
              </p>
              <div className="mt-4 p-4 bg-white/5 rounded-xl">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Selected Plan:</span>
                  <span className="text-white font-bold">
                    {selectedPlan?.name}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400">Monthly Fee:</span>
                  <span className="text-rose-500 font-bold text-xl">
                    ₹{selectedPlan?.price}
                    <span className="text-sm text-gray-400">
                      {selectedPlan?.period}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Emergency Contact
                </label>
                <input
                  type="tel"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none transition-colors"
                  placeholder="Emergency contact number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Fitness Goal
                </label>
                <select
                  name="fitnessGoal"
                  value={formData.fitnessGoal}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-rose-500 focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-zinc-900">
                    Select your primary goal
                  </option>
                  <option value="weight-loss" className="bg-zinc-900">
                    Weight Loss
                  </option>
                  <option value="muscle-gain" className="bg-zinc-900">
                    Muscle Gain
                  </option>
                  <option value="general-fitness" className="bg-zinc-900">
                    General Fitness
                  </option>
                  <option value="athletic-performance" className="bg-zinc-900">
                    Athletic Performance
                  </option>
                  <option value="flexibility" className="bg-zinc-900">
                    Flexibility & Mobility
                  </option>
                </select>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  required
                  className="w-5 h-5 rounded bg-white/5 border-white/20 text-rose-500 focus:ring-rose-500 focus:ring-offset-zinc-900 mt-0.5"
                />
                <label
                  htmlFor="agreeTerms"
                  className="text-sm text-gray-400 cursor-pointer"
                >
                  I agree to the{" "}
                  <span className="text-rose-500 hover:underline cursor-pointer">
                    Terms & Conditions
                  </span>{" "}
                  and{" "}
                  <span className="text-rose-500 hover:underline cursor-pointer">
                    Privacy Policy
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-full font-bold text-white transition-all ${
                  isSubmitting
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-rose-500 hover:bg-rose-600 hover:shadow-lg hover:shadow-rose-500/25"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Complete Registration • ₹${selectedPlan?.price}`
                )}
              </button>

              <p className="text-center text-gray-500 text-xs">
                🔒 Your information is secure and will never be shared
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}