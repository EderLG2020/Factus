| Campo                                              | Tipo / Objeto       | Descripción                                 | Observaciones                                                           |
| -------------------------------------------------- | ------------------- | ------------------------------------------- | ----------------------------------------------------------------------- |
| `document`                                         | string              | Código del tipo de documento                | 01 = Factura electrónica de Venta, 03 = Instrumento electrónico tipo 03 |
| `numbering_range_id`                               | number              | ID del rango de numeración                  | Obligatorio si hay más de un rango activo                               |
| `reference_code`                                   | string              | Código único de la factura                  | Garantiza unicidad                                                      |
| `observation`                                      | string              | Observación de la factura                   | Máximo 250 caracteres                                                   |
| `payment_form`                                     | number              | Código de la forma de pago                  | Opcional, default 1                                                     |
| `payment_due_date`                                 | string (YYYY-MM-DD) | Fecha de vencimiento                        | Requerido solo si `payment_form`=2                                      |
| `payment_method_code`                              | number              | Código del método de pago                   | Opcional, default 10                                                    |
| `operation_type`                                   | number              | Código del tipo de operación                | Opcional, default 10                                                    |
| `order_reference`                                  | object              | Información de orden de pedido              | Opcional                                                                |
| `order_reference.code`                             | string              | Número del documento de la orden            | -                                                                       |
| `order_reference.issue_date`                       | string              | Fecha de emisión de la orden                | Opcional                                                                |
| `send_email`                                       | boolean             | Indica si se envía email al cliente         | Default `true`                                                          |
| `related_documents[]`                              | array               | Documentos relacionados                     | Obligatorio si `document`=03                                            |
| `related_documents.*.code`                         | string              | Tipo de documento referenciado              | -                                                                       |
| `related_documents.*.issue_date`                   | string              | Fecha de emisión del documento              | YYYY-MM-DD                                                              |
| `related_documents.*.number`                       | string              | Prefijo y número del documento referenciado | -                                                                       |
| `billing_period`                                   | object              | Información del periodo de facturación      | Opcional                                                                |
| `billing_period.start_date`                        | string              | Fecha de inicio del periodo                 | YYYY-MM-DD                                                              |
| `billing_period.start_time`                        | string              | Hora de inicio                              | HH:mm:ss, opcional                                                      |
| `billing_period.end_date`                          | string              | Fecha de fin del periodo                    | YYYY-MM-DD                                                              |
| `billing_period.end_time`                          | string              | Hora de fin                                 | HH:mm:ss                                                                |
| `establishment`                                    | object              | Información del establecimiento             | Opcional                                                                |
| `establishment.name`                               | string              | Nombre del establecimiento                  | -                                                                       |
| `establishment.address`                            | string              | Dirección                                   | -                                                                       |
| `establishment.phone_number`                       | string              | Teléfono                                    | -                                                                       |
| `establishment.email`                              | string              | Correo electrónico                          | -                                                                       |
| `establishment.municipality_id`                    | number              | ID del municipio                            | Consultar endpoint Municipios                                           |
| `customer`                                         | object              | Información del cliente                     | -                                                                       |
| `customer.identification_document_id`              | number              | Tipo de identificación                      | Consultar tabla de tipos                                                |
| `customer.identification`                          | string              | Número de identificación                    | -                                                                       |
| `customer.dv`                                      | string              | Dígito de verificación                      | Requerido si NIT                                                        |
| `customer.company`                                 | string              | Razón social                                | Obligatorio si persona jurídica                                         |
| `customer.trade_name`                              | string              | Nombre comercial                            | Opcional                                                                |
| `customer.names`                                   | string              | Nombre del cliente                          | Solo personas naturales                                                 |
| `customer.address`                                 | string              | Dirección                                   | Opcional                                                                |
| `customer.email`                                   | string              | Correo electrónico                          | Opcional                                                                |
| `customer.phone`                                   | string              | Teléfono                                    | Opcional                                                                |
| `customer.legal_organization_id`                   | number              | Tipo de organización                        | Consultar tabla de tipos                                                |
| `customer.tribute_id`                              | number              | ID del tributo                              | Consultar tabla de tributos                                             |
| `customer.municipality_id`                         | number              | Municipio del cliente                       | Opcional si extranjero                                                  |
| `items[]`                                          | array               | Productos/servicios                         | Se envía un objeto por cada item                                        |
| `items.*.scheme_id`                                | number              | Código del esquema                          | Requerido si `operation_type`=11                                        |
| `items.*.note`                                     | string              | Información adicional del producto          | Opcional                                                                |
| `items.*.code_reference`                           | string              | Código de referencia                        | -                                                                       |
| `items.*.name`                                     | string              | Nombre del producto                         | -                                                                       |
| `items.*.quantity`                                 | number              | Cantidad                                    | Entero                                                                  |
| `items.*.discount_rate`                            | number              | % de descuento                              | -                                                                       |
| `items.*.price`                                    | number              | Precio con impuestos                        | -                                                                       |
| `items.*.tax_rate`                                 | number              | % impuesto aplicado                         | -                                                                       |
| `items.*.unit_measure_id`                          | number              | Unidad de medida                            | Consultar endpoint                                                      |
| `items.*.standard_code_id`                         | number              | Código estándar                             | Consultar tabla                                                         |
| `items.*.is_excluded`                              | boolean             | Exento de IVA                               | 1 = excluido, 0 = no                                                    |
| `items.*.tribute_id`                               | number              | ID del tributo aplicado                     | Consultar endpoint tributos                                             |
| `items.*.withholding_taxes[]`                      | array               | Autorretenciones                            | Opcional                                                                |
| `items.*.withholding_taxes.*.code`                 | string              | Código de retención                         | Consultar endpoint tributos                                             |
| `items.*.withholding_taxes.*.withholding_tax_rate` | number              | % de retención                              | -                                                                       |
| `items.*.mandate`                                  | object              | Información del mandante                    | Requerido si `scheme_id`=1                                              |
| `items.*.mandate.identification_document_id`       | number              | Tipo de identificación                      | Consultar tabla                                                         |
| `items.*.mandate.identification`                   | string              | Número de identificación del mandante       | -                                                                       |
| `allowance_charges[]`                              | array               | Descuentos/recargos                         | Opcional                                                                |
| `allowance_charges.*.concept_type`                 | string              | Código del tipo de descuento/recargo        | Consultar tabla de conceptos                                            |
| `allowance_charges.*.is_surcharge`                 | boolean             | Indica recargo o descuento                  | true = recargo, false = descuento                                       |
| `allowance_charges.*.reason`                       | string              | Razón del descuento/recargo                 | -                                                                       |
| `allowance_charges.*.base_amount`                  | number              | Base para cálculo                           | Máximo 2 decimales                                                      |
| `allowance_charges.*.amount`                       | number              | Valor aplicado                              | Máximo 2 decimales                                                      |

```json
{
  "numbering_range_id": 4,
  "reference_code": "I3",
  "observation": "",
  "payment_form": "1",
  "payment_due_date": "2024-12-30",
  "payment_method_code": "10",
  "operation_type": 10,
  "send_email": false,
  "order_reference": {
    "reference_code": "ref-001",
    "issue_date": ""
  },
  "billing_period": {
    "start_date": "2024-01-10",
    "start_time": "00:00:00",
    "end_date": "2024-02-09",
    "end_time": "23:59:59"
  },
  "establishment": {
    "name": "Factus pro",
    "address": "cra 01 # 223 - 22",
    "phone_number": "123456789",
    "email": "fatuspro@factus.co",
    "municipality_id": "980"
  },
  "customer": {
    "identification": "123456789",
    "dv": "3",
    "company": "",
    "trade_name": "",
    "names": "Alan Turing",
    "address": "calle 1 # 2-68",
    "email": "alanturing@enigmasas.com",
    "phone": "1234567890",
    "legal_organization_id": "2",
    "tribute_id": "21",
    "identification_document_id": "3",
    "municipality_id": "980"
  },
  "items": [
    {
      "scheme_id": "1",
      "note": "",
      "code_reference": "12345",
      "name": "producto de prueba",
      "quantity": 1,
      "discount_rate": 20,
      "price": 50000,
      "tax_rate": "19.00",
      "unit_measure_id": 70,
      "standard_code_id": 1,
      "is_excluded": 0,
      "tribute_id": 1,
      "withholding_taxes": [
        {
          "code": "06",
          "withholding_tax_rate": "7.00"
        },
        {
          "code": "05",
          "withholding_tax_rate": "15.00"
        }
      ],
      "mandate": {
        "identification_document_id": 6,
        "identification": "123456789"
      }
    },
    {
      "scheme_id": "0",
      "note": "",
      "code_reference": "54321",
      "name": "producto de prueba 2",
      "quantity": 1,
      "discount_rate": 0,
      "price": 50000,
      "tax_rate": "5.00",
      "unit_measure_id": 70,
      "standard_code_id": 1,
      "is_excluded": 0,
      "tribute_id": 1,
      "withholding_taxes": []
    }
  ]
}
```
