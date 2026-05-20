import { NextResponse } from "next/server";
import { pageBySlug } from "@/lib/mock-data";

function validate(payload) {
  const errors = {};
  if (!payload.customer_name || payload.customer_name.trim().length < 3) {
    errors.customer_name = "Nama minimal 3 karakter.";
  }
  const wa = (payload.customer_whatsapp || "").replace(/\D/g, "");
  if (!wa || wa.length < 10) {
    errors.customer_whatsapp = "Nomor WhatsApp minimal 10 digit.";
  }
  if (!payload.address || payload.address.trim().length < 10) {
    errors.address = "Alamat minimal 10 karakter.";
  }
  if (!payload.shipping_method_id) errors.shipping_method_id = "Pilih metode pengiriman.";
  if (!payload.payment_method_id) errors.payment_method_id = "Pilih metode pembayaran.";
  return errors;
}

export async function POST(request) {
  const payload = await request.json();
  const errors = validate(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const page = pageBySlug[payload.slug] || pageBySlug["demo-hoodie"];
  const orderCode = `CL-${Math.floor(10000 + Math.random() * 90000)}`;

  return NextResponse.json({
    order_code: orderCode,
    whatsapp_admin: page.whatsapp_admin,
  });
}
