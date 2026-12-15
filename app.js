const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const serviceMeta = {
  video:{title:'Global Video Hub',icon:'play-square',color:'#eef2ff',tone:'#2864ff',desc:'Discover trending videos across supported platforms.'},
  health:{title:'Medical Pre-Checkup',icon:'heart-pulse',color:'#ecfdf5',tone:'#16a36a',desc:'Complete a private preliminary health assessment.'},
  discover:{title:'Local Discovery',icon:'map-pin',color:'#fff7ed',tone:'#f97316',desc:'Find restaurants, pharmacies and nearby businesses.'},
  earn:{title:'Earn Money Centre',icon:'badge-dollar-sign',color:'#f5f3ff',tone:'#8057ff',desc:'Explore approved surveys, campaigns and referrals.'},
  loans:{title:'Loans & Assistance',icon:'landmark',color:'#eff6ff',tone:'#2563eb',desc:'Estimate repayments and explore eligible offers.'},
  wallet:{title:'Digital Wallet',icon:'wallet-cards',color:'#ecfeff',tone:'#0891b2',desc:'Manage balances, payments and withdrawals securely.'},
  transactions:{title:'Transaction History',icon:'arrow-left-right',color:'#f1f5f9',tone:'#64748b',desc:'Review every wallet and payment activity.'},
  support:{title:'Help & Support',icon:'circle-help',color:'#fff1f2',tone:'#e11d48',desc:'Browse help articles or contact the support team.'},
  profile:{title:'Profile & Settings',icon:'circle-user-round',color:'#eff6ff',tone:'#2563eb',desc:'Manage account, privacy and security preferences.'}
};

const transactions = [
  {name:'YouTube Creator Reward',date:'Today, 10:32 AM',amount:'+ $42.50',type:'income',icon:'play'},
  {name:'Coffee House payment',date:'Yesterday, 6:14 PM',amount:'- $18.20',type:'expense',icon:'coffee'},
  {name:'Wallet top-up',date:'Dec 12, 2:05 PM',amount:'+ $250.00',type:'income',icon:'arrow-down-left'},
  {name:'Survey completion',date:'Dec 11, 9:40 AM',amount:'+ $12.00',type:'income',icon:'clipboard-check'},
  {name:'International transfer',date:'Dec 10, 4:18 PM',amount:'- $75.00',type:'expense',icon:'send'}
];

function icon(name){return `<i data-lucide="${name}"></i>`}

function refreshIcons(){if(window.lucide) lucide.createIcons({attrs:{'stroke-width':2}})}

function dashboard(){
  return `<div class="page-heading"><div><h1>Good morning, Alex</h1><p>Here’s what’s happening with your account today.</p></div><div class="heading-actions"><button class="secondary-btn" onclick="openModal('addMoney')">${icon('plus')} Add money</button><button class="primary-btn" onclick="openModal('sendMoney')">${icon('send')} Send money</button></div></div>
  <div class="grid dashboard-grid">
    <div class="grid" style="gap:18px">
      <section class="stats-grid grid">
        <article class="card balance-card"><div class="label"><span>Available balance</span>${icon('eye')}</div><h2>$12,480.50</h2><span class="trend-pill">↗ 8.4% this month</span><div class="balance-actions"><button title="Add funds" onclick="openModal('addMoney')">${icon('plus')}</button><button title="Send money" onclick="openModal('sendMoney')">${icon('send')}</button></div></article>
        <article class="card stat-card"><div class="stat-head"><span>Total earnings</span><div class="stat-icon" style="background:#edf2ff;color:#2864ff">${icon('trending-up')}</div></div><h3>$1,842.20</h3><small>+$126 this month</small></article>
        <article class="card stat-card"><div class="stat-head"><span>Pending earnings</span><div class="stat-icon" style="background:#fff7ed;color:#f59e0b">${icon('clock-3')}</div></div><h3>$284.50</h3><small>4 activities pending</small></article>
      </section>
      <section class="card quick-card"><div class="card-title"><h2>Quick actions</h2></div><div class="quick-grid">
        ${quickAction('Video Hub','play-square','#eef2ff','#2864ff','video')}${quickAction('Health Check','heart-pulse','#ecfdf5','#16a36a','health')}${quickAction('Discover','map-pin','#fff7ed','#f97316','discover')}${quickAction('Earn Money','badge-dollar-sign','#f5f3ff','#8057ff','earn')}
      </div></section>
      <section class="card transactions"><div class="card-title"><h2>Recent transactions</h2><button class="text-link" onclick="navigate('transactions')">View all</button></div>${transactions.slice(0,4).map(tx).join('')}</section>
      <section class="card quick-card"><div class="card-title"><h2>Recommended for you</h2><button class="text-link" onclick="navigate('video')">Explore</button></div><div class="recommendations">
        ${videoCard('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80','Future of global design','NEXORA Creators','12K views')}
        ${videoCard('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80','How to build better habits','Learn Daily','48K views')}
        ${videoCard('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80','Inside a modern startup','Business Insider','21K views')}
      </div></section>
    </div>
    <div class="grid" style="gap:18px">
      <section class="card chart-card"><div class="chart-head"><div><small>Monthly earnings</small><br><strong>$1,842</strong></div><small>+12.5%</small></div><div class="chart">${[42,68,54,82,66,92,74,88,58,78,96,86].map(h=>`<div class="chart-bar" style="height:${h}%"></div>`).join('')}</div></section>
      <section class="card quick-card"><div class="card-title"><h2>Wallet currencies</h2><button class="text-link" onclick="navigate('wallet')">Manage</button></div>${currencyRows()}</section>
      <section class="card quick-card"><div class="card-title"><h2>Available offers</h2></div>${offers()}</section>
    </div>
  </div>`;
}

function quickAction(name,ic,bg,tc,page){return `<button class="quick-action" onclick="navigate('${page}')"><div style="background:${bg};color:${tc}">${icon(ic)}</div><span>${name}</span></button>`}
function tx(t){const expense=t.type==='expense';return `<div class="transaction-row"><div class="tx-icon" style="background:${expense?'#fff1f2':'#ecfdf5'};color:${expense?'#ef4444':'#16a36a'}">${icon(t.icon)}</div><div class="tx-info"><strong>${t.name}</strong><small>${t.date}</small></div><div class="tx-amount" style="color:${expense?'#20283a':'#16a36a'}">${t.amount}<small>Completed</small></div></div>`}
function videoCard(img,title,creator,views){return `<article class="card video-card"><div class="video-thumb" style="background-image:url('${img}')"><button class="play-btn" onclick="showToast('Opening video preview')">${icon('play')}</button></div><div class="video-info"><strong>${title}</strong><div class="video-meta"><span class="platform-dot">${creator}</span><span>${views}</span></div></div></article>`}
function currencyRows(){return [['USD','$12,480.50','🇺🇸'],['EUR','€2,184.20','🇪🇺'],['GBP','£1,920.00','🇬🇧'],['NGN','₦4,850,000','🇳🇬']].map(c=>`<div class="transaction-row" style="grid-template-columns:36px 1fr auto;height:52px"><div class="tx-icon" style="background:#f1f4f9;font-size:14px">${c[2]}</div><div class="tx-info"><strong>${c[0]}</strong><small>${c[0]==='USD'?'Primary balance':'Available balance'}</small></div><strong style="font-size:12px">${c[1]}</strong></div>`).join('')}
function offers(){return [['$3,200','Home improvement loan','12.5% APR'],['2.5%','Travel cashback','Limited time'],['+$25','Referral bonus','Invite friends']].map(o=>`<div class="transaction-row" style="grid-template-columns:42px 1fr;height:54px"><div class="tx-icon" style="background:#eef2ff;color:#2864ff;font-size:11px">${o[0]}</div><div class="tx-info"><strong>${o[1]}</strong><small>${o[2]}</small></div></div>`).join('')}

function modulePage(page){
  if(page==='dashboard') return dashboard();
  const meta=serviceMeta[page]||serviceMeta.profile;
  if(page==='transactions') return transactionsPage();
  if(page==='wallet') return walletPage();
  if(page==='video') return videoPage();
  if(page==='health') return healthPage();
  if(page==='discover') return discoverPage();
  if(page==='earn') return earnPage();
  if(page==='loans') return loansPage();
  if(page==='support') return supportPage();
  if(page==='profile') return profilePage();
  return servicePage(page,meta);
}

function heading(title,subtitle,action){return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${action?`<div class="heading-actions">${action}</div>`:''}</div>`}
function servicePage(page,m){return heading(m.title,m.desc,`<button class="primary-btn" onclick="showToast('${m.title} action opened')">${icon('arrow-right')} Open</button>`)+`<div class="grid module-grid">${Object.entries(serviceMeta).slice(0,6).map(([key,x])=>`<article class="card module-card"><div class="module-icon" style="background:${x.color};color:${x.tone}">${icon(x.icon)}</div><button onclick="navigate('${key}')">${icon('arrow-up-right')}</button><h3>${x.title}</h3><p>${x.desc}</p></article>`).join('')}</div>`}

function videoPage(){return heading('Global Video Hub','Explore trending, recommended and saved video content.',`<button class="secondary-btn">${icon('heart')} Saved</button><button class="primary-btn">${icon('search')} Search videos</button>`)+`<div class="recommendations" style="grid-template-columns:repeat(3,1fr)">${videoCard('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80','The future of remote work','YouTube','1.2M views')}${videoCard('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80','Five habits that improve focus','Creator Lab','320K views')}${videoCard('https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=700&q=80','A weekend in Copenhagen','Travel Stories','89K views')}</div>`}

function healthPage(){return heading('Medical Pre-Checkup','Private preliminary guidance — not a medical diagnosis.',`<button class="primary-btn" onclick="openModal('assessment')">${icon('clipboard-plus')} Start assessment</button>`)+`<div class="grid module-grid"><article class="card module-card"><div class="module-icon" style="background:#ecfdf5;color:#16a36a">${icon('clipboard-heart')}</div><h3>Symptom Assessment</h3><p>Answer general questions and receive preliminary guidance.</p></article><article class="card module-card"><div class="module-icon" style="background:#eff6ff;color:#2563eb">${icon('calendar-plus')}</div><h3>Book Appointment</h3><p>Discover available clinics and schedule a qualified consultation.</p></article><article class="card module-card"><div class="module-icon" style="background:#fff7ed;color:#f97316">${icon('hospital')}</div><h3>Find Care Nearby</h3><p>Search hospitals, laboratories and pharmacies in your area.</p></article></div>`}

function discoverPage(){return heading('Local Discovery','Find restaurants and businesses near you.',`<button class="primary-btn" onclick="showToast('Location permission requested')">${icon('locate-fixed')} Use my location</button>`)+`<div class="card" style="height:460px;padding:18px;background:linear-gradient(135deg,#dfe8fa,#edf3ff);position:relative;overflow:hidden"><div style="position:absolute;width:12px;height:12px;border-radius:50%;background:#2864ff;box-shadow:0 0 0 8px rgba(40,100,255,.12);left:55%;top:48%"></div>${['left:22%;top:24%','left:68%;top:27%','left:35%;top:68%','left:78%;top:72%'].map((pos,i)=>`<div class="card" style="position:absolute;${pos};width:160px;padding:12px"><strong style="font-size:12px">${['The Garden Table','Green Pharmacy','City Supermarket','Sunset Bistro'][i]}</strong><small style="display:block;color:#7d879d;margin-top:4px">${[0.8,1.2,1.6,2.1][i]} km · ★ ${[4.8,4.6,4.7,4.5][i]}</small></div>`).join('')}</div>`}

function earnPage(){return heading('Earn Money Centre','Complete legitimate activities and track your approved earnings.',`<button class="primary-btn" onclick="showToast('Referral link copied')">${icon('link')} Invite friends</button>`)+`<div class="stats-grid grid"><article class="card stat-card"><div class="stat-head"><span>Available earnings</span></div><h3>$320.50</h3><small>Ready to transfer</small></article><article class="card stat-card"><div class="stat-head"><span>Pending</span></div><h3>$284.50</h3><small>In verification</small></article><article class="card stat-card"><div class="stat-head"><span>Completed tasks</span></div><h3>48</h3><small>All time</small></article></div><div class="card transactions" style="margin-top:18px"><div class="card-title"><h2>Available activities</h2></div>${['Complete a product survey','$8.50','Approved survey','12 min'].map((v,i)=>i===0?`<div class="transaction-row"><div class="tx-icon" style="background:#f5f3ff;color:#8057ff">${icon('clipboard-list')}</div><div class="tx-info"><strong>${v}</strong><small>12 min · Verified activity</small></div><button class="secondary-btn" onclick="showToast('Activity opened')">Start</button></div>`:'').join('')}<div class="transaction-row"><div class="tx-icon" style="background:#eff6ff;color:#2563eb">${icon('video')}</div><div class="tx-info"><strong>Watch a sponsored introduction</strong><small>6 min · Reward shown before start</small></div><button class="secondary-btn" onclick="showToast('Activity opened')">Start</button></div></div>`}

function loansPage(){return heading('Loans & Financial Assistance','Explore offers from verified lending partners.',``)+`<div class="card" style="max-width:720px;padding:24px"><h2 style="font:800 18px 'Manrope';margin:0 0 18px">Repayment estimate</h2><div class="form-grid"><label>Loan amount ($)<input id="loanAmount" type="range" min="500" max="10000" value="5000" oninput="updateLoan()"></label><div style="display:flex;justify-content:space-between"><strong id="loanAmountText">$5,000</strong><span style="color:#7d879d;font-size:12px">Up to $10,000</span></div><label>Repayment period<select id="loanMonths" onchange="updateLoan()"><option value="12">12 months</option><option value="24">24 months</option><option value="36">36 months</option></select></label><div class="card" style="padding:16px;background:#f7f8fc"><span style="color:#7d879d;font-size:12px">Estimated monthly payment</span><h2 id="loanPayment" style="font:800 26px 'Manrope';margin:6px 0">$445.52</h2><small style="color:#7d879d">Illustrative estimate; applicable APR and fees are shown before application.</small></div><button class="primary-btn" onclick="showToast('Eligibility assessment started')">Check eligibility</button></div></div>`}

function walletPage(){return heading('Digital Wallet','Securely manage balances, deposits and withdrawals.',`<button class="secondary-btn" onclick="openModal('withdraw')">${icon('arrow-up-from-line')} Withdraw</button><button class="primary-btn" onclick="openModal('addMoney')">${icon('plus')} Add money</button>`)+`<div class="grid dashboard-grid"><section class="card balance-card"><div class="label">Total balance</div><h2>$12,480.50</h2><span class="trend-pill">All accounts secure</span></section><section class="card quick-card"><div class="card-title"><h2>Balances</h2></div>${currencyRows()}</section></div><section class="card transactions" style="margin-top:18px"><div class="card-title"><h2>Payment activity</h2></div>${transactions.map(tx).join('')}</section>`}

function transactionsPage(){return heading('Transaction History','View and search all account activity.',`<button class="secondary-btn" onclick="showToast('Statement exported')">${icon('download')} Export</button>`)+`<section class="card transactions">${transactions.map(tx).join('')}</section>`}
function supportPage(){return heading('Help & Support','Find answers or contact our support team.',`<button class="primary-btn" onclick="openModal('support')">${icon('message-circle')} Contact support</button>`)+`<div class="grid module-grid">${['Getting started','Payments & Wallet','Security & Privacy','Loans & Eligibility','Earning opportunities','Account settings'].map((x,i)=>`<article class="card module-card"><div class="module-icon" style="background:${['#eef2ff','#ecfdf5','#fff1f2','#eff6ff','#f5f3ff','#f1f5f9'][i]};color:#2864ff">${icon(['circle-play','credit-card','shield-check','landmark','badge-dollar-sign','settings'][i])}</div><h3>${x}</h3><p>Browse guides and frequently asked questions.</p></article>`).join('')}</div>`}
function profilePage(){return heading('Profile & Settings','Manage your personal information and account preferences.')+`<div class="card" style="max-width:720px;padding:24px"><div class="form-grid"><label>Full name<input value="Alex Morgan"></label><label>Email address<input type="email" value="alex@nexora.example"></label><label>Account currency<select><option>USD — US Dollar</option><option>EUR — Euro</option><option>GBP — British Pound</option><option>NGN — Nigerian Naira</option></select></label><div style="display:flex;gap:10px"><button class="primary-btn" onclick="showToast('Profile updated')">Save changes</button><button class="secondary-btn" onclick="showToast('Two-factor setup opened')">${icon('shield-check')} Set up 2FA</button></div></div></div>`}

function navigate(page){
  $$('.nav-item, .bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  $('#pageContent').innerHTML=modulePage(page);
  $('#sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
  refreshIcons();
}

function showToast(message){const t=$('#toast');$('span',t).textContent=message;t.classList.add('show');clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove('show'),2600)}

function openModal(type){
  const modal=$('#modal');
  if(type==='assessment') modal.innerHTML=`<h2>Pre-checkup assessment</h2><div class="form-grid"><label>What is the main symptom?<input placeholder="For example, headache"></label><label>How long has it lasted?<select><option>Less than 24 hours</option><option>1–3 days</option><option>More than 3 days</option></select></label><label>Additional notes<textarea rows="3" placeholder="Optional details"></textarea></label><small style="color:#7d879d">This tool provides general information only and does not replace professional medical advice.</small></div><div class="modal-actions"><button class="secondary-btn" onclick="closeModal()">Cancel</button><button class="primary-btn" onclick="closeModal();showToast('Assessment saved securely')">Continue</button></div>`;
  else if(type==='sendMoney') modal.innerHTML=`<h2>Send money</h2><div class="form-grid"><label>Recipient<input placeholder="Name or account email"></label><label>Amount<input type="number" placeholder="0.00"></label><label>Reference<input placeholder="Optional note"></label></div><div class="modal-actions"><button class="secondary-btn" onclick="closeModal()">Cancel</button><button class="primary-btn" onclick="closeModal();showToast('Transfer review started')">Review transfer</button></div>`;
  else if(type==='withdraw') modal.innerHTML=`<h2>Withdraw funds</h2><div class="form-grid"><label>Amount<input type="number" placeholder="0.00"></label><label>Destination<select><option>Primary bank account •••• 4821</option><option>Add a withdrawal account</option></select></label></div><div class="modal-actions"><button class="secondary-btn" onclick="closeModal()">Cancel</button><button class="primary-btn" onclick="closeModal();showToast('Withdrawal request submitted')">Continue</button></div>`;
  else if(type==='support') modal.innerHTML=`<h2>Contact support</h2><div class="form-grid"><label>Subject<input placeholder="How can we help?"></label><label>Message<textarea rows="4" placeholder="Describe the issue"></textarea></label></div><div class="modal-actions"><button class="secondary-btn" onclick="closeModal()">Cancel</button><button class="primary-btn" onclick="closeModal();showToast('Support request submitted')">Send message</button></div>`;
  else modal.innerHTML=`<h2>Add money</h2><div class="form-grid"><label>Amount<input type="number" placeholder="0.00"></label><label>Funding method<select><option>Debit card •••• 1928</option><option>Bank transfer</option></select></label></div><div class="modal-actions"><button class="secondary-btn" onclick="closeModal()">Cancel</button><button class="primary-btn" onclick="closeModal();showToast('Deposit review started')">Continue</button></div>`;
  $('#modalBackdrop').classList.add('open');refreshIcons();
}
function closeModal(){ $('#modalBackdrop').classList.remove('open') }
function updateLoan(){const amount=Number($('#loanAmount').value),months=Number($('#loanMonths').value),monthly=(amount*(1+0.125))/(months);$('#loanAmountText').textContent=`$${amount.toLocaleString()}`;$('#loanPayment').textContent=`$${monthly.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}`}

document.addEventListener('DOMContentLoaded',()=>{
  navigate('dashboard');
  $('#menuBtn').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#themeBtn').addEventListener('click',()=>{$('body').classList.toggle('dark');$('#themeBtn').innerHTML=icon(document.body.classList.contains('dark')?'sun':'moon');refreshIcons()});
  $('#notificationBtn').addEventListener('click',()=>showToast('You have 3 new notifications'));
  $('#profileButton').addEventListener('click',()=>navigate('profile'));
  $('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus()}if(e.key==='Escape')closeModal()});
  $$('.nav-item, .bottom-nav button').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.page)));
  refreshIcons();
});
