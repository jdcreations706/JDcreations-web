import {NextResponse} from "next/server";
import {hmac,safeEq} from "@/lib/server";
export async function POST(req:Request){
  const raw=await req.text(),sec=process.env.RAZORPAY_WEBHOOK_SECRET;
  if(!sec||!safeEq(hmac(sec,raw),req.headers.get("x-razorpay-signature")||""))return NextResponse.json({error:"Bad signature"},{status:401});
  const e=JSON.parse(raw);
  if(e.event==="payment.captured"){/* INTEGRATION POINT: persist e.payload.payment.entity (id, order_id, notes) as a paid booking */}
  return NextResponse.json({ok:true});
}
