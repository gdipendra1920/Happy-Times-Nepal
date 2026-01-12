import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    // Get the "data" message from the URL address bar
    const encodedData = searchParams.get("data");
    if (encodedData) {
      // Decode the Base64 message
      const decodedString = atob(encodedData);
      const jsonResponse = JSON.parse(decodedString);
      setData(jsonResponse);
    }
  }, [searchParams]);

  if (!data) return <p className="text-center py-20">Verifying your payment...</p>;

  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold text-green-600">✅ Thank You!</h1>
      <p className="mt-4">Payment of <strong>Rs. {data.total_amount}</strong> was successful.</p>
      <p className="text-gray-500 text-sm">Transaction ID: {data.transaction_uuid}</p>
      <button 
        onClick={() => window.location.href = "/"}
        className="mt-6 bg-black text-white px-6 py-2 rounded"
      >
        Return to Shop
      </button>
    </div>
  );
};

export default PaymentSuccess;