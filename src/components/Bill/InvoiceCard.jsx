import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function InvoiceCard({ bill }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Factura</CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <b>Número:</b> {bill.number}
        </p>
        <p>
          <b>Referencia:</b> {bill.reference_code}
        </p>
        <p>
          <b>CUFE:</b> {bill.cufe}
        </p>
        <p>
          <b>Validada:</b> {bill.validated}
        </p>
        <img src={bill.qr_image} alt="QR Factura" className="h-32 mt-3" />
      </CardContent>
    </Card>
  );
}
