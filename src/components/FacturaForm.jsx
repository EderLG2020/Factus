import { useState } from "react";

export default function FacturaForm({ onSubmit }) {
  return hola;
  // numbering_range_id -> updateNumberingRange de .@/api/factureApi y filtrar solo por id","document":,"prefix"
  // reference_code   -> este codigo de genera unico es el prefix de arriba con la fecha en numero como 20250130
  // payment_form -> esta en la data   "code_form_payment": [
  //     {
  //       "codigo":1	,
  //       "description":"Pago de contado"
  //     },
  //     {
  //       "codigo":2	,
  //       "description":"Pago a crédito"
  //     }
  //  ],

  // payment_method_code -> esta en la data   "code_payment":  [
  // {
  //   "codigo":10,
  //   "name":"Efectivo"
  // },
  // {
  //   "codigo":42,
  //   "name":"Consignación"
  // },

  //  "customer" -> Es todo un array esta en la data pero al escribir por inpu debe listarme loss 5 primeros ya sea por nombre u identificacion y tambien un boton para crear nuevo customer pero eso dejalo solo agregas icono +
  //     "customers": [
  // {
  //   "id": 1,
  //   "identification": "123456789",
  //   "dv": "3",
  //   "company": "Enigma SAS",
  //   "trade_name": "Enigma Labs",
  //   "names": "Alan Turing",
  //   "address": "calle 1 # 2-68",
  //   "email": "alanturing@enigmasas.com",
  //   "phone": "1234567890",
  //   "legal_organization_id": "2",
  //   "tribute_id": "21",
  //   "identification_document_id": "3",
  //   "municipality_id": "980"
  // },

  // items: aqui debe mostrar los item que recibio este componente tmabien debe tener un boton de añadir +  , en caso que reciba item sera lo siguiente
  //         buyQuantity
  // :
  // 1
  // code_reference
  // :
  // "SKU002"
  // discount_rate
  // :
  // 0
  // id
  // :
  // 2
  // image
  // :
  // "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png"
  // is_excluded
  // :
  // 0
  // name
  // :
  // "Camiseta Premium Slim Fit Hombre"
  // note
  // :
  // "Camiseta slim fit de manga larga, ligera y cómoda"
  // price
  // :
  // 22300
  // quantity
  // :
  // 259
  // scheme_id
  // :
  // "0"
  // tax_rate
  // :
  // "19.00"

  // de los cuales la imagen no tiene inportancia, tambien recibira el total
}
