import {NextResponse} from "next/server";
export async function POST(req:Request){
  const b=await req.json().catch(()=>null);
  const name=String(b?.name||"").trim(),phone=String(b?.phone||"").replace(/\D/g,""),email=String(b?.email||"").trim();
  if(name.length<2||name.length>80||phone.length<10||phone.length>13||(email&&!/^\S+@\S+\.\S+$/.test(email)))return NextResponse.json({error:"Please check your name, phone and email."},{status:400});
  const id=process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,sec=process.env.RAZORPAY_KEY_SECRET;
  if(!id||!sec)return NextResponse.json({error:"Payments are not configured yet."},{status:503});
  const r=await fetch("https://api.razorpay.com/v1/orders",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Basic "+Buffer.from(id+":"+sec).toString("base64")},
    body:JSON.stringify({amount:49900,currency:"INR",receipt:"jd_"+Date.now(),notes:{name,phone,email,type:String(b.type||"").slice(0,60),stage:String(b.stage||"").slice(0,60),needs:(Array.isArray(b.needs)?b.needs:[]).join(", ").slice(0,200)}})}); // amount fixed server-side
  const o=await r.json();if(!r.ok)return NextResponse.json({error:"Could not start payment."},{status:502});
  return NextResponse.json({orderId:o.id,amount:o.amount,key:id});
}
