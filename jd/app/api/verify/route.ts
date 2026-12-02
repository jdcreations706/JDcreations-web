import {NextResponse} from "next/server";
import {hmac,safeEq,signToken} from "@/lib/server";
export async function POST(req:Request){
  const b=await req.json().catch(()=>null);const sec=process.env.RAZORPAY_KEY_SECRET;
  if(!sec||!b?.razorpay_order_id||!b?.razorpay_payment_id||!b?.razorpay_signature)return NextResponse.json({error:"Invalid request."},{status:400});
  if(!safeEq(hmac(sec,b.razorpay_order_id+"|"+b.razorpay_payment_id),String(b.razorpay_signature)))return NextResponse.json({error:"Payment could not be verified."},{status:400});
  return NextResponse.json({token:signToken({pid:b.razorpay_payment_id,oid:b.razorpay_order_id,exp:Date.now()+72*3600e3})});
}
