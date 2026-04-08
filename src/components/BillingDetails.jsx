import React from 'react';

const BillingDetails = ({ data }) => {
  return (
    <div>
      <h2>Billing Details</h2>
      <p>Product Name: {data.productName}</p>
      <p>Quantity: {data.quantity}</p>
      <p>Unit Price: {data.unitPrice}</p>
      <p>Total Price: {data.total}</p>
    </div>
  );
};

export default BillingDetails;