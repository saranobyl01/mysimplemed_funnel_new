import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import questionnaireMobile1 from "@/assets/questionnaire-mobile1.jpg";
import questionnaireMobile2 from "@/assets/questionnaire-mobile2.jpg";
import questionnaireMobile3 from "@/assets/questionnaire-mobile3.jpg";

import stepConsultation from "@/assets/step-consultation.svg";
import stepDelivery from "@/assets/step-delivery.svg";

const ProcessSection = () => {
  const navigate = useNavigate();

  return (
    <section id="how-it-works" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-0 md:px-4 lg:px-8">
        <div className="text-center mb-8 md:mb-12 px-4 md:px-0">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-gray-900">
            How It Works
          </h2>
          <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
            Start your weight loss journey today — simple, fast, and secure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-8 md:mt-16 max-w-6xl mx-auto px-4 md:px-0">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-[200px] flex items-center justify-center mb-2">
              <img
                src={questionnaireMobile1}
                alt="Complete Online Questionnaire"
                className="w-full max-w-[240px] h-auto"
              />
            </div>
            <div className="w-12 h-12 rounded-full bg-[#393939]/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-[#393939]">1</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Take the health questionnaire</h3>
            <p className="text-gray-700">
              Complete a quick online questionnaire evaluated by licensed physicians
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-[200px] flex items-center justify-center mb-2">
              <img
                src={questionnaireMobile2}
                alt="Doctor Consultation & Approval"
                className="w-full max-w-[240px] h-auto"
              />
            </div>
            <div className="w-12 h-12 rounded-full bg-[#393939]/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-[#393939]">2</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Get Doctor Approval
            </h3>
            <p className="text-gray-700">
              Your personalized treatment plan is reviewed and approved by board-certified physicians


            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-[200px] flex items-center justify-center mb-2">
              <img
                src={questionnaireMobile3}
                alt="Fast Delivery to Your Door"
                className="w-full max-w-[240px] h-auto"
              />
            </div>
            <div className="w-12 h-12 rounded-full bg-[#393939]/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-[#393939]">3</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Receive Treatment
            </h3>
            <p className="text-gray-700">
              Your medication is delivered to your door within 48 hours, with continuous support
            </p>
          </div>
        </div>

        {/* Get Started Button */}
        <div className="flex justify-center mt-12 md:mt-16 px-4 md:px-0">
          <Button
            variant="hero"
            size="lg"
            onClick={() => navigate("/questionnaire")}
            className="text-base md:text-lg lg:text-xl px-8 md:px-12 py-6 md:py-8 font-bold w-full md:w-auto max-w-md text-white"
            style={{ backgroundColor: "#393939" }}
          >
            Get Started Now →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
