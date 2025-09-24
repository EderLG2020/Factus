import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function TotalsCard({ bill }) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Totales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <b>Subtotal</b>
            <p>{bill.gross_value}</p>
          </div>
          <div>
            <b>Impuestos</b>
            <p>{bill.tax_amount}</p>
          </div>
          <div>
            <b>Descuento</b>
            <p>{bill.discount}</p>
          </div>
          <div>
            <b>Total</b>
            <p className="text-lg font-bold">{bill.total}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
