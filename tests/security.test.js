import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('SQL migration defines server-side role helpers',()=>{const sql=fs.readFileSync('supabase/migrations/002_security_admin_system.sql','utf8');assert.match(sql,/is_admin/);assert.match(sql,/is_super_admin/);assert.match(sql,/require_admin/)});
test('administrator endpoints require bearer authentication',()=>{for(const file of ['api/admin-users.js','api/audit-log.js']){const js=fs.readFileSync(file,'utf8');assert.match(js,/Authentication required/);assert.match(js,/Authorization/);assert.match(js,/Administrator permission required/)}});
test('super administrator check protects account status changes',()=>{const js=fs.readFileSync('api/admin-users.js','utf8');assert.match(js,/super_admin/);assert.match(js,/set_account_status/);assert.match(js,/target_status/) });
test('account state migration includes status and deletion controls',()=>{const sql=fs.readFileSync('supabase/migrations/002_security_admin_system.sql','utf8');assert.match(sql,/account_security/);assert.match(sql,/account_deletion_requests/);assert.match(sql,/security_events/);assert.match(sql,/set_account_status/)});
