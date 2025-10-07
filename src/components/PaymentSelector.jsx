// PaymentSelector.jsx
import React from "react";

export default function PaymentSelector({
  data,
  paymentForm,
  setPaymentForm,
  paymentMethod,
  setPaymentMethod,
}) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-4">
      {/* Forma de pago */}
      <div>
        <label className="font-semibold">Forma de pago</label>
        <select
          className="border rounded p-2 w-full dark:bg-slate-800"
          value={paymentForm}
          onChange={(e) => setPaymentForm(Number(e.target.value))}
        >
          {data.code_form_payment.map((f) => (
            <option key={f.codigo} value={f.codigo}>
              {f.description}
            </option>
          ))}
        </select>
      </div>

      {/* Método de pago */}
      <div>
        <label className="font-semibold">Método de pago</label>
        <select
          className="border rounded p-2 w-full dark:bg-slate-800"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(Number(e.target.value))}
        >
          {data.code_payment.map((f) => (
            <option key={f.codigo} value={f.codigo}>
              {f.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
