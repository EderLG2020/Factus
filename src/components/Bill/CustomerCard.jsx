import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function CustomerCard({ customer }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cliente</CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <b>Nombre:</b> {customer.names}
        </p>
        <p>
          <b>Identificación:</b> {customer.identification}
        </p>
        <p>
          <b>Email:</b> {customer.email}
        </p>
        <p>
          <b>Tel:</b> {customer.phone}
        </p>
        <p>
          <b>Dirección:</b> {customer.address}
        </p>
      </CardContent>
    </Card>
  );
}
