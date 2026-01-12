import React from 'react';
import CryptoJS from "crypto-js";

const Esewabuttom = ({ amount }) => {
  const handlePayment = () => {
    const secretKey = "8g8M'vE8hS9YId-p"; 
    const productCode = "EPAYTEST";
    const transactionUuid = `ORDER-${Date.now()}`;
    
    const hashString = `total_amount=${amount},transaction_uuid=${transactionUuid},product_code=${productCode}`;
    const hash = CryptoJS.HmacSHA256(hashString, secretKey);
    const signature = CryptoJS.enc.Base64.stringify(hash);

    const formData = {
      amount: amount,
      tax_amount: "0",
      total_amount: amount,
      transaction_uuid: transactionUuid,
      product_code: productCode,
      product_service_charge: "0",
      product_delivery_charge: "0",
      success_url: "http://localhost:5173/payment-success",
      failure_url: "http://localhost:5173/payment-failure",
      signed_field_names: "total_amount,transaction_uuid,product_code",
      signature: signature,
    };

    const form = document.createElement("form");
    form.setAttribute("method", "POST");
    // This URL handles both App and Web redirects automatically
    form.setAttribute("action", "https://rc-epay.esewa.com.np/api/epay/main/v2/form");

    for (const key in formData) {
      const input = document.createElement("input");
      input.setAttribute("type", "hidden");
      input.setAttribute("name", key);
      input.setAttribute("value", formData[key]);
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();
  };

  return (
    <button 
      onClick={handlePayment}
      type="button"
      className="w-full bg-[#60bb46] text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-[#52a03c] transition-all transform active:scale-95 flex items-center justify-center gap-2"
    >
      <span className="bg-white text-[#60bb46] px-2 py-0.5 rounded text-sm font-black">eSewa</span>
      Confirm & Pay Rs. {amount}
    </button>
  );
};

export default Esewabuttom;