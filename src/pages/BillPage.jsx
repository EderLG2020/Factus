import { useEffect, useState } from "react";
import { getBillByCode } from "@/api/factureApi";

export default function BillPage() {
  const [bill, setBill] = useState(null);

  /**
   * 
   * https://api-sandbox.factus.com.co/v1/bills/show-bill/SETP990000493
   * 
   * curl -X GET "https://api-sandbox.factus.com.co/v1/bills/show-bill/SETP990000493" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI5ZmQ0ODE2MC03MTFlLTQ4YmUtOGRiYS1hODczNjZhNjk5OWIiLCJqdGkiOiI2ZGIxYTVkYWIyZmY2YmNkMzVmMjk5MTUxMDcwYWI1NDM3Y2VlNzliMGIzMGUzMThlZDRiMmQ1MjNiYmU1OTY4ZTQ1OTk4M2IyZmNiZTcxYyIsImlhdCI6MTc1ODY4ODE5OC42NjYxOTUsIm5iZiI6MTc1ODY4ODE5OC42NjYxOTgsImV4cCI6MTc1ODY5MTc5OC42NTIyMzYsInN1YiI6IjMiLCJzY29wZXMiOltdfQ.nHOddfP0vOjOhc1vfqPd7jNpFkB7gZL7ftH7HGrHYG0MJckkLYVeHN_fS1wAKcxVgRLNlq8U7DHeKiCqmKweTDdaqj3PnvYrhTnbiafnFHhg_ReSVrv_vh-6AH8eT9IrvUkksHu3UQxdsW7BN5LXTJ-3AmCheGVWmFykom3XsvlxczimuhZw2ofhDq4UPP3_SqIX7SMkmvxzlARyi5pYhuR8M_uCV93gWe5C88u75S1QG2ckHo3VqGEKSNWajUJcdjQPUa6QUCbjDl0QWsk6I_uC1ImPIGlhj8SY9DTxlS_mvjdXJVYKOP-HIYHHN7n3ujkfaUJi1fRtPiidf8pJHBFuiLr_8c-18fpLJKHOlDkNDXPvmbY2TlcIkPAIvKdcuLPHcvWF9y26HM5tT9SqGW4q_kQa-VDe31pdQYX69iIm53bxf9zb2cmXsxt9H1DYMf-lHh0NDpu_MFc4Ml95CMvGXyvAlq2SNvZSISxnt9jX1PxCJ58TMPylAkm-jS6CiiEA-87GT079wLYc2aoGdRtzPvcaJNa4KNrdthGS8tYBps5UVgVqFlgMfGX_4I-F1siUB2sh0bhj6ov8v_RQLF3mzBvpQPaUs8y05F5xbq90cg17lO7FjIkPMHc5ZbMQIYt0Ki06ANtLPt4qcOp1_PsGMKD9sxgrU2kwZMM69VA
   * 
  */

  useEffect(() => {
    getBillByCode("SETP990000493")
      .then(setBill)
      .catch((err) => console.error(err));
  }, []);

  if (!bill) return <p className="text-center p-10">Cargando factura...</p>;

  return (
    <div className="p-6 grid gap-6 md:grid-cols-2">
      {/* Empresa */}
      <div className="col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <div className="flex items-center gap-4 mb-4">
          <img src={bill.company.url_logo} alt="logo" className="h-12 rounded" />
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            {bill.company.name}
          </h2>
        </div>
        <p>
          <b>NIT:</b> {bill.company.nit}-{bill.company.dv}
        </p>
        <p>
          <b>Tel:</b> {bill.company.phone} | <b>Email:</b> {bill.company.email}
        </p>
        <p>
          <b>Dirección:</b> {bill.company.direction}, {bill.company.municipality}
        </p>
      </div>

      {/* Cliente */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Cliente</h3>
        <p>
          <b>Nombre:</b> {bill.customer.names}
        </p>
        <p>
          <b>Identificación:</b> {bill.customer.identification}
        </p>
        <p>
          <b>Email:</b> {bill.customer.email}
        </p>
        <p>
          <b>Tel:</b> {bill.customer.phone}
        </p>
        <p>
          <b>Dirección:</b> {bill.customer.address}
        </p>
      </div>

      {/* Factura */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Factura</h3>
        <p>
          <b>Número:</b> {bill.bill.number}
        </p>
        <p>
          <b>Referencia:</b> {bill.bill.reference_code}
        </p>
        <p>
          <b>CUFE:</b> {bill.bill.cufe}
        </p>
        <p>
          <b>Validada:</b> {bill.bill.validated}
        </p>
        <img src={bill.bill.qr_image} alt="QR Factura" className="h-32 mt-3" />
      </div>

      {/* Totales */}
      <div className="col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Totales</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <b>Subtotal</b>
            <p>{bill.bill.gross_value}</p>
          </div>
          <div>
            <b>Impuestos</b>
            <p>{bill.bill.tax_amount}</p>
          </div>
          <div>
            <b>Descuento</b>
            <p>{bill.bill.discount}</p>
          </div>
          <div>
            <b>Total</b>
            <p className="text-lg font-bold">{bill.bill.total}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
