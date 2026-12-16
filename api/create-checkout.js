import Stripe from 'stripe';

export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  if(!process.env.STRIPE_SECRET_KEY)return res.status(503).json({error:'Payment provider not configured'});
  const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
  const {priceId,successUrl,cancelUrl,email}=req.body||{};
  if(!priceId)return res.status(400).json({error:'Missing subscription price'});
  try{
    const session=await stripe.checkout.sessions.create({mode:'subscription',customer_email:email,client_reference_id:email||undefined,line_items:[{price:priceId,quantity:1}],success_url:successUrl||`${process.env.APP_BASE_URL}/?checkout=success`,cancel_url:cancelUrl||`${process.env.APP_BASE_URL}/?checkout=cancelled`,allow_promotion_codes:true,billing_address_collection:'auto'});
    return res.status(200).json({url:session.url,id:session.id});
  }catch(error){return res.status(400).json({error:error.message||'Unable to create checkout'})}
}
