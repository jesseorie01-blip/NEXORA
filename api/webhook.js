import Stripe from 'stripe';
import {createClient} from '@supabase/supabase-js';

export const config={api:{bodyParser:false}};

export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).send('Method not allowed');
  if(!process.env.STRIPE_SECRET_KEY||!process.env.STRIPE_WEBHOOK_SECRET||!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return res.status(503).send('Server integration not configured');
  const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
  const chunks=[];for await(const chunk of req)chunks.push(chunk);const body=Buffer.concat(chunks);
  let event;try{event=stripe.webhooks.constructEvent(body,req.headers['stripe-signature'],process.env.STRIPE_WEBHOOK_SECRET)}catch(error){return res.status(400).send(`Webhook signature error: ${error.message}`)}
  const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  try{
    if(event.type==='checkout.session.completed'||event.type==='customer.subscription.updated'||event.type==='customer.subscription.deleted'||event.type==='invoice.paid'||event.type==='invoice.payment_failed'){
      const object=event.data.object;const customerEmail=object.customer_email||object.customer_details?.email||null;let userId=null;if(customerEmail){const {data}=await supabase.from('profiles').select('id').eq('email',customerEmail).limit(1).maybeSingle();userId=data?.id||null}
      if(event.type==='checkout.session.completed'&&userId&&object.subscription){await supabase.from('subscriptions').upsert({user_id:userId,plan_code:'paid',status:'active',provider:'stripe',provider_customer_id:String(object.customer||''),provider_subscription_id:String(object.subscription||''),updated_at:new Date().toISOString()},{onConflict:'provider_subscription_id'})}
      if(event.type==='customer.subscription.deleted'){await supabase.from('subscriptions').update({status:'cancelled',updated_at:new Date().toISOString()}).eq('provider_subscription_id',String(object.id))}
    }
    return res.status(200).json({received:true});
  }catch(error){console.error(error);return res.status(500).json({error:'Webhook processing failed'})}
}
