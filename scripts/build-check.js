import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const required=['index.html','nexora-clean.js','nexora-universal.css','manifest.webmanifest','service-worker.js','privacy-policy.html','supabase/migrations/001_production_core.sql','supabase/migrations/002_security_admin_system.sql','api/health.js','api/create-checkout.js','api/webhook.js','api/admin-users.js','api/audit-log.js','tests/security.test.js'];
const missing=required.filter(file=>!fs.existsSync(path.join(root,file)));
if(missing.length){console.error('Missing required files:',missing.join(', '));process.exit(1)}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8').toString();
if(!html.includes('nexora-clean.js'))throw new Error('NEXORA application script is not loaded');
const clean=fs.readFileSync(path.join(root,'nexora-clean.js'),'utf8');
try{new Function(clean)}catch(error){console.error('JavaScript syntax error:',error.message);process.exit(1)}
console.log(`NEXORA production check passed: ${required.length} required files verified.`);
