export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  res.status(200).json({ok:true,service:'NEXORA',timestamp:new Date().toISOString()});
}
