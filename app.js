const H='https://hiilal.vercel.app/',SIM='https://control-circuit-sim.vercel.app/',NQ='https://alnaqeeb-group.vercel.app/';
const hub=s=>H+'mep-hub/index.html#'+s;
const I={home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
calc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 18h2M14 18h2"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/></svg>',
more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.600l6.200-.9z"/></svg>',
cog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
ch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
chd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
pin:'<svg viewBox="0 0 24 24" width="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
bolt:'<svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>'};
const T={ // title,img,url
elec:['الهندسة الكهربائية','assets/hub/electrical.webp',hub('electrical')],mep:['هندسة MEP','assets/hub/v3/mep.webp',hub('mep')],
calc:['الحاسبات الهندسية','assets/hub/v2/calculators.webp',H+'calculators.html'],sim:['محاكي دوائر الكنترول','assets/hub/v3/bms.webp',SIM],
fire:['مكافحة الحريق','assets/hub/fire-fighting.webp',hub('fire-fighting')],alarm:['إنذار الحريق','assets/hub/fire-alarm.webp',hub('fire-alarm')],
hvac:['تنسيق التكييف','assets/hub/hvac.webp',hub('hvac')],plumb:['تنسيق الصحي','assets/hub/plumbing.webp',hub('plumbing')],
power:['أنظمة القوى','assets/hub/power.webp',hub('power')],light:['الإضاءة','assets/hub/lighting.webp',hub('lighting')],
lv:['الجهد المنخفض','assets/hub/lv.webp',hub('lv')],mv:['الجهد المتوسط','assets/hub/v3/mv.webp',hub('mv')],
earth:['التأريض والصواعق','assets/hub/earthing.webp',hub('earthing')],cable:['إدارة الكابلات','assets/hub/cables.webp',hub('cables')],
gen:['المولدات والـUPS','assets/hub/generator.webp',hub('generator')],solar:['الطاقة الشمسية','assets/hub/solar.webp',hub('solar')],
elv:['أنظمة ELV','assets/hub/v3/elv.webp',hub('elv')],bim:['نمذجة BIM','assets/hub/bim.webp',hub('bim')],
acad:['أوتوكاد','assets/hub/v3/autocad.webp',hub('autocad')],revit:['ريفيت','assets/hub/v3/revit.webp',hub('revit')],
soft:['أكاديمية البرامج','assets/hub/v3/software-academy.webp',hub('software-academy')],codes:['الأكواد والمعايير','assets/hub/v3/codes.webp',H+'codes.html'],
boq:['BOQ والحصر','assets/hub/v3/boq.webp',hub('boq')],qa:['الجودة QA/QC','assets/hub/v3/qa-qc.webp',hub('qa-qc')],
test:['الاختبارات والتشغيل','assets/hub/testing.webp',hub('testing')],lib:['المكتبة الهندسية','assets/hub/library.webp',hub('library')],
int:['أكاديمية المقابلات','assets/hub/v2/interview.webp',hub('interview')],career:['مركز المسار المهني','assets/hub/v2/career.webp',hub('career')],
cards:['البطاقات','assets/hub/v2/flashcards.webp',hub('flashcards')],proj:['مساحة المشاريع','assets/hub/v2/projects.webp',H+'projects.html'],
tech:['المكتب الفني','assets/hub/v2/technical-office.webp',hub('technical-office')],design:['مكتب التصميم','assets/hub/v3/design-office.webp',hub('design-office')],
site:['التنفيذ بالموقع','assets/hub/v3/site-execution.webp',hub('site-execution')],check:['قوائم الفحص','assets/hub/v3/checklists.webp',hub('checklists')],
meth:['منهجيات التنفيذ','assets/hub/v3/method-statements.webp',hub('method-statements')],sub:['اعتمادات المواد','assets/hub/v3/submittals.webp',hub('submittals')],
shop:['مخططات التنفيذ','assets/hub/v3/shop-drawings.webp',hub('shop-drawings')],rfi:['RFI والتقارير','assets/hub/v3/rfi.webp',hub('rfi')],
det:['التفاصيل الهندسية','assets/hub/v3/details.webp',hub('details')],mist:['الأخطاء الشائعة','assets/hub/v3/mistakes.webp',hub('mistakes')],
res:['دليل المصادر','assets/hub/v3/resources.webp',hub('resources')],dash:['لوحة التحكم','assets/hub/v3/dashboard.webp',hub('dashboard')],
fav:['المفضلة','assets/hub/v3/favorites.webp',H+'favorites.html'],set:['الإعدادات','assets/hub/v3/settings.webp',hub('settings')],
nq:['النقيب جروب','assets/hub/v3/site-execution.webp',NQ],prod:['المنتجات والمواصفات','assets/hub/cables.webp',H+'products.html'],
spec:['المواصفات الفنية','assets/hub/v3/details.webp',H+'specs.html'],enc:['الموسوعة الهندسية','assets/hub/library.webp',H+'encyclopedia.html'],
theory:['النظري والشروحات','assets/hub/v3/resources.webp',H+'theory.html'],tools:['أدوات إضافية','assets/hub/v2/calculators.webp',H+'tools.html'],
dist:['ملف التوزيع','assets/hub/lv.webp',H+'tools/distribution.html'],content:['الدورات والمحتوى','assets/hub/v2/career.webp',H+'content.html']};
const a=(k,c,x='')=>{const t=T[k];return `<a class="${c}" href="${t[2]}" ${x}>`};
const ic=k=>`<a class="ic" href="${T[k][2]}"><i style="background-image:url(${T[k][1]})"></i><span>${T[k][0].split(' ').slice(0,2).join(' ')}</span></a>`;
const ban=(k,tag,t,p)=>`<a class="ban" href="${T[k][2]}" style="background-image:url(${T[k][1]})"><div>${tag?`<span class="tag">${tag}</span>`:''}<h4>${t}</h4><p>${p}</p></div></a>`;
const tile=(k,n)=>`<a class="tile" href="${T[k][2]}">${n?'<span class="new">جديد</span>':''}<img src="${T[k][1]}" alt="" loading="lazy"><b>${T[k][0]}</b>${I.ch}</a>`;
const t4=(k,sm)=>`<a class="t4 ${sm?'sm':''}" href="${T[k][2]}"><img src="${T[k][1]}" alt="" loading="lazy">${T[k][0]}</a>`;
const sec=(t,k)=>`<div class="sec"><h3>${t}</h3>${k?`<a href="${T[k][2]}">استكشف الكل</a>`:''}</div>`;
const bans=(id,items)=>`<div class="hs" id="${id}">${items.join('')}</div><div class="dots" data-for="${id}">${items.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`;
const row=(k,t)=>`<a class="row" href="${T[k][2]}"${/^http/.test(T[k][2])?' target="_blank" rel="noopener"':''}><img src="${T[k][1]}" alt="">${t||T[k][0]}${I.ch}</a>`;
const topbar=`<div class="top"><div class="hi"><a href="${NQ}" target="_blank" rel="noopener" style="display:flex"><img class="lg" src="images/nq-logo.png" alt="النقيب جروب"></a><div style="flex:1;min-width:0"><b>أهلاً م. هلال</b><small>رئيس مجلس الإدارة والرئيس التنفيذي</small></div>${I.chd}</div><button class="ib" onclick="go('library');setTimeout(()=>{const q=document.querySelector('.srch input');q&&q.focus()},350)">${I.search}</button><a class="ib" href="${T.fav[2]}">${I.star}</a><button class="ib" onclick="notif()">${I.bell}</button></div>`;
const V={
home:()=>topbar+`<div class="loc"><div class="pill">${I.pin} القاهرة، مصر · مكتب هندسي</div><span class="coin">152 حاسبة</span></div>
<div class="icons">${['calc','sim','fire','alarm','hvac','plumb','lv','solar','codes'].map(ic).join('')}</div>
<div class="usage"><div class="h"><i class="dot"></i>مركز الحاسبات الهندسية<button class="mng" onclick="go('calc')">${I.cog} إدارة</button><span class="chev">${I.ch}</span></div>
<div class="stats"><div><b>152</b>حاسبة جاهزة<br><small>من 200 هدف</small></div><div style="text-align:end"><b>45</b>بطاقة في المكتبة</div></div><div class="bar"><i></i></div>
<div class="meta"><span>⟳ محدّث الآن</span><span>تتجدد الأسعار: كل أسبوع</span></div>
<div class="bal"><div class="b">آخر تحديث<br><b>الأسعار</b></div><a class="rc" href="${T.calc[2]}">${I.bolt} افتح الحاسبات<span class="chev">${I.ch}</span></a></div></div>
${sec('الجديد')}${bans('c1',[ban('sim','جديد','محاكي دوائر الكنترول','ركّب الدوائر وشغّلها وشوف الأعطال','sim'),ban('calc','','حاسبات تيار القصر والتأريض','معامل التنوع ومقاومة التأريض','calc'),ban('boq','','مقايسة الحريق BOQ','أسعار السوق المصري كل أسبوع'),ban('int','','أكاديمية المقابلات','أسئلة مهندسي الكهرباء والميكانيكا')])}
${sec('عالم الهندسة')}<div class="grid2">${tile('sim',1)}${tile('elec')}${tile('mep')}${tile('boq')}</div>
${sec('المتجر الهندسي','prod')}${bans('c2',[ban('prod','خصومات','المنتجات والمواصفات','كابلات ولوحات وقواطع'),ban('spec','جديد','المواصفات الفنية','أحدث البيانات الفنية'),ban('cable','','إدارة الكابلات','جداول واختيار المقاطع')])}
<div class="two">${['calc','lib'].map((k,i)=>`<a class="tw" href="${T[k][2]}" style="background-image:url(${T[k][1]})"><span>${i?'جديد':'الأكثر استخداماً'}</span><b>${T[k][0]}</b></a>`).join('')}</div><div class="panel">${sec('الأنظمة والخدمات','tools')}<div class="tiles4">${['power','light','lv','mv','earth','cable','gen','solar'].map(k=>t4(k)).join('')}</div>
${sec('التنفيذ','site')}<div class="hs">${['tech','site','check','meth'].map(k=>`<a class="ord" href="${T[k][2]}" style="background-image:url(${T[k][1]})"><b>${T[k][0]}</b></a>`).join('')}</div>
<div class="tiles4" style="margin-top:12px">${['fire','alarm','hvac','plumb'].map(k=>t4(k,1)).join('')}</div></div>
${sec('الكورسات والدروس','content')}<div class="hs" style="gap:12px">${['revit','acad','soft','cards','int','career'].map((k,i)=>`<a class="cp" href="${T[k][2]}"><div style="background-image:url(${T[k][1]})"><em>${['جديد','مجاني','مجاني','جديد','مجاني','جديد'][i]}</em></div>${T[k][0]}</a>`).join('')}</div>
${sec('المشاريع والأعمال','proj')}<div class="hs">${['nq','proj','dist'].map(k=>`<a class="wide" href="${T[k][2]}" style="background-image:url(${T[k][1]})"><div><h4>${T[k][0]}</h4><p>${{nq:'مقاولات عمومية وأعمال كهروميكانيكال',proj:'مساحة مشاريعك',dist:'مخطط التوزيع والـSLD'}[k]}</p></div></a>`).join('')}</div>
<div class="panel">${sec('أدوات المكتب','dash')}<div class="grid2" style="padding-top:2px">${['qa','test','rfi','sub'].map(k=>tile(k)).join('')}</div></div>
${sec('المكتبة الهندسية','lib')}<div class="hs">${['lib','codes','enc'].map(k=>`<a class="wide" href="${T[k][2]}" style="background-image:url(${T[k][1]})"><div><h4>${T[k][0]}</h4><p>مراجع وأكواد وشروحات</p></div></a>`).join('')}</div><div class="foot">م. هلال شليل · Engineer Hub</div>`,
services:()=>`<div class="ttl">الخدمات</div><button class="subbar" onclick="detail('fav')"><b>${(FAV&&FAV().length)||0}</b> العناصر المحفوظة في المفضلة<span>${I.ch}</span></button><a class="promo" href="${T.calc[2]}" style="background-image:url(${T.calc[1]})"><div><small>جديد</small><h4>اختر حاسبتك وابدأ الحساب</h4><p>أكثر من 150 حاسبة هندسية بنتائج مرتبطة بالكود</p></div></a>`+['الأنظمة الكهربائية|power,light,lv,mv,earth,cable,gen,solar','الحريق والميكانيك|fire,alarm,hvac,plumb,elv,bms','التصميم والبرامج|design,bim,acad,revit,soft,shop','التنفيذ والجودة|tech,site,check,meth,sub,qa,test,rfi'].map(s=>{const[t,l]=s.split('|');return `<div class="panel">${sec(t)}<div class="tiles4">${l.split(',').filter(k=>T[k]).map(k=>t4(k)).join('')}</div></div>`}).join('')+'<div style="height:10px"></div>',
calc:()=>`<div class="ttl">الحاسبات</div><div class="big3">${['calc','cable','earth'].map(k=>`<a href="${T[k][2]}" style="background-image:url(${T[k][1]})"><span>${T[k][0]}</span></a>`).join('')}</div>${sec('حاسبات وأدوات')}<div class="list">${['calc','sim','cable','boq','dist','tools','prod'].map(k=>row(k)).join('')}</div><div class="note">${I.shield}<div><b>احسب بأمان</b>راجع النتائج مع الكود المعتمد قبل التنفيذ.</div></div>`,
library:()=>`<div class="ttl">المكتبة</div><div class="srch">${I.search}<input id="q" placeholder="ابحث في المكتبة والكورسات" oninput="filt()"></div><div class="chips"><button class="chip on" onclick="chip(this,'')">الكل</button><button class="chip" onclick="chip(this,'كود')">أكواد</button><button class="chip" onclick="chip(this,'مقابلات')">مقابلات</button><button class="chip" onclick="chip(this,'كورس')">كورسات</button></div><div class="list" id="ll">${[...new Set(Object.keys(T).map(k=>T[k][0]))].map(t=>row(Object.keys(T).find(k=>T[k][0]==t))).join('')}</div>`,
more:()=>`<div class="ttl">المزيد<span class="ib">${I.cog}</span></div><div class="prof"><a href="${NQ}" target="_blank" rel="noopener" style="display:flex;margin:0"><img src="images/icon-192.png" alt=""></a><div><b>م. هلال شليل</b><small>01124169656</small></div><a href="https://wa.me/201124169656">واتساب</a></div>
<div class="big3">${['fav','proj','nq'].map(k=>`<a href="${T[k][2]}" style="background-image:url(${T[k][1]})"><span>${{fav:'المفضلة',proj:'مشاريعي',nq:'النقيب'}[k]}</span></a>`).join('')}</div>
<div class="note">${I.shield}<div><b>حافظ على بياناتك.</b>لا تشارك كلمات المرور أو رموز التحقق مع أي شخص.</div></div>
<div class="list"><h3>خدمات أخرى</h3>${row('nq','زيارة موقع النقيب جروب')}<a class="row" href="${H}" target="_blank" rel="noopener"><img src="assets/hub/v3/favorites.webp" alt="">موقع المهندس هلال شليل${I.ch}</a>${row('sim','محاكي دوائر الكنترول')}${row('int','أكاديمية المقابلات')}${row('career','المسار المهني')}${row('dash','لوحة التحكم')}${row('set','الإعدادات')}<a class="row" href="https://wa.me/201124169656"><img src="images/icon-192.png" alt="">تواصل واتساب${I.ch}</a></div><div class="foot">Engineer Hub</div>`};
const N=[['home','الرئيسية','home'],['services','الخدمات','grid'],['calc','الحاسبات','calc'],['library','المكتبة','book'],['more','المزيد','more']];
let cur='home',tm;
function go(p){if(!Object.prototype.hasOwnProperty.call(V,p)||typeof V[p]!=='function')p='home';cur=p;history.replaceState(0,'','#'+p);const v=document.getElementById('view');v.innerHTML=`<div class="fade">${V[p]()}</div>`;scrollTo(0,0);
document.getElementById('nav').innerHTML=N.map(n=>`<button class="${n[0]==p?'on':''}" onclick="go('${n[0]}')">${I[n[2]]}${n[1]}</button>`).join('');
document.querySelectorAll('.hs[id]').forEach(h=>{const d=document.querySelector(`.dots[data-for=${h.id}] `).children;h.onscroll=()=>{const w=h.firstElementChild.offsetWidth+10;const i=Math.min(d.length-1,Math.max(0,Math.round(Math.abs(h.scrollLeft)/w)));[...d].forEach((x,j)=>x.classList.toggle('on',i==j))}});
clearInterval(tm);const c=document.getElementById('c1');if(c)tm=setInterval(()=>{const w=c.firstElementChild.offsetWidth+10,n=c.children.length;let i=Math.round(Math.abs(c.scrollLeft)/w)+1;if(i>=n)i=0;c.scrollTo({left:(document.dir=='rtl'?-1:1)*i*w,behavior:'smooth'})},3500)}
let cat='';function filt(){const q=document.getElementById('q').value.trim();document.querySelectorAll('#ll .row').forEach(r=>r.style.display=(r.textContent.includes(q)&&r.textContent.includes(cat))?'':'none')}
function chip(b,c){document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');cat=c;filt()}
setTimeout(()=>{const o=document.getElementById('splash');o&&o.classList.add('out');setTimeout(()=>o&&o.remove(),500)},900);
go(location.hash.slice(1));
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const d=document.createElement('div');d.className='install';d.style.display='flex';d.innerHTML='ثبّت التطبيق على هاتفك <button>تثبيت</button><span class="ix" style="padding:4px 8px;font-size:18px;opacity:.7">✕</span>';d.onclick=e=>{if(e.target.classList.contains('ix')){d.remove();return}dp.prompt();d.remove()};setTimeout(()=>d.remove(),9000);document.body.append(d)});
/* ===== sheets ===== */
const DESC={calc:'أكثر من 150 حاسبة هندسية: كابلات، قواطع، محولات، مضخات، تأريض وغيرها، بنتائج مرتبطة بالكود.',sim:'ركّب دوائر كنترول بقطع حقيقية وشغّلها وشاهد الأعطال والحمايات.',fire:'شبكات الحريق والمضخات والخزانات والمقايسة بأسعار السوق المصري.',alarm:'لوحات الإنذار والكاشفات والدوائر ومخططات التنفيذ.',hvac:'تنسيق التكييف مع الكهرباء والصحي وأحمال الأجهزة.',plumb:'تنسيق أعمال الصحي ومحطات الرفع والمضخات.',power:'أنظمة القوى والتوزيع واللوحات والمحولات.',light:'تصميم الإضاءة والشدة واللوكس واختيار الوحدات.',lv:'لوحات الجهد المنخفض والقواطع والحماية والتنسيق.',mv:'الجهد المتوسط والمحولات والخلايا ومحطات التوزيع.',earth:'التأريض والصواعق وحساب المقاومة ومتطلبات الأمان.',cable:'جداول الكابلات واختيار المقاطع وهبوط الجهد والتحميل.',gen:'المولدات وUPS وأحمال البدء وتنسيق التغذية.',solar:'تصميم أنظمة الطاقة الشمسية وحساب الألواح والإنفرتر.',boq:'حصر وكميات ومقايسة بالأسعار المتوسطة للسوق المصري.',int:'أسئلة مقابلات لكهرباء وميكانيكا MEP بمستويات خبرة مختلفة.',nq:'النقيب جروب للمقاولات العمومية وأعمال الكهروميكانيكال.',proj:'مساحة مشاريعك: أضف وتابع أعمالك.',codes:'الأكواد والمعايير المرجعية للتصميم والتنفيذ.',lib:'مراجع وشروحات وملفات PDF وروابط كورسات.'};
const U2K={};Object.keys(T).forEach(k=>{if(!U2K[T[k][2]])U2K[T[k][2]]=k});
const appEl=()=>document.getElementById('app');let SH=null;
function mk(){if(SH)return;const d=document.createElement('div');d.className='dim';d.onclick=closeSheet;const s=document.createElement('div');s.className='sheet';document.body.append(d,s);SH={d,s}}
function openSheet(title,body,full){mk();SH.s.className='sheet'+(full?' full':'');SH.s.innerHTML=`<div class="sh"><h3>${title}</h3><button class="x" onclick="closeSheet()">✕</button></div><div class="sb">${body}</div>`;
setTimeout(()=>{SH.d.classList.add('on');SH.s.classList.add('on');const a=appEl();a.style.transform='scale(.93) translateY(24px)';a.style.borderRadius='28px';a.style.filter='brightness(.8)'},40);
if(!history.state||!history.state.sh)history.pushState({sh:1},'')}
function closeSheet(pop){if(!SH||!SH.s.classList.contains('on'))return;SH.d.classList.remove('on');SH.s.classList.remove('on');const a=appEl();a.style.transform='';a.style.borderRadius='';a.style.filter='';if(pop!==true&&history.state&&history.state.sh)history.back()}
addEventListener('popstate',()=>closeSheet(true));
function detail(k){const t=T[k],rel=Object.keys(T).filter(x=>x!=k&&T[x][2]!=t[2]).sort(()=>0).slice(0,5);
openSheet(t[0],`<div class="hero" style="background-image:url(${t[1]})"><h4>${t[0]}</h4></div><p class="d">${DESC[k]||'قسم '+t[0]+' ضمن Engineer Hub: شروحات وحاسبات وملفات جاهزة للمهندسين.'}</p><button class="cta" onclick="embed('${k}')">${I.bolt} فتح ${t[0]}</button><h5>أقسام ذات صلة</h5><div class="list">${rel.map(x=>`<a class="row" href="${T[x][2]}"><img src="${T[x][1]}" alt="">${T[x][0]}${I.ch}</a>`).join('')}</div>`)}
function embed(k){const t=T[k];openSheet(t[0],`<iframe src="${t[2]}" title="${t[0]}" loading="eager"></iframe>`,true)}
function usage(){openSheet('استخدامي',`<div class="xrow" style="border:0;color:var(--mu)">⟳ تم التحديث الآن</div><div class="xrow" style="border:0"><b>الباقة <small style="color:var(--mu)">(مكتب هندسي)</small></b></div>
<div class="plan"><span class="ring" style="--p:76"></span><div><b>152 حاسبة جاهزة</b><small>من أصل 200 هدف</small></div></div><div class="plan"><span class="ring" style="--p:45"></span><div><b>45 بطاقة في المكتبة</b><small>تُضاف باستمرار</small></div></div>
<div class="xrow"><b>إضافات</b>محاكي دوائر الكنترول المجاني<div class="bar"><i style="width:100%"></i></div><small style="color:var(--mu)">متاح الآن</small></div><div class="xrow"><b>تحديث الأسعار</b>أسعار السوق المصري تتجدد كل أسبوع<div class="bar"><i style="width:70%"></i></div></div><button class="cta" onclick="closeSheet();go('calc')">${I.bolt} افتح الحاسبات</button>`)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href],button.mng');if(!a)return;if(a.classList.contains('mng')){e.preventDefault();e.stopImmediatePropagation();usage();return}
const h=a.getAttribute('href');if(a.classList.contains('rc')&&a.closest('.usage')){e.preventDefault();e.stopImmediatePropagation();embed('calc');return}
if(a.dataset.more){e.preventDefault();e.stopImmediatePropagation();openSheet('كل الحاسبات',`<iframe src="${h}"></iframe>`,true);return}
const k=U2K[h];if(k&&!a.closest('.sh')){e.preventDefault();detail(k)}},true);
document.querySelectorAll('.mng').forEach(b=>b.onclick=null);
(function(){const q=new URLSearchParams(location.search);if(q.get('d'))setTimeout(()=>{try{detail(q.get("d"))}catch(e){document.title="ERR "+e.message}},1100);if(q.get('u'))setTimeout(usage,1100);if(q.get('e'))setTimeout(()=>embed(q.get('e')),1100)})();
/* ===== native calculators ===== */
const CC={design:'التصميم',takeoff:'الحصر',construction:'الإنشاءات',mep:'MEP',protection:'الحماية'};
let ccat='',cq='';
const cimg=c=>c.img||'assets/hub/v2/calculators.webp';
function ccards(){return CALCULATORS.filter(c=>(!ccat||c.category==ccat)&&(!cq||(c.name+c.desc+(c.nameEn||'')).toLowerCase().includes(cq.toLowerCase()))).map(c=>`<button class="cc" onclick="calcOpen('${c.id}')"><i style="background-image:url(${cimg(c)})"></i><b>${c.name}</b><small>${(c.desc||'').slice(0,60)}</small></button>`).join('')||'<p class="foot">لا توجد نتائج</p>'}
V.calc=()=>`<div class="ttl">الحاسبات</div><div class="srch">${I.search}<input placeholder="ابحث في الحاسبات" oninput="cq=this.value;document.getElementById('cg').innerHTML=ccards()"></div>
<div class="chips"><button class="chip ${ccat?'':'on'}" onclick="cset(this,'')">الكل</button>${Object.keys(CC).map(k=>`<button class="chip ${ccat==k?'on':''}" onclick="cset(this,'${k}')">${CC[k]}</button>`).join('')}</div>
<div class="cgrid" id="cg">${ccards()}</div><div class="note">${I.shield}<div><b>احسب بأمان</b>راجع النتائج مع الكود المعتمد قبل التنفيذ. هذه حاسبات تقديرية.</div></div>
<div class="list" style="margin-top:6px"><h3>المزيد من الحاسبات</h3><a class="row" href="${H}calculators.html" data-more="1"><img src="assets/hub/v2/calculators.webp" alt="">كل الحاسبات (أكثر من 150)${I.ch}</a></div>`;
function cset(b,k){ccat=k;document.querySelectorAll('.chips .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('cg').innerHTML=ccards()}
function calcOpen(id){const c=CALCULATORS.find(x=>x.id==id);if(c.externalUrl&&!c.inputs){openSheet(c.name,`<iframe src="${H}${c.externalUrl}"></iframe>`,true);return}
const f=c.inputs.map(i=>`<div class="fld"><label>${i.label} ${i.unit?`<em>(${i.unit})</em>`:''}</label>${i.type=='select'?`<select id="f_${i.id}">${i.options.map(o=>`<option value="${o.value}" ${i.default==o.value?'selected':''}>${o.label}</option>`).join('')}</select>`:`<input id="f_${i.id}" type="number" inputmode="decimal" step="${i.step||'any'}" ${i.min!==undefined?`min="${i.min}"`:''} ${i.max!==undefined?`max="${i.max}"`:''} value="${i.default!==undefined?i.default:''}" placeholder="${i.placeholder||''}"></div>`.replace('</div>','')}</div>`).join('');
openSheet(c.name,`<div class="hero" style="background-image:url(${cimg(c)});aspect-ratio:2.4"><h4>${c.name}</h4></div><p class="d">${c.desc||''}</p>${f}<button class="cta" onclick="calcRun('${id}')">${I.bolt} احسب</button><div id="rs"></div>`)}
function calcRun(id){const c=CALCULATORS.find(x=>x.id==id),v={};c.inputs.forEach(i=>{const e=document.getElementById('f_'+i.id);v[i.id]=e.value});
let r;try{r=c.calculate(v)}catch(e){r={error:'تحقق من المدخلات'}}const o=document.getElementById('rs');
if(!r||r.error){o.innerHTML=`<div class="res"><div class="err">${r&&r.error||'تحقق من المدخلات'}</div></div>`;return}
o.innerHTML=`<div class="res"><div class="g">${(r.results||[]).map(x=>`<div><small>${x.label}</small><b>${x.value} <span>${x.unit||''}</span></b></div>`).join('')}</div></div>
${r.formula?`<div class="box2"><h6>المعادلة</h6><code>${r.formula}</code></div>`:''}${r.steps&&r.steps.length?`<div class="box2"><h6>الخطوات</h6>${r.steps.join('<br>')}</div>`:''}${(r.notes||[]).length?`<div class="box2"><h6>ملاحظات</h6>${r.notes.join('<br>')}</div>`:''}${(r.references||[]).length?`<div class="box2"><h6>المراجع</h6>${r.references.join(' · ')}</div>`:''}`;o.scrollIntoView({behavior:'smooth',block:'nearest'})}
const _detail=detail,_embed=embed;
detail=function(k){if(k=='calc'){closeSheet();setTimeout(()=>go('calc'),250);return}_detail(k)};
embed=function(k){if(k=='calc'){closeSheet();setTimeout(()=>go('calc'),250);return}_embed(k)};
/* carousel slide effect */
function carFx(h){const kids=[...h.children],c=h.getBoundingClientRect(),m=c.left+c.width/2;kids.forEach(k=>{const r=k.getBoundingClientRect(),d=Math.min(1,Math.abs(r.left+r.width/2-m)/r.width);k.style.transform=`scale(${1-.07*d})`;k.style.opacity=1-.35*d})}
const _go=go;go=function(p){_go(p);document.querySelectorAll('.hs[id]').forEach(h=>{h.addEventListener('scroll',()=>carFx(h),{passive:true});carFx(h)})};
document.querySelectorAll('.hs[id]').forEach(h=>{h.addEventListener('scroll',()=>carFx(h),{passive:true});carFx(h)});

(function(){const q=new URLSearchParams(location.search);if(q.get('c'))setTimeout(()=>{calcOpen(q.get('c'));if(q.get('r'))setTimeout(()=>calcRun(q.get('c')),800)},1100);if(q.get('t'))setTimeout(()=>go(q.get('t')),900)})();
/* ===== unified native calculators (hub + data) ===== */
const GROUPS=[['elec','كهرباء','⚡','linear-gradient(135deg,#fde68a,#f59e0b)',/volt|cable|current|power3|transformer|generator|ups|lux|busbar|cap|motor|shortC|pf|earth|insul|rcd|conduit|thd|ev|panel|demand|energyCost|lightning|bend|adiabatic|maxCable|conductor|solarDc|luxO|lighting|tray|lift|battery|simplePayback|pvArray|solarBattery|transformerEff/i],
['fire','حريق وإنذار','🔥','linear-gradient(135deg,#fca5a5,#dc2626)',/fire|sprinkler|standpipe|hydrant|alarm|detector/i],
['hvac','تكييف وتهوية','❄️','linear-gradient(135deg,#a5f3fc,#0891b2)',/duct|ach|vent|fan|air|cool|chill|cop|eer|dew|heat|mixed|grille|co2|wallU|boiler|lmtd|condens|fresh|orifice|gas/i],
['plumb','صحي ومياه','💧','linear-gradient(135deg,#bfdbfe,#2563eb)',/pipe|pump|tank|water|pressure|drain|rain|flow|valve|npsh|head|hazen|manning|sump|chlor|zones|floor|expansion|hotWater|dhw|instant|stair|tower|gravity|hammer|static|sprink/i]];
const OTHER=['misc','أخرى وتحويلات','🧮','linear-gradient(135deg,#ddd6fe,#7c3aed)'];
function grp(id,name){const s=id+' '+name;for(const g of GROUPS){if(g[4].test(s))return g}return null}
const ALL=[];
Object.keys(HCALCS).forEach(k=>{const c=HCALCS[k];let g=grp(k,c.name);if(/convert|Convert/.test(k)||/تحويل/.test(c.name))g=null;if(/fire|Alarm/.test(k)&&g&&g[0]!='fire')g=GROUPS[1];
const gg=g||OTHER;ALL.push({id:'h_'+k,key:k,kind:'h',name:c.name,cat:gg[0],gname:gg[1],em:gg[2],bg:gg[3],fields:c.fields,run:c.run})});
CALCULATORS.filter(c=>c.inputs&&(c.category=='takeoff'||c.category=='construction'||['lighting-design','battery-bank','water-demand'].includes(c.id))).forEach(c=>ALL.push({id:'d_'+c.id,key:c.id,kind:'d',name:c.name,cat:'build',gname:'كميات وإنشاءات',em:'🏗️',bg:'linear-gradient(135deg,#fed7aa,#ea580c)',desc:c.desc,inputs:c.inputs,calculate:c.calculate,img:c.img}));
const CATS=[...GROUPS.map(g=>[g[0],g[1]]),['build','كميات وإنشاءات'],['misc','أخرى وتحويلات']];
function ccards(){const L=ALL.filter(c=>(!ccat||c.cat==ccat)&&(!cq||c.name.toLowerCase().includes(cq.toLowerCase())));
return `<div class="cnt">${L.length} حاسبة</div><div class="cl">${L.map(c=>`<button class="cr" onclick="calcOpen('${c.id}')"><span class="ci" style="background:${c.bg}">${ic2('elec')}</span><b>${c.name}<small>${c.gname}</small></b>${I.ch}</button>`).join('')||'<p class="foot">لا توجد نتائج</p>'}</div>`}
V.calc=()=>`<div class="ttl">الحاسبات</div><div class="srch">${I.search}<input placeholder="ابحث في ${ALL.length} حاسبة" oninput="cq=this.value;document.getElementById('cg').innerHTML=ccards()"></div>
<div class="chips"><button class="chip ${ccat?'':'on'}" onclick="cset(this,'')">الكل</button>${CATS.map(k=>`<button class="chip ${ccat==k[0]?'on':''}" onclick="cset(this,'${k[0]}')">${k[1]}</button>`).join('')}</div>
<div id="cg">${ccards()}</div><div class="note">${I.shield}<div><b>احسب بأمان</b>راجع النتائج مع الكود المعتمد قبل التنفيذ. هذه حاسبات تقديرية.</div></div>`;
function cset(b,k){ccat=k;document.querySelectorAll('.chips .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.getElementById('cg').innerHTML=ccards()}
function fieldHTML(i,id){const lab=i.label,u=i.unit?`<em>(${i.unit})</em>`:'',d=i.def!==undefined?i.def:i.default;
if(i.type=='select'){const o=i.opts?i.opts:i.options.map(x=>[x.value,x.label]);return `<div class="fld"><label>${lab} ${u}</label><select id="f_${id}">${o.map(x=>`<option value="${x[0]}" ${d==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div>`}
return `<div class="fld"><label>${lab} ${u}</label><input id="f_${id}" type="number" inputmode="decimal" step="any" ${i.min!==undefined?`min="${i.min}"`:''} ${i.max!==undefined?`max="${i.max}"`:''} value="${d!==undefined?d:''}" placeholder="${i.placeholder||''}"></div>`}
calcOpen=function(id){const c=ALL.find(x=>x.id==id);const F=c.kind=='h'?c.fields.map(f=>fieldHTML(f,f.k)):c.inputs.map(f=>fieldHTML(f,f.id));
openSheet(c.name,`<div class="hero" style="background:${c.bg};aspect-ratio:2.6;display:grid;place-items:center"><span style="font-size:56px;position:relative;z-index:1;width:56px;height:56px;color:#fff;display:block">${ic2('elec')}</span><h4>${c.name}</h4></div>${c.desc?`<p class="d">${c.desc}</p>`:''}${F.join('')}<button class="cta" onclick="calcRun('${id}')">${I.bolt} احسب</button><div id="rs"></div>`)};
calcRun=function(id){const c=ALL.find(x=>x.id==id),v={};const fs=c.kind=='h'?c.fields.map(f=>[f.k,f]):c.inputs.map(f=>[f.id,f]);
fs.forEach(([k,f])=>{const e=document.getElementById('f_'+k);v[k]=(f.type=='select'||c.kind=='d')?e.value:(e.value===''?NaN:Number(e.value))});
const o=document.getElementById('rs');let r;try{r=c.kind=='h'?c.run(v):c.calculate(v)}catch(e){r={error:'تحقق من المدخلات'}}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
if(!r||r.error){o.innerHTML=`<div class="res"><div class="err">${esc(r&&r.error||'تحقق من المدخلات')}</div></div>`}
else if(c.kind=='h'){const bad=Object.values(v).some(x=>typeof x=='number'&&isNaN(x));o.innerHTML=bad?`<div class="res"><div class="err">أكمل كل الحقول بأرقام صحيحة</div></div>`:`<div class="res"><div class="main">${esc(r.main)}</div>${r.note?`<div class="st ${r.status||''}">${esc(r.note)}</div>`:''}</div>${r.steps?`<div class="box2"><h6>الخطوات</h6><pre>${esc(r.steps)}</pre></div>`:''}`}
else o.innerHTML=`<div class="res"><div class="g">${(r.results||[]).map(x=>`<div><small>${esc(x.label)}</small><b>${esc(x.value)} <span>${x.unit||''}</span></b></div>`).join('')}</div></div>${r.formula?`<div class="box2"><h6>المعادلة</h6><code>${esc(r.formula)}</code></div>`:''}${r.steps&&r.steps.length?`<div class="box2"><h6>الخطوات</h6>${r.steps.map(esc).join('<br>')}</div>`:''}${(r.notes||[]).length?`<div class="box2"><h6>ملاحظات</h6>${r.notes.map(esc).join('<br>')}</div>`:''}${(r.references||[]).length?`<div class="box2"><h6>المراجع</h6>${r.references.map(esc).join(' · ')}</div>`:''}`;
o.scrollIntoView({behavior:'smooth',block:'nearest'})};
/* ===== native hub knowledge ===== */
const esc2=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const MAPF={power:'power',light:'lighting',lv:'lv',mv:'mv',earth:'earthing',cable:'cables',gen:'generator',solar:'solar',hvac:'hvac',plumb:'plumbing',bms:'bms',elv:'elv'};
const MAPC={fire:FIRE_TOPICS['fire-fighting'],alarm:FIRE_TOPICS['fire-alarm'],tech:HUB_TOPICS['technical-office']};
function cardsHTML(a){return a.map(c=>`<div class="kc"><h6>${c.ico||''} ${esc2(c.t)}<small>${esc2(c.en||'')}</small></h6><p>${esc2(c.d)}</p>${(c.pts||[]).length?`<ul>${c.pts.map(p=>`<li>${esc2(p)}</li>`).join('')}</ul>`:''}</div>`).join('')}
function fullHTML(f){return `<div class="art"><div class="blk"><h6>${esc2(f.title)}<small>${esc2(f.en)}</small></h6>${esc2(f.desc)}</div>
${(f.specs||[]).length?`<h5>المواصفات</h5><div class="kv">${f.specs.map(s=>`<div><b>${esc2(s.k)}</b><span>${esc2(s.v)}</span></div>`).join('')}</div>`:''}
${(f.workflows||[]).length?`<h5>مراحل العمل</h5><div class="tags">${f.workflows.map(w=>`<span>${esc2(w)}</span>`).join('')}</div>`:''}
${(f.sections||[]).map(s=>`<div class="blk"><h6>${esc2(s.title)}</h6><ul>${(s.items||[]).map(i=>`<li><strong>${esc2(i.n)}</strong>: ${esc2(i.d)}</li>`).join('')}</ul></div>`).join('')}</div>`}
function secHTML(a){return `<div class="art"><div class="blk"><h6>${esc2(a.title)}<small>${esc2(a.en||'')}</small></h6>${esc2(a.desc||'')}</div>${(a.sections||Object.values(a.tabs||{})).map(s=>`<div class="blk"><h6>${esc2(s.title)}<small>${esc2(s.en||'')}</small></h6>${s.body||''}${s.formula?`<pre>${s.formula}</pre>`:''}</div>`).join('')}</div>`}
function topicHTML(t){const L=(x,n)=>x&&x.length?`<div class="blk"><h6>${n}</h6><ul>${x.map(i=>`<li>${esc2(i)}</li>`).join('')}</ul></div>`:'';
return `<div class="art"><div class="blk"><h6>${esc2(t.title)}<small>${esc2(t.en)}</small></h6>${esc2(t.definition)}</div><div class="blk"><h6>الغرض</h6>${esc2(t.purpose)}</div>${L(t.components,'المكونات')}${L(t.designCriteria,'معايير التصميم')}${L(t.inputs,'المدخلات')}${t.formula?`<div class="blk"><h6>المعادلة</h6><pre>${esc2(t.formula)}</pre></div>`:''}${t.calculation?`<div class="blk"><h6>الحساب</h6><pre>${esc2(t.calculation)}</pre></div>`:''}${t.workedExample?`<div class="blk"><h6>مثال محلول</h6>${esc2(t.workedExample.inputs)}<pre>${esc2(t.workedExample.steps)}</pre><strong>${esc2(t.workedExample.result)}</strong></div>`:''}${L(t.designConsiderations,'اعتبارات التصميم')}${L(t.installation,'التركيب')}${L(t.testing,'الاختبار')}${L(t.qaqc,'الجودة QA/QC')}${L(t.commonMistakes,'أخطاء شائعة')}${L(t.siteTips,'نصائح الموقع')}${L(t.designTips,'نصائح التصميم')}${L(t.relatedStandards,'المعايير')}</div>`}
const ART=[];Object.keys(TOPIC_CONTENT).forEach(k=>ART.push({id:'tc_'+k,title:TOPIC_CONTENT[k].title,en:TOPIC_CONTENT[k].en,cat:'مقالات هندسية',html:()=>secHTML(TOPIC_CONTENT[k])}));
Object.keys(UC_TOPICS).forEach(k=>ART.push({id:'uc_'+k,title:UC_TOPICS[k].title,en:UC_TOPICS[k].en,cat:'مقالات هندسية',html:()=>secHTML(UC_TOPICS[k])}));
Object.keys(TOPICS).forEach(k=>{if(!ART.some(a=>a.title==TOPICS[k].title))ART.push({id:'tp_'+k,title:TOPICS[k].title,en:TOPICS[k].en,cat:'مقالات هندسية',html:()=>topicHTML(TOPICS[k])})});
Object.keys(FULL_SYSTEMS).forEach(k=>ART.push({id:'fs_'+k,title:FULL_SYSTEMS[k].title,en:FULL_SYSTEMS[k].en,cat:'الأنظمة',html:()=>fullHTML(FULL_SYSTEMS[k])}));
Object.keys(MOCK_QUESTIONS).forEach(k=>ART.push({id:'mq_'+k,title:'مقابلة: '+MOCK_QUESTIONS[k].title,en:MOCK_QUESTIONS[k].questions.length+' سؤال',cat:'مقابلات',quiz:k}));
let lcat='',lq='';
function lrows(){return ART.filter(a=>(!lcat||a.cat==lcat)&&(!lq||(a.title+a.en).toLowerCase().includes(lq.toLowerCase()))).map(a=>`<button class="cr" onclick="artOpen('${a.id}')"><span class="ci" style="background:linear-gradient(135deg,#bae6fd,#0891b2)">${a.quiz?'🎯':a.cat=='الأنظمة'?'🏗️':'📘'}</span><b>${esc2(a.title)}<small>${esc2(a.en)} · ${a.cat}</small></b>${I.ch}</button>`).join('')||'<p class="foot">لا توجد نتائج</p>'}
V.library=()=>`<div class="ttl">المكتبة</div><div class="srch">${I.search}<input placeholder="ابحث في ${ART.length} موضوع" oninput="lq=this.value;document.getElementById('lg').innerHTML=lrows()"></div><div class="chips">${[['','الكل'],['مقالات هندسية','مقالات'],['الأنظمة','الأنظمة'],['مراجع','مراجع'],['مقابلات','مقابلات']].map(c=>`<button class="chip ${lcat==c[0]?'on':''}" onclick="lcat='${c[0]}';document.querySelectorAll('.chips .chip').forEach(x=>x.classList.remove('on'));this.classList.add('on');document.getElementById('lg').innerHTML=lrows()">${c[1]}</button>`).join('')}</div><div class="cl" id="lg">${lrows()}</div><div class="foot" style="padding-bottom:30px"></div>`;
function artOpen(id){const a=ART.find(x=>x.id==id);if(a.quiz)return quiz(a.quiz);openSheet(esc2(a.title),a.html())}
let QZ=null;
function quiz(k){const q=MOCK_QUESTIONS[k];QZ={k,i:0,list:q.questions.slice().sort(()=>Math.random()-.5)};qshow(true)}
function qshow(first){const q=QZ.list[QZ.i],t=MOCK_QUESTIONS[QZ.k].title;const body=`<div class="qz"><div class="meta2"><bdi>${QZ.i+1} / ${QZ.list.length}</bdi> · <bdi>${esc2(q.dimension)}</bdi> · <bdi>${{jr:'مبتدئ',mid:'متوسط',sr:'خبير'}[q.lv]||esc2(q.lv)}</bdi></div><div class="q">${esc2(q.q)}</div><div id="qa"></div></div><div class="btns"><button class="cta alt" onclick="document.getElementById('qa').innerHTML='<div class=ans>${esc2(q.sample).replace(/'/g,'&#39;')}<br><br><b>Keywords:</b> ${esc2((q.keywords||[]).join(' · ')).replace(/'/g,'&#39;')}</div>'">اكشف الإجابة</button><button class="cta" onclick="QZ.i=(QZ.i+1)%QZ.list.length;qshow()">التالي</button></div>`;
if(first)openSheet('مقابلة: '+esc2(t),body);else document.querySelector('.sb').innerHTML=body}
const _detail2=detail;
detail=function(k){const hc=MAPC[k]?cardsHTML(MAPC[k]):(MAPF[k]&&FULL_SYSTEMS[MAPF[k]]?fullHTML(FULL_SYSTEMS[MAPF[k]])+(k=='power'?`<div class="art"><h5>مواضيع القوى بالتفصيل</h5>${cardsHTML(SYS_TOPICS.power)}</div>`:''):null);
if(k=='int'){openSheet('أكاديمية المقابلات',`<div class="cl" style="padding-top:14px">${Object.keys(MOCK_QUESTIONS).map(x=>`<button class="cr" onclick="quiz('${x}')"><span class="ci" style="background:linear-gradient(135deg,#bae6fd,#0891b2)">${ic2('target')}</span><b>${esc2(MOCK_QUESTIONS[x].title)}<small>${MOCK_QUESTIONS[x].questions.length} سؤال</small></b>${I.ch}</button>`).join('')}</div>`);return}
if(!hc)return _detail2(k);const t=T[k];openSheet(t[0],`<div class="hero" style="background-image:url(${t[1]})"><h4>${t[0]}</h4></div>${MAPC[k]?`<div class="art">${hc}</div>`:hc}<div style="height:16px"></div>`)};
/* ===== SVG icons + more native data ===== */
const SV=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const ICN={elec:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',fire:'<path d="M12 22c4 0 7-2.700 7-7 0-3-2-5-3-7-1 2-2 2.500-3 2.500C14 7 12 4 11 2 8 5 5 9 5 15c0 4.300 3 7 7 7z"/>',hvac:'<path d="M12 3v18M4.500 7.500l15 9M19.500 7.500l-15 9M9 4l3 2 3-2M9 20l3-2 3 2"/>',plumb:'<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',build:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',misc:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M9 7h6"/>',sys:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'};
const ic2=k=>SV(ICN[k]||ICN.misc);
ALL.forEach(c=>{c.ek=c.cat=='elec'?'elec':c.cat=='fire'?'fire':c.cat=='hvac'?'hvac':c.cat=='plumb'?'plumb':c.cat=='build'?'build':'misc'});
ccards=function(){const L=ALL.filter(c=>(!ccat||c.cat==ccat)&&(!cq||c.name.toLowerCase().includes(cq.toLowerCase())));
return `<div class="cnt">${L.length} حاسبة</div><div class="cl">${L.map(c=>`<button class="cr" onclick="calcOpen('${c.id}')"><span class="ci" style="background:${c.bg}">${ic2(c.ek)}</span><b>${c.name}<small>${c.gname}</small></b>${I.ch}</button>`).join('')||'<p class="foot">لا توجد نتائج</p>'}</div>`};
const _co=calcOpen;calcOpen=function(id){_co(id);const c=ALL.find(x=>x.id==id),h=document.querySelector('.sheet .hero');if(h){const sp=h.querySelector('span');if(sp)sp.outerHTML=ic2(c.ek).replace('<svg','<svg class="big"')}};
lrows=function(){return ART.filter(a=>(!lcat||a.cat==lcat)&&(!lq||(a.title+a.en).toLowerCase().includes(lq.toLowerCase()))).map(a=>`<button class="cr" onclick="artOpen('${a.id}')"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2(a.quiz?'target':a.cat=='الأنظمة'?'sys':'book')}</span><b>${esc2(a.title)}<small>${esc2(a.en)} · ${a.cat}</small></b>${I.ch}</button>`).join('')||'<p class="foot">لا توجد نتائج</p>'};
cardsHTML=function(a){return a.map(c=>`<div class="kc"><h6>${esc2(c.t)}<small>${esc2(c.en||'')}</small></h6><p>${esc2(c.d)}</p>${(c.pts||[]).length?`<ul>${c.pts.map(p=>`<li>${esc2(p)}</li>`).join('')}</ul>`:''}</div>`).join('')};
/* generic renderer */
const TK=['title','t','name','n','q','topic','code','ar','step','no','year','what'];
function gen(v,top){if(v==null)return'';if(typeof v!='object')return esc2(v);
if(Array.isArray(v)){if(!v.length)return'';if(v.every(x=>typeof x!='object'))return `<ul>${v.map(x=>`<li>${esc2(x)}</li>`).join('')}</ul>`;
if(v.every(Array.isArray))return `<table class="gt">${v.map(r=>`<tr>${r.map(c=>`<td>${esc2(c)}</td>`).join('')}</tr>`).join('')}</table>`;
return v.map(o=>typeof o!='object'?`<div class="kc">${esc2(o)}</div>`:card(o)).join('')}
return Object.keys(v).map(k=>`<div class="lab">${esc2(k)}</div>${gen(v[k])}`).join('')}
function card(o){const tk=TK.find(k=>typeof o[k]=='string'||typeof o[k]=='number');const rest=Object.keys(o).filter(k=>k!=tk&&!['id','icon','ico','color','progress'].includes(k));
return `<div class="kc">${tk?`<h6>${esc2(o[tk])}</h6>`:''}${rest.map(k=>{const x=o[k];return typeof x=='object'&&x?`<div class="lab">${esc2(k)}</div>${gen(x)}`:`<p><span class="lab">${esc2(k)}</span> ${esc2(x)}</p>`}).join('')}</div>`}
function mto(){return Object.keys(MTO_CATEGORIES).map(k=>{const it=MTO_CATEGORIES[k].items||[];return `<div class="blk"><h6>${esc2(k)}</h6><table class="gt"><tr><th>البند</th><th>الكمية</th><th>الوحدة</th><th>السعر</th><th>الإجمالي</th></tr>${it.map(i=>`<tr><td>${esc2(i.name)}</td><td>${i.qty}</td><td>${esc2(i.unit)}</td><td>${i.rate}</td><td>${(i.qty*i.rate).toLocaleString('en')}</td></tr>`).join('')}</table></div>`}).join('')}
const vl=t=>VIDEO_LESSONS.filter(x=>!t||new RegExp(t,'i').test(x.topic+x.title));
const HD={revit:()=>[['عن البرنامج',SOFTWARE_DETAIL.Revit],['دروس فيديو',vl('Revit')],['خارطة طريق مهندس BIM',SOFTWARE_ROADMAPS['bim-engineer']]],
acad:()=>[['عن البرنامج',SOFTWARE_DETAIL.AutoCAD],['دروس فيديو',vl('AutoCAD')],['بلوكات CAD',DOWNLOADS_DATA['CAD Blocks']]],
soft:()=>[['البرامج',SOFTWARE],['تفاصيل البرامج',SOFTWARE_DETAIL],['خرائط الطريق',SOFTWARE_ROADMAPS]],
bim:()=>[['مراحل المشروع',WORKFLOW_DETAIL],['عائلات Revit',DOWNLOADS_DATA['Revit Families']]],
codes:()=>[['الأكواد',CODES],['قواعد الكود',CODE_RULES],['مقارنة الأكواد',CODE_COMPARISONS]],
boq:()=>[['__mto']],qa:()=>[['خطة الفحص ITP',ITP_DATA],['بنود الفحص',INSPECTION_ITEMS],['نماذج الاختبار',TC_FORMS]],
rfi:()=>[['سجل المخططات',DRAWING_REGISTER_DATA],['حقول التقرير',REPORT_FIELDS]],sub:()=>[['التسليم',HANDOVER_ITEMS],['قوالب',DOWNLOADS_DATA.Templates]],
shop:()=>[['مخططات التنفيذ',SHOP_DRAWINGS]],check:()=>[['بنود الفحص',INSPECTION_ITEMS],['بنود التسليم',HANDOVER_ITEMS]],test:()=>[['نماذج الاختبار',TC_FORMS]],
meth:()=>[['خطة الفحص ITP',ITP_DATA],['مراحل العمل',WORKFLOW_DETAIL]],design:()=>[['تفاصيل التصميم',DETAILS_LIB]],det:()=>[['التفاصيل',DETAILS_LIB],['مقارنات',COMPARISONS]],
mist:()=>[['أخطاء شائعة',MISTAKES],['حوادث وإخفاقات',FAILURES]],res:()=>[['قنوات',YOUTUBE_CHANNELS],['قاموس',DICTIONARY]],cards:()=>[['القاموس',DICTIONARY]],
career:()=>[['مسارات مهنية',CAREER_ROADMAPS],['خرائط طريق البرامج',SOFTWARE_ROADMAPS]],lib:()=>[['المعادلات',FORMULAS_LIB],['القاموس',DICTIONARY]],enc:()=>[['القاموس',DICTIONARY],['المعادلات',FORMULAS_LIB]],site:()=>[['مراحل العمل',WORKFLOW_DETAIL]]};
function hdHTML(k){return '<div class="art">'+HD[k]().map(([t,d])=>t=='__mto'?`<p style="margin:6px 0;font-size:12px;color:#64748b">الأسعار تقديرية للتوضيح.</p>`+mto():`<div class="blk"><h6>${esc2(t)}</h6></div>${gen(d)}`).join('')+'</div>'}
const _detail3=detail;
detail=function(k){if(HD[k]&&!MAPC[k]&&!MAPF[k]&&k!='int'){const t=T[k];openSheet(t[0],`<div class="hero" style="background-image:url(${t[1]})"><h4>${t[0]}</h4></div>${hdHTML(k)}<div style="height:16px"></div>`);return}_detail3(k)};
[['codes','الأكواد والمعايير'],['mist','الأخطاء الشائعة وإخفاقات'],['boq','BOQ والحصر'],['qa','الجودة QA/QC'],['revit','ريفيت'],['acad','أوتوكاد'],['soft','أكاديمية البرامج'],['lib','معادلات وقاموس']].forEach(([k,t])=>ART.push({id:'hd_'+k,title:t,en:'Reference',cat:'مراجع',html:()=>hdHTML(k)}));
const _ao=artOpen;
lrows=(function(old){return old})(lrows);
V.library=(o=>()=>o().replace("['الأنظمة','الأنظمة']","['الأنظمة','الأنظمة']"))(V.library);
/* ===== remaining tiles native ===== */
const noEmo=s=>String(s||'').replace(/^[^\p{L}\p{N}]+/u,'');
function encSec(s){const t=s.title?`<h6>${esc2(noEmo(s.title))}</h6>`:'';
if(s.type=='formula')return `<div class="blk">${t}<pre>${esc2(s.formula)}</pre>${s.units?`<small>${esc2(s.units)}</small>`:''}${(s.variants||[]).length?`<pre>${s.variants.map(esc2).join('\n')}</pre>`:''}</div>`;
if(s.type=='list')return `<div class="blk">${t}<ul>${(s.items||[]).map(i=>`<li>${esc2(i)}</li>`).join('')}</ul></div>`;
if(s.type=='table')return `<div class="blk">${t}<table class="gt"><tr>${(s.headers||[]).map(h=>`<th>${esc2(h)}</th>`).join('')}</tr>${(s.rows||[]).map(r=>`<tr>${r.map(c=>`<td>${esc2(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
return `<div class="blk">${t}${esc2(s.content||s.text||'')}${s.items?`<ul>${s.items.map(i=>`<li>${esc2(typeof i=='object'?JSON.stringify(i):i)}</li>`).join('')}</ul>`:''}</div>`}
function encCat(i){const c=ENCYCLOPEDIA[i];openSheet(esc2(c.name),`<div class="art"><div class="blk">${esc2(c.desc)}</div></div><div class="cl" style="padding-top:6px">${c.topics.map((t,j)=>`<button class="cr" onclick="encTopic(${i},${j})"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2('book')}</span><b>${esc2(t.title)}<small>${esc2(t.titleEn||'')}</small></b>${I.ch}</button>`).join('')}</div><div style="height:16px"></div>`)}
function encTopic(i,j){const t=ENCYCLOPEDIA[i].topics[j];openSheet(esc2(t.title),`<div class="art"><div class="blk"><h6>${esc2(t.title)}<small>${esc2(t.titleEn||'')}</small></h6>${esc2(t.summary||'')}</div>${(t.sections||[]).map(encSec).join('')}</div><div style="height:16px"></div>`)}
const CTYPE={document:'مستند',video:'فيديو',program:'برنامج',link:'رابط',course:'كورس'};
function contentList(){openSheet('الدورات والمحتوى',`<div class="cl" style="padding-top:14px">${CONTENT.map((c,i)=>`<button class="cr" onclick="contentOpen(${i})"><img src="${c.cover||'assets/hub/v2/career.webp'}" alt="" onerror="this.src=\x27assets/hub/v2/career.webp\x27"><b>${esc2(c.title)}<small>${CTYPE[c.type]||c.type}</small></b>${I.ch}</button>`).join('')}</div><div style="height:16px"></div>`)}
function contentOpen(i){const c=CONTENT[i];openSheet(esc2(c.title),`<div class="hero" style="background-image:url(${c.cover||'assets/hub/v2/career.webp'}),url(assets/hub/v2/career.webp)"><h4>${esc2(c.title)}</h4></div><p class="d">${esc2(c.description)}</p>${c.url?`<a class="cta" style="text-decoration:none" href="${c.url}" target="_blank" rel="noopener">فتح ${CTYPE[c.type]||'الرابط'}</a>`:''}`)}
const FAV=()=>JSON.parse(localStorage.getItem('eh_fav')||'[]');
function favToggle(id,b){let f=FAV();f=f.includes(id)?f.filter(x=>x!=id):[...f,id];localStorage.setItem('eh_fav',JSON.stringify(f));b.classList.toggle('on',f.includes(id))}
function addStar(id){const h=document.querySelector('.sheet .sh');if(!h||h.querySelector('.star'))return;const b=document.createElement('button');b.className='star'+(FAV().includes(id)?' on':'');b.innerHTML=SV('<path d="M12 3l2.800 5.700 6.200.9-4.500 4.400 1 6.200L12 17.300 6.500 20.200l1-6.200L3 9.600l6.200-.9z"/>');b.onclick=()=>favToggle(id,b);h.insertBefore(b,h.querySelector('.x'))}
const _co2=calcOpen;calcOpen=function(id){_co2(id);addStar('c:'+id)};
const _ao2=artOpen;artOpen=function(id){_ao2(id);if(!ART.find(x=>x.id==id).quiz)addStar('a:'+id)};
function favList(){const f=FAV();const rows=f.map(x=>{const[t,id]=[x[0],x.slice(2)];if(t=='c'){const c=ALL.find(y=>y.id==id);return c?`<button class="cr" onclick="calcOpen('${id}')"><span class="ci" style="background:${c.bg}">${ic2(c.ek)}</span><b>${c.name}<small>حاسبة</small></b>${I.ch}</button>`:''}const a=ART.find(y=>y.id==id);return a?`<button class="cr" onclick="artOpen('${id}')"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2('book')}</span><b>${esc2(a.title)}<small>${a.cat}</small></b>${I.ch}</button>`:''}).join('');
openSheet('المفضلة',rows?`<div class="cl" style="padding-top:14px">${rows}</div>`:`<p class="d" style="margin-top:20px;text-align:center">لا توجد عناصر في المفضلة بعد. اضغط النجمة داخل أي حاسبة أو موضوع لحفظه.</p>`)}
function dash(){openSheet('لوحة التحكم',`<div class="stg"><div><b>${ALL.length}</b><small>حاسبة</small></div><div><b>${ART.length}</b><small>موضوع في المكتبة</small></div><div><b>${ENCYCLOPEDIA.reduce((n,c)=>n+c.topics.length,0)}</b><small>مقال في الموسوعة</small></div><div><b>${CONTENT.length}</b><small>كورس ومحتوى</small></div><div><b>${Object.keys(MOCK_QUESTIONS).reduce((n,k)=>n+MOCK_QUESTIONS[k].questions.length,0)}</b><small>سؤال مقابلة</small></div><div><b>${FAV().length}</b><small>في المفضلة</small></div></div><div class="cl"><button class="cr" onclick="go('calc');closeSheet()"><span class="ci" style="background:linear-gradient(135deg,#fde68a,#f59e0b)">${ic2('elec')}</span><b>افتح الحاسبات</b>${I.ch}</button></div>`)}
function setTheme(r){document.body.classList.toggle('red',r);localStorage.setItem('eh_theme',r?'red':'blue');const m=document.querySelector('meta[name=theme-color]');if(m)m.content=r?'#f7dadd':'#d9f1fa'}
if(localStorage.getItem('eh_theme')==='red')document.body.classList.add('red');
function settings(){openSheet('الإعدادات',`<div class="cl" style="padding-top:14px"><button class="cr" onclick="setTheme(!document.body.classList.contains('red'));this.querySelector('small').textContent=document.body.classList.contains('red')?'الثيم الأحمر مفعّل':'الثيم الأزرق والذهبي مفعّل'"><span class="ci">${ic2('misc')}</span><b>تبديل الثيم<small>أزرق وذهبي / أحمر</small></b>${I.ch}</button><button class="cr" onclick="localStorage.removeItem('eh_fav');this.querySelector('small').textContent='تم المسح'"><span class="ci" style="background:linear-gradient(135deg,#fecaca,#dc2626)">${ic2('misc')}</span><b>مسح المفضلة<small>حذف العناصر المحفوظة على هذا الجهاز</small></b>${I.ch}</button><button class="cr" onclick="caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>location.reload())"><span class="ci" style="background:linear-gradient(135deg,#bae6fd,#0891b2)">${ic2('sys')}</span><b>تحديث التطبيق<small>مسح الذاكرة المؤقتة وإعادة التحميل</small></b>${I.ch}</button></div><div class="foot">Engineer Hub · م. هلال شليل</div>`)}
function mepList(){openSheet('هندسة MEP',`<div class="art">${Object.keys(FULL_SYSTEMS).map(k=>`<div class="kc" onclick="artOpen('fs_${k}')"><h6>${esc2(FULL_SYSTEMS[k].title)}<small>${esc2(FULL_SYSTEMS[k].en)}</small></h6><p>${esc2(FULL_SYSTEMS[k].desc)}</p></div>`).join('')}</div>`)}
function nqSheet(){openSheet('النقيب جروب',`<div class="hero" style="background-image:url(assets/hub/v3/site-execution.webp)"><h4>النقيب جروب</h4></div><div style="text-align:center;padding:4px 20px"><img src="images/nq-logo.png" alt="" style="width:60%"></div><p class="d">مقاولات عمومية وأعمال كهروميكانيكال.<br>رئيس مجلس الإدارة والرئيس التنفيذي: م. هلال شليل</p><a class="cta" style="text-decoration:none" href="${NQ}" target="_blank" rel="noopener">زيارة موقع النقيب جروب</a>`)}
function projSheet(){openSheet('مساحة المشاريع',`<p class="d" style="margin-top:24px;text-align:center">لا توجد مشاريع مضافة بعد.<br>سيظهر هنا ما تضيفه من أعمال ومشاريع.</p><div class="cl"><button class="cr" onclick="nqSheet()"><span class="ci" style="background:linear-gradient(135deg,#fde68a,#f59e0b)">${ic2('build')}</span><b>النقيب جروب<small>المقاولات والأعمال الكهروميكانيكية</small></b>${I.ch}</button></div>`)}
const _detail4=detail;
detail=function(k){const m={enc:()=>openSheet('الموسوعة الهندسية',`<div class="cl" style="padding-top:14px">${ENCYCLOPEDIA.map((c,i)=>`<button class="cr" onclick="encCat(${i})"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2('book')}</span><b>${esc2(c.name)}<small>${c.topics.length} مقال</small></b>${I.ch}</button>`).join('')}</div>`),content:contentList,fav:favList,dash,set:settings,mep:mepList,nq:nqSheet,proj:projSheet,theory:()=>detail('enc')};
if(m[k]){m[k]();return}_detail4(k)};
/* ===== round 8: products, specs, theory, tools, distribution native ===== */
function listKC(title,img,arr,mk){openSheet(title,`<div class="hero" style="background-image:url(${img})"><h4>${title}</h4></div><div class="art">${arr.map(mk).join('')}</div><div style="height:16px"></div>`)}
const pnote='<p style="margin:6px 0;font-size:12px;color:#64748b">معلومات عامة للتعريف. راجع الداتاشيت الرسمي قبل الاعتماد.</p>';
function prodList(){const t=T.prod;openSheet('المنتجات والمعدات',`<div class="hero" style="background-image:url(${t[1]})"><h4>المنتجات والمعدات</h4></div><div class="art">${pnote}${PRODUCTS.map(p=>`<div class="kc"><h6>${esc2(p.name)}<small>${esc2([p.manufacturer,p.model].filter(Boolean).join(' · '))}</small></h6><p>${esc2(p.description||'')}</p></div>`).join('')}</div><div style="height:16px"></div>`)}
function specList(){const t=T.spec;openSheet('المواصفات الفنية',`<div class="hero" style="background-image:url(${t[1]})"><h4>المواصفات الفنية</h4></div><div class="art">${pnote}${SPECS.map(p=>`<div class="kc"><h6>${esc2(p.name)}<small>${esc2([p.nameEn,p.manufacturer].filter(Boolean).join(' · '))}</small></h6><p>${esc2(p.description||'')}</p>${gen(Object.fromEntries(Object.entries(p).filter(([k])=>!['id','name','nameEn','category','manufacturer','description'].includes(k))))}</div>`).join('')}</div><div style="height:16px"></div>`)}
let thL=[];
function theoryRoot(){const t=T.theory;openSheet('النظري والشروحات',`<div class="hero" style="background-image:url(${t[1]})"><h4>النظري والشروحات</h4></div><div class="cl" style="padding-top:14px">${[['الشرح الكهربائي',THEORY_E],['الشرح الميكانيكي',THEORY_M]].map(([n,a],i)=>`<button class="cr" onclick="theoryList(${i})"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2(i?'sys':'elec')}</span><b>${n}<small>${a.length} حلقة</small></b>${I.ch}</button>`).join('')}<button class="cr" onclick="detail('enc')"><span class="ci" style="background:linear-gradient(135deg,#fde68a,#f59e0b)">${ic2('book')}</span><b>الموسوعة الهندسية<small>مقالات مرجعية</small></b>${I.ch}</button></div>`)}
function theoryList(i){thL=i?THEORY_M:THEORY_E;openSheet(i?'الشرح الميكانيكي':'الشرح الكهربائي',`<div class="cl" style="padding-top:14px">${thL.map((e,j)=>`<button class="cr" onclick="theoryEp(${i},${j})"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2('book')}</span><b>${esc2(e.t)}<small>${esc2(e.n)}</small></b>${I.ch}</button>`).join('')}</div><div style="height:16px"></div>`)}
function theoryEp(i,j){const e=(i?THEORY_M:THEORY_E)[j];openSheet(esc2(e.n),`<div class="art"><div class="blk"><h6>${esc2(e.t)}</h6></div>${e.p.map(p=>`<p class="d" style="text-align:start;margin:10px 0">${esc2(p)}</p>`).join('')}</div><div style="height:16px"></div>`)}
function toolsList(){listKC('أدوات إضافية',T.tools[1],TOOLS,x=>`<div class="kc"><h6>${esc2(x.name)}${x.badge?` <small>${esc2(x.badge)}</small>`:''}<small>${esc2(x.nameEn||'')}</small></h6><p>${esc2(x.desc||'')}</p></div>`)}
function distList(){listKC('ملف التوزيع',T.dist[1],DIST_CARDS,x=>`<div class="kc"><h6>${esc2(x.t)}</h6><p>${esc2(x.d)}</p></div>`)}
const _detail5=detail;
detail=function(k){const m={prod:prodList,spec:specList,theory:theoryRoot,tools:toolsList,dist:distList};if(m[k]){m[k]();return}_detail5(k)};
/* ===== round 9: scroll feel ===== */
(function(){
const fab=document.createElement('button');fab.className='fab';fab.setAttribute('aria-label','للأسفل');fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
fab.onclick=()=>scrollBy({top:innerHeight*.8,behavior:'smooth'});document.body.append(fab);
let raf=0;function onS(){raf=0;const y=scrollY;rvCheck();document.body.classList.toggle('sc',y>6);
fab.classList.toggle('on',(cur=='home'||cur=='services')&&y+innerHeight<document.documentElement.scrollHeight-260&&!document.querySelector('.sheet'));
document.querySelectorAll('.ban').forEach(b=>{const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const o=((r.top+r.height/2)/innerHeight-.5);b.style.backgroundPosition='center '+(50+o*22)+'%'})}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(onS)},{passive:true});
setInterval(()=>rvCheck(),300);addEventListener("touchmove",()=>rvCheck(),{passive:true});
let lastY=scrollY,fast=false;function rvCheck(){const y=scrollY;fast=Math.abs(y-lastY)>50;lastY=y;document.querySelectorAll('.rv:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*.97){el.classList.add('in');if(!fast&&r.bottom>0)el.classList.add('pl')}})}
function hooks(){document.querySelectorAll('#view .sec,#view .tile,#view .usage,#view .hs,#view .dots,#view .tiles4,#view .ord,#view .wide,#view .cp,#view .row,#view .cc,#view .cr').forEach((el,i)=>{if(el.closest('.sheet'))return;el.classList.add('rv');el.style.transitionDelay=(i%4)*60+'ms'});rvCheck();setTimeout(rvCheck,120);setTimeout(rvCheck,900);onS();
const ic=document.querySelector('.icons');clearInterval(window.__ic);if(ic){let pause=0;['touchstart','pointerdown','wheel'].forEach(ev=>ic.addEventListener(ev,()=>pause=Date.now()+7000,{passive:true}));
window.__ic=setInterval(()=>{if(Date.now()<pause||cur!='home'||document.hidden)return;const w=ic.firstElementChild.offsetWidth+10;const max=ic.scrollWidth-ic.clientWidth;const rtl=getComputedStyle(ic).direction=='rtl';let p=Math.abs(ic.scrollLeft);p=p+w>=max-4?0:p+w;ic.scrollTo({left:(rtl?-1:1)*p,behavior:'smooth'})},3200)}}
const _g9=go;go=function(p){_g9(p);hooks()};hooks();
})();

function notif(){openSheet('الإشعارات',`<div class="cl" style="padding-top:14px">${[['elec',''+ALL.length+' حاسبة هندسية جاهزة','افتح تبويب الحاسبات وابدأ الحساب'],['book','المكتبة والموسوعة','مواضيع ومقالات مرجعية في المكتبة'],['target','أكاديمية المقابلات','7 مسارات أسئلة مقابلات للتدريب']].map(x=>`<div class="cr"><span class="ci" style="background:linear-gradient(135deg,#7dd3fc,#0891b2)">${ic2(x[0])}</span><b>${x[1]}<small>${x[2]}</small></b></div>`).join('')}</div><p class="d" style="text-align:center">لا توجد إشعارات جديدة</p>`)}

const _lr9=lrows;lrows=function(){const h=_lr9();return h.trim()?h:'<p class="d" style="text-align:center;margin-top:24px">لا توجد نتائج مطابقة</p>'};
/* ===== round 10: audit fixes ===== */
function elecList(){const ks=['power','lv','mv','earth','cable','gen','light','solar','elv','alarm'];const t=T.elec;openSheet('الهندسة الكهربائية',`<div class="hero" style="background-image:url(${t[1]})"><h4>الهندسة الكهربائية</h4></div><div class="cl" style="padding-top:14px">${ks.map(k=>`<button class="cr" onclick="detail('${k}')"><img src="${T[k][1]}" alt=""><b>${T[k][0]}<small>شرح وأنظمة</small></b>${I.ch}</button>`).join('')}<button class="cr" onclick="go('calc');closeSheet()"><span class="ci" style="background:linear-gradient(135deg,#fde68a,#f59e0b)">${ic2('elec')}</span><b>الحاسبات الكهربائية<small>كابلات وقواطع ومحولات</small></b>${I.ch}</button></div><div style="height:16px"></div>`)}
const _d10=detail;detail=function(k){const m={elec:elecList,notif};if(m[k]){m[k]();return}_d10(k)};
const _em10=embed;embed=function(k){_em10(k);const h=document.querySelector('.sheet .sh'),u=T[k]&&T[k][2];if(h&&u&&!h.querySelector('.ofl')){const a=document.createElement('a');a.className='ofl';a.href=u;a.target='_blank';a.rel='noopener';a.textContent='فتح في المتصفح';h.insertBefore(a,h.querySelector('.x'))}};

/* ===== round 13: video-fidelity pass ===== */
(function(){const _g=go;go=function(p){_g(p);if(window.__skFirst){const a=document.getElementById('app'),o=document.createElement('div');o.className='skl';o.innerHTML='<i style="height:34px;border-radius:18px"></i><i style="height:150px"></i><i style="height:110px"></i><i style="height:180px"></i>';a.append(o);setTimeout(()=>{o.classList.add('out');setTimeout(()=>o.remove(),260)},300)}window.__skFirst=1};})();
