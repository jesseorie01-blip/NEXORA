import {createClient} from '@supabase/supabase-js';

function bearer(req){const value=req.headers.authorization||'';return value.startsWith('Bearer ') ? value.slice(7) : ''}

export default async function handler(req,res){
  const token=bearer(req);
  if(!token)return res.status(401).json({error:'Authentication required'});
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return res.status(503).json({error:'Database provider not configured'});
  const supabase=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false},global:{headers:{Authorization:`Bearer ${token}`}}});
  const {data:{user},error:userError}=await supabase.auth.getUser(token);
  if(userError||!user)return res.status(401).json({error:'Invalid session'});
  const {data:actor}=await supabase.from('profiles').select('role,status').eq('id',user.id).maybeSingle();
  if(!actor||actor.status!=='active'||!['admin','super_admin','owner','creator'].includes(actor.role))return res.status(403).json({error:'Administrator permission required'});
  const {data,error}=await supabase.from('audit_logs').select('id,actor_id,action,entity_type,entity_id,metadata,ip_address,created_at').order('created_at',{ascending:false}).limit(250);
  if(error)return res.status(500).json({error:'Unable to load audit logs'});
  return res.status(200).json({logs:data||[]});
}
