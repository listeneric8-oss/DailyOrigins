import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PRODUCT } from "@/lib/product";
import { getRazorpayClient, isRazorpayConfigured } from "@/lib/razorpay";

const PINCODE_RE = /^[1-9][0-9]{5}$/;
const PHONE_RE = /^[6-9][0-9]{9}$/;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, addressLine1, addressLine2, city, state, pincode, quantity } = body;

  if (
    !name || typeof name !== "string" ||
    !email || typeof email !== "string" || !email.includes("@") ||
    !phone || !PHONE_RE.test(phone) ||
    !addressLine1 || typeof addressLine1 !== "string" ||
    !city || typeof city !== "string" ||
    !state || typeof state !== "string" ||
    !pincode || !PINCODE_RE.test(pincode) ||
    !Number.isInteger(quantity) || quantity < 1 || quantity > 10
  ) {
    return NextResponse.json({ error: "Please check the form details and try again." }, { status: 400 });
  }

  const amount = PRODUCT.price * quantity;

  const order = await prisma.order.create({
    data: {
      name,
      email,
      phone,
      addressLine1,
      addressLine2: addressLine2 || null,
      city,
      state,
      pincode,
      quantity,
      amount,
      status: "PENDING",
    },
  });

  if (!isRazorpayConfigured()) {
    const updated = await prisma.order.update({
      where: { id: order.id },
      data: { status: "COD" },
    });
    return NextResponse.json({ mode: "cod", orderId: updated.id });
  }

  const razorpay = getRazorpayClient();
  const rpOrder = await razorpay.orders.create({
    amount: amount * 100,
    currency: "INR",
    receipt: order.id,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { razorpayOrderId: rpOrder.id },
  });

  return NextResponse.json({
    mode: "razorpay",
    orderId: order.id,
    razorpayOrderId: rpOrder.id,
    amount: amount * 100,
    currency: "INR",
    keyId: process.env.RAZORPAY_KEY_ID,
    name,
    email,
    phone,
  });
}
