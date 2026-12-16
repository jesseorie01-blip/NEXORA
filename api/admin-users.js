import {createClient} from '@supabase/supabase-js';

function bearer(req){const value=req.headers.authorization||'';return value.startsWith('Bearer ') ? value.slice(7) : ''}

export default async function handler(req,res){
  const token=bearer(req);
  if(!token)return res.status(401).json({error:'Authentication required'});
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return res.status(503).json({error:'Database provider not configured'});
  const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false},global:{headers:{Authorization:`Bearer ${token}`}}});
  const {data:{user},error:userError}=await supabase.auth.getUser(token);
  if(userError||!user)return res.status(401).json({error:'Invalid session'});
  const {data:actor,error:actorError}=await supabase.from('profiles').select('role,status').eq('id',user.id).maybeSingle();
  if(actorError||!actor||actor.status!=='active'||!['admin','super_admin','owner','creator'].includes(actor.role))return res.status(403).json({error:'Administrator permission required'});

  if(req.method==='GET'){
    const {data,error}=await supabase.from('profiles').select('id,full_name,email,country_code,currency_code,role,status,created_at').order('created_at',{ascending:false}).limit(200);
    if(error)return res.status(500).json({error:'Unable to load users'});
    return res.status(200).json({users:data||[]});
  }

  if(req.method==='PATCH'){
    if(!['super_admin','owner','creator'].includes(actor.role))return res.status(403).json({error:'Super administrator permission required'});
    const {userId,status}=req.body||{};
    if(!userId||!['active','disabled','suspended','pending'].includes(status))return res.status(400).json({error:'Valid userId and status are required'});
    const {error}=await supabase.rpc('set_account_status',{target_user:userId,target_status:status});
    if(error)return res.status(400).json({error:error.message||'Unable to update account'});
    return res.status(200).json({success:true,userId,status});
  }

  return res.status(405).json({error:'Method not allowed'});
}
