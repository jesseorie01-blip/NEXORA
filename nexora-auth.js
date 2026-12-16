window.NexoraAuth={
  async request(path,body){const c=window.NEXORA_CONFIG;if(!c?.supabaseUrl||!c?.supabaseAnonKey)throw new Error('Authentication provider is not configured');const r=await fetch(`${c.supabaseUrl}/auth/v1/${path}`,{method:'POST',headers:{apikey:c.supabaseAnonKey,'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.msg||data.error_description||data.message||'Authentication request failed');return data},
  async signIn(email,password){const data=await this.request('token?grant_type=password',{email,password});if(data.access_token){localStorage.setItem('nexora_supabase_session',JSON.stringify(data));}return data},
  async signUp(email,password,fullName){return this.request('signup',{email,password,data:{full_name:fullName}})},
  async resetPassword(email){return this.request('recover',{email})},
  async signOut(){localStorage.removeItem('nexora_supabase_session')}
};
