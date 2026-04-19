import { useState } from "react";
import API from "../api/axios";

function Insurance() {
  const [invoiceId, setInvoiceId] = useState("");
  const [claimId, setClaimId] = useState("");
  const [amount, setAmount] = useState("");

  const submitClaim = async () => {
    await API.post(`/claim/${invoiceId}`);
    alert("Claim submitted");
  };

  const approveClaim = async () => {
    await API.post(`/claim/${claimId}/approve`, {
      approvedAmount: amount,
    });

    alert("Approved");
  };

  return (
    <div>
      <h2>Insurance</h2>

      <h3>Submit Claim</h3>
      <input placeholder="Invoice ID" onChange={(e) => setInvoiceId(e.target.value)} />
      <button onClick={submitClaim}>Submit</button>

      <h3>Approve Claim</h3>
      <input placeholder="Claim ID" onChange={(e) => setClaimId(e.target.value)} />
      <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
      <button onClick={approveClaim}>Approve</button>
    </div>
  );
}

export default Insurance;