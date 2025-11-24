import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroRunners from "@/assets/hero-runners.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-12 lg:pt-32 lg:pb-20 overflow-hidden bg-white">
      <div className="container mx-auto px-0 md:px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center px-4 md:px-0">
          {/* Left Content */}
          <div className="space-y-4 md:space-y-6">
            {/* <div className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-gray-700">
              Trusted by <span className="text-[#393939] font-bold">5,000+</span>{" "}
              Successful Patients
            </div> */}

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-gray-900">
              Transform Your Health With Advanced GLP-1 Solutions
            </h1>

            <div className="space-y-3 md:space-y-4 max-w-2xl">
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Experience breakthrough weight management with our cutting-edge
                treatments:
              </p>
              <div className="space-y-2 md:space-y-3">
                <div className="flex items-start gap-2 md:gap-3">
                  <div className="flex-shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#393939] flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-white stroke-[3]" />
                  </div>
                  <span className="text-base md:text-lg lg:text-xl text-gray-800">
                    <span className="text-[#393939] font-semibold">
                      Semaglutide + B12
                    </span>{" "}
                    - Personalized medication tailored to your needs
                  </span>
                </div>
                <div className="flex items-start gap-2 md:gap-3">
                  <div className="flex-shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#393939] flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-white stroke-[3]" />
                  </div>
                  <span className="text-base md:text-lg lg:text-xl text-gray-800">
                    <span className="text-[#393939] font-semibold">
                      Tirzepatide + B12
                    </span>{" "}
                    - Next-generation dual-action therapy
                  </span>
                </div>
                <div className="flex items-start gap-2 md:gap-3">
                  <div className="flex-shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#393939] flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-white stroke-[3]" />
                  </div>
                  <span className="text-base md:text-lg lg:text-xl text-gray-800">
                    Expert medical supervision and ongoing support throughout
                    your journey
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <Button
                variant="hero"
                size="lg"
                className="text-sm md:text-base text-white font-semibold"
                style={{ backgroundColor: "#393939" }}
                onClick={() => navigate("/questionnaire")}
              >
                START MY FREE VISIT
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>

            {/* <div className="flex items-center gap-3 md:gap-4 pt-2 md:pt-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 md:w-4 md:h-4 fill-[#393939] text-[#393939]"
                    />
                  ))}
                </div>
                <span className="font-bold text-sm md:text-base text-gray-900">
                  4.9
                </span>
              </div>
              <span className="text-xs md:text-sm text-gray-600">
                5.4K REVIEWS
              </span>
            </div> */}
          </div>

          {/* Right Content - Hero Image */}
          <div className="flex justify-center items-center h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] relative">
            {/* Background gradient overlay for better blending */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200/20 via-transparent to-gray-300/30 rounded-2xl"></div>

            {/* Image with enhanced styling for dark theme */}
            <img
              src={heroRunners}
              alt="Healthy lifestyle with mysimplemed"
              className="relative z-10 w-full h-full object-contain animate-fade-in drop-shadow-2xl"
              style={{
                filter: "brightness(1.1) contrast(1.1)",
                mixBlendMode: "normal",
              }}
            />

            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-gradient-radial from-[#393939]/10 via-transparent to-transparent rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
