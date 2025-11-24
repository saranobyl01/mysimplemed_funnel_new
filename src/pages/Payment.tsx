import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CreditCard, Sparkles, TrendingDown, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import arsynlLogo from "@/assets/gettrim-logo.png";

import usStates from "@/data/usStates.json";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Get medication data from navigation state
  const medicationData = location.state as {
    medicationType?: string;
    dosage?: string;
    products?: any[];
    semaglutideDosage?: string;
    tirzepatideDosage?: string;
    semaglutideProducts?: any[];
    tirzepatideProducts?: any[];
  } | null;

  const [selectedPlan, setSelectedPlan] = useState("12-month");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [differentBilling, setDifferentBilling] = useState(false);
  const [billingAddressLine1, setBillingAddressLine1] = useState("");
  const [billingAddressLine2, setBillingAddressLine2] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingState, setBillingState] = useState("");
  const [billingZipCode, setBillingZipCode] = useState("");
  const [showSavingsModal, setShowSavingsModal] = useState(false);
  const [modalSelectedPlan, setModalSelectedPlan] = useState<string | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [cardHolderName, setCardHolderName] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [statesList, setStatesList] = useState<
    Array<{ name: string; state_code: string }>
  >(usStates);
  const [medicationProducts, setMedicationProducts] = useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const [memberPrice, setMemberPrice] = useState<string | null>(null);
  const [checkingMemberPrice, setCheckingMemberPrice] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");

  // Scroll to top when component mounts and fetch states
  useEffect(() => {
    window.scrollTo(0, 0);
    // fetchStates(); // Removed API call

    // Log medication data received from questionnaire
    if (medicationData) {
      console.log("Medication Data Received:", medicationData);

      // Fetch medication products based on type
      if (medicationData.medicationType === "tirzepatide") {
        fetchTirzepatideProducts();
      } else if (medicationData.medicationType === "semaglutide") {
        fetchSemaglutideProducts();
      }
    }
  }, []);

  // const fetchStates = async () => {
  //   try {
  //     const res = await axios.post(
  //       "https://countriesnow.space/api/v0.1/countries/states",
  //       {
  //         country: "United States",
  //       }
  //     );
  //     console.log("sfsdcs---->", res.data);
  //     setStatesList(res.data.data.states);
  //   } catch (err) {
  //     console.error("Error fetching states:", err);
  //   }
  // };

  const fetchSemaglutideProducts = async () => {
    setLoadingProducts(true);
    try {
      const response = await axios.get(
        "https://panel.ravinimavat.com/mysimplemed/api/get_all_sema"
      );
      if (response.data.status === 1) {
        setMedicationProducts(response.data.data);
        console.log("Semaglutide Products:", response.data.data);
      }
    } catch (error) {
      console.error("Error fetching semaglutide products:", error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchTirzepatideProducts = async () => {
    setLoadingProducts(true);
    try {
      const response = await axios.get(
        "https://panel.ravinimavat.com/mysimplemed/api/get_all_tirz"
      );
      if (response.data.status === 1) {
        setMedicationProducts(response.data.data);
        console.log("Tirzepatide Products:", response.data.data);
      }
    } catch (error) {
      console.error("Error fetching tirzepatide products:", error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const checkMemberPrice = async (userEmail: string) => {
    // Only check for monthly plan with semaglutide or tirzepatide
    if (
      selectedPlan !== "monthly" ||
      !selectedProductId ||
      !medicationData ||
      (medicationData.medicationType !== "semaglutide" &&
        medicationData.medicationType !== "tirzepatide")
    ) {
      return;
    }

    if (!validateEmail(userEmail)) {
      return;
    }

    setCheckingMemberPrice(true);
    try {
      const response = await axios.post(
        "https://panel.ravinimavat.com/mysimplemed/api/member_view",
        {
          email: userEmail,
          product_id: selectedProductId,
        }
      );

      if (response.data.status === 1 && response.data.m_price) {
        setMemberPrice(response.data.m_price);
        console.log("Member Price:", response.data.m_price);
      } else {
        setMemberPrice(null);
      }
    } catch (error) {
      console.error("Error checking member price:", error);
      setMemberPrice(null);
    } finally {
      setCheckingMemberPrice(false);
    }
  };

  const checkCouponCode = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code");
      return;
    }

    // Get the current product price
    const product = getProductByPlan(selectedPlan);
    if (!product) {
      setCouponError("Please select a plan first");
      return;
    }

    // Calculate the amount to check (with member price if applicable)
    const currentPrice =
      memberPrice && selectedPlan === "monthly"
        ? parseFloat(memberPrice)
        : parseFloat(product.price);

    setCheckingCoupon(true);
    setCouponError("");

    try {
      const response = await axios.post(
        "https://panel.ravinimavat.com/mysimplemed/api/check_coupons",
        {
          amount: currentPrice.toString(),
          promo_codes: couponCode.trim(),
        }
      );

      console.log("Coupon Response:", response.data);

      if (response.data.status === 1) {
        setAppliedCoupon(response.data);
        toast({
          title: "Coupon Applied!",
          description:
            response.data.message || "Coupon code applied successfully",
        });
      } else {
        setCouponError(response.data.message || "Invalid coupon code");
        setAppliedCoupon(null);
      }
    } catch (error) {
      console.error("Error checking coupon:", error);
      setCouponError("Failed to verify coupon code. Please try again.");
      setAppliedCoupon(null);
    } finally {
      setCheckingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCouponCode("");
    setAppliedCoupon(null);
    setCouponError("");
    toast({
      title: "Coupon Removed",
      description: "The coupon code has been removed.",
    });
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;

    const product = getProductByPlan(selectedPlan);
    if (!product) return 0;

    const currentPrice =
      memberPrice && selectedPlan === "monthly"
        ? parseFloat(memberPrice)
        : parseFloat(product.price);

    // Check if it's percentage discount
    if (
      appliedCoupon.discount_percent &&
      parseFloat(appliedCoupon.discount_percent) > 0
    ) {
      return (currentPrice * parseFloat(appliedCoupon.discount_percent)) / 100;
    }

    // Check if it's fixed amount discount
    if (
      appliedCoupon.discount_amount &&
      parseFloat(appliedCoupon.discount_amount) > 0
    ) {
      return parseFloat(appliedCoupon.discount_amount);
    }

    return 0;
  };

  const getFinalPrice = () => {
    const product = getProductByPlan(selectedPlan);
    if (!product) return 0;

    const currentPrice =
      memberPrice && selectedPlan === "monthly"
        ? parseFloat(memberPrice)
        : parseFloat(product.price);

    const discount = calculateDiscount();
    return Math.max(0, currentPrice - discount);
  };

  // Helper function to get product price by plan type
  const getProductByPlan = (planType: string) => {
    if (!medicationProducts || medicationProducts.length === 0) {
      return null;
    }

    // Find product based on plan type
    const product = medicationProducts.find((p) => {
      const productName = p.product_name.toLowerCase();
      const sku = p.sku.toLowerCase();

      switch (planType) {
        case "monthly":
          // Monthly products typically have CR1 in SKU and don't mention months in the name
          return (
            (sku.includes("cr1") && !productName.includes("1 month")) ||
            (sku.includes("-cr1") && !productName.includes("1-"))
          );

        case "3-month":
          // 3 month products
          return productName.includes("3 month") || sku.includes("3-");

        case "6-month":
          // 6 month products
          return (
            productName.includes("6 month") ||
            sku.includes("6m") ||
            sku.includes("-6")
          );

        case "12-month":
          // 12 month products
          return (
            productName.includes("12 month") ||
            sku.includes("12m") ||
            sku.includes("-12")
          );

        default:
          return false;
      }
    });

    return product || null;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Phone validation
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Card validation
    if (!cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (cardNumber.replace(/\s/g, "").length < 13) {
      newErrors.cardNumber = "Please enter a valid card number";
    }

    if (!expiry.trim()) {
      newErrors.expiry = "Expiry date is required";
    } else if (expiry.length < 5) {
      newErrors.expiry = "Please enter a valid expiry date (MM/YY)";
    }

    if (!cvc.trim()) {
      newErrors.cvc = "CVV is required";
    } else if (cvc.length < 3) {
      newErrors.cvc = "CVV must be at least 3 digits";
    }

    // Shipping address validation
    if (!addressLine1.trim()) {
      newErrors.addressLine1 = "Street address is required";
    }

    if (!city.trim()) {
      newErrors.city = "City is required";
    }

    if (!state) {
      newErrors.state = "State is required";
    }

    if (!zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (zipCode.length !== 5) {
      newErrors.zipCode = "ZIP code must be 5 digits";
    }

    // Billing address validation (if different billing address is selected)
    if (differentBilling) {
      if (!billingAddressLine1.trim()) {
        newErrors.billingAddressLine1 = "Billing street address is required";
      }

      if (!billingCity.trim()) {
        newErrors.billingCity = "Billing city is required";
      }

      if (!billingState) {
        newErrors.billingState = "Billing state is required";
      }

      if (!billingZipCode.trim()) {
        newErrors.billingZipCode = "Billing ZIP code is required";
      } else if (billingZipCode.length !== 5) {
        newErrors.billingZipCode = "Billing ZIP code must be 5 digits";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    // Validate form
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    // Show savings modal if monthly plan is selected
    if (selectedPlan === "monthly") {
      setModalSelectedPlan(null);
      setShowSavingsModal(true);
      return;
    }

    // If not monthly, proceed with order creation
    await createOrder(selectedPlan);
  };

  const createOrder = async (planType: string) => {
    setIsSubmitting(true);

    try {
      // Get the selected product
      const product = getProductByPlan(planType);

      if (!product) {
        throw new Error("Please select a product first");
      }

      // Detect card type from card number
      const cardNo = cardNumber.replace(/\s/g, "");
      let cardType = "visa"; // default
      if (cardNo.startsWith("4")) {
        cardType = "visa";
      } else if (cardNo.startsWith("5")) {
        cardType = "mastercard";
      } else if (cardNo.startsWith("3")) {
        cardType = "amex";
      }

      // Split expiry into month and year
      const [exMonth, exYear] = expiry.split("/");

      // Calculate the final price (with member price, then apply coupon discount)
      let basePrice =
        memberPrice && planType === "monthly"
          ? parseFloat(memberPrice)
          : parseFloat(product.price);

      // Apply coupon discount if applicable
      const discount = calculateDiscount();
      const finalPrice = Math.max(0, basePrice - discount);

      // Prepare order data
      const orderData: any = {
        billingSameAsShipping: differentBilling ? "NO" : "YES",
        email: email,
        first_name: firstName,
        last_name: lastName,
        phone: phone.replace(/\D/g, ""),
        address: addressLine1,
        city_name: city,
        state_name: state,
        zip_code: zipCode,
        card_type: cardType,
        card_no: cardNo,
        ex_month: exMonth,
        ex_year: exYear,
        cvv_no: cvc,
        card_holder_name: cardHolderName || `${firstName} ${lastName}`,
        start_url: window.location.origin + "/?id=" + product.product_id,
        contact_details_id: "undefined",
        promo_codes: appliedCoupon ? couponCode.trim() : null,
        campaign_id: null,
        product_id: [product.product_id],
        "product_price[]": [finalPrice],
        "original_price[]": [parseFloat(product.price)],
        "gateway_id[]": [1],
        "billing_model_id[]": [3],
        "promoCodes[]": [appliedCoupon ? appliedCoupon.data.id : 0],
      };

      // Add address2 if provided
      if (addressLine2) {
        orderData.address2 = addressLine2;
      }

      // Add billing address only if different from shipping
      if (differentBilling) {
        orderData.billing_address = billingAddressLine1;
        if (billingAddressLine2) {
          orderData.billing_address2 = billingAddressLine2;
        }
        orderData.billing_city_name = billingCity;
        orderData.billing_state_name = billingState;
        orderData.billing_zip_code = billingZipCode;
      }

      console.log("Order Data:", orderData);

      // Call API
      const response = await axios.post(
        "https://panel.ravinimavat.com/mysimplemed/api/createOrder_test",
        orderData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Order Response:", response.data);

      // Handle new API response format: [{"status":1,"message":"Success","order_id":"122072"}]
      // Get the response data (handle both array and object format)
      const responseData = Array.isArray(response.data) 
        ? response.data[0] 
        : response.data;

      if (
        responseData &&
        responseData.status === 1
      ) {
        const orderId = responseData.order_id;

        // Success - navigate to thank you page
        toast({
          title: "Payment Successful!",
          description: responseData.message || "Your order has been confirmed.",
        });

        // Close modal if open
        setShowSavingsModal(false);

        navigate("/thank-you", { state: { email, orderId } });
      } else {
        throw new Error(
          responseData?.message || "Payment processing failed"
        );
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Failed",
        description:
          error instanceof Error
            ? error.message
            : "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const proceedWithMonthly = async () => {
    // Close modal and proceed with monthly plan order
    setShowSavingsModal(false);
    await createOrder("monthly");
  };

  const proceedWithSelectedPlan = async () => {
    if (!modalSelectedPlan) {
      toast({
        title: "Error",
        description: "Please select a plan first",
        variant: "destructive",
      });
      return;
    }

    const finalPlan = modalSelectedPlan;

    // Get the product for the selected plan
    const product = getProductByPlan(finalPlan);
    if (product) {
      setSelectedProductId(product.product_id);
      setSelectedPlan(finalPlan);
      console.log("Selected Product ID:", product.product_id);
      console.log("Selected Plan:", finalPlan);
      console.log("Product Details:", product);
    }

    // Close modal and create order with selected plan
    setShowSavingsModal(false);
    await createOrder(finalPlan);
  };

  const getPlanDetails = (plan: string) => {
    switch (plan) {
      case "3-month":
        return {
          price: "$299.97",
          perMonth: "$100/month",
          savings: "$150",
          discount: "33% OFF",
          regular: "$449.91",
        };
      case "6-month":
        return {
          price: "$549.97",
          perMonth: "$91.67/month",
          savings: "$350",
          discount: "39% OFF",
          regular: "$899.82",
        };
      case "12-month":
        return {
          price: "$999.97",
          perMonth: "$83.33/month",
          savings: "$800",
          discount: "44% OFF",
          regular: "$1,799.64",
        };
      default:
        return null;
    }
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(" ") : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  // Handle plan selection and set product_id
  const handlePlanSelection = (planType: string) => {
    setSelectedPlan(planType);
    const product = getProductByPlan(planType);
    if (product) {
      setSelectedProductId(product.product_id);
      console.log("Selected Plan:", planType);
      console.log("Selected Product ID:", product.product_id);
      console.log("Product Details:", product);
    }

    // Reset member price if switching away from monthly or if email is entered, re-check
    if (planType !== "monthly") {
      setMemberPrice(null);
    } else if (email.trim() && validateEmail(email)) {
      // Re-check member price for monthly plan when switching back to it
      setTimeout(() => {
        checkMemberPrice(email);
      }, 100);
    }

    // Reset coupon when plan changes (need to re-validate for new amount)
    if (appliedCoupon) {
      setAppliedCoupon(null);
      setCouponCode("");
      setCouponError("");
      toast({
        title: "Coupon Removed",
        description: "Please re-apply your coupon for the new plan.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white py-4 md:py-6 px-0 md:px-3 lg:px-4">
      <div className="container mx-auto max-w-7xl px-0 md:px-4">
        {/* Logo */}
        <div className="flex justify-center mb-6 md:mb-12 px-4 md:px-0">
          <img src={arsynlLogo} alt="arsynl" className="h-8 md:h-10" />
        </div>

        <div className="grid lg:grid-cols-[1fr,1.1fr] gap-4 md:gap-6 items-start px-4 md:px-0">
          {/* Left Column - Payment Form */}
          <div className="order-2 lg:order-1 lg:border-r lg:border-primary/30 lg:pr-6">
            <Card className="p-4 md:p-6 shadow-lg border-2 md:border-2 border-y-2 border-x-0 md:border-x-2 border-primary/30 backdrop-blur-sm bg-secondary/50 rounded-none md:rounded-xl">
              {/* Header */}
              <div className="mb-6 pb-4 border-b border-primary/30">
                <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
                  Payment Details
                </h1>
                <p className="text-sm md:text-base text-gray-700">
                  Secure checkout • SSL encrypted
                </p>
              </div>

              {/* Contact Information Section */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">
                    Contact Information
                  </h3>

                  <div className="space-y-4">
                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="firstName"
                          className="text-lg font-medium mb-2 block"
                        >
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            if (errors.firstName) {
                              setErrors((prev) => ({ ...prev, firstName: "" }));
                            }
                          }}
                          className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                            errors.firstName ? "border-red-500" : ""
                          }`}
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.firstName}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="lastName"
                          className="text-lg font-medium mb-2 block"
                        >
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            if (errors.lastName) {
                              setErrors((prev) => ({ ...prev, lastName: "" }));
                            }
                          }}
                          className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                            errors.lastName ? "border-red-500" : ""
                          }`}
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-lg font-medium mb-2 block"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 555-5555"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: "" }));
                          }
                        }}
                        className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                          errors.phone ? "border-red-500" : ""
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label
                        htmlFor="email"
                        className="text-lg font-medium mb-2 block"
                      >
                        Email Address{" "}
                        {!selectedProductId && (
                          <span className="text-xs text-muted-foreground">
                            (Select a plan first)
                          </span>
                        )}
                      </Label>
                      <div className="relative">
                        <Input
                          id="email"
                          type="email"
                          placeholder={
                            selectedProductId
                              ? "your@email.com"
                              : "Select a plan first"
                          }
                          value={email}
                          disabled={!selectedProductId}
                          onChange={(e) => {
                            const newEmail = e.target.value;
                            setEmail(newEmail);

                            // Real-time validation
                            if (newEmail.trim()) {
                              const isValid = validateEmail(newEmail);
                              setIsEmailValid(isValid);

                              if (isValid && errors.email) {
                                setErrors((prev) => ({ ...prev, email: "" }));
                              }
                            } else {
                              setIsEmailValid(false);
                            }

                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: "" }));
                            }

                            // Reset member price when email changes
                            if (memberPrice) {
                              setMemberPrice(null);
                            }
                          }}
                          onBlur={() => {
                            // Validate on blur as well
                            if (email.trim() && !validateEmail(email)) {
                              setErrors((prev) => ({
                                ...prev,
                                email: "Please enter a valid email address",
                              }));
                            }

                            // Check member price for monthly plans
                            if (
                              email.trim() &&
                              validateEmail(email) &&
                              selectedProductId
                            ) {
                              checkMemberPrice(email);
                            }
                          }}
                          className={`h-14 text-lg pr-12 focus:ring-2 focus:ring-primary/20 ${
                            errors.email
                              ? "border-red-500"
                              : email.trim() && isEmailValid
                              ? "border-green-500"
                              : ""
                          } ${
                            !selectedProductId
                              ? "cursor-not-allowed opacity-60"
                              : ""
                          }`}
                        />
                        {/* Validation Icon */}
                        {email.trim() && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2">
                            {isEmailValid ? (
                              <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                                <Check className="w-4 h-4 text-gray-900 stroke-[3]" />
                              </div>
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
                                <X className="w-4 h-4 text-gray-900 stroke-[3]" />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email}
                        </p>
                      )}
                      {email.trim() &&
                        isEmailValid &&
                        !errors.email &&
                        !checkingMemberPrice &&
                        !memberPrice && (
                          <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                            <Check className="w-4 h-4" />
                            Email is valid
                          </p>
                        )}
                      {checkingMemberPrice && (
                        <p className="text-blue-600 text-sm mt-1 flex items-center gap-1">
                          <svg
                            className="animate-spin h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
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
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Checking member price...
                        </p>
                      )}
                      {/* {memberPrice && selectedPlan === "monthly" && (
                        <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm font-semibold text-green-800 flex items-center gap-1">
                            <Check className="w-4 h-4" />
                            Member Price Available!
                          </p>
                          <p className="text-lg font-bold text-green-700 mt-1">
                            Your Price: ${memberPrice}
                          </p>
                          <p className="text-xs text-green-600 mt-1">
                            Special member pricing applied for first month
                          </p>
                        </div>
                      )} */}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">
                    Card Information
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label
                        htmlFor="cardHolderName"
                        className="text-lg font-medium mb-2 block"
                      >
                        Cardholder Name
                      </Label>
                      <Input
                        id="cardHolderName"
                        placeholder="John Doe"
                        value={cardHolderName}
                        onChange={(e) => setCardHolderName(e.target.value)}
                        className="h-14 text-lg focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="cardNumber"
                        className="text-lg font-medium mb-2 block"
                      >
                        Card Number
                      </Label>
                      <div className="relative">
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(formatCardNumber(e.target.value));
                            if (errors.cardNumber) {
                              setErrors((prev) => ({
                                ...prev,
                                cardNumber: "",
                              }));
                            }
                          }}
                          maxLength={19}
                          className={`h-14 text-lg pl-12 focus:ring-2 focus:ring-primary/20 ${
                            errors.cardNumber ? "border-red-500" : ""
                          }`}
                        />
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      </div>
                      {errors.cardNumber && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="expiry"
                          className="text-lg font-medium mb-2 block"
                        >
                          Expiry
                        </Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(e) => {
                            setExpiry(formatExpiry(e.target.value));
                            if (errors.expiry) {
                              setErrors((prev) => ({ ...prev, expiry: "" }));
                            }
                          }}
                          maxLength={5}
                          className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                            errors.expiry ? "border-red-500" : ""
                          }`}
                        />
                        {errors.expiry && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.expiry}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="cvc"
                          className="text-lg font-medium mb-2 block"
                        >
                          CVV
                        </Label>
                        <Input
                          id="cvc"
                          placeholder="123"
                          value={cvc}
                          onChange={(e) => {
                            setCvc(e.target.value.replace(/\D/g, ""));
                            if (errors.cvc) {
                              setErrors((prev) => ({ ...prev, cvc: "" }));
                            }
                          }}
                          maxLength={4}
                          className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                            errors.cvc ? "border-red-500" : ""
                          }`}
                        />
                        {errors.cvc && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.cvc}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="pt-2 space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Shipping Address
                  </h3>
                  <div>
                    <Label
                      htmlFor="addressLine1"
                      className="text-lg font-medium mb-2 block"
                    >
                      Street Address
                    </Label>
                    <Input
                      id="addressLine1"
                      placeholder="123 Main Street"
                      value={addressLine1}
                      onChange={(e) => {
                        setAddressLine1(e.target.value);
                        if (errors.addressLine1) {
                          setErrors((prev) => ({ ...prev, addressLine1: "" }));
                        }
                      }}
                      className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                        errors.addressLine1 ? "border-red-500" : ""
                      }`}
                    />
                    {errors.addressLine1 && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.addressLine1}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="addressLine2"
                      className="text-lg font-medium mb-2 block"
                    >
                      Apartment, Suite, etc. (Optional)
                    </Label>
                    <Input
                      id="addressLine2"
                      placeholder="Apt 4B"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      className="h-14 text-lg focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="city"
                        className="text-lg font-medium mb-2 block"
                      >
                        City
                      </Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) {
                            setErrors((prev) => ({ ...prev, city: "" }));
                          }
                        }}
                        className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                          errors.city ? "border-red-500" : ""
                        }`}
                      />
                      {errors.city && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.city}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label
                        htmlFor="state"
                        className="text-lg font-medium mb-2 block"
                      >
                        State
                      </Label>
                      <Select
                        value={state}
                        onValueChange={(value) => {
                          setState(value);
                          if (errors.state) {
                            setErrors((prev) => ({ ...prev, state: "" }));
                          }
                        }}
                      >
                        <SelectTrigger
                          className={`h-14 text-lg ${
                            errors.state ? "border-red-500" : ""
                          }`}
                        >
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                          {statesList.map((usState) => (
                            <SelectItem
                              key={usState.state_code}
                              value={usState.state_code}
                              className="text-lg py-2"
                            >
                              {usState.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.state && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.state}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="zipCode"
                      className="text-lg font-medium mb-2 block"
                    >
                      ZIP Code
                    </Label>
                    <Input
                      id="zipCode"
                      placeholder="10001"
                      value={zipCode}
                      onChange={(e) => {
                        setZipCode(e.target.value.replace(/\D/g, ""));
                        if (errors.zipCode) {
                          setErrors((prev) => ({ ...prev, zipCode: "" }));
                        }
                      }}
                      maxLength={5}
                      className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                        errors.zipCode ? "border-red-500" : ""
                      }`}
                    />
                    {errors.zipCode && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.zipCode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Different Billing Address Checkbox */}
                <div className="pt-2 flex items-center space-x-3">
                  <Checkbox
                    id="differentBilling"
                    checked={differentBilling}
                    onCheckedChange={(checked) =>
                      setDifferentBilling(checked as boolean)
                    }
                    className="h-5 w-5"
                  />
                  <Label
                    htmlFor="differentBilling"
                    className="text-lg font-medium cursor-pointer"
                  >
                    Use different billing address
                  </Label>
                </div>

                {/* Billing Address (conditional) */}
                {differentBilling && (
                  <div className="pt-2 space-y-4">
                    <h3 className="text-xl font-semibold pt-2 text-gray-900">
                      Billing Address
                    </h3>

                    <div>
                      <Label
                        htmlFor="billingAddressLine1"
                        className="text-lg font-medium mb-2 block"
                      >
                        Street Address
                      </Label>
                      <Input
                        id="billingAddressLine1"
                        placeholder="123 Main Street"
                        value={billingAddressLine1}
                        onChange={(e) => {
                          setBillingAddressLine1(e.target.value);
                          if (errors.billingAddressLine1) {
                            setErrors((prev) => ({
                              ...prev,
                              billingAddressLine1: "",
                            }));
                          }
                        }}
                        className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                          errors.billingAddressLine1 ? "border-red-500" : ""
                        }`}
                      />
                      {errors.billingAddressLine1 && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.billingAddressLine1}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="billingAddressLine2"
                        className="text-lg font-medium mb-2 block"
                      >
                        Apartment, Suite, etc. (Optional)
                      </Label>
                      <Input
                        id="billingAddressLine2"
                        placeholder="Apt 4B"
                        value={billingAddressLine2}
                        onChange={(e) => setBillingAddressLine2(e.target.value)}
                        className="h-14 text-lg focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="billingCity"
                          className="text-lg font-medium mb-2 block"
                        >
                          City
                        </Label>
                        <Input
                          id="billingCity"
                          placeholder="New York"
                          value={billingCity}
                          onChange={(e) => {
                            setBillingCity(e.target.value);
                            if (errors.billingCity) {
                              setErrors((prev) => ({
                                ...prev,
                                billingCity: "",
                              }));
                            }
                          }}
                          className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                            errors.billingCity ? "border-red-500" : ""
                          }`}
                        />
                        {errors.billingCity && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.billingCity}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="billingState"
                          className="text-lg font-medium mb-2 block"
                        >
                          State
                        </Label>
                        <Select
                          value={billingState}
                          onValueChange={(value) => {
                            setBillingState(value);
                            if (errors.billingState) {
                              setErrors((prev) => ({
                                ...prev,
                                billingState: "",
                              }));
                            }
                          }}
                        >
                          <SelectTrigger
                            className={`h-14 text-lg ${
                              errors.billingState ? "border-red-500" : ""
                            }`}
                          >
                            <SelectValue placeholder="State" />
                          </SelectTrigger>
                          <SelectContent className="max-h-[300px]">
                            {statesList.map((usState) => (
                              <SelectItem
                                key={usState.state_code}
                                value={usState.state_code}
                                className="text-lg py-2"
                              >
                                {usState.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.billingState && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.billingState}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="billingZipCode"
                        className="text-lg font-medium mb-2 block"
                      >
                        ZIP Code
                      </Label>
                      <Input
                        id="billingZipCode"
                        placeholder="10001"
                        value={billingZipCode}
                        onChange={(e) => {
                          setBillingZipCode(e.target.value.replace(/\D/g, ""));
                          if (errors.billingZipCode) {
                            setErrors((prev) => ({
                              ...prev,
                              billingZipCode: "",
                            }));
                          }
                        }}
                        maxLength={5}
                        className={`h-14 text-lg focus:ring-2 focus:ring-primary/20 ${
                          errors.billingZipCode ? "border-red-500" : ""
                        }`}
                      />
                      {errors.billingZipCode && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.billingZipCode}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                    variant="hero"
                    size="lg"
                    className="w-full py-6 text-lg font-bold shadow-lg md:hover:shadow-xl transition-shadow active:scale-[0.98]"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Processing..."
                      : "Complete Secure Checkout"}
                  </Button>
                </div>

                {/* Security Badge */}
                <div className="flex items-center justify-center gap-2 text-xs text-gray-400 pt-2 md:pt-3">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">
                    Secured by 256-bit SSL encryption
                  </span>
                </div>

                {/* Terms */}
                <p className="text-[10px] md:text-xs text-gray-400 text-center leading-relaxed pt-2 opacity-80 px-2">
                  By completing checkout, you agree to our terms and authorize
                  recurring payments according to your selected plan.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Column - Plan Selection */}
          <div className="order-1 lg:order-2">
            <div className="mb-4 text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
                Choose Your Plan
              </h2>
              <p className="text-sm md:text-base text-gray-700">
                Select the plan that works best for you
              </p>

              {/* Selected Product Info */}
              {/* {selectedProductId && (
                <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-semibold text-green-800">
                    ✓ Selected Product ID: {selectedProductId}
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Plan: {selectedPlan}
                  </p>
                </div>
              )} */}
            </div>

            <div className="space-y-3">
              {/* 3 Month + Monthly Plan - Side by Side at Top */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Card
                  className={`p-4 md:p-5 border-2 rounded-xl cursor-pointer transition-colors duration-200 ${
                    selectedPlan === "monthly"
                      ? "border-primary bg-primary text-primary-foreground shadow-xl ring-2 ring-primary/30"
                      : "border-border md:hover:border-primary/50 md:hover:shadow-lg bg-card"
                  }`}
                  onClick={() => handlePlanSelection("monthly")}
                >
                  <div className="text-center space-y-1.5 md:space-y-2">
                    <h3 className="text-base md:text-lg font-bold">
                      Monthly Plan
                    </h3>
                    {loadingProducts ? (
                      <p className="text-xl md:text-2xl font-bold">
                        Loading...
                      </p>
                    ) : (
                      <>
                        {(() => {
                          const product = getProductByPlan("monthly");
                          return product ? (
                            <>
                              {memberPrice == product.price ? (
                                <>
                                  {product.price !== 149.97 ||
                                    (product.price !== 249.97 && (
                                      <p className="text-xl md:text-2xl font-bold line-through opacity-60">
                                        ${product.price}
                                      </p>
                                    ))}
                                  <p className="text-2xl md:text-3xl font-bold text-green-600">
                                    ${memberPrice}
                                    <span className="text-sm opacity-90">
                                      {" "}
                                      / month
                                    </span>
                                  </p>
                                  <p className="text-xs font-semibold text-green-600">
                                    🎉 Member Price Applied!
                                  </p>
                                  <p className="text-xs opacity-90">
                                    {product.product_name}
                                  </p>
                                </>
                              ) : (
                                <>
                                  <p className="text-xl md:text-2xl font-bold">
                                    $
                                    {!memberPrice ? product.price : memberPrice}
                                    <span className="text-sm opacity-90">
                                      {" "}
                                      / month
                                    </span>
                                  </p>
                                  <p className="text-xs opacity-90">
                                    {product.product_name}
                                  </p>
                                  <div className="bg-white/60 rounded-lg p-3 mt-2 text-left border border-gray-300">
                                    <p className="text-xs text-gray-700 mb-1">
                                      First month: $
                                      {medicationData.medicationType ==
                                      "semaglutide"
                                        ? "149.97"
                                        : "249.97"}
                                    </p>
                                    <p className="text-xs text-gray-700 mb-1">
                                      Thereafter: $
                                      {medicationData.medicationType ==
                                      "semaglutide"
                                        ? "249.97"
                                        : "349.97"}
                                      /month
                                    </p>
                                    <p className="text-xs text-yellow-400 font-semibold">
                                      Industry Low Pricing
                                    </p>
                                  </div>
                                </>
                              )}
                            </>
                          ) : (
                            <>
                              <p className="text-xl md:text-2xl font-bold">
                                $149.97{" "}
                                <span className="text-sm opacity-90">
                                  / month
                                </span>
                              </p>
                              <div
                                className={`rounded-lg p-3 mt-2 text-left ${
                                  selectedPlan === "monthly"
                                    ? "bg-white/60 border border-gray-300"
                                    : "bg-white/60 border border-gray-300"
                                }`}
                              >
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "monthly"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  First month: $
                                  {medicationData.medicationType ==
                                  "semaglutide"
                                    ? "149.97"
                                    : "249.97"}
                                </p>
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "monthly"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  Thereafter: $
                                  {medicationData.medicationType ==
                                  "semaglutide"
                                    ? "249.97"
                                    : "349.97"}
                                  /month
                                </p>
                                <p
                                  className={`text-xs font-semibold ${
                                    selectedPlan === "monthly"
                                      ? "text-yellow-400"
                                      : "text-yellow-400"
                                  }`}
                                >
                                  Industry Low Pricing
                                </p>
                              </div>
                            </>
                          );
                        })()}
                      </>
                    )}
                  </div>
                </Card>

                <Card
                  className={`p-4 md:p-5 border-2 rounded-xl cursor-pointer transition-colors duration-200 ${
                    selectedPlan === "3-month"
                      ? "border-primary bg-primary text-primary-foreground shadow-xl ring-2 ring-primary/30"
                      : "border-border md:hover:border-primary/50 md:hover:shadow-lg bg-card"
                  }`}
                  onClick={() => handlePlanSelection("3-month")}
                >
                  <div className="text-center space-y-1.5 md:space-y-2">
                    <h3 className="text-base md:text-lg font-bold">3 Months</h3>
                    {loadingProducts ? (
                      <p className="text-xl md:text-2xl font-bold">
                        Loading...
                      </p>
                    ) : (
                      <>
                        {(() => {
                          const product = getProductByPlan("3-month");
                          return product ? (
                            <>
                              <p className="text-xl md:text-2xl font-bold">
                                ${(parseFloat(product.price) / 3).toFixed(2)} a
                                Month
                              </p>
                              <div
                                className={`rounded-lg p-3 mt-2 text-left ${
                                  selectedPlan === "3-month"
                                    ? "bg-white/60 border border-gray-300"
                                    : "bg-white/60 border border-gray-300"
                                }`}
                              >
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "3-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  ${product.price} Total 3 Months
                                </p>
                                <p
                                  className={`text-xs font-semibold ${
                                    selectedPlan === "3-month"
                                      ? "text-white-400"
                                      : "text-white-400"
                                  }`}
                                >
                                  $200 Total Savings
                                </p>
                              </div>
                            </>
                          ) : (
                            <>
                              <p className="text-xl md:text-2xl font-bold">
                                $149.99
                                <span className="text-base"> a Month</span>
                              </p>
                              <div
                                className={`rounded-lg p-3 mt-2 text-left ${
                                  selectedPlan === "3-month"
                                    ? "bg-white/60 border border-gray-300"
                                    : "bg-white/60 border border-gray-300"
                                }`}
                              >
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "3-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  $449.97 Total 3 Months
                                </p>
                                <p
                                  className={`text-xs font-semibold ${
                                    selectedPlan === "3-month"
                                      ? "text-white-400"
                                      : "text-white-400"
                                  }`}
                                >
                                  $200 Total Savings
                                </p>
                              </div>
                            </>
                          );
                        })()}
                      </>
                    )}
                  </div>
                </Card>
              </div>

              {/* 6 Months Plan */}
              <Card
                className={`p-4 md:p-5 border-2 rounded-xl cursor-pointer transition-colors duration-200 ${
                  selectedPlan === "6-month"
                    ? "border-primary bg-primary text-primary-foreground shadow-xl ring-2 ring-primary/30"
                    : "border-border md:hover:border-primary/50 md:hover:shadow-lg bg-card"
                }`}
                onClick={() => handlePlanSelection("6-month")}
              >
                <div className="text-center space-y-1.5 md:space-y-2">
                  <h3 className="text-base md:text-lg lg:text-xl font-bold">
                    6 Month Plan
                  </h3>
                  {loadingProducts ? (
                    <p className="text-xl md:text-2xl font-bold">Loading...</p>
                  ) : (
                    <>
                      {(() => {
                        const product = getProductByPlan("6-month");
                        return product ? (
                          <>
                            <p className="text-xl md:text-2xl font-bold">
                              ${(parseFloat(product.price) / 6).toFixed(2)} a
                              Month
                            </p>
                            <div
                              className={`rounded-lg p-3 mt-2 text-left ${
                                selectedPlan === "6-month"
                                  ? "bg-white/60 border border-gray-300"
                                  : "bg-white/60 border border-gray-300"
                              }`}
                            >
                              <p
                                className={`text-xs mb-1 ${
                                  selectedPlan === "6-month"
                                    ? "text-gray-900"
                                    : "text-gray-900"
                                }`}
                              >
                                ${product.price} Total 6 Months
                              </p>
                              <p
                                className={`text-xs font-semibold mb-1 ${
                                  selectedPlan === "6-month"
                                    ? "text-white-400"
                                    : "text-white-400"
                                }`}
                              >
                                $590 Total Savings
                              </p>
                              <p
                                className={`text-xs ${
                                  selectedPlan === "6-month"
                                    ? "text-gray-900"
                                    : "text-gray-900"
                                }`}
                              >
                                3 month Supply today & 3 more in 90 Days
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="text-xl md:text-2xl font-bold">
                              $134.99<span className="text-base"> a Month</span>
                            </p>
                            <div
                              className={`rounded-lg p-3 mt-2 text-left ${
                                selectedPlan === "6-month"
                                  ? "bg-white/60 border border-gray-300"
                                  : "bg-white/60 border border-gray-300"
                              }`}
                            >
                              <p
                                className={`text-xs mb-1 ${
                                  selectedPlan === "6-month"
                                    ? "text-gray-900"
                                    : "text-gray-900"
                                }`}
                              >
                                $809.95 Total 6 Months
                              </p>
                              <p
                                className={`text-xs font-semibold mb-1 ${
                                  selectedPlan === "6-month"
                                    ? "text-white-400"
                                    : "text-white-400"
                                }`}
                              >
                                $590 Total Savings
                              </p>
                              <p
                                className={`text-xs ${
                                  selectedPlan === "6-month"
                                    ? "text-gray-900"
                                    : "text-gray-900"
                                }`}
                              >
                                3 month Supply today & 3 more in 90 Days
                              </p>
                            </div>
                          </>
                        );
                      })()}
                    </>
                  )}
                </div>
              </Card>

              {/* 12 Months Plan - Best Value */}
              <div className="relative">
                <div className="absolute -top-2 md:-top-2.5 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-1 px-4 md:px-5 rounded-full font-bold text-[10px] md:text-xs shadow-lg whitespace-nowrap">
                    ⭐ RECOMMENDED
                  </div>
                </div>
                <Card
                  className={`pt-5 md:pt-6 pb-4 md:pb-5 px-4 md:px-5 cursor-pointer transition-colors duration-200 rounded-xl ${
                    selectedPlan === "12-month"
                      ? "border-[3px] border-primary bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground shadow-2xl ring-4 ring-primary/20"
                      : "border-2 border-border bg-card md:hover:border-primary/50 md:hover:shadow-xl"
                  }`}
                  onClick={() => handlePlanSelection("12-month")}
                >
                  <div className="text-center space-y-2 pt-1">
                    <h3
                      className={`text-lg md:text-xl lg:text-2xl font-bold ${
                        selectedPlan === "12-month" ? "" : "text-foreground"
                      }`}
                    >
                      12 Month Plan
                    </h3>
                    {loadingProducts ? (
                      <p className="text-2xl md:text-3xl font-bold">
                        Loading...
                      </p>
                    ) : (
                      <>
                        {(() => {
                          const product = getProductByPlan("12-month");
                          return product ? (
                            <>
                              <div className="py-1.5 md:py-2">
                                <p
                                  className={`text-2xl md:text-3xl font-bold ${
                                    selectedPlan === "12-month"
                                      ? ""
                                      : "text-foreground"
                                  }`}
                                >
                                  ${(parseFloat(product.price) / 12).toFixed(2)}{" "}
                                  a Month
                                </p>
                              </div>
                              <div
                                className={`rounded-lg p-3 mt-2 text-left ${
                                  selectedPlan === "12-month"
                                    ? "bg-white/60 border border-gray-300"
                                    : "bg-white/60 border border-gray-300"
                                }`}
                              >
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "12-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  ${product.price} Total 12 Months
                                </p>
                                <p
                                  className={`text-xs font-semibold mb-1 ${
                                    selectedPlan === "12-month"
                                      ? "text-white-400"
                                      : "text-white-400"
                                  }`}
                                >
                                  $1550 Total Savings
                                </p>
                                <p
                                  className={`text-xs ${
                                    selectedPlan === "12-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  3 month supply every 90 days for a year
                                </p>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="py-1.5 md:py-2">
                                <p
                                  className={`text-2xl md:text-3xl font-bold ${
                                    selectedPlan === "12-month"
                                      ? ""
                                      : "text-foreground"
                                  }`}
                                >
                                  $112.50
                                  <span className="text-base md:text-lg">
                                    a Month
                                  </span>
                                </p>
                              </div>
                              <div
                                className={`rounded-lg p-3 mt-2 text-left ${
                                  selectedPlan === "12-month"
                                    ? "bg-white/60 border border-gray-300"
                                    : "bg-white/60 border border-gray-300"
                                }`}
                              >
                                <p
                                  className={`text-xs mb-1 ${
                                    selectedPlan === "12-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  $1,349.97 Total 12 Months
                                </p>
                                <p
                                  className={`text-xs font-semibold mb-1 ${
                                    selectedPlan === "12-month"
                                      ? "text-white-400"
                                      : "text-white-400"
                                  }`}
                                >
                                  $1550 Total Savings
                                </p>
                                <p
                                  className={`text-xs ${
                                    selectedPlan === "12-month"
                                      ? "text-gray-900"
                                      : "text-gray-900"
                                  }`}
                                >
                                  3 month supply every 90 days for a year
                                </p>
                              </div>
                            </>
                          );
                        })()}
                      </>
                    )}
                  </div>
                </Card>
              </div>

              {/* Coupon Code Section */}
              <Card className="p-4 md:p-5 bg-secondary/50 border border-primary/30 shadow-md">
                <h3 className="text-base md:text-lg font-bold mb-3 text-gray-900">
                  Have a Coupon Code?
                </h3>

                {!appliedCoupon ? (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => {
                          setCouponCode(e.target.value.toUpperCase());
                          setCouponError("");
                        }}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            checkCouponCode();
                          }
                        }}
                        disabled={checkingCoupon}
                        className="h-12 text-base flex-1"
                      />
                      <Button
                        onClick={checkCouponCode}
                        disabled={checkingCoupon || !couponCode.trim()}
                        className="h-12 px-6 font-semibold"
                        variant="hero"
                      >
                        {checkingCoupon ? "Checking..." : "Apply"}
                      </Button>
                    </div>
                    {couponError && (
                      <p className="text-red-500 text-sm">{couponError}</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span className="font-bold text-green-800 text-base">
                            Coupon Applied!
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={removeCoupon}
                          className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          Remove
                        </Button>
                      </div>
                      <p className="text-sm text-green-700 font-medium mb-1">
                        Code: <span className="font-bold">{couponCode}</span>
                      </p>
                      <p className="text-lg font-bold text-green-800">
                        {appliedCoupon.discount_percent &&
                        parseFloat(appliedCoupon.discount_percent) > 0
                          ? `${appliedCoupon.discount_percent}% OFF`
                          : `$${appliedCoupon.discount_amount} OFF`}
                      </p>
                      <p className="text-xs text-green-600 mt-1">
                        You save: ${calculateDiscount().toFixed(2)}
                      </p>
                    </div>
                  </div>
                )}
              </Card>

              {/* Order Summary */}
              {selectedPlan && (
                <Card className="p-4 md:p-5 bg-secondary/50 border border-primary/30 shadow-md">
                  <h3 className="text-base md:text-lg font-bold mb-3 text-gray-900">
                    Order Summary
                  </h3>
                  <div className="space-y-2">
                    {(() => {
                      const product = getProductByPlan(selectedPlan);
                      if (!product) return null;

                      const basePrice =
                        memberPrice && selectedPlan === "monthly"
                          ? parseFloat(memberPrice)
                          : parseFloat(product.price);
                      const discount = calculateDiscount();
                      const finalPrice = getFinalPrice();

                      return (
                        <>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-900">Subtotal:</span>
                            <span className="font-semibold text-gray-900">
                              ${basePrice.toFixed(2)}
                            </span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-white-400">Discount:</span>
                              <span className="font-semibold text-white-400">
                                -${discount.toFixed(2)}
                              </span>
                            </div>
                          )}
                          <div className="border-t border-primary/30 pt-2 mt-2">
                            <div className="flex justify-between items-center">
                              <span className="text-lg font-bold text-gray-900">
                                Total:
                              </span>
                              <span className="text-xl font-bold text-primary">
                                ${finalPrice.toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </Card>
              )}

              {/* What's Included */}
              <Card className="p-4 md:p-5 bg-secondary/50 border border-primary/30 shadow-md">
                <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-center text-gray-900">
                  Everything Included
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 pb-3 border-b border-primary/20">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">💉</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-700">
                        {selectedPlan === "monthly" &&
                          "1-month supply delivered"}
                        {selectedPlan === "3-month" &&
                          "3-month supply delivered"}
                        {selectedPlan === "6-month" &&
                          "6-month supply delivered"}
                        {selectedPlan === "12-month" &&
                          "12-month supply delivered"}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs md:text-sm">
                      <span className="text-gray-900">All Dosage Levels</span>
                      <span className="font-bold text-primary text-xs">
                        FREE
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                      <span className="text-gray-900">Arsynl Consultation</span>
                      <span className="font-bold text-primary text-xs">
                        FREE
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                      <span className="text-gray-900">24/7 Clinical Support</span>
                      <span className="font-bold text-primary text-xs">
                        FREE
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs md:text-sm">
                      <span className="text-gray-900">Express Cold Shipping</span>
                      <span className="font-bold text-primary text-xs">
                        FREE
                      </span>
                    </div>
                    {(selectedPlan === "6-month" ||
                      selectedPlan === "12-month") && (
                      <div className="flex items-center justify-between text-xs md:text-sm pt-1.5 border-t border-primary/20">
                        <span className="text-gray-900">Priority Support</span>
                        <span className="font-bold text-primary text-xs">
                          FREE
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Savings Modal */}
        <Dialog open={showSavingsModal} onOpenChange={setShowSavingsModal}>
          <DialogContent className="max-w-xl p-0 overflow-hidden border-2 border-primary/20">
            {/* Header with gradient */}
            <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground p-5 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-24 h-24 bg-white rounded-full -translate-x-12 -translate-y-12"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full translate-x-16 translate-y-16"></div>
              </div>
              <div className="relative">
                <div className="flex justify-center mb-3">
                  <div className="bg-white/60 border border-gray-300 p-3 rounded-full backdrop-blur-sm">
                    <Sparkles className="w-8 h-8" />
                  </div>
                </div>
                <DialogTitle className="text-2xl md:text-3xl font-bold mb-2">
                  Wait! Unlock Huge Savings 💰
                </DialogTitle>
                <p className="text-base md:text-lg text-primary-foreground/90">
                  Switch to a multi-month plan and save big on your weight loss
                  journey
                </p>
              </div>
            </div>

            {/* Savings Cards */}
            <div className="p-5 space-y-3 bg-gradient-to-b from-background to-secondary/30">
              {!modalSelectedPlan ? (
                <>
                  {/* 3 Month Plan */}
                  {(() => {
                    const product = getProductByPlan("3-month");
                    return product ? (
                      <Card
                        className="p-4 border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer hover:shadow-lg bg-white"
                        onClick={() => setModalSelectedPlan("3-month")}
                      >
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex-1 min-w-[160px]">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-bold text-gray-900">
                                3 Months Plan
                              </h3>
                            </div>
                            <p className="text-gray-700 text-sm font-medium">
                              ${product.price} total
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {product.product_name}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 text-green-600 font-bold text-base mb-1">
                              <TrendingDown className="w-4 h-4" />
                              Great Value
                            </div>
                          </div>
                        </div>
                      </Card>
                    ) : null;
                  })()}

                  {/* 6 Month Plan */}
                  {(() => {
                    const product = getProductByPlan("6-month");
                    return product ? (
                      <Card
                        className="p-4 border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer hover:shadow-lg bg-white"
                        onClick={() => setModalSelectedPlan("6-month")}
                      >
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex-1 min-w-[160px]">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-bold text-gray-900">
                                6 Months Plan
                              </h3>
                            </div>
                            <p className="text-gray-700 text-sm font-medium">
                              ${product.price} total
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {product.product_name}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 text-green-600 font-bold text-base mb-1">
                              <TrendingDown className="w-4 h-4" />
                              Better Value
                            </div>
                          </div>
                        </div>
                      </Card>
                    ) : null;
                  })()}

                  {/* 12 Month Plan - BEST VALUE */}
                  {(() => {
                    const product = getProductByPlan("12-month");
                    return product ? (
                      <Card
                        className="p-4 border-2 border-primary bg-gradient-to-br from-primary/5 to-primary/10 hover:border-primary transition-all cursor-pointer hover:shadow-lg relative overflow-hidden"
                        onClick={() => setModalSelectedPlan("12-month")}
                      >
                        <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-3 py-0.5 rounded-full text-xs font-bold animate-pulse">
                          BEST VALUE
                        </div>
                        <div className="flex items-center justify-between flex-wrap gap-3 mt-4">
                          <div className="flex-1 min-w-[160px]">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-bold text-gray-900">
                                12 Months Plan
                              </h3>
                            </div>
                            <p className="text-gray-700 text-sm font-medium">
                              ${product.price} total
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {product.product_name}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 text-green-600 font-bold text-base mb-1">
                              <TrendingDown className="w-4 h-4" />
                              Best Value
                            </div>
                          </div>
                        </div>
                      </Card>
                    ) : null;
                  })()}

                  {/* Continue with Monthly Button */}
                  <div className="pt-3 space-y-2">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={proceedWithMonthly}
                      disabled={isSubmitting}
                      className="w-full text-base py-5 border-2 font-semibold hover:bg-accent/50"
                    >
                      {isSubmitting
                        ? "Processing..."
                        : "No thanks, continue with monthly plan"}
                    </Button>
                    <p className="text-center text-sm text-gray-600 font-medium">
                      You'll pay $149.97/month without any savings
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Selected Plan Review */}
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold mb-1 text-gray-900">
                      Review Your Selection
                    </h3>
                    <p className="text-sm text-gray-600">
                      You've chosen a great plan with huge savings!
                    </p>
                  </div>

                  <Card className="p-5 border-2 border-green-500 bg-gradient-to-br from-green-50 to-green-100/50">
                    <div className="flex items-center justify-center mb-3">
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        {modalSelectedPlan === "12-month"
                          ? "BEST VALUE ⭐"
                          : "GREAT CHOICE ✓"}
                      </div>
                    </div>

                    <div className="text-center space-y-3">
                      <h4 className="text-2xl font-bold text-gray-900">
                        {modalSelectedPlan === "3-month" && "3 Months Plan"}
                        {modalSelectedPlan === "6-month" && "6 Months Plan"}
                        {modalSelectedPlan === "12-month" && "12 Months Plan"}
                      </h4>

                      {(() => {
                        const product = getProductByPlan(modalSelectedPlan);
                        return product ? (
                          <>
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-3xl font-bold text-green-700">
                                ${product.price}
                              </span>
                            </div>

                            <div className="bg-white rounded-lg p-4 space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-base text-gray-900 font-medium">
                                  Product:
                                </span>
                                <span className="text-sm font-bold text-right text-gray-900">
                                  {product.product_name}
                                </span>
                              </div>
                              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                                <span className="text-base font-semibold text-gray-900">
                                  Total Price:
                                </span>
                                <span className="text-2xl font-bold text-green-600">
                                  ${product.price}
                                </span>
                              </div>
                            </div>
                          </>
                        ) : null;
                      })()}
                    </div>
                  </Card>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-3">
                    <Button
                      variant="hero"
                      size="lg"
                      onClick={proceedWithSelectedPlan}
                      disabled={isSubmitting}
                      className="w-full text-lg py-5 font-bold"
                    >
                      {isSubmitting ? "Processing..." : "Proceed to Checkout"}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setModalSelectedPlan(null)}
                      disabled={isSubmitting}
                      className="w-full text-base py-4 border-2"
                    >
                      ← Choose Different Plan
                    </Button>
                  </div>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Payment;
