import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function CompanyCard({ company }) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-4">
          <img src={company.url_logo} alt="logo" className="h-12 rounded" />
          <span>{company.name}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <b>NIT:</b> {company.nit}-{company.dv}
        </p>
        <p>
          <b>Tel:</b> {company.phone} | <b>Email:</b> {company.email}
        </p>
        <p>
          <b>Dirección:</b> {company.direction}, {company.municipality}
        </p>
      </CardContent>
    </Card>
  );
}
