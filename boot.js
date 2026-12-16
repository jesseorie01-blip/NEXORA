async function bootNexora(){
  try {
    const response=await fetch('./nexora.js',{cache:'no-store'});
    if(!response.ok)throw new Error(`Unable to load application (${response.status})`);
    const source=await response.text();
    const script=document.createElement('script');
    script.textContent=source;
    document.head.appendChild(script);
    setTimeout(()=>window.dispatchEvent(new Event('DOMContentLoaded')),50);
  } catch(error) {
    const app=document.querySelector('#app');
    if(app)app.innerHTML='<main style="min-height:100vh;display:grid;place-items:center;font-family:Arial;background:#f5f7fc;color:#20283a"><section style="text-align:center"><h1>NEXORA could not start</h1><p>'+error.message+'</p><button onclick="location.reload()" style="padding:12px 18px;border:0;border-radius:10px;background:#2864ff;color:white">Reload</button></section></main>';
  }
}
bootNexora();
