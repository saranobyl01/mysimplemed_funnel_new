import qualityAssured from "@/assets/quality_assured.png";
import bestPricing from "@/assets/best_pricing.png";
import fastShipping from "@/assets/fast_shipping.png";
import awardWinning from "@/assets/award_winning.png";
import Group19 from "@/assets/Group19.png";
import Group20 from "@/assets/1.png";
import Group21 from "@/assets/2.png";
import Group22 from "@/assets/3.png";


const TrustSection = () => {
  return (
    <section className="py-8 md:py-12 lg:py-16 border-y border-gray-200 bg-white">
      <div className="container mx-auto px-4 md:px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 max-w-5xl mx-auto">
          

          <div className="flex flex-col items-center justify-center space-y-2 md:space-y-3 p-3 md:p-0">
            <img
              src={Group20}
              alt="Best Pricing"
              className="w-full max-w-[100px] h-auto md:max-w-none md:w-20 md:h-20 object-contain"
            />
            <p className="text-sm md:text-base font-medium text-center text-gray-900">Confidential online consultation</p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 md:space-y-3 p-3 md:p-0">
            <img
              src={Group21}
              alt="Fast Shipping"
              className="w-full max-w-[100px] h-auto md:max-w-none md:w-20 md:h-20 object-contain"
            />
            <p className="text-sm md:text-base font-medium text-center text-gray-900">Board-certified Physicians</p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 md:space-y-3 p-3 md:p-0">
            <img
              src={Group22}
              alt="Award Winning"
              className="w-full max-w-[100px] h-auto md:max-w-none md:w-20 md:h-20 object-contain"
            />
            <p className="text-sm md:text-base font-medium text-center text-gray-900">Fast, Free Shipping</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
