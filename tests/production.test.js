import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('application entry point loads NEXORA clean implementation',()=>{const html=fs.readFileSync('index.html','utf8');assert.match(html,/nexora-clean\.js/)});
test('playlist mode is not available in the clean implementation',()=>{const js=fs.readFileSync('nexora-clean.js','utf8');assert.doesNotMatch(js,/YouTube — playlist mode|YouTube Playlist|videoseries/)});
test('production environment template does not contain real secrets',()=>{const env=fs.readFileSync('.env.example','utf8');assert.doesNotMatch(env,/sk_(live|test)_[A-Za-z0-9]/);assert.doesNotMatch(env,/whsec_[A-Za-z0-9]/)});
test('database migration contains row-level security',()=>{const sql=fs.readFileSync('supabase/migrations/001_production_core.sql','utf8');assert.match(sql,/enable row level security/);assert.match(sql,/create policy/)});
test('PWA manifest is present',()=>{const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));assert.equal(manifest.name,'NEXORA — Everything You Need')});
