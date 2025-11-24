import mysimplemed_logo from "@/assets/gettrim_logo.webp";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img
              src={mysimplemed_logo}
              alt="mysimplemed Logo"
              className="h-8 md:h-10 object-contain"
            />
            <p className="text-sm text-gray-600">
              Premium GLP treatments delivered to your door.
            </p>
          </div>

          <div>
            {/* <h4 className="font-bold mb-4 text-gray-900">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul> */}
          </div>

          <div>
            <h4 className="font-bold mb-4 text-gray-900">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://mysimplemed.com/contact-us/"  target="_blank"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="https://mysimplemed.com/faq/"
                  target="_blank"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  FAQ
                </a>
              </li>
              {/* <li>
                <a
                  href="https://mysimplemed.com/privacy-policy/"
                  target="_blank"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Privacy Policy
                </a>
              </li> */}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-gray-900">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://mysimplemed.com/terms/"
                  target="_blank"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="https://mysimplemed.com/privacy/"
                  target="_blank"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              {/* <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#393939] transition-colors"
                >
                  Medical Disclaimer
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>© 2025 mysimplemed. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
