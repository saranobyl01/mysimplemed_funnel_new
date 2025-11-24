import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, DollarSign, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";
import productImage from "@/assets/product_image.png";

const PlanRow = ({ label, price, total, accent }) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between py-2 border-b border-gray-300 last:border-none">
    <span className="font-medium text-gray-900">{label}</span>
    <span className={`text-xl font-bold ${accent}`}>{price}</span>
    <span className="ml-0 md:ml-3 text-gray-400 text-md">{total}</span>
  </div>
);

const DetailRow = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3 text-sm text-gray-700 py-1">
    <Icon className="w-4 h-4 text-[#393939]" />
    {text}
  </div>
);

const PricingSection = () => {
  const navigate = useNavigate();

  return (
    <section
      id="pricing"
      className="py-12 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100"
    >
      <div className="container mx-auto px-0 md:px-4 lg:px-8">
        <div className="text-center mb-12 px-4 md:px-0">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4 text-[#393939] drop-shadow">
            Proven Weight Loss backed by science
          </h2>
        </div>
        <div className="max-w-4xl mx-auto px-4 md:px-0">
          <div className="grid md:grid-cols-2 gap-8">
            {/* GLP-1RM Card */}
            <Card className="p-8 border border-gray-200 shadow-2xl rounded-3xl bg-gradient-to-br from-white via-gray-50 to-gray-100 hover:scale-[1.025] transition-transform">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-black mb-2 text-[#393939]">
                    Semaglutide + B12
                  </h3>
                  <p className="text-lg font-bold mb-4 text-gray-900">
                    $149.97/month
                  </p>

                  {/* Description section */}
                  <div className="bg-gray-100 rounded-lg p-4 mb-6 text-left">
                    {/* <DetailRow
                      icon={Check}
                      text="Same active ingredient as Ozempic® & Wegovy®"
                    /> */}
                    <DetailRow icon={Check} text="+ 15-20% Weight Loss*" />
                    <DetailRow icon={Check} text="+ Works on 1 GLP Receptor" />
                    <DetailRow icon={Check} text="+ Most Prescribed" />
                  </div>

                  {/* img section start */}
                  <center>
                    <div className="flex justify-center items-center mb-4 w-full">
                      <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
                        <img
                          src={productImage}
                          alt="Compounded GLP-1RM Product"
                          className="w-full pt-4 h-full object-contain drop-shadow-2xl"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#393939]/10 via-transparent to-transparent rounded-full blur-xl"></div>
                      </div>
                    </div>
                  </center>
                  {/* img section end */}
                </div>
                {/* <div className="bg-gray-800/80 rounded-xl p-4">
                  <PlanRow label="Monthly Plan" price="$149.97 → $249.97/mo" total="" accent="text-[#393939]" />
                  <PlanRow label="3 Month Plan" price="$149.99/mo" total="Total $449.97" accent="text-yellow-400" />
                  <PlanRow label="6 Month Plan" price="$134.99/mo" total="Total $809.95" accent="text-yellow-300" />
                  <PlanRow label="12 Month Plan" price="$112.50/mo" total="Total $1,349.97" accent="text-yellow-200" />
                </div> */}
                {/* <div className="bg-black/70 rounded-lg p-4">
                  <DetailRow icon={DollarSign} text="Total Savings: Industry Low Pricing, $200 billed every 3 months" />
                  <DetailRow icon={Gift} text="Details: $590 (3-month supply now + 3 more in 90 days), $1,550 (3-month supply every 90 days for a year)" />
                </div> */}
                <Button
                  variant="hero"
                  className="w-full text-white font-bold text-lg py-3 rounded-xl shadow-md"
                  size="lg"
                  style={{ backgroundColor: "#393939" }}
                  onClick={() => navigate("/questionnaire")}
                >
                  Get Started
                </Button>
              </div>
            </Card>

            {/* GLP-1 GIPR Card */}
            <Card className="p-8 border border-gray-200 shadow-2xl rounded-3xl bg-gradient-to-br from-white via-gray-50 to-gray-100 hover:scale-[1.025] transition-transform">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-black mb-2 text-[#393939]">
                    Tirzepatide + B12
                  </h3>
                  <p className="text-lg font-bold mb-4 text-gray-900">
                    $249.97/month
                  </p>

                  {/* Description section */}
                  <div className="bg-gray-100 rounded-lg p-4 mb-6 text-left">
                    {/* <DetailRow
                      icon={Check}
                      text="Same active ingredient as Mounjaro® & Zepbound®"
                    /> */}
                    <DetailRow icon={Check} text="+ 20%-25% Weight Loss*" />
                    <DetailRow icon={Check} text="+ Works on 2 GLP Receptors" />
                    <DetailRow icon={Check} text="+ Most Effective" />
                  </div>

                  <div className="flex justify-center items-center mb-4 w-full">
                    <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
                      <img
                        src={productImage}
                        alt="Advanced GLP-1 GIPR Product"
                        className="w-full pt-4 h-full object-contain drop-shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#393939]/10 via-transparent to-transparent rounded-full blur-xl"></div>
                    </div>
                  </div>
                </div>
                {/* <div className="bg-gray-800/80 rounded-xl p-4">
                  <PlanRow label="Monthly Plan" price="$249.97 → $349.97/mo" total="" accent="text-[#393939]" />
                  <PlanRow label="3 Month Plan" price="$249.99/mo" total="Total $749.97" accent="text-pink-400" />
                  <PlanRow label="6 Month Plan" price="$224.97/mo" total="Total $1,349.82" accent="text-pink-300" />
                  <PlanRow label="12 Month Plan" price="$195.82/mo" total="Total $2,349.88" accent="text-pink-200" />
                </div> */}
                {/* <div className="bg-black/70 rounded-lg p-4">
                  <DetailRow icon={DollarSign} text="Total Savings: Industry Low Pricing, $200 billed every 3 months" />
                  <DetailRow icon={Gift} text="Details: $650 (3-month supply now + 3 more in 90 days), $1,750 (3-month supply every 90 days for a year)" />
                </div> */}
                <Button
                  variant="hero"
                  className="w-full text-white font-bold text-lg py-3 rounded-xl shadow-md"
                  size="lg"
                  style={{ backgroundColor: "#393939" }}
                  onClick={() => navigate("/questionnaire")}
                >
                  Get Started
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
