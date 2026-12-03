window.HCALCS={
voltageDrop:{
    name:'هبوط الجهد · 3 Phase',
    fields:[
      {k:'I', label:'التيار I', unit:'A', def:100},
      {k:'L', label:'طول الكابل L', unit:'m', def:50},
      {k:'S', label:'مقطع الموصل S', unit:'mm²', def:35, min:0},
      {k:'cond', label:'مادة الموصل', type:'select', opts:[['cu','نحاس · Cu'],['al','ألمنيوم · Al']], def:'cu'},
      {k:'pf', label:'معامل القدرة PF', unit:'', def:0.85, min:0, max:1},
      {k:'V', label:'جهد النظام V', unit:'V', def:400, min:0},
    ],
    run(v){
      const rho = v.cond==='cu'?0.0175:0.028;
      const R = rho*v.L/v.S;
      const X = 0.08*v.L/1000;
      const sinphi = Math.sqrt(1-v.pf*v.pf);
      const dV = Math.sqrt(3)*v.I*(R*v.pf+X*sinphi);
      const pct = (dV/v.V)*100;
      return {
        main:`ΔV = ${dV.toFixed(2)} V   ·   ${pct.toFixed(2)} %`,
        steps:
`R  = ρ·L/S = ${rho} × ${v.L} / ${v.S} = ${R.toFixed(4)} Ω
X  ≈ 0.08 Ω/km × L = ${X.toFixed(4)} Ω
sinφ = ${sinphi.toFixed(3)}

ΔV = √3 · I · (R·cosφ + X·sinφ)
   = 1.732 × ${v.I} × (${R.toFixed(4)}×${v.pf} + ${X.toFixed(4)}×${sinphi.toFixed(3)})
   = ${dV.toFixed(2)} V

ΔV% = ${dV.toFixed(2)} / ${v.V} × 100 = ${pct.toFixed(2)} %`,
        status: pct<=3?'ok':pct<=5?'warn':'bad',
        note: pct<=3?'✓ داخل حد 3% (إضاءة، شبكة عامة، IEC 60364-5-52 G.52.1). R محسوبة عند 20°C فتكون النتيجة أقل قليلًا من الفعلية عند درجة حرارة التشغيل.':pct<=5?'⚠ بين 3 و5%: يناسب القوى (5%) ولا يناسب الإضاءة (3%) حسب IEC 60364-5-52 G.52.1. R عند 20°C.':'✗ يتجاوز 5% — كبّر مقطع الكابل أو قلّل الطول.',
      };
    }
  },
cableSize:{
    name:'اختيار مقطع الكابل',
    fields:[
      {k:'I', label:'تيار التصميم Ib', unit:'A', def:80},
      {k:'Ca', label:'معامل الحرارة Ca', unit:'', def:1.0, min:0},
      {k:'Cg', label:'معامل التجميع Cg', unit:'', def:1.0, min:0},
      {k:'Ci', label:'معامل العزل Ci', unit:'', def:1.0, min:0},
    ],
    run(v){
      const It = v.I/(v.Ca*v.Cg*v.Ci);
      const sizes=[1.5,2.5,4,6,10,16,25,35,50,70,95,120,150,185,240,300,400];
      const amp=[17.5,24,32,41,57,76,96,119,144,184,223,259,299,341,403,464,557]; // BS 7671 Table 4D2A col 7: PVC 70°C multicore, Cu, Method C, three-phase
      let chosen=null,chosenA=null;
      for(let i=0;i<sizes.length;i++){if(amp[i]>=It){chosen=sizes[i];chosenA=amp[i];break;}}
      return {
        main: chosen?`${chosen} mm²   ·   Iz = ${chosenA} A`:'يتطلب عدة كابلات بالتوازي',
        steps:
`Iz المطلوب ≥ Ib / (Ca·Cg·Ci)
= ${v.I} / (${v.Ca}×${v.Cg}×${v.Ci})
= ${It.toFixed(2)} A

أقرب مقاس قياسي:
→ ${chosen||'—'} mm²  (Iz = ${chosenA||'—'} A)

Ref: BS 7671 Table 4D2A, col 7 (Cu, 70°C PVC multicore, Method C, 3-phase, 30°C). Not for XLPE, aluminium, other methods or single-core cables.`,
        status: chosen?'ok':'bad',
        note:'تحقق من موصل PE حسب IEC 60364-5-54 Table 54.2.',
      };
    }
  },
current3ph:{
    name:'التيار · 3 Phase',
    fields:[
      {k:'P', label:'القدرة P', unit:'kW', def:50},
      {k:'V', label:'جهد الخط V', unit:'V', def:400, min:0},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.85, min:0, max:1},
      {k:'eff', label:'الكفاءة η', unit:'', def:0.95, min:0, max:1},
    ],
    run(v){
      const I=(v.P*1000)/(Math.sqrt(3)*v.V*v.pf*v.eff);
      return {
        main:`I = ${I.toFixed(2)} A`,
        steps:`I = P / (√3 · V · cosφ · η)
  = ${v.P}×1000 / (1.732 × ${v.V} × ${v.pf} × ${v.eff})
  = ${I.toFixed(2)} A`,
        status:'ok',
        note:'لمحركات، تحقق من تيار البدء ومنحنى القاطع.'
      };
    }
  },
current1ph:{
    name:'التيار · 1 Phase',
    fields:[
      {k:'P', label:'القدرة P', unit:'W', def:3000},
      {k:'V', label:'الجهد V', unit:'V', def:230, min:0},
      {k:'pf', label:'معامل القدرة', unit:'', def:1.0, min:0, max:1},
    ],
    run(v){
      const I=v.P/(v.V*v.pf);
      return {main:`I = ${I.toFixed(2)} A`,steps:`I = P / (V · cosφ)\n  = ${v.P} / (${v.V} × ${v.pf})\n  = ${I.toFixed(2)} A`,status:'ok',note:'اختيار القاطع والكابل يتم من جداول الكود المعتمد حسب طريقة التركيب (مثال شائع: دائرة 16A أو 20A بكابل 2.5 mm² لأحمال البرايز).'};
    }
  },
power3ph:{
    name:'القدرة · 3 Phase',
    fields:[
      {k:'V', label:'الجهد V', unit:'V', def:400, min:0},
      {k:'I', label:'التيار I', unit:'A', def:100},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.85, min:0, max:1},
    ],
    run(v){
      const S=Math.sqrt(3)*v.V*v.I/1000;
      const P=S*v.pf;
      const Q=S*Math.sqrt(1-v.pf*v.pf);
      return {
        main:`P = ${P.toFixed(2)} kW  ·  S = ${S.toFixed(2)} kVA  ·  Q = ${Q.toFixed(2)} kVAr`,
        steps:`S = √3 · V · I / 1000 = 1.732 × ${v.V} × ${v.I} / 1000 = ${S.toFixed(2)} kVA
P = S · cosφ = ${S.toFixed(2)} × ${v.pf} = ${P.toFixed(2)} kW
Q = S · sinφ = ${S.toFixed(2)} × ${Math.sqrt(1-v.pf*v.pf).toFixed(3)} = ${Q.toFixed(2)} kVAr`,
        status:'ok',
        note:'استخدم Q لحساب بنك المكثفات.'
      };
    }
  },
transformer:{
    name:'اختيار المحول',
    fields:[
      {k:'kW', label:'حمل الطلب', unit:'kW', def:500},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.85, min:0, max:1},
      {k:'margin', label:'هامش التوسع', unit:'%', def:25},
    ],
    run(v){
      const kVA=v.kW/v.pf;
      const size=kVA*(1+v.margin/100);
      const std=[100,160,250,400,630,800,1000,1250,1600,2000,2500,3150];
      const chosen=std.find(x=>x>=size)||'Custom';
      return {
        main:`${size.toFixed(0)} kVA  →  القياسي: ${chosen} kVA`,
        steps:`S_req = ${v.kW} / ${v.pf} = ${kVA.toFixed(1)} kVA
× ${(1+v.margin/100).toFixed(2)} (هامش ${v.margin}%) = ${size.toFixed(1)} kVA
أقرب قياسي: ${chosen} kVA
Loading 60–80% للأمثل.`,
        status:'ok',
        note:'هامش التوسع وحدود التحميل 60–80% افتراضات تصميم شائعة وغير مأخوذة من معيار. تحقق من %Z ومستوى القصر لاختيار القاطع.'
      };
    }
  },
generator:{
    name:'اختيار المولد',
    fields:[
      {k:'kWr', label:'حمل التشغيل', unit:'kW', def:300},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.8, min:0, max:1},
      {k:'kWm', label:'أكبر محرك', unit:'kW', def:75},
      {k:'start', label:'طريقة البدء', type:'select', opts:[['dol','Direct On Line (×3)'],['yd','Star-Delta (×2)'],['soft','Soft Starter (×1.5)'],['vfd','VFD (×1.2)']], def:'yd'},
      {k:'margin', label:'هامش أمان', unit:'%', def:20},
    ],
    run(v){
      const mult={dol:3,yd:2,soft:1.5,vfd:1.2}[v.start];
      const startLoad=v.kWm*mult;
      const base=v.kWr+startLoad;
      const kVA=(base/v.pf)*(1+v.margin/100);
      const std=[100,150,200,250,300,400,500,630,800,1000,1250,1600,2000];
      const chosen=std.find(x=>x>=kVA)||'Custom';
      return {
        main:`${kVA.toFixed(0)} kVA  →  القياسي: ${chosen} kVA`,
        steps:`Multiplier (${v.start.toUpperCase()}) = ×${mult}
حمل البدء = ${v.kWm} × ${mult} = ${startLoad.toFixed(1)} kW
Total = ${v.kWr} + ${startLoad.toFixed(1)} = ${base.toFixed(1)} kW
kVA = ${base.toFixed(1)} / ${v.pf} × ${(1+v.margin/100).toFixed(2)} = ${kVA.toFixed(1)} kVA
أقرب قياسي: ${chosen} kVA`,
        status:'ok',
        note:'قاعدة تقريبية: مضاعفات البدء (×3/×2/×1.5/×1.2) افتراضات مبسطة غير مأخوذة من معيار، وتيار بدء DOL الفعلي أعلى بكثير (6-8× FLC). للتصميم استخدم برنامج تحجيم المورّد (kVA بدء مسموح وهبوط الجهد اللحظي)، وطبّق معاملات الارتفاع والحرارة.'
      };
    }
  },
ups:{
    name:'اختيار الـUPS',
    fields:[
      {k:'W', label:'الحمل الحرج', unit:'W', def:20000},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.9, min:0, max:1},
      {k:'t', label:'زمن الاستقلالية', unit:'min', def:15},
      {k:'Vdc', label:'جهد البطاريات', unit:'V', def:240, min:0},
      {k:'eff', label:'كفاءة العاكس', unit:'', def:0.92, min:0, max:1},
    ],
    run(v){
      const VA=v.W/v.pf;
      const Ah=(v.W*(v.t/60))/(v.Vdc*v.eff*0.8);
      return {
        main:`UPS ≥ ${(VA/1000).toFixed(1)} kVA  ·  البطارية ≈ ${Ah.toFixed(1)} Ah @ ${v.Vdc}V`,
        steps:`S = ${v.W} / ${v.pf} = ${VA.toFixed(0)} VA ≈ ${(VA/1000).toFixed(2)} kVA
Ah = (W × h) / (Vdc × η × DoD)
   = (${v.W} × ${(v.t/60).toFixed(3)}) / (${v.Vdc} × ${v.eff} × 0.8)
   = ${Ah.toFixed(1)} Ah`,
        status:'ok',
        note:'DoD 80% افتراض تقريبي (يختلف حسب نوع البطارية وداتاشيت المصنّع). اعتمد منحنيات تفريغ المصنّع ومعامل تقادم ودرجة حرارة.'
      };
    }
  },
lux:{
    name:'حساب Lux',
    fields:[
      {k:'E', label:'شدة الإضاءة', unit:'lux', def:300},
      {k:'A', label:'مساحة الغرفة', unit:'m²', def:50},
      {k:'Φ', label:'التدفق الضوئي', unit:'lm', def:3200, min:0},
      {k:'UF', label:'معامل الاستفادة', unit:'', def:0.8, min:0, max:1},
      {k:'MF', label:'معامل الصيانة', unit:'', def:0.8, min:0, max:1},
    ],
    run(v){
      const N=(v.E*v.A)/(v.Φ*v.UF*v.MF);
      return {
        main:`N ≈ ${Math.ceil(N)} وحدة إضاءة`,
        steps:`N = (E × A) / (Φ × UF × MF)
  = (${v.E} × ${v.A}) / (${v.Φ} × ${v.UF} × ${v.MF})
  = ${N.toFixed(2)} → ${Math.ceil(N)} units`,
        status:'ok',
        note:'تحقق بنقطة-بنقطة أو DIALux للمناطق الحرجة.'
      };
    }
  },
pipeSize:{
    name:'قطر الماسورة',
    fields:[
      {k:'Q', label:'التصرف', unit:'L/s', def:5},
      {k:'V', label:'السرعة', unit:'m/s', def:2.0, min:0},
    ],
    run(v){
      const A=(v.Q/1000)/v.V;
      const D=Math.sqrt(4*A/Math.PI)*1000;
      const std=[15,20,25,32,40,50,65,80,100,125,150,200,250,300];
      const chosen=std.find(x=>x>=D)||'Custom';
      return {
        main:`D ≈ ${D.toFixed(1)} mm  →  DN ${chosen}`,
        steps:`A = Q / V = ${(v.Q/1000).toFixed(5)} / ${v.V} = ${A.toFixed(6)} m²
D = √(4A/π) = ${D.toFixed(2)} mm
أقرب قطري: DN ${chosen}`,
        status:'ok',
        note:'السرعة المختارة افتراض من المستخدم (تتوقف على الخدمة والضوضاء). تحقق من الفاقد h_f = f·(L/D)·(V²/2g).'
      };
    }
  },
ductSize:{
    name:'مقاس الدكت',
    fields:[
      {k:'Q', label:'تصرف الهواء', unit:'m³/h', def:2000},
      {k:'V', label:'السرعة', unit:'m/s', def:6, min:0},
    ],
    run(v){
      const Qs=v.Q/3600;
      const A=Qs/v.V;
      const D=Math.sqrt(4*A/Math.PI)*1000;
      return {
        main:`Ø ${D.toFixed(0)} mm  ·  A = ${A.toFixed(3)} m²`,
        steps:`Q = ${v.Q} m³/h = ${Qs.toFixed(3)} m³/s
A = Q / V = ${Qs.toFixed(3)} / ${v.V} = ${A.toFixed(4)} m²
D = √(4A/π) = ${D.toFixed(0)} mm
مكافئ مستطيل: 600×400 أو 700×350`,
        status:'ok',
        note:'طريقة الاحتكاك المتساوي. تحقق من NC-35 أو أقل.'
      };
    }
  },
shortCircuit:{
    name:'تيار القصر · Short Circuit',
    fields:[
      {k:'V', label:'جهد الخط V', unit:'V', def:400, min:0},
      {k:'Ztx', label:'معاوقة المحول %Z', unit:'%', def:5, min:0},
      {k:'kVA', label:'قدرة المحول', unit:'kVA', def:1000, min:0},
      {k:'L', label:'طول الكابل', unit:'m', def:30},
      {k:'S', label:'مقطع الكابل', unit:'mm²', def:70, min:0},
    ],
    run(v){
      const IscTx = (v.kVA*1000)/(Math.sqrt(3)*v.V*(v.Ztx/100));
      const Xt = (v.Ztx/100) * v.V*v.V / (v.kVA*1000);      // Ω، المحول يعامل كمفاعلة صرفة (تبسيط)
      const Rc = 0.0175*v.L/v.S;                            // Ω عند 20°C
      const Xc = (0.08/1000)*v.L;                           // Ω (0.08 Ω/km تقريبي)
      const Z = Math.sqrt(Rc*Rc + (Xt+Xc)*(Xt+Xc));
      const IscTotal = v.V/(Math.sqrt(3)*Z);
      return {
        main:`Isc عند أطراف المحول: ${(IscTx/1000).toFixed(2)} kA  ·  عند نهاية الكابل: ${(IscTotal/1000).toFixed(2)} kA`,
        steps:
`Isc at transformer terminals = kVA×1000 / (√3 × V × %Z)
= ${v.kVA}×1000 / (1.732 × ${v.V} × ${(v.Ztx/100).toFixed(3)})
= ${(IscTx/1000).toFixed(2)} kA

Xt = %Z × V² / S = ${Xt.toFixed(5)} Ω (transformer treated as pure reactance)
Rc = ρ·L/S = 0.0175 × ${v.L} / ${v.S} = ${Rc.toFixed(5)} Ω (Cu, 20°C)
Xc = 0.08 mΩ/m × ${v.L} m = ${Xc.toFixed(5)} Ω

Z = √(Rc² + (Xt + Xc)²) = ${Z.toFixed(5)} Ω
Isc at cable end = V / (√3 × Z) = ${(IscTotal/1000).toFixed(2)} kA`,
        status:'ok',
        note:'تقدير مبسط: مصدر لانهائي على الجهد العالي، المحول كمفاعلة صرفة، كابل نحاس عند 20°C (يعطي قيمة أعلى من الواقع الساخن)، بلا معامل جهد c ولا مساهمة المحركات ولا تيار ذروة. الحد الأدنى للقصر لحماية الكابل لا يُحسب هنا. للتصميم استخدم IEC 60909 ثم قارن مع Icu للقاطع.'
      };
    }
  },
busbar:{
    name:'مقاس الباسبار · Busbar',
    fields:[
      {k:'I', label:'التيار المطلوب', unit:'A', def:1600},
      {k:'mat', label:'المادة', type:'select', opts:[['cu','نحاس'],['al','ألمنيوم']], def:'cu'},
      {k:'k', label:'معامل التبريد', unit:'', def:1.0, min:0},
    ],
    run(v){
      const density = v.mat==='cu'?1.6:0.9;
      const area = v.I / (density * v.k);
      const widths = [20,25,30,40,50,60,80,100,120];
      const chosen = widths.find(w=>(w*10)>=area) || 'Custom';
      return {
        main:`المساحة المطلوبة ≈ ${area.toFixed(0)} mm²  ·  مقاس مقترح: ${chosen}×10 mm`,
        steps:
`لكثافة تيار ${v.mat==='cu'?'نحاس ≈ 1.6':'ألمنيوم ≈ 0.9'} A/mm²
المساحة = ${v.I} / (${density} × ${v.k}) = ${area.toFixed(0)} mm²
عرض مقترح (سماكة 10 mm): ${chosen} mm`,
        status:'ok',
        note:'تحقق من درجة حرارة المحيط وطريقة التبريد. Reference: IEC 61439.'
      };
    }
  },
capBank:{
    name:'بنك المكثفات · PF Correction',
    fields:[
      {k:'P', label:'القدرة الفعالة', unit:'kW', def:500},
      {k:'pf1', label:'PF الحالي', unit:'', def:0.75, min:0, max:1},
      {k:'pf2', label:'PF المستهدف', unit:'', def:0.95, min:0, max:1},
    ],
    run(v){
      if(v.pf1 >= v.pf2){
        return {
          main:'لا حاجة لتصحيح · Qc = 0 kVAr',
          steps:`معامل القدرة الحالي (${v.pf1}) ${v.pf1===v.pf2?'يساوي':'أفضل بالفعل من'} المستهدف (${v.pf2}).
بنك المكثفات يصحّح فقط عندما يكون PF الحالي أقل من المستهدف — لا يلزم تركيب مكثفات في هذه الحالة.`,
          status:'ok',
          note:'إن كان القصد خفض PF (حمل سعوي) فهذا خارج وظيفة هذه الحاسبة.'
        };
      }
      const tan1 = Math.tan(Math.acos(v.pf1));
      const tan2 = Math.tan(Math.acos(v.pf2));
      const Qc = v.P * (tan1 - tan2);
      return {
        main:`Qc = ${Qc.toFixed(1)} kVAr`,
        steps:
`tanφ1 = tan(acos(${v.pf1})) = ${tan1.toFixed(3)}
tanφ2 = tan(acos(${v.pf2})) = ${tan2.toFixed(3)}

Qc = P × (tanφ1 − tanφ2)
   = ${v.P} × (${tan1.toFixed(3)} − ${tan2.toFixed(3)})
   = ${Qc.toFixed(1)} kVAr`,
        status:'ok',
        note:'قسّم البنك على مراحل (steps) 25-50 kVAr حسب الحمل. تحقق من التوافقيات قبل التركيب.'
      };
    }
  },
motorCurrent:{
    name:'تيار المحرك · Motor Current',
    fields:[
      {k:'P', label:'قدرة المحرك', unit:'kW', def:75},
      {k:'V', label:'الجهد', unit:'V', def:400, min:0},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.87, min:0, max:1},
      {k:'eff', label:'الكفاءة', unit:'', def:0.93, min:0, max:1},
      {k:'start', label:'طريقة البدء', type:'select', opts:[['dol','DOL ×6'],['yd','Star-Delta ×2.5'],['soft','Soft ×3'],['vfd','VFD ×1.1']], def:'dol'},
    ],
    run(v){
      const Ifl = (v.P*1000)/(Math.sqrt(3)*v.V*v.pf*v.eff);
      const mult = {dol:6, yd:2.5, soft:3, vfd:1.1}[v.start];
      const Istart = Ifl * mult;
      return {
        main:`تيار الحمل الكامل IFL = ${Ifl.toFixed(1)} A  ·  تيار البدء ≈ ${Istart.toFixed(0)} A`,
        steps:
`I_FL = P×1000 / (√3 · V · cosφ · η)
     = ${v.P}×1000 / (1.732 × ${v.V} × ${v.pf} × ${v.eff})
     = ${Ifl.toFixed(1)} A

I_start = I_FL × ${mult} = ${Istart.toFixed(0)} A`,
        status:'ok',
        note:'اختر القاطع بحيث يناسب تيار البدء. تحقق من منحنى القاطع (Curve D للمحركات).'
      };
    }
  },
ach:{
    name:'معدل تغيير الهواء · ACH',
    fields:[
      {k:'V', label:'حجم الغرفة', unit:'m³', def:120, min:0},
      {k:'Q', label:'تصرف الهواء', unit:'m³/h', def:1200},
    ],
    run(v){
      const ach = v.Q / v.V;
      return {
        main:`ACH = ${ach.toFixed(2)} تغيير/ساعة`,
        steps:
`ACH = Q / V
    = ${v.Q} / ${v.V}
    = ${ach.toFixed(2)} ×/hr`,
        status:'ok',
        note:'المكاتب: 6-10 · المطابخ: 15-30 · الحمامات: 8-12 · الكهربائية: 8-15 · الغرف الحرجة (ICU): 12-15.'
      };
    }
  },
firePumpCalc:{
    name:'حساب مضخة الحريق',
    guide:'pumps',
    fields:[
      {k:'Q', label:'التصرف التصميمي Q', unit:'GPM', def:1000},
      {k:'Hstatic', label:'الارتفاع الساكن', unit:'psi', def:40},
      {k:'Hfric', label:'الفقد بالاحتكاك', unit:'psi', def:60},
      {k:'eff', label:'كفاءة المضخة', unit:'', def:0.75, min:0, max:1},
    ],
    run(v){
      const H = v.Hstatic + v.Hfric;
      const Q_lps = v.Q * 0.0631;
      const H_m = H * 0.703;
      const P_kW = (Q_lps/1000) * H_m * 1000 * 9.81 / v.eff / 1000;
      const Pmargin = P_kW * 1.25;
      const std = [50,75,100,125,150,200,250,300,350,400];
      const chosen = std.find(x=>x>=Pmargin)||'Custom';
      return {
        main:`TDH = ${H.toFixed(0)} psi  ·  P_shaft ≈ ${P_kW.toFixed(1)} kW  ·  مع هامش 25%: ${Pmargin.toFixed(1)} kW → Standard: ${chosen} kW`,
        mainRows:[
          `TDH = ${H.toFixed(0)} psi`,
          `P_shaft ≈ ${P_kW.toFixed(1)} kW`,
          `مع هامش 25%: ${Pmargin.toFixed(1)} kW`,
          `أقرب قياسي: ${chosen} kW`
        ],
        steps:
`TDH = H_static + H_friction
    = ${v.Hstatic} + ${v.Hfric} = ${H} psi

Q = ${v.Q} GPM = ${Q_lps.toFixed(1)} L/s
H = ${H} psi = ${H_m.toFixed(1)} m

P = Q × H × ρ × g / η
  = (${(Q_lps/1000).toFixed(4)} m³/s) × ${H_m.toFixed(1)} × 1000 × 9.81 / ${v.eff} / 1000
  = ${P_kW.toFixed(1)} kW

مع هامش 25%: ${Pmargin.toFixed(1)} kW
أقرب قياسي: ${chosen} kW`,
        status:'ok',
        note:'هامش 25% افتراض تصميمي شائع وليس متطلبًا ثابتًا من NFPA 20، ولا يثبت وحده مطابقة اختيار المحرك: الاختيار النهائي من منحنى المصنّع بحيث لا يتجاوز الحمل قدرة المحرك عند أي نقطة تشغيل (non-overloading عبر المنحنى). تحقق من المنحنى عند 100% و 150% من Q. Reference: NFPA 20.'
      };
    }
  },
tankSizing:{
    name:'حجم خزان المياه',
    fields:[
      {k:'N', label:'عدد السكان', unit:'', def:200},
      {k:'use', label:'الاستهلاك اليومي', unit:'L/شخص', def:150},
      {k:'days', label:'أيام الاحتياطي', unit:'يوم', def:2},
    ],
    run(v){
      const daily = v.N * v.use;
      const total = daily * v.days;
      const m3 = total / 1000;
      return {
        main:`الحجم المطلوب = ${m3.toFixed(1)} م³  ·  الحجم الموصى به (مع هامش): ${(m3*1.2).toFixed(1)} م³`,
        steps:
`الاستهلاك اليومي = ${v.N} × ${v.use} = ${daily} L/day
الحجم = ${daily} × ${v.days} = ${total} L = ${m3.toFixed(1)} m³

مع هامش 20%: ${(m3*1.2).toFixed(1)} m³`,
        status:'ok',
        note:'قسّم إلى خزان أرضي + خزان علوي. Fire tank يجب أن يكون منفصلاً حسب NFPA.'
      };
    }
  },
pressureDrop:{
    name:'فقد الضغط · Pressure Drop',
    fields:[
      {k:'Q', label:'التصرف', unit:'L/s', def:5},
      {k:'D', label:'القطر الداخلي', unit:'mm', def:50, min:0},
      {k:'L', label:'الطول', unit:'m', def:50},
      {k:'f', label:'معامل الاحتكاك f', unit:'', def:0.02},
    ],
    run(v){
      const A = Math.PI * (v.D/2000)**2;
      const V = (v.Q/1000) / A;
      const hf = v.f * (v.L/(v.D/1000)) * (V*V/(2*9.81));
      const bar = hf * 0.0981;
      return {
        main:`V = ${V.toFixed(2)} m/s  ·  hf = ${hf.toFixed(2)} m  ·  ΔP ≈ ${bar.toFixed(3)} bar`,
        steps:
`A = π × (D/2)² = π × (${(v.D/2000).toFixed(4)})² = ${A.toFixed(5)} m²
V = Q / A = ${(v.Q/1000).toFixed(4)} / ${A.toFixed(5)} = ${V.toFixed(2)} m/s

h_f = f × (L/D) × (V²/2g)
    = ${v.f} × (${v.L}/${(v.D/1000).toFixed(3)}) × (${V.toFixed(2)}²/19.62)
    = ${hf.toFixed(2)} m

ΔP = ${hf.toFixed(2)} × 0.0981 = ${bar.toFixed(3)} bar`,
        status:'ok',
        note:'أضف فواقد الوصلات (10-20% من الاحتكاك عادة).'
      };
    }
  },
voltageRise:{
    name:'ارتفاع الجهد · Voltage Rise',
    fields:[
      {k:'P', label:'قدرة PV', unit:'kW', def:100},
      {k:'V', label:'جهد الشبكة', unit:'V', def:400, min:0},
      {k:'L', label:'طول الخط', unit:'m', def:50},
      {k:'S', label:'مقطع الكابل', unit:'mm²', def:70, min:0},
    ],
    run(v){
      const I = (v.P*1000)/(Math.sqrt(3)*v.V);
      const R = 0.0175 * v.L / v.S;
      const dV = Math.sqrt(3) * I * R;
      const pct = dV / v.V * 100;
      return {
        main:`ΔV rise = ${dV.toFixed(2)} V  ·  ${pct.toFixed(2)} %`,
        steps:
`I = P / (√3·V) = ${v.P}×1000/(1.732×${v.V}) = ${I.toFixed(2)} A
R = ρ·L/S = 0.0175 × ${v.L} / ${v.S} = ${R.toFixed(4)} Ω
ΔV = √3 · I · R = 1.732 × ${I.toFixed(2)} × ${R.toFixed(4)} = ${dV.toFixed(2)} V
ΔV% = ${dV.toFixed(2)} / ${v.V} × 100 = ${pct.toFixed(2)} %`,
        status: 'ok',
        note:'حد ارتفاع الجهد تحدده شروط الربط لدى شركة الكهرباء وكود الشبكة المحلي (قيم 2-3% متداولة لكنها ليست حدًا من IEC). الحساب نظري ولا يحكم بالقبول.'
      };
    }
  },
luxOutdoor:{
    name:'إضاءة خارجية · Outdoor Lux',
    fields:[
      {k:'E', label:'الإضاءة المطلوبة', unit:'lux', def:20},
      {k:'A', label:'المساحة', unit:'m²', def:500},
      {k:'Φ', label:'التدفق لكل كشاف', unit:'lm', def:10000, min:0},
      {k:'UF', label:'معامل الاستفادة', unit:'', def:0.6, min:0, max:1},
      {k:'MF', label:'معامل الصيانة', unit:'', def:0.7, min:0, max:1},
    ],
    run(v){
      const N = (v.E*v.A)/(v.Φ*v.UF*v.MF);
      return {
        main:`عدد الكشافات ≈ ${Math.ceil(N)} وحدة`,
        steps:
`N = (E × A) / (Φ × UF × MF)
  = (${v.E} × ${v.A}) / (${v.Φ} × ${v.UF} × ${v.MF})
  = ${N.toFixed(2)} → ${Math.ceil(N)} units`,
        status:'ok',
        note:'الشوارع السكنية: 5-10 lux · الطرق السريعة: 20-30 lux · المواقف: 20-50 lux. تحقق من IES RP-8.'
      };
    }
  },
motorEfficiency:{
    name:'كفاءة المحرك',
    fields:[
      {k:'Pin', label:'Input Power (kW)', unit:'', def:90, min:0},
      {k:'Pout', label:'Output Power (kW)', unit:'', def:83},
      {k:'hours', label:'Operating Hours / Year', unit:'h', def:8000},
      {k:'rate', label:'Electricity Rate', unit:'$ / kWh', def:0.12},
    ],
    run(v){
      const eff = (v.Pout / v.Pin) * 100;
      const loss = v.Pin - v.Pout;
      const annualLoss = loss * v.hours * v.rate;
      return {
        main:`Efficiency: ${eff.toFixed(2)}%  ·  Annual Loss Cost: $${annualLoss.toFixed(0)}`,
        steps:`η = P_out / P_in × 100 = ${v.Pout} / ${v.Pin} × 100 = ${eff.toFixed(2)}%

Loss = ${v.Pin} - ${v.Pout} = ${loss.toFixed(2)} kW
Annual Loss Energy = ${loss.toFixed(2)} × ${v.hours} = ${(loss*v.hours).toFixed(0)} kWh
Annual Cost = ${(loss*v.hours).toFixed(0)} × $${v.rate} = $${annualLoss.toFixed(0)}`,
        status: 'ok',
        note: 'الكفاءة الفعلية من لوحة المحرك أو الداتاشيت وتختلف حسب القدرة وفئة IE (IEC 60034-30-1). لا حكم هنا بالقبول.'
      };
    }
  },
pfCorrection:{
    name:'تصحيح معامل القدرة',
    fields:[
      {k:'kW', label:'Active Power', unit:'kW', def:500},
      {k:'pf1', label:'Current PF', unit:'', def:0.78, min:0, max:1},
      {k:'pf2', label:'Target PF', unit:'', def:0.95, min:0, max:1},
    ],
    run(v){
      if(v.pf1 >= v.pf2){
        return {
          main:'No correction needed · Qc = 0 kVAr',
          steps:`Current PF (${v.pf1}) is ${v.pf1===v.pf2?'equal to':'already better than'} the target (${v.pf2}).
A capacitor bank only corrects a lagging PF below target; nothing to install here.`,
          status:'ok',
          note:'A target below the current PF is not a compensation case.'
        };
      }
      const tan1 = Math.tan(Math.acos(v.pf1));
      const tan2 = Math.tan(Math.acos(v.pf2));
      const Qc = v.kW * (tan1 - tan2);
      const S1 = v.kW / v.pf1;
      const S2 = v.kW / v.pf2;
      const saving = S1 - S2;
      const steps = [25, 50, 100, 150, 200, 250, 300];
      const stepCount = Math.ceil(Qc / 50);
      return {
        main:`Qc Required: ${Qc.toFixed(1)} kVAr  ·  Est. Steps: ${stepCount} × 50 kVAr`,
        steps:`tanφ1 = ${tan1.toFixed(3)}
tanφ2 = ${tan2.toFixed(3)}

Qc = P × (tanφ1 − tanφ2)
   = ${v.kW} × (${tan1.toFixed(3)} − ${tan2.toFixed(3)})
   = ${Qc.toFixed(1)} kVAr

S1 = ${v.kW} / ${v.pf1} = ${S1.toFixed(1)} kVA
S2 = ${v.kW} / ${v.pf2} = ${S2.toFixed(1)} kVA
Saving = ${saving.toFixed(1)} kVA

Number of 50 kVAr steps ≈ ${stepCount}`,
        status:'ok',
        note:'قسّم البنك على مراحل 25-50 kVAr مع Regulator تلقائي.'
      };
    }
  },
voltageUnbalance:{
    name:'عدم توازن الجهد',
    fields:[
      {k:'V1', label:'L1-N Voltage', unit:'V', def:230, min:0},
      {k:'V2', label:'L2-N Voltage', unit:'V', def:232, min:0},
      {k:'V3', label:'L3-N Voltage', unit:'V', def:228, min:0},
    ],
    run(v){
      const avg = (v.V1 + v.V2 + v.V3) / 3;
      const devs = [Math.abs(v.V1-avg), Math.abs(v.V2-avg), Math.abs(v.V3-avg)];
      const maxDev = Math.max(...devs);
      const unbalance = (maxDev / avg) * 100;
      const derating = unbalance > 1 ? (1 - 2 * Math.pow(unbalance/100, 2)) * 100 : 100;
      return {
        main:`Unbalance: ${unbalance.toFixed(2)}%  ·  Motor Derating: ${derating.toFixed(1)}%`,
        steps:`Average V = (${v.V1} + ${v.V2} + ${v.V3}) / 3 = ${avg.toFixed(2)} V
Max Deviation = ${maxDev.toFixed(2)} V

Unbalance % = (Max Dev / Avg) × 100
            = (${maxDev.toFixed(2)} / ${avg.toFixed(2)}) × 100
            = ${unbalance.toFixed(2)}%

Motor Derating Factor = 1 − 2 × (Unbalance)²
                      = ${(derating/100).toFixed(3)} → ${derating.toFixed(1)}%`,
        status: 'ok',
        note: 'حسب ما يلخصه مصدر ثانوي (alltestpro.com) لـ NEMA MG-1: تعمل المحركات متعددة الأوجه بالحمل المقنن عند عدم توازن ≤ 1%، ولا يُنصح بالتشغيل فوق 5%. بين الحدّين يلزم تخفيض قدرة المحرك حسب منحنى المصنّع. لم يُقرأ نص المعيار.'
      };
    }
  },
lightningRisk:{
    name:'مخاطر الصواعق (IEC 62305)',
    fields:[
      {k:'Ng', label:'Flash Density (flashes/km²/year)', unit:'', def:5},
      {k:'L', label:'Building Length', unit:'m', def:50},
      {k:'W', label:'Building Width', unit:'m', def:30},
      {k:'H', label:'Building Height', unit:'m', def:20},
    ],
    run(v){
      const Ad = (v.L * v.W) + 2 * (3 * v.H) * (v.L + v.W) + Math.PI * (3 * v.H) ** 2;
      const Ad_km2 = Ad / 1e6;
      const Nd = v.Ng * Ad_km2 * 1.0; // collection area × density

      return {
        main:`Nd = ${Nd.toFixed(4)} صاعقة/سنة (عدد الأحداث الخطرة على المبنى)`,
        steps:`Ad = L×W + 2×(3H)×(L+W) + π×(3H)²
   = ${v.L}×${v.W} + 2×(3×${v.H})×(${v.L}+${v.W}) + π×(3×${v.H})²
   = ${Ad.toFixed(0)} m² = ${Ad_km2.toFixed(4)} km²

Nd = Ng × Ad × Cd
   = ${v.Ng} × ${Ad_km2.toFixed(4)} × 1.0
   = ${Nd.toFixed(4)} flashes/year

Cd = 1.0 مفترض (مبنى محاط بأجسام بنفس الارتفاع تقريبًا؛ قيمته تتغير بموقع المبنى). Ad بالصيغة القياسية للمبنى المنعزل المستطيل على أرض مستوية.
لا يُستنتج هنا مستوى حماية (LPL)؛ اختيار LPS يتم بتقييم المخاطر IEC 62305-2 بمقارنة Nd بالقيمة المقبولة Nc وفق عوامل الموقع والمحتويات والخدمات.`,
        status:'ok',
        note:'حساب مساعد لجزء واحد من تقييم المخاطر فقط ولا يختار فئة LPS. فئة LPS تحدد Rolling Sphere Radius و Mesh Size في IEC 62305-3.'
      };
    }
  },
capacitorSteps:{
    name:'مراحل المكثفات',
    fields:[
      {k:'Qc', label:'Total kVAr Required', unit:'', def:300},
      {k:'step', label:'Step Size (kVAr)', unit:'', def:25, min:0},
      {k:'V', label:'System Voltage', unit:'V', def:400, min:0},
    ],
    run(v){
      if(v.Qc <= 0) return {main:'No capacitor bank required', steps:`Total kVAr required is ${v.Qc} — with no reactive compensation needed there are no steps to size.`, status:'ok', note:''};
      const count = Math.ceil(v.Qc / v.step);
      const actualQc = count * v.step;
      const In = (actualQc * 1000) / (Math.sqrt(3) * v.V);
      const Istep = In / count;
      return {
        main:`Steps: ${count} × ${v.step} kVAr = ${actualQc} kVAr Total  ·  In = ${In.toFixed(1)} A`,
        steps:`Number of Steps = ceil(${v.Qc} / ${v.step}) = ${count}
Actual Qc = ${count} × ${v.step} = ${actualQc} kVAr

In (at ${v.V}V) = ${actualQc} × 1000 / (√3 × ${v.V})
              = ${In.toFixed(1)} A

Current per step = ${Istep.toFixed(1)} A`,
        status:'ok',
        note:'استخدم Regulator تلقائي مع CT للتحكم في مراحل التشغيل.'
      };
    }
  },
generatorTransient:{
    name:'انخفاض جهد المولد عند البدء',
    fields:[
      {k:'genKva', label:'Generator Rating', unit:'kVA', def:500, min:0},
      {k:'Xp', label:'Transient Reactance X_d"', unit:'p.u.', def:0.15},
      {k:'motorKW', label:'Motor Rating', unit:'kW', def:75},
      {k:'startMult', label:'Starting Multiplier', unit:'', def:6},
      {k:'pf', label:'Motor PF', unit:'', def:0.85, min:0, max:1},
    ],
    run(v){
      const genKW = v.genKva * 0.8;
      const In_gen = v.genKva * 1000 / (Math.sqrt(3) * 400);
      const Istart = (v.motorKW * 1000 * v.startMult) / (Math.sqrt(3) * 400 * v.pf);
      const dV = (v.Xp * Istart / In_gen) * 100;
      const finalV = 100 - dV;
      return {
        main:`Voltage Dip: ${dV.toFixed(1)}%  ·  V_remaining: ${finalV.toFixed(1)}%`,
        steps:`Generator IFL = ${v.genKva} × 1000 / (√3 × 400) = ${In_gen.toFixed(1)} A
Motor I_start = ${v.motorKW}×1000×${v.startMult} / (√3×400×${v.pf}) = ${Istart.toFixed(1)} A

ΔV% ≈ X'' × (I_start / I_FL_Gen) × 100
    = ${v.Xp} × (${Istart.toFixed(1)} / ${In_gen.toFixed(1)}) × 100
    = ${dV.toFixed(1)}%

V_remaining = 100 − ${dV.toFixed(1)} = ${finalV.toFixed(1)}%`,
        status: 'ok',
        note:'حد هبوط الجهد المسموح يحدده مصنّع المولّد وحساسية الأحمال (قيم مثل 15% و35% تتداول، ولم نتحقق منها كحد في نص NFPA 110). للتصميم اطلب حساب بدء المحرك من مصنّع المولّد. الوسائل: Soft Starter أو VFD.'
      };
    }
  },
fireWaterStorage:{
    name:'خزان مياه الحريق',
    fields:[
      {k:'flow', label:'Fire Flow (GPM)', unit:'', def:1500},
      {k:'dur', label:'Duration (min)', unit:'', def:60},
      {k:'margin', label:'Safety Margin %', unit:'%', def:10},
    ],
    run(v){
      const gal = v.flow * v.dur;
      const liter = gal * 3.78541;
      const m3 = liter / 1000;
      const withMargin = m3 * (1 + v.margin/100);
      return {
        main:`Required: ${m3.toFixed(1)} m³  ·  With ${v.margin}% margin: ${withMargin.toFixed(1)} m³`,
        steps:`Volume = Flow × Duration
       = ${v.flow} GPM × ${v.dur} min
       = ${gal.toLocaleString()} gallons
       = ${liter.toLocaleString()} L
       = ${m3.toFixed(1)} m³

With ${v.margin}% margin: ${withMargin.toFixed(1)} m³`,
        status:'ok',
        note:'NFPA 20: Fire tank منفصل عن Domestic. راجع NFPA 22 للتفاصيل.'
      };
    }
  },
cableDerating:{
    name:'تخفيض الكابل متعدد العوامل',
    fields:[
      {k:'Iz', label:'Base Ampacity', unit:'A', def:145, min:0},
      {k:'Ca', label:'Temp Factor Ca', unit:'', def:0.87, min:0},
      {k:'Cg', label:'Grouping Factor Cg', unit:'', def:0.80, min:0},
      {k:'Ci', label:'Insulation Factor Ci', unit:'', def:1.0, min:0},
      {k:'Cs', label:'Soil Factor Cs', unit:'', def:1.0, min:0},
      {k:'load', label:'Actual Load', unit:'A', def:95},
    ],
    run(v){
      const IzDerated = v.Iz * v.Ca * v.Cg * v.Ci * v.Cs;
      const util = (v.load / IzDerated) * 100;
      return {
        main:`Iz' = ${IzDerated.toFixed(1)} A  ·  Utilization: ${util.toFixed(1)}%`,
        steps:`Iz' = Iz × Ca × Cg × Ci × Cs
    = ${v.Iz} × ${v.Ca} × ${v.Cg} × ${v.Ci} × ${v.Cs}
    = ${IzDerated.toFixed(1)} A

Load = ${v.load} A
Utilization = ${v.load} / ${IzDerated.toFixed(1)} × 100 = ${util.toFixed(1)}%`,
        status: 'ok',
        note:'نسبة 80% افتراض تصميمي شائع وليست حدًا مأخوذًا من معيار هنا. الحمل المسموح يحدده جدول الكود وطريقة التركيب.'
      };
    }
  },
busbarSC:{
    name:'تيار قصر الباسبار',
    fields:[
      {k:'kVA', label:'Transformer kVA', unit:'', def:1000, min:0},
      {k:'Z', label:'Transformer uk (%Z)', unit:'%', def:5, min:0},
      {k:'ur', label:'Transformer ur (%R, من الداتاشيت)', unit:'%', def:1},
      {k:'V', label:'Nominal LV voltage Un', unit:'V', def:400, min:0},
      {k:'Rc', label:'Cable/Busbar R', unit:'mΩ', def:3},
      {k:'Xc', label:'Cable/Busbar X', unit:'mΩ', def:4},
    ],
    run(v){
      if(v.ur >= v.Z) return {main:'ur يجب أن يكون أقل من uk', steps:'ur (%R) أكبر من أو يساوي uk (%Z): راجع داتاشيت المحول.', status:'ok', note:''};
      const Zt = (v.Z/100) * (v.V*v.V) / v.kVA;     // mΩ (V²/kVA = mΩ)
      const Rt = (v.ur/100) * (v.V*v.V) / v.kVA;
      const Xt = Math.sqrt(Zt*Zt - Rt*Rt);
      const c = 1.05;
      const xT = Xt / (v.V*v.V / v.kVA);   // reactance نسبي (p.u.) على أساس قدرة المحول
      const KT = 0.95 * c / (1 + 0.6 * xT);
      const R = KT*Rt + v.Rc;
      const X = KT*Xt + v.Xc;
      const Z = Math.sqrt(R*R + X*X);
      const Ik = c * v.V / (Math.sqrt(3) * Z);      // V / mΩ = kA
      return {
        main:`Ik″ ≈ ${Ik.toFixed(2)} kA (تقدير أولي)`,
        steps:
`Zt = uk × Un² / Sr = ${(v.Z/100)} × ${v.V}² / ${v.kVA} = ${Zt.toFixed(3)} mΩ
Rt = ${Rt.toFixed(3)} mΩ · Xt = √(Zt² − Rt²) = ${Xt.toFixed(3)} mΩ
K_T = 0.95 × c / (1 + 0.6 × x_T)  (x_T = Xt/Zbase = ${xT.toFixed(4)} p.u.) = 0.95 × ${c} / (1 + 0.6 × ${xT.toFixed(4)}) = ${KT.toFixed(4)}

R = K_T·Rt + Rc = ${R.toFixed(3)} mΩ
X = K_T·Xt + Xc = ${X.toFixed(3)} mΩ
Z = √(R² + X²) = ${Z.toFixed(3)} mΩ

Ik″ = c × Un / (√3 × Z) = ${c} × ${v.V} / (1.732 × ${(Z/1000).toFixed(4)}) = ${Ik.toFixed(2)} kA`,
        status:'ok',
        note:'طريقة مبسطة على نمط IEC 60909 (R وX تُجمع اتجاهيًا؛ c = 1.05 للجهد المنخفض بتفاوت +6%؛ معامل تصحيح المحول K_T). مصدر ثانوي: https://www.ajpowerapps.com/calculators/iec-60909 ولم يُقرأ نص المعيار. يفترض مصدرًا لانهائيًا على الجهد العالي (يرفع النتيجة)، ويهمل مساهمة المحركات (تخفضها)، ولا يحسب التيار الذروي ولا تيار القطع ولا الحد الأدنى للحماية. للتصميم استخدم دراسة قصر كاملة وفق IEC 60909.'
      };
    }
  },
earthConductor:{
    name:'موصل التأريض (IEC 60364-5-54)',
    fields:[
      {k:'Sphase', label:'Phase Conductor Size', unit:'mm²', def:35},
    ],
    run(v){
      // IEC 60364-5-54 Table 54.2
      let Spe;
      if(v.Sphase <= 16) Spe = v.Sphase;
      else if(v.Sphase <= 35) Spe = 16;
      else Spe = v.Sphase / 2;
      return {
        main: `PE Conductor: ${Spe} mm²`,
        steps:
`IEC 60364-5-54 Table 54.2:
• S_phase ≤ 16 mm² → S_PE = S_phase
• 16 < S_phase ≤ 35 mm² → S_PE = 16 mm²
• S_phase > 35 mm² → S_PE = S_phase / 2

Phase = ${v.Sphase} mm²
PE = ${Spe} mm²

الجدول (BS 7671 Table 54.7، ويقابله IEC 60364-5-54) يفترض أن موصل PE من نفس مادة موصل الطور. لمادة مختلفة تُحسب مساحة مكافئة في الموصلية. التحقق الأساسي بمعادلة التسخين اللاحراري (adiabatic) مع تيار العطل وزمن الفصل. حدود دنيا إضافية (مثل 2.5 mm² محمي ميكانيكيًا) تُراجع من الكود.`,
        status: 'ok',
        note: 'الصف (≤16: S، 16-35: 16، >35: S/2 بنفس المادة) مؤكد من مصادر ثانوية: https://sparkcerts.co.uk/blog/earthing-and-bonding-conductor-sizes و https://currentproof.co.uk/blog/cpc-sizing-adiabatic-vs-table-54-7 و https://electrical.theiet.org/wiring-matters/years/2026/111-october-2026/the-adiabatic-equation-in-regulation-54313-of-bs-76712018plusa42026/ ، ولم يُقرأ نص المعيار. الطريقة البديلة المعتمدة هي معادلة adiabatic (543.1.3).'
      };
    }
  },
earthResistance:{
    name:'مقاومة الأرضي (Rod)',
    fields:[
      {k:'rho', label:'Soil Resistivity ρ', unit:'Ω·m', def:100, min:0},
      {k:'L', label:'Rod Length', unit:'m', def:3, min:0},
      {k:'d', label:'Rod Diameter', unit:'mm', def:16, min:0},
    ],
    run(v){
      const a = v.d / 1000 / 2; // radius in m
      const R1 = (v.rho / (2 * Math.PI * v.L)) * (Math.log(4 * v.L / a) - 1);
      return {
        main: `قضيب رأسي واحد ≈ ${R1.toFixed(2)} Ω (معادلة Dwight)`,
        steps:
`R_single = (ρ / 2πL) × [ln(4L/a) − 1]   (a = نصف قطر القضيب، تربة متجانسة، قضيب رأسي، Dwight 1936)
         = (${v.rho} / (2π × ${v.L})) × [ln(4×${v.L}/${a.toFixed(4)}) − 1]
         = ${R1.toFixed(2)} Ω

عدة قضبان: لا يوجد نموذج موثّق هنا. المقاومة المتوازية تتأثر بالمسافة بين القضبان وبطول القضيب وبنوع التربة. استخدم جداول BS 7430 أو IEEE 80 أو قياسًا ميدانيًا.`,
        status: 'ok',
        note: 'تقدير نظري لقضيب رأسي واحد في تربة متجانسة فقط، ولا يحكم بأن التأريض كافٍ أو غير كافٍ. الحد المطلوب يأتي من الكود المحلي وشرط الحماية (مثلًا Ra × IΔn ≤ 50 V في TT) ومن القياس الميداني.'
      };
    }
  },
pumpPower:{
    name:'قدرة المضخة',
    guide:'pumps',
    fields:[
      {k:'Q', label:'Flow Rate Q', unit:'m³/h', def:50},
      {k:'H', label:'Total Head H', unit:'m', def:40},
      {k:'eff', label:'Pump Efficiency η', unit:'', def:0.75, min:0, max:1},
      {k:'motorEff', label:'Motor Efficiency', unit:'', def:0.92, min:0, max:1},
    ],
    run(v){
      const Q_lps = v.Q / 3.6;
      const Phyd = (Q_lps / 1000) * v.H * 1000 * 9.81 / 1000;
      const Pmotor = Phyd / v.eff;
      const Pinput = Pmotor / v.motorEff;
      return {
        main: `P_hydraulic = ${Phyd.toFixed(2)} kW  ·  P_motor = ${Pmotor.toFixed(2)} kW  ·  P_input = ${Pinput.toFixed(2)} kW`,
        steps:
`Q = ${v.Q} m³/h = ${Q_lps.toFixed(2)} L/s
H = ${v.H} m

P_hydraulic = ρ·g·Q·H
           = 1000 × 9.81 × ${(Q_lps/1000).toFixed(4)} × ${v.H} / 1000
           = ${Phyd.toFixed(2)} kW

P_shaft (motor) = P_hyd / η_pump
                = ${Phyd.toFixed(2)} / ${v.eff}
                = ${Pmotor.toFixed(2)} kW

P_input = P_shaft / η_motor
        = ${Pmotor.toFixed(2)} / ${v.motorEff}
        = ${Pinput.toFixed(2)} kW`,
        status: 'ok',
        note: 'أضف 10-15% هامش أمان للاختيار النهائي.'
      };
    }
  },
insulationResistance:{
    name:'اختبار مقاومة العزل',
    fields:[
      {k:'cat', label:'Circuit nominal voltage category', type:'select', opts:[['selv','SELV / PELV'],['lv','حتى 500 V شاملة (عدا SELV/PELV)'],['hv','أعلى من 500 V']], def:'lv'},
    ],
    run(v){
      const row = v.cat==='selv' ? {t:250, m:0.5, c:'SELV / PELV'} : v.cat==='lv' ? {t:500, m:1.0, c:'حتى 500 V'} : {t:1000, m:1.0, c:'أعلى من 500 V'};
      return {
        main: `${row.c}: اختبار ${row.t} V DC · الحد الأدنى ${row.m} MΩ`,
        steps:
`جدول الحد الأدنى للعزل (BS 7671 Table 64 / Reg 643.3.2، ويقابله IEC 60364-6):
• SELV / PELV: test 250 V DC, min 0.5 MΩ
• Circuits up to 500 V: test 500 V DC, min 1.0 MΩ
• Circuits above 500 V: test 1000 V DC, min 1.0 MΩ

Selected category: ${v.cat==='selv'?'SELV / PELV':v.cat==='lv'?'up to 500 V (not SELV/PELV)':'above 500 V'}
Test voltage: ${row.t} V DC, minimum: ${row.m} MΩ
If SPDs or sensitive equipment cannot be disconnected: test voltage may be reduced to 250 V DC but the reading must still be at least 1 MΩ (BS 7671 643.3.2 as summarised by IET).`,
        status: 'ok',
        note: 'الحد الأدنى في الجدول لا يتغير بطول الكابل ولا بنوعه، وهو لتركيبات الجهد المنخفض. اختبار كابلات الجهد المتوسط وكابلات مقاومة الحريق له متطلبات مصنّع ومواصفة مختلفة. اقرأ النتيجة الفعلية وسجّلها في تقرير الاختبار. المصدر: ثانوي (IET FAQ و 18theditionprep.co.uk)، لم يُقرأ نص المعيار.'
      };
    }
  },
cableBendRadius:{
    name:'نصف قطر الانحناء',
    fields:[
      {k:'D', label:'Cable Diameter', unit:'mm', def:25},
      {k:'type', label:'Cable Type', type:'select', opts:[['unarmoured','Unarmoured'],['armoured','Armoured (SWA)'],['mv','MV Cable'],['flex','Flexible']], def:'unarmoured'},
    ],
    run(v){
      const mult = {unarmoured: 8, armoured: 12, mv: 15, flex: 6}[v.type];
      const radius = v.D * mult;
      return {
        main: `Minimum Bend Radius = ${radius} mm (${mult} × D)`,
        steps:
`مضاعفات شائعة تقريبية (ليست من IEC 60502-1 الذي لا يحدد نصف قطر تركيب؛ HD 603 والداتاشيت يحددان):
• Unarmoured: 8 × D
• Armoured (SWA): 12 × D
• MV Cable: 15 × D
• Flexible: 6 × D

Cable Diameter = ${v.D} mm
Multiplier = ${mult}×
Bend Radius = ${v.D} × ${mult} = ${radius} mm`,
        status: 'ok',
        note: 'قاعدة تقريبية فقط. نصف القطر الأدنى الفعلي في داتاشيت الكابل ويتقدم على هذه المضاعفات (مثلًا بعض الكابلات أحادية القلب تتطلب 15-20 × D). الثني أقل من الحد المنشور يضر العزل.'
      };
    }
  },
fireAlarmBattery:{
    name:'بطارية إنذار الحريق (NFPA 72)',
    fields:[
      {k:'standbyI', label:'Standby Current', unit:'A', def:0.5},
      {k:'alarmI', label:'Alarm Current', unit:'A', def:3.5},
      {k:'standbyH', label:'Standby Duration', unit:'h', def:24},
      {k:'alarmM', label:'Alarm Duration', unit:'min', def:5},
      {k:'margin', label:'Safety Margin %', unit:'%', def:25},
    ],
    run(v){
      const standbyAh = v.standbyI * v.standbyH;
      const alarmAh = v.alarmI * (v.alarmM / 60);
      const totalAh = standbyAh + alarmAh;
      const withMargin = totalAh * (1 + v.margin/100);
      const stdSizes = [7, 12, 18, 24, 38, 55, 75, 100, 120, 200];
      const chosen = stdSizes.find(s => s >= withMargin) || Math.ceil(withMargin);
      return {
        main: `Battery Required: ${withMargin.toFixed(1)} Ah → ${chosen} Ah Standard`,
        steps:
`Standby Ah = ${v.standbyI}A × ${v.standbyH}h = ${standbyAh.toFixed(2)} Ah
Alarm Ah   = ${v.alarmI}A × ${(v.alarmM/60).toFixed(3)}h = ${alarmAh.toFixed(2)} Ah

Total = ${standbyAh.toFixed(2)} + ${alarmAh.toFixed(2)} = ${totalAh.toFixed(2)} Ah
With ${v.margin}% margin = ${withMargin.toFixed(1)} Ah

Standard sizes: 7, 12, 18, 24, 38, 55, 75, 100, 120, 200
Choice: ${chosen} Ah`,
        status: 'ok',
        note: 'NFPA 72 (ملخص من NFPA وفيديو/أدلة تصنيع، لم يُقرأ نص المعيار): الوضع الاعتيادي 24 ساعة standby + 5 دقائق إنذار، وأنظمة الإنذار الصوتي EVACS 15 دقيقة إنذار. هامش 20% كحد أدنى حسب تعليمات مصنعي اللوحات (هنا الافتراضي 25%). اختر المدد وفق الكود المعتمد.'
      };
    }
  },
pipeWithFittings:{
    name:'Pipe Sizing مع Fittings',
    fields:[
      {k:'Q', label:'Flow Rate', unit:'L/s', def:5},
      {k:'V', label:'Target Velocity', unit:'m/s', def:2, min:0},
      {k:'L', label:'Pipe Length', unit:'m', def:50},
      {k:'elbows', label:'Number of 90° Elbows', unit:'', def:6},
      {k:'tees', label:'Number of Tees', unit:'', def:2},
      {k:'valves', label:'Number of Valves', unit:'', def:1},
    ],
    run(v){
      const A = (v.Q/1000) / v.V;
      const D = Math.sqrt(4*A/Math.PI) * 1000;
      const std = [15,20,25,32,40,50,65,80,100,125,150,200,250,300];
      const chosen = std.find(x=>x >= D) || 300;
      // Equivalent lengths (approximate)
      const LeqElbow = 30 * chosen; // mm، ≈30D للكوع 90° (قاعدة تقريبية)
      const LeqTee = 60 * chosen;   // mm، ≈60D للتي (فرع)
      const LeqValve = 8 * chosen;  // mm، ≈8D لمحبس بوابة
      const totalEquiv = v.L + (v.elbows * LeqElbow + v.tees * LeqTee + v.valves * LeqValve) / 1000;
      // Actual velocity
      const Aact = Math.PI * Math.pow(chosen/2000, 2);
      const Vact = (v.Q/1000) / Aact;
      return {
        main: `DN ${chosen} mm  ·  Actual V: ${Vact.toFixed(2)} m/s`,
        steps:`Theoretical D = √(4Q/πV) = ${D.toFixed(1)} mm
Chosen (Standard): DN ${chosen} mm

Velocity check:
A_actual = π × (${chosen}/2000)² = ${Aact.toFixed(5)} m²
V_actual = Q/A = ${(v.Q/1000).toFixed(4)} / ${Aact.toFixed(5)} = ${Vact.toFixed(2)} m/s

Equivalent Lengths (rule-of-thumb Le/D: elbow 30, tee 60, gate valve 8; actual values vary by fitting and standard):
• ${v.elbows} elbows × ${LeqElbow.toFixed(0)}mm = ${(v.elbows*LeqElbow/1000).toFixed(2)} m
• ${v.tees} tees × ${LeqTee.toFixed(0)}mm = ${(v.tees*LeqTee/1000).toFixed(2)} m
• ${v.valves} valves × ${LeqValve.toFixed(0)}mm = ${(v.valves*LeqValve/1000).toFixed(2)} m
• Straight Pipe = ${v.L} m

Total Equivalent Length = ${totalEquiv.toFixed(2)} m`,
        status: 'ok',
        note: 'السرعات المناسبة تتبع دليل التصميم والضوضاء وتآكل الأنابيب (مراجع: ASHRAE، IPC، Hydraulic Institute، لم تُقرأ هنا)، ولا حكم بالقبول في هذه النتيجة.'
      };
    }
  },
chilledWater:{
    name:'تصميم Chilled Water Pipe',
    fields:[
      {k:'TR', label:'Cooling Load (TR)', unit:'TR', def:100},
      {k:'dT', label:'Temperature Difference ΔT', unit:'°C', def:6, min:0},
      {k:'V', label:'Target Velocity', unit:'m/s', def:1.5, min:0},
    ],
    run(v){
      const kW = v.TR * 3.517;
      const Q_lps = (kW * 1000) / (4.186 * v.dT * 1000);
      const Q_m3h = Q_lps * 3.6;
      const A = (Q_lps / 1000) / v.V;
      const D = Math.sqrt(4 * A / Math.PI) * 1000;
      const std = [25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300, 350, 400];
      const chosen = std.find(x => x >= D) || 400;
      // Reynolds
      const rho = 1000;
      const mu = 0.001;
      const Vact = (Q_lps / 1000) / (Math.PI * Math.pow(chosen/2000, 2));
      const Re = (rho * Vact * (chosen/1000)) / mu;
      return {
        main: `DN ${chosen} mm  ·  Flow: ${Q_m3h.toFixed(1)} m³/h  ·  V: ${Vact.toFixed(2)} m/s`,
        steps:`Cooling Load = ${v.TR} TR = ${kW.toFixed(1)} kW
ΔT = ${v.dT}°C

Q = kW / (4.186 × ΔT)
  = ${kW.toFixed(1)} / (4.186 × ${v.dT})
  = ${Q_lps.toFixed(2)} L/s
  = ${Q_m3h.toFixed(2)} m³/h

Pipe sizing:
A = Q/V = ${(Q_lps/1000).toFixed(5)} / ${v.V} = ${A.toFixed(6)} m²
D = √(4A/π) = ${D.toFixed(1)} mm
Chosen: DN ${chosen} mm

Actual V = ${Vact.toFixed(2)} m/s
Reynolds = ${Re.toFixed(0)} → ${Re > 4000 ? 'Turbulent' : 'Laminar'}`,
        status: 'ok',
        note: 'السرعة الشائعة لمياه التبريد حوالي 1-2 م/ث حسب دليل التصميم (مراجع: ASHRAE، Carrier، لم تُقرأ هنا)، ولا حكم بالقبول في هذه النتيجة.'
      };
    }
  },
fireHydraulic:{
    name:'Fire Fighting Hydraulic',
    fields:[
      {k:'flow', label:'Design Flow Rate', unit:'GPM', def:1000},
      {k:'pipe', label:'Pipe Diameter (ID)', unit:'mm', def:100, min:0},
      {k:'length', label:'Pipe Length', unit:'m', def:100},
      {k:'C', label:'Hazen-Williams C Factor', unit:'', def:120, min:0},
      {k:'elev', label:'Elevation Change (سالب = نزول)', unit:'m', def:10, allowNeg:true},
    ],
    run(v){
      // Convert GPM to m³/s
      const Q_m3s = v.flow * 6.309e-5;
      const D_m = v.pipe / 1000;
      // Hazen-Williams: hf = 10.67 × L × Q^1.852 / (C^1.852 × D^4.87)  [SI units]
      const hf = 10.67 * v.length * Math.pow(Q_m3s, 1.852) / (Math.pow(v.C, 1.852) * Math.pow(D_m, 4.87));
      const elevHead = v.elev;
      const totalHead = hf + elevHead;
      const pressure_bar = totalHead * 0.0981;
      // Velocity
      const A = Math.PI * Math.pow(D_m/2, 2);
      const velocity = Q_m3s / A;
      return {
        main: `Total Head: ${totalHead.toFixed(2)} m  ·  Pressure: ${pressure_bar.toFixed(2)} bar`,
        steps:
`Q = ${v.flow} GPM = ${Q_m3s.toFixed(5)} m³/s
D = ${v.pipe} mm = ${D_m.toFixed(3)} m
L = ${v.length} m
C (Hazen-Williams) = ${v.C}

Friction Loss (Hazen-Williams SI):
hf = 10.67 × L × Q^1.852 / (C^1.852 × D^4.87)
   = 10.67 × ${v.length} × ${Math.pow(Q_m3s, 1.852).toExponential(4)} / (${Math.pow(v.C, 1.852).toFixed(1)} × ${Math.pow(D_m, 4.87).toExponential(4)})
   = ${hf.toFixed(2)} m

Elevation = ${elevHead} m
Total Head = ${hf.toFixed(2)} + ${elevHead} = ${totalHead.toFixed(2)} m
Pressure = ${totalHead.toFixed(2)} × 0.0981 = ${pressure_bar.toFixed(2)} bar

Velocity = Q / A = ${Q_m3s.toFixed(5)} / ${A.toFixed(5)} = ${velocity.toFixed(2)} m/s`,
        status: 'ok',
        note: 'NFPA 13 لا يضع حدًا لسرعة الماء في حسابات الرشاشات (https://www.meyerfire.com/daily/maximum-velocity-for-water-in-hydraulic-calcs)؛ سرعة نحو 6 م/ث (20 قدم/ث) حد تصميم شائع أو شرط جهة التأمين، وصيغة Hazen-Williams تفقد دقتها فوق نحو 25-32 قدم/ث. NFPA 20 يضع حدودًا لمواسير المضخة.'
      };
    }
  },
maxCableLength:{
    name:'أقصى طول للكابل (حماية TN)',
    fields:[
      {k:'U0', label:'الجهد الطوري U0', unit:'V', def:230},
      {k:'Sph', label:'مقطع الفاز Sph', unit:'mm²', def:16},
      {k:'SPE', label:'مقطع الأرضي SPE', unit:'mm²', def:16},
      {k:'In', label:'التيار المقنن للقاطع In', unit:'A', def:32},
      {k:'curve', label:'منحنى القاطع (IEC 60898)', type:'select', opts:[['B','B (3–5 × In)'],['C','C (5–10 × In)'],['D','D (10–20 × In)']], def:'C'},
      {k:'mat', label:'مادة الموصل', type:'select', opts:[['cu','نحاس Cu'],['al','ألومنيوم Al']], def:'cu'},
      {k:'Lact', label:'الطول الفعلي للدائرة', unit:'m', def:30},
    ],
    run(v){
      // Conventional method (Schneider Electric Electrical Installation Guide, Fig. G35-G37):
      // Lmax = 0.8 * U0 * Sph / (2 * rho * (1 + m) * Ia), m = Sph/SPE
      // rho at normal operating temperature: Cu 22.5 mOhm*mm2/m, Al 36 mOhm*mm2/m (incl. temp factor)
      const rho = v.mat==='al' ? 0.036 : 0.0225;
      const K = v.curve==='B' ? 5 : (v.curve==='D' ? 20 : 10); // worst-case instantaneous magnetic multiple, IEC 60898
      const Ia = v.In * K;
      const m = v.Sph / Math.max(v.SPE, 0.01);
      const Lmax = 0.8 * v.U0 * v.Sph / (2 * rho * (1 + m) * Ia);
      const ok = v.Lact <= Lmax;
      return {
        main:'Lmax = '+Lmax.toFixed(1)+' m · Ia = '+Ia.toFixed(0)+' A',
        steps:'m = Sph / SPE = '+v.Sph+' / '+v.SPE+' = '+m.toFixed(2)+'\nIa = In × K = '+v.In+' × '+K+' = '+Ia.toFixed(0)+' A\nρ = '+(rho*1000)+' mΩ·mm²/m\nLmax = 0.8 × '+v.U0+' × '+v.Sph+' / (2 × '+rho+' × '+(1+m).toFixed(2)+' × '+Ia.toFixed(0)+') = '+Lmax.toFixed(1)+' m\nالطول الفعلي = '+v.Lact+' m',
        status: ok ? 'ok' : 'bad',
        note: ok ? 'الطول الفعلي ≤ Lmax — الفصل المغناطيسي مضمون عند قصر أقصى نقطة. الطريقة التقليدية لأنظمة TN (Schneider Electrical Installation Guide شكل G35، متوافقة مع اشتراط IEC 60364-4-41 للفصل التلقائي). ρ = 22.5 ميلي-أوم.مم²/م للنحاس و36 للألومنيوم بعامل الحرارة، وK هو الحد الأعلى لنطاق الفصل المغناطيسي في IEC 60898.' : 'الطول الفعلي أكبر من Lmax — قد لا يفصل القاطع مغناطيسيًا عند القصر البعيد. زِد المقطع أو قلّل In أو استخدم RCD حسب IEC 60364-4-41.'
      };
    }
  },
pipeExpansion:{
    name:'تمدد المواسير الحراري',
    fields:[
      {k:'mat', label:'مادة الماسورة', type:'select', opts:[['16.5','نحاس Copper (α=16.5)'],['12','صلب كربوني Steel (α=12)'],['17.2','ستانلس 304 (α=17.2)'],['50','PVC-U (α=50)'],['63','CPVC (α=63)'],['140','PEX (α=140)']], def:'12'},
      {k:'L', label:'طول المسار المستقيم L', unit:'m', def:30},
      {k:'T1', label:'درجة حرارة التركيب T1', unit:'°C', def:25, allowNeg:true},
      {k:'T2', label:'درجة حرارة التشغيل T2', unit:'°C', def:70, allowNeg:true},
    ],
    run(v){
      const alpha = parseFloat(v.mat) * 1e-6; // per °C
      const dT = v.T2 - v.T1;
      const dL = alpha * v.L * dT * 1000; // mm
      return {
        main:'ΔL = '+dL.toFixed(1)+' mm عند ΔT = '+dT.toFixed(1)+' °C',
        steps:'α = '+v.mat+' ×10⁻⁶ /°C\nΔT = T2 − T1 = '+v.T2+' − '+v.T1+' = '+dT.toFixed(1)+' °C\nΔL = α × L × ΔT = '+v.mat+'e-6 × '+v.L+' × '+dT.toFixed(1)+' × 1000 = '+dL.toFixed(1)+' mm',
        status: 'ok',
        note: 'قيم α بـ 10⁻⁶/°C وهي قيم نمطية منشورة (ASHRAE Fundamentals وبيانات المصنعين)؛ راجع شهادة المادة الفعلية. القيمة الموجبة تمدد والسالبة انكماش. امتصاص التمدد (أكواع/منفاخ Expansion loop) يُصمَّم منفصلًا من إجهاد المادة المسموح.'
      };
    }
  },
adiabaticCable:{
    name:'تحمّل الكابل للقصر (أدياباتي)',
    fields:[
      {k:'I', label:'تيار القصر المتوقع Ik', unit:'kA', def:10},
      {k:'t', label:'زمن الفصل t', unit:'s', def:0.1},
      {k:'mat', label:'موصل / عازل', type:'select', opts:[['115','Cu / PVC (k=115)'],['143','Cu / XLPE-EPR (k=143)'],['76','Al / PVC (k=76)'],['94','Al / XLPE-EPR (k=94)']], def:'143'},
      {k:'Sact', label:'المقطع الفعلي المستخدم', unit:'mm²', def:50},
    ],
    run(v){
      // IEC 60364-4-43 adiabatic: S = I * sqrt(t) / k   (k from IEC 60364-4-43 Table 43A / IEC 60949)
      const k = parseFloat(v.mat);
      const I = v.I * 1000;
      const Smin = I * Math.sqrt(v.t) / k;
      const ok = v.Sact >= Smin;
      return {
        main:'Smin = '+Smin.toFixed(1)+' mm² (k = '+k+')',
        steps:'I = '+v.I+' kA = '+I.toFixed(0)+' A\nSmin = I × √t / k = '+I.toFixed(0)+' × √'+v.t+' / '+k+' = '+Smin.toFixed(1)+' mm²\nالمقطع الفعلي = '+v.Sact+' mm²',
        status: ok ? 'ok' : 'bad',
        note: ok ? 'المقطع الفعلي ≥ Smin — الكابل يتحمل طاقة القصر (I²t) خلال زمن الفصل. المعادلة الأدياباتية من IEC 60364-4-43 (البند 434.5.2) وقيم k من جدول 43A / IEC 60949. يفترض أن جهاز الحماية يقطع خلال t المدخل — استخدم زمن الفصل الفعلي من منحنى القاطع/الحماية.' : 'المقطع الفعلي أصغر من Smin — الكابل معرض لتلف حراري قبل الفصل. كبّر المقطع أو استخدم حماية أسرع/محددة للتيار (current-limiting).'
      };
    }
  },
rcdSelection:{
    name:'اختيار القاطع التفاضلي RCD',
    fields:[
      {k:'app', label:'التطبيق', type:'select', opts:[['socket','قوابس/أحمال نهائية بمتناول الأشخاص'],['fixed','معدات ثابتة داخل مبنى'],['fire','حماية من الحريق الكهربائي'],['main','قاطع رئيسي/تنسيق تفاضلي']], def:'socket'},
      {k:'type', label:'نوع شكل موجة التسرب', type:'select', opts:[['AC','AC — تيار متردد جيبي فقط'],['A','A — جيبي + نبضي مستمر (أجهزة إلكترونية)'],['F','F — + ترددات متغيرة (سخانات/مضخات VFD صغيرة)'],['B','B — + مستمر ناعم (شواحن EV / VFD ثلاثي)']], def:'A'},
      {k:'In', label:'التيار المقنن للدائرة In', unit:'A', def:32},
    ],
    run(v){
      const rec = {socket:'30', fixed:'100', fire:'300', main:'300'}[v.app];
      const noteType = {
        'AC':'النوع AC يكفي للأحمال التقليدية فقط؛ مع وجود إلكترونيات قدرة (غسالات، إنارة LED بسائقين، VFD) يلزم A على الأقل (IEC 60364-5-53 بند 531.3.3).',
        'A':'النوع A هو الحد الأدنى الشائع حاليًا للدوائر النهائية مع أحمال إلكترونية.',
        'F':'النوع F مناسب للأحمال بمتحكمات تردد أحادية الفاز (IEC 60364-5-53).',
        'B':'النوع B إلزامي عمليًا مع شواحن السيارات الكهربائية والـ VFD ثلاثية الفاز (تيار تسرب مستمر ناعم لا تراه الأنواع الأخرى).'
      }[v.type];
      const appNote = v.app==='socket' ? 'حماية إضافية ضد الصعق المباشر: IΔn ≤ 30 mA إلزامي للقوابس حتى 32A حسب IEC 60364-4-41 بند 411.3.3.' :
        v.app==='fixed' ? 'للمعدات الثابتة يقبل 100 م.أ مع استيفاء الفصل التلقائي؛ 30 م.أ تظل مطلوبة عند بند 411.3.3.' :
        v.app==='fire' ? 'للحماية من الحريق الكهربائي في المواقع ذات المخاطر: IΔn ≤ 300 mA عند رأس الدائرة حسب IEC 60364-4-42 بند 422.3.9.' :
        'عند الرئيسي اختر نوع S (زمني الانتقائية) ليتفرع عن RCDs الطرفية 30 م.أ — التنسيق الزمني يمنع الفصل الشامل.';
      return {
        main:'IΔn المقترح: '+rec+' mA · النوع '+v.type,
        steps:'التطبيق: '+v.app+'\nIΔn = '+rec+' mA\nIn ≥ '+v.In+' A (مطابق لحماية الدائرة)\nشرط التلامس: RA × IΔn ≤ 50 V (IEC 60364-4-41)',
        status:'ok',
        note: appNote+' '+noteType+' تأكد أن In للـ RCD لا يقل عن تيار حماية الدائرة وأن سعة القصر (Icn) مناسبة.'
      };
    }
  },
drainageSlope:{
    name:'ميل مواسير الصرف',
    fields:[
      {k:'d', label:'قطر الماسورة الاسمي', type:'select', opts:[['50','50 مم (2 بوصة)'],['75','75 مم (3 بوصة)'],['110','110 مم (4 بوصة)'],['160','160 مم (6 بوصة)'],['200','200 مم (8 بوصة)'],['250','250 مم (10 بوصة)'],['315','315 مم (12 بوصة)']], def:'110'},
      {k:'L', label:'طول المسار الأفقي', unit:'m', def:10},
    ],
    run(v){
      // IPC 2021 Table 704.1 minimum slopes: <=2.5in: 1/4 in/ft (2.08%), 3-6in: 1/8 in/ft (1.04%), >=8in: 1/16 in/ft (0.52%)
      const d = parseFloat(v.d);
      const slope = d <= 63 ? 2.083 : (d <= 160 ? 1.042 : 0.521); // % (mm per 100mm)
      const fall = slope / 100 * v.L * 1000; // mm over run
      return {
        main:'الميل الأدنى '+slope.toFixed(2)+'% · هبوط '+fall.toFixed(0)+' مم على '+v.L+' م',
        steps:'القطر = '+d+' مم\nالفئة: '+(d<=63?'حتى 2.5 بوصة ← 1/4 بوصة/قدم':(d<=160?'3–6 بوصة ← 1/8 بوصة/قدم':'8 بوصة فأكبر ← 1/16 بوصة/قدم'))+'\nالهبوط = '+slope.toFixed(3)+'% × '+v.L+' م = '+fall.toFixed(0)+' مم',
        status:'ok',
        note:'القيم من جدول 704.1 في International Plumbing Code (IPC): حد أدنى 1/4 بوصة لكل قدم (2.08%) للمواسير حتى 2.5 بوصة، و1/8 بوصة/قدم (1.04%) من 3 لـ 6 بوصة، و1/16 بوصة/قدم (0.52%) من 8 بوصة فأكثر. الميل الأكبر من اللازم يفصل المواد الصلبة عن الماء — الالتزام بالحدود الجدولية ومتطلبات السلطة المحلية.'
      };
    }
  },
pressureConvert:{
    name:'تحويل وحدات الضغط',
    fields:[
      {k:'val', label:'القيمة', unit:'', def:10, allowNeg:true},
      {k:'from', label:'من وحدة', type:'select', opts:[['100000','bar'],['6894.757','psi'],['1000','kPa'],['9806.65','m عمود ماء'],['133.322','mmHg'],['1','Pa']], def:'100000'},
    ],
    run(v){
      const pa = v.val * parseFloat(v.from);
      const rows = [
        'bar: '+(pa/100000).toFixed(4),
        'psi: '+(pa/6894.757).toFixed(3),
        'kPa: '+(pa/1000).toFixed(3),
        'm عمود ماء: '+(pa/9806.65).toFixed(3),
        'mmHg: '+(pa/133.322).toFixed(2),
        'Pa: '+pa.toFixed(1),
      ];
      return {
        mainRows: rows,
        main:'',
        steps:'التحويل عبر الباسكال: 1 bar = 100 kPa · 1 psi = 6.8948 kPa · 1 m عمود ماء = 9.8067 kPa (عند 4°C) · 1 mmHg = 133.322 Pa',
        status:'ok',
        note:'عوامل تحويل تعريفية قياسية. عمود الماء محسوب عند كثافة الماء القياسية (ρg = 9806.65 N/m³).'
      };
    }
  },
conduitFill:{
    name:'امتلاء الماسورة بالكابلات',
    fields:[
      {k:'n', label:'عدد الموصلات', unit:'', def:4, min:1},
      {k:'dCond', label:'القطر الخارجي للموصل الواحد', unit:'mm', def:9},
      {k:'D', label:'القطر الداخلي للماسورة', unit:'mm', def:25},
    ],
    run(v){
      // NEC Chapter 9 Table 1: max fill = 53% (1 conductor), 31% (2), 40% (>2)
      const maxFill = v.n === 1 ? 53 : (v.n === 2 ? 31 : 40);
      const aCond = Math.PI * Math.pow(v.dCond/2, 2);
      const aPipe = Math.PI * Math.pow(v.D/2, 2);
      const fill = v.n * aCond / aPipe * 100;
      const ok = fill <= maxFill;
      return {
        main:'الامتلاء = '+fill.toFixed(1)+'% (الحد '+maxFill+'%)',
        steps:'مساحة موصل = π×('+v.dCond+'/2)² = '+aCond.toFixed(1)+' مم²\nمساحة '+v.n+' موصلات = '+(v.n*aCond).toFixed(1)+' مم²\nمساحة الماسورة = π×('+v.D+'/2)² = '+aPipe.toFixed(1)+' مم²\nالامتلاء = '+fill.toFixed(1)+'%',
        status: ok ? 'ok' : 'bad',
        note: 'الحدود من NEC Chapter 9 Table 1: حد أقصى 53% لموصل واحد، 31% لموصلين، و40% لثلاثة موصلات فأكثر. الحساب الهندسي هنا تقديري — للامتثال الرسمي استخدم جداول NEC Annex C بمساحات الموصلات الفعلية حسب نوع العازل. مواسير الكابلات الأرضية (ducts) في القواعد المصرية تُملأ عادة حتى 40-50%.'
      };
    }
  },
motorTorque:{
    name:'عزم المحرك',
    fields:[
      {k:'P', label:'قدرة المحرك', unit:'kW', def:15},
      {k:'n', label:'السرعة', unit:'rpm', def:1450},
      {k:'Ist', label:'تيار البدء (× FLA)', unit:'', def:6},
    ],
    run(v){
      // T = 9550 * P(kW) / n(rpm)  — derived from P = T * omega
      const T = 9550 * v.P / v.n;
      const Tst = T * Math.min(v.Ist, 3) / 2; // indicative only
      return {
        main:'T = '+T.toFixed(1)+' N·m',
        steps:'T = 9550 × P / n\nT = 9550 × '+v.P+' / '+v.n+' = '+T.toFixed(1)+' N·m',
        status:'ok',
        note:'المعادلة مشتقة من P = T×ω حيث 9550 = 60×1000/(2π). عزم البدء الفعلي لا يُشتق من تيار البدء مباشرة — يؤخذ من منحنى عزم-سرعة المصنع (عادة 150-250% من العزم المقنن للـ DOL). قارن عزم البدء بعزم الحمل عند السرعات المنخفضة خاصة للمراوح والمضخات.'
      };
    }
  },
conductorResistance:{
    name:'مقاومة الموصل عند الحرارة',
    fields:[
      {k:'mat', label:'المادة', type:'select', opts:[['0.0175','نحاس (ρ=0.0175 Ω·mm²/m)'],['0.0283','ألومنيوم (ρ=0.0283 Ω·mm²/m)']], def:'0.0175'},
      {k:'S', label:'المقطع', unit:'mm²', def:16},
      {k:'L', label:'الطول (ذهاب فقط)', unit:'m', def:50},
      {k:'T', label:'درجة حرارة التشغيل', unit:'°C', def:70},
    ],
    run(v){
      // R20 = rho*L/S ; RT = R20*(1+alpha*(T-20)), alpha Cu/Al ≈ 0.00393 /0.00403 per °C at 20°C (IEC 60228 / standard tables)
      const alpha = v.mat==='0.0175' ? 0.00393 : 0.00403;
      const R20 = parseFloat(v.mat) * v.L / v.S;
      const RT = R20 * (1 + alpha * (v.T - 20));
      return {
        main:'R('+v.T+'°C) = '+RT.toFixed(3)+' Ω',
        steps:'R20 = ρ×L/S = '+v.mat+'×'+v.L+'/'+v.S+' = '+R20.toFixed(3)+' Ω\nRT = R20×(1+α(T−20))، α = '+alpha+' /°C\nRT = '+R20.toFixed(3)+'×'+(1+alpha*(v.T-20)).toFixed(3)+' = '+RT.toFixed(3)+' Ω',
        status:'ok',
        note:'ρ عند 20°C من IEC 60228 (نحاس 0.0175، ألومنيوم 0.0283 أوم.مم²/م)، ومعامل الحرارة α من الجداول القياسية. المقاومة الساخنة هي المطلوبة في حسابات هبوط الجهد وتيار القصر — التيار الفعلي أقل عند التشغيل الحار.'
      };
    }
  },
pipeWeight:{
    name:'وزن ماسورة الصلب + الماء',
    fields:[
      {k:'size', label:'المقاس (Sch 40)', type:'select', opts:[['15|15.8|1.27','DN15 (1/2")'],['20|20.9|1.69','DN20 (3/4")'],['25|26.6|2.50','DN25 (1")'],['32|35.1|3.39','DN32 (1-1/4")'],['40|40.9|4.05','DN40 (1-1/2")'],['50|52.5|5.44','DN50 (2")'],['65|62.7|8.63','DN65 (2-1/2")'],['80|77.9|11.3','DN80 (3")'],['100|102.3|16.1','DN100 (4")'],['150|154.1|28.3','DN150 (6")'],['200|202.7|42.6','DN200 (8")']], def:'50|52.5|5.44'},
      {k:'L', label:'الطول', unit:'m', def:6},
      {k:'spacing', label:'مسافة الدعامات', unit:'m', def:3},
    ],
    run(v){
      // ASME B36.10M Sch40 published weights (kg/m empty) and IDs (mm); water = pi/4*ID^2*1000 kg/m
      const parts = v.size.split('|');
      const dn = parts[0], id = parseFloat(parts[1]), wPipe = parseFloat(parts[2]);
      const wWater = Math.PI/4 * Math.pow(id/1000,2) * 1000;
      const wTotal = (wPipe + wWater) * v.L;
      const wSupport = (wPipe + wWater) * v.spacing;
      return {
        main:'المملوءة: '+(wPipe+wWater).toFixed(2)+' كجم/م · حمل الدعامة ≈ '+wSupport.toFixed(1)+' كجم',
        steps:'وزن الماسورة الفارغة = '+wPipe+' كجم/م (ASME B36.10M Sch40)\nوزن الماء (ID='+id+'مم) = '+wWater.toFixed(2)+' كجم/م\nالإجمالي = '+(wPipe+wWater).toFixed(2)+' كجم/م\nعلى '+v.L+' م = '+wTotal.toFixed(1)+' كجم\nحمل كل دعامة (كل '+v.spacing+' م) ≈ '+wSupport.toFixed(1)+' كجم',
        status:'ok',
        note:'الأوزان والأقطار الداخلية من ASME B36.10M للصلب Sch 40 (القيم المنشورة القياسية). حمل الدعامة المحسوب وزن فقط — أضف العزل والصمامات ومعامل أمان، وراجع جداول المسافات القصوى للدعامات في MSS SP-58 / متطلبات المشروع.'
      };
    }
  },
flowConvert:{
    name:'تحويل وحدات التدفق',
    fields:[
      {k:'val', label:'القيمة', unit:'', def:100, allowNeg:true},
      {k:'from', label:'من وحدة', type:'select', opts:[['1','L/s'],['0.277778','m³/h'],['0.471947','CFM (قدم³/دقيقة)'],['0.0630902','GPM (أمريكي)']], def:'0.277778'},
    ],
    run(v){
      const lps = v.val * parseFloat(v.from);
      const rows = [
        'L/s: '+lps.toFixed(3),
        'm³/h: '+(lps/0.277778).toFixed(3),
        'CFM: '+(lps/0.471947).toFixed(2),
        'GPM (US): '+(lps/0.0630902).toFixed(3),
      ];
      return {
        mainRows: rows,
        main:'',
        steps:'الأساس L/s: 1 m³/h = 0.27778 L/s · 1 CFM = 0.47195 L/s · 1 GPM(US) = 0.06309 L/s',
        status:'ok',
        note:'عوامل تحويل تعريفية قياسية (الجالون الأمريكي = 3.78541 لتر بالضبط). تنطبق على تدفق الماء والهواء معًا — وحدة التدفق الحجمي واحدة.'
      };
    }
  },
powerConvert:{
    name:'تحويل وحدات القدرة والتبريد',
    fields:[
      {k:'val', label:'القيمة', unit:'', def:10, allowNeg:true},
      {k:'from', label:'من وحدة', type:'select', opts:[['1','kW'],['0.7457','HP (حصان ميكانيكي)'],['0.293071','BTU/h (بالألف)'],['3.51685','TR (طن تبريد)']], def:'1'},
    ],
    run(v){
      const kw = v.val * parseFloat(v.from);
      const rows = [
        'kW: '+kw.toFixed(4),
        'HP: '+(kw/0.7457).toFixed(3),
        'BTU/h: '+(kw*3412.142).toFixed(1),
        'TR طن تبريد: '+(kw/3.51685).toFixed(3),
      ];
      return {
        mainRows: rows,
        main:'',
        steps:'الأساس kW: 1 HP = 0.7457 kW · 1 kW = 3412.14 BTU/h · 1 TR = 3.51685 kW = 12000 BTU/h',
        status:'ok',
        note:'1 طن تبريد = 12000 BTU/h = 3.517 kW بالتعريف (ASHRAE). الحصان هنا الميكانيكي (mechanical HP)؛ الحصان المتري = 0.7355 kW.'
      };
    }
  },
supportSpacing:{
    name:'مسافات دعامات المواسير',
    fields:[
      {k:'mat', label:'المادة', type:'select', opts:[['steel','صلب Sch40 (ماء)'],['copper','نحاس'],['pvc','PVC Sch40'],['cpvc','CPVC']], def:'steel'},
      {k:'size', label:'المقاس', type:'select', opts:[['15','DN15 (1/2")'],['20','DN20 (3/4")'],['25','DN25 (1")'],['32','DN32 (1-1/4")'],['40','DN40 (1-1/2")'],['50','DN50 (2")'],['65','DN65 (2-1/2")'],['80','DN80 (3")'],['100','DN100 (4")'],['150','DN150 (6")'],['200','DN200 (8")']], def:'50'},
      {k:'actual', label:'المسافة الفعلية الموجودة', unit:'m', def:3},
    ],
    run(v){
      // MSS SP-58 Table 3 / IPC Table 308.5 typical max horizontal spans (m) for water service
      const tables = {
        steel:  {15:2.1,20:2.1,25:2.1,32:2.4,40:2.7,50:3.0,65:3.4,80:3.7,100:4.3,150:5.2,200:5.8},
        copper: {15:1.5,20:1.8,25:1.8,32:2.1,40:2.4,50:2.4,65:2.7,80:3.0,100:3.4,150:4.0,200:4.6},
        pvc:    {15:0.9,20:1.0,25:1.1,32:1.2,40:1.3,50:1.4,65:1.5,80:1.6,100:1.8,150:2.1,200:2.4},
        cpvc:   {15:0.9,20:1.0,25:1.1,32:1.2,40:1.3,50:1.4,65:1.5,80:1.6,100:1.8,150:2.1,200:2.4},
      };
      const max = tables[v.mat][parseInt(v.size)];
      const ok = v.actual <= max;
      return {
        main:'الحد الأقصى '+max.toFixed(1)+' م · الفعلي '+v.actual+' م',
        steps:'المادة: '+v.mat+' · المقاس: DN'+v.size+'\nالحد من الجدول = '+max.toFixed(1)+' م\nالمسافة الفعلية = '+v.actual+' م',
        status: ok ? 'ok' : 'bad',
        note: 'القيم من MSS SP-58 (جدول 3) وIPC جدول 308.5 للماسورة الأفقية في خدمة ماء. القيم تقل مع الماء الساخن والبلاستيك يحتاج دعمًا أقرب عند الحرارة المرتفعة. المسافة تقاس بين دعامتين متتاليتين، وتُضاف دعامة عند كل صمام ثقيل وتغيير اتجاه.'
      };
    }
  },
expansionVessel:{
    name:'وعاء التمدد (تدفئة/ماء ساخن)',
    fields:[
      {k:'Vs', label:'حجم ماء النظام', unit:'L', def:500},
      {k:'Tmax', label:'أقصى حرارة تشغيل', unit:'°C', def:80},
      {k:'Pi', label:'ضغط الملء الابتدائي', unit:'bar', def:1.5},
      {k:'Pmax', label:'ضغط صمام الأمان', unit:'bar', def:3},
    ],
    run(v){
      // e ≈ expansion of water from fill (10C) to Tmax: standard published coefficients (ASHRAE / Reflex)
      const e = {40:0.0079,50:0.0121,60:0.0171,70:0.0227,80:0.0290,90:0.0359,100:0.0435};
      const tks = Object.keys(e).map(Number);
      const tk = tks.reduce((a,b)=> Math.abs(b-v.Tmax)<Math.abs(a-v.Tmax)?b:a);
      const ec = e[tk];
      const accept = 1 - (v.Pi+1)/(v.Pmax+1); // absolute pressures
      const Vv = ec * v.Vs / accept;
      return {
        main:'سعة الوعاء ≥ '+Vv.toFixed(1)+' لتر (e = '+ec.toFixed(4)+')',
        steps:'معامل تمدد الماء حتى '+tk+'°C: e = '+ec.toFixed(4)+'\nحجم التمدد = '+ (ec*v.Vs).toFixed(1)+' L\nمعامل القبول = 1 − (Pi+1)/(Pmax+1) = 1 − '+(v.Pi+1)+'/'+(v.Pmax+1)+' = '+accept.toFixed(3)+'\nV = '+ (ec*v.Vs).toFixed(1)+' / '+accept.toFixed(3)+' = '+Vv.toFixed(1)+' L',
        status:'ok',
        note:'المعادلة القياسية لأوعية الحجاب الحاجز (Reflex/ASHRAE Systems Handbook): V = e×Vs / (1 − Pabs,i/Pabs,max)، الضغوط مطلقة (bar + 1). قيم e معاملات تمدد الماء المنشورة من 10°C. e يتغير مع إضافة جليكول — مع الخليط استخدم معامل الخليط من بيانات المصنع.'
      };
    }
  },
evCircuit:{
    name:'دائرة شاحن السيارة الكهربائية',
    fields:[
      {k:'Iev', label:'تيار الشاحن الاسمي', unit:'A', def:32},
      {k:'hours', label:'مدة الشحن اليومية', unit:'h', def:8},
    ],
    run(v){
      // EV charging = continuous load (NEC 625.41 / 210.19): conductor & OCPD >= 125% of rated current
      const Imin = v.Iev * 1.25;
      const sizes = [16,20,25,32,40,50,63,80,100,125];
      const brk = sizes.find(x=>x>=Imin) || '>125';
      const kw1 = 230 * v.Iev / 1000;
      const kw3 = Math.sqrt(3) * 400 * v.Iev / 1000;
      return {
        main:'القاطع ≥ '+Imin.toFixed(1)+' A ← القياسي '+brk+' A',
        steps:'حمل مستمر (شحن > 3 ساعات): I_min = 1.25 × '+v.Iev+' = '+Imin.toFixed(1)+' A\nقدرة الشحن أحادي 230V ≈ '+kw1.toFixed(1)+' kW\nثلاثي 400V ≈ '+kw3.toFixed(1)+' kW\nشحن '+v.hours+' ساعة أحادي ≈ '+(kw1*v.hours).toFixed(1)+' kWh',
        status:'ok',
        note:'شحن السيارات حمل مستمر بالتعريف: الموصل والقاطع ≥ 125% من تيار الشاحن (NEC 210.19(A)(1) و625.41، ونفس المبدأ معتمد في ممارسات IEC 60364-7-722). يلزم RCD نوع A على الأقل، ومع شواحن DC أو عدم وجود كشف تيار مستمر مدمج: نوع B (IEC 60364-7-722 بند 722.531.3.101).'
      };
    }
  },
panelSizing:{
    name:'سعة بسبار لوحة التوزيع',
    fields:[
      {k:'cont', label:'مجموع الأحمال المستمرة', unit:'A', def:80},
      {k:'noncont', label:'مجموع الأحمال غير المستمرة', unit:'A', def:40},
    ],
    run(v){
      // NEC 215.2(A)(1)/408.30: feeder/panel >= 125% continuous + 100% non-continuous
      const req = v.cont * 1.25 + v.noncont;
      const sizes = [100,125,150,200,225,250,300,400,600,800,1000,1200,1600,2000];
      const sz = sizes.find(x=>x>=req);
      return {
        main:'المطلوب ≥ '+req.toFixed(1)+' A ← اللوحة '+(sz?sz+' A':'> 2000 A — قسّم الأحمال'),
        steps:'= 1.25 × '+v.cont+' + '+v.noncont+'\n= '+(v.cont*1.25).toFixed(0)+' + '+v.noncont+' = '+req.toFixed(1)+' A',
        status:'ok',
        note:'قاعدة 125% للأحمال المستمرة (أكثر من 3 ساعات) + 100% لغير المستمرة من NEC 215.2(A)(1) و408.30. المقاسات القياسية للوحات من جداول المصنعين (100-2000A). التنوعية بين الدوائر تُحسب منفصلة حسب جداول NEC 220 أو القواعد المحلية قبل هذه الخطوة.'
      };
    }
  },
voltDropSizing:{
    name:'المقطع من هبوط الجهد',
    fields:[
      {k:'I', label:'تيار الحمل', unit:'A', def:60},
      {k:'L', label:'طول الدائرة', unit:'m', def:50},
      {k:'dv', label:'هبوط الجهد المسموح', unit:'%', def:3},
      {k:'ph', label:'النظام', type:'select', opts:[['1','أحادي الفاز 230V'],['3','ثلاثي الفاز 400V']], def:'3'},
      {k:'mat', label:'الموصل', type:'select', opts:[['0.0225','نحاس'],['0.036','ألومنيوم']], def:'0.0225'},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.9, min:0, max:1},
    ],
    run(v){
      // S = k*rho*L*I*cosphi / (dV volts); k=2 (1ph) or sqrt(3) (3ph)
      const U = v.ph==='3' ? 400 : 230;
      const dvV = U * v.dv / 100;
      const k = v.ph==='3' ? Math.sqrt(3) : 2;
      const S = k * parseFloat(v.mat) * v.L * v.I * v.pf / dvV;
      const std = [1.5,2.5,4,6,10,16,25,35,50,70,95,120,150,185,240,300];
      const chosen = std.find(x=>x>=S);
      return {
        main:'S ≥ '+S.toFixed(1)+' mm² ← القياسي '+(chosen?chosen+' mm²':'>300 — راجع التصميم'),
        steps:'ΔV = '+U+' × '+v.dv+'% = '+dvV.toFixed(1)+' V\nS = k×ρ×L×I×cosφ / ΔV\nS = '+k.toFixed(3)+' × '+v.mat+' × '+v.L+' × '+v.I+' × '+v.pf+' / '+dvV.toFixed(1)+' = '+S.toFixed(1)+' mm²',
        status:'ok',
        note:'المعادلة المقاومية المبسطة لحساب المقطع من هبوط الجهد (ρ عند حرارة التشغيل: 22.5 نحاس/36 ألومنيوم مΩ.مم²/م، Schneider EIG). هذه خطوة واحدة — المقطع النهائي هو الأكبر من: الأمبيرية (حاسبة اختيار المقطع)، هبوط الجهد، والتحمل الأدياباتي. تجاهل المفاعلة متحفظ للمقاطع الصغيرة؛ فوق 120مم² راجع الحساب الكامل.'
      };
    }
  },
energyCost:{
    name:'الاستهلاك السنوي والتكلفة',
    fields:[
      {k:'P', label:'قدرة الحمل', unit:'kW', def:10},
      {k:'h', label:'ساعات التشغيل اليومية', unit:'h', def:8},
      {k:'days', label:'أيام التشغيل في السنة', unit:'', def:300},
      {k:'rate', label:'سعر الكيلووات ساعة', unit:'عملتك/kWh', def:1.5},
    ],
    run(v){
      const kwh = v.P * v.h * v.days;
      const cost = kwh * v.rate;
      const co2 = kwh * 0.475; // Egypt grid emission factor ~0.475 kgCO2/kWh (IEA published estimate range 0.45-0.5)
      return {
        main:kwh.toFixed(0)+' kWh/سنة · '+cost.toFixed(0)+' بالعملة المدخلة',
        steps:'E = P × h × أيام = '+v.P+' × '+v.h+' × '+v.days+' = '+kwh.toFixed(0)+' kWh\nالتكلفة = '+kwh.toFixed(0)+' × '+v.rate+' = '+cost.toFixed(0),
        status:'ok',
        note:'معادلة طاقة مباشرة. سعر الكيلووات مدخل من فاتورتك الفعلية (شرائح مصر تتغير — استخدم شريحتك الحالية). الانبعاثات التقديرية ≈ '+co2.toFixed(0)+' كجم CO2/سنة بمعامل شبكة تقديري 0.475 كجم/kWh (متوسط نطاق تقديرات IEA للشبكات المعتمدة على الغاز 0.45-0.5) — للمقارنات فقط.'
      };
    }
  },
sprinklerCount:{
    name:'عدد رشاشات الحريق التقديري',
    fields:[
      {k:'area', label:'مساحة الدور/المنطقة', unit:'m²', def:800},
      {k:'hazard', label:'فئة الخطورة', type:'select', opts:[['20.9','خفيفة Light — 20.9 م²/رشاش'],['12.1','عادية Ordinary — 12.1 م²/رشاش'],['9.3','شديدة Extra — 9.3 م²/رشاش']], def:'12.1'},
    ],
    run(v){
      const cov = parseFloat(v.hazard);
      const n = Math.ceil(v.area / cov);
      return {
        main:'≥ '+n+' رشاش (تغطية '+cov+' م²/رشاش)',
        steps:'n = مساحة / تغطية = '+v.area+' / '+cov+' = '+(v.area/cov).toFixed(1)+' ← '+n,
        status:'ok',
        note:'أقصى مساحات التغطية لكل رشاش من NFPA 13 (بند 8.6.2.2.1): خفيفة 225 قدم² (20.9 م²)، عادية 130 قدم² (12.1 م²)، شديدة 100 قدم² (9.3 م²). العدد الفعلي يتحدد بالتوزيع والمسافات القصوى بين الرشاشات ومن الحوائط والعوائق — هذا تقدير أولي للكميات فقط.'
      };
    }
  },
fireWaterDemand:{
    name:'طلب مياه الحريق (طريقة الكثافة)',
    fields:[
      {k:'density', label:'كثافة التصميم', unit:'mm/min', def:5},
      {k:'area', label:'مساحة التشغيل التصميمية', unit:'m²', def:140},
      {k:'hose', label:'إضافة خراطيم الحريق', unit:'L/min', def:950},
      {k:'dur', label:'مدة الإمداد', unit:'min', def:60},
    ],
    run(v){
      // Q = density x area (NFPA 13 density/area method); 1 mm/min = 1 L/min per m2
      const qs = v.density * v.area;
      const qtot = qs + v.hose;
      const vol = qtot * v.dur / 1000;
      return {
        main:'رشاشات '+qs.toFixed(0)+' + خراطيم '+v.hose+' = '+qtot.toFixed(0)+' L/min · خزان ≥ '+vol.toFixed(1)+' م³',
        steps:'Q_رشاشات = '+v.density+' × '+v.area+' = '+qs.toFixed(0)+' L/min\nQ_إجمالي = '+qs.toFixed(0)+' + '+v.hose+' = '+qtot.toFixed(0)+' L/min ('+(qtot*0.264172).toFixed(0)+' GPM)\nحجم الخزان = '+qtot.toFixed(0)+' × '+v.dur+' / 1000 = '+vol.toFixed(1)+' م³',
        status:'ok',
        note:'طريقة الكثافة/المساحة من NFPA 13 (1 مم/دقيقة = 1 لتر/دقيقة.م² بالتعريف). نقاط البداية الشائعة: خطورة خفيفة ~4.1 مم/دقيقة على 139 م²، عادية مجموعة 1 ~6.1 على 139 م²، عادية مجموعة 2 ~8.1 على 139 م² (NFPA 13 منحنيات الكثافة/المساحة). المضخة تُختار على Q_إجمالي مع الضغط المطلوب عند أبعد رشاش، والمدة من جداول NFPA 13/NFPA 22 حسب الفئة.'
      };
    }
  },
thdLimit:{
    name:'حد التوافقيات المسموح (IEEE 519)',
    fields:[
      {k:'Isc', label:'تيار القصر عند نقطة الربط PCC', unit:'A', def:10000},
      {k:'IL', label:'أقصى تيار حمل (15-30 دقيقة)', unit:'A', def:400},
      {k:'V', label:'الجهد عند PCC', type:'select', opts:[['lv','حتى 1.0 kV'],['mv','1-69 kV']], def:'lv'},
    ],
    run(v){
      // IEEE 519-2022 Table 2 (LV): TDD limits by Isc/IL ratio
      const ratio = v.Isc / v.IL;
      const lim = ratio < 20 ? 5 : ratio < 50 ? 8 : ratio < 100 ? 12 : ratio < 1000 ? 15 : 20;
      const thdV = v.V==='lv' ? '8%' : '5%';
      return {
        main:'Isc/IL = '+ratio.toFixed(1)+' ← TDD ≤ '+lim+'% · THDv ≤ '+thdV,
        steps:'نسبة القصر للحمل = '+v.Isc+' / '+v.IL+' = '+ratio.toFixed(1)+'\nالشريحة: '+(ratio<20?'أقل من 20 ← 5%':ratio<50?'20–50 ← 8%':ratio<100?'50–100 ← 12%':ratio<1000?'100–1000 ← 15%':'فوق 1000 ← 20%'),
        status:'ok',
        note:'حدود TDD من IEEE 519-2022 جدول 2 (جهد حتى 1.0 kV) وحد THD للجهد 8% للجهد المنخفض و5% للمتوسط (جدول 1). النسبة الصغيرة تعني شبكة ضعيفة ← حدود أشد. القياس يكون عند PCC بجهاز تحليل جودة قدرة معاير، والأحمال غير الخطية (VFD، UPS، LED) هي المصدر الأساسي.'
      };
    }
  },
solarDcCable:{
    name:'كابل String الطاقة الشمسية DC',
    fields:[
      {k:'Isc', label:'تيار قصر الـ String (Isc)', unit:'A', def:13},
      {k:'Vmp', label:'جهد الـ String عند التشغيل', unit:'V', def:600},
      {k:'L', label:'طول المسار (ذهاب)', unit:'m', def:30},
      {k:'dv', label:'هبوط الجهد المسموح', unit:'%', def:2},
    ],
    run(v){
      // NEC 690.8: circuit current = 1.25 x Isc; DC drop S = 2*rho*L*I/dV
      const Ides = v.Isc * 1.25;
      const dvV = v.Vmp * v.dv / 100;
      const S = 2 * 0.0225 * v.L * Ides / dvV;
      const std = [1.5,2.5,4,6,10,16,25,35,50];
      const chosen = std.find(x=>x>=S);
      const lossW = 2 * 0.0225 * v.L * Math.pow(Ides,2) / (chosen||S);
      return {
        main:'I_design = '+Ides.toFixed(1)+' A · S ≥ '+S.toFixed(1)+' mm² ← '+(chosen?chosen+' mm²':'>50'),
        steps:'تيار التصميم = 1.25 × '+v.Isc+' = '+Ides.toFixed(1)+' A (NEC 690.8)\nΔV = '+v.Vmp+' × '+v.dv+'% = '+dvV.toFixed(1)+' V\nS = 2 × ρ × L × I / ΔV = 2 × 0.0225 × '+v.L+' × '+Ides.toFixed(1)+' / '+dvV.toFixed(1)+' = '+S.toFixed(1)+' mm²'+(chosen?'\nالفقد عند '+chosen+'مم² ≈ '+lossW.toFixed(1)+' W':''),
        status:'ok',
        note:'معامل 1.25 على Isc من NEC 690.8(A) للتيار المستمر للدوائر الشمسية (ظروف إشعاع أعلى من STC ممكنة). كابل PV المخصص (PV1-F / USE-2) بعازل XLPE وعزل DC مناسب للجهد. ρ النحاس عند 70°C. راجع أيضًا حد الهبوط التراكمي للنظام كاملًا (DC+AC) في حدود 2-3%.'
      };
    }
  },
lightingConvert:{
    name:'تحويل وحدات الإضاءة',
    fields:[
      {k:'val', label:'القيمة', unit:'', def:500, allowNeg:true},
      {k:'from', label:'من وحدة', type:'select', opts:[['lux','Lux (lx)'],['fc','Foot-candle (fc)']], def:'lux'},
      {k:'area', label:'المساحة (لحساب اللومن)', unit:'m²', def:20},
    ],
    run(v){
      const lux = v.from==='fc' ? v.val * 10.764 : v.val;
      const lumens = lux * v.area;
      return {
        main:lux.toFixed(1)+' lx = '+(lux/10.764).toFixed(2)+' fc · لومن مطلوب ≈ '+lumens.toFixed(0)+' lm',
        steps:'1 fc = 10.764 lx بالتعريف\n'+v.val+' '+(v.from==='fc'?'fc × 10.764 = '+lux.toFixed(1)+' lx':'lx')+'\nاللومن = الكشف × المساحة = '+lux.toFixed(1)+' × '+v.area+' = '+lumens.toFixed(0)+' lm (قبل معاملات الصيانة والاستغلال)',
        status:'ok',
        note:'1 foot-candle = 10.764 lux بالتعريف، و1 lux = 1 lumen/m². اللومن المحسوب هنا صافي على مستوى العمل — التدفق الكلي المطلوب من الكشافات أكبر بمعامل الاستغلال UF ومعامل الصيانة MF (استخدم حاسبة Lux الموجودة للحساب الكامل بطريقة lumen method).'
      };
    }
  },
velocityPressure:{
    name:'ضغط السرعة في الدكت',
    fields:[
      {k:'V', label:'سرعة الهواء', unit:'m/s', def:8},
      {k:'Q', label:'معدل التدفق', unit:'m³/h', def:2000},
    ],
    run(v){
      // Pv = 0.602 * V^2 (Pa) for standard air density 1.204 kg/m3 (ASHRAE)
      const pv = 0.602 * v.V * v.V;
      const A = (v.Q/3600) / v.V;
      const side = Math.sqrt(A) * 1000;
      return {
        main:'Pv = '+pv.toFixed(1)+' Pa · مقطع الدكت المطلوب '+A.toFixed(3)+' م²',
        steps:'Pv = 0.602 × V² = 0.602 × '+(v.V*v.V).toFixed(1)+' = '+pv.toFixed(1)+' Pa\nA = Q/V = '+(v.Q/3600).toFixed(3)+' / '+v.V+' = '+A.toFixed(3)+' م²\nدكت مربع مكافئ ≈ '+side.toFixed(0)+' × '+side.toFixed(0)+' مم',
        status:'ok',
        note:'Pv = ρV²/2 بكثافة الهواء القياسية 1.204 كجم/م³ (ASHRAE Fundamentals) — الثابت 0.602 صالح عند 20°C وضغط جوي قياسي. المقطع من Q=V×A. السرعات التصميمية الشائعة: دكت رئيسي 6-9 م/ث، فروع 4-6 م/ث، حسب مستوى الضوضاء المطلوب (للاسترشاد، ليست حدود كود).'
      };
    }
  },
dieselTank:{
    name:'خزان وقود المولد (ديزل)',
    fields:[
      {k:'kw', label:'قدرة المولد (Prime)', unit:'kW', def:250},
      {k:'load', label:'نسبة التحميل المتوقعة', unit:'%', def:70},
      {k:'sfc', label:'الاستهلاك النوعي للوقود', unit:'L/kWh', def:0.22},
      {k:'hrs', label:'مدة التشغيل المطلوبة', unit:'ساعة', def:24},
      {k:'fill', label:'أقصى نسبة تعبئة مسموحة', unit:'%', def:90},
    ],
    run(v){
      const p = v.kw * v.load/100;
      const lph = p * v.sfc;
      const total = lph * v.hrs;
      const gross = total / (v.fill/100);
      const days = v.hrs/24;
      return {
        main:'الاستهلاك '+lph.toFixed(1)+' L/h · الوقود المطلوب '+total.toFixed(0)+' L · سعة الخزان الإجمالية '+gross.toFixed(0)+' L',
        steps:'1) القدرة الفعلية = '+v.kw+' × '+(v.load/100)+' = '+p.toFixed(1)+' kW\n2) الاستهلاك = '+p.toFixed(1)+' × '+v.sfc+' = '+lph.toFixed(1)+' L/h\n3) الوقود المطلوب = '+lph.toFixed(1)+' × '+v.hrs+' = '+total.toFixed(0)+' L ('+days.toFixed(1)+' يوم)\n4) سعة الخزان = '+total.toFixed(0)+' ÷ '+(v.fill/100)+' = '+gross.toFixed(0)+' L (بعد ترك '+(100-v.fill)+'% فراغ تمدد وأمان)',
        status: v.hrs < 24 ? 'warn' : 'ok',
        note:'الاستهلاك النوعي (L/kWh) بيتغير مع نسبة التحميل — القيمة الافتراضية 0.22 L/kWh قيمة شائعة للمولدات الكبيرة عند حمل قريب من الكامل، والأصح إنك تدخل الرقم من منحنى استهلاك كتالوج المولد عند نسبة التحميل بتاعتك (الاستهلاك النوعي على الحمل الجزئي أعلى من الحمل الكامل). السعة الإجمالية أكبر من الحجم المطلوب لأن الخزان مايتعبأش 100% (فراغ تمدد + منسوب سحب المضخة). لو المنظومة احتياطية طوارئ راجع اشتراط مدة التشغيل في NFPA 110 أو الكود المحلي المعتمد عندك.'
      };
    }
  },
fanLaws:{
    name:'قوانين المروحة (Fan Laws)',
    fields:[
      {k:'Q1', label:'التدفق الحالي', unit:'m³/h', def:5000},
      {k:'P1', label:'الضغط الساكن الحالي', unit:'Pa', def:400},
      {k:'kW1', label:'قدرة المروحة الحالية', unit:'kW', def:3},
      {k:'N1', label:'السرعة الحالية', unit:'rpm', def:900},
      {k:'N2', label:'السرعة الجديدة', unit:'rpm', def:1200},
    ],
    run(v){
      const r = v.N2/v.N1;
      const Q2 = v.Q1*r, P2 = v.P1*r*r, kW2 = v.kW1*r*r*r;
      return {
        main:'التدفق '+Q2.toFixed(0)+' m³/h · الضغط '+P2.toFixed(0)+' Pa · القدرة '+kW2.toFixed(2)+' kW',
        steps:'1) نسبة السرعة = '+v.N2+' ÷ '+v.N1+' = '+r.toFixed(3)+'\n2) التدفق الجديد = '+v.Q1+' × '+r.toFixed(3)+' = '+Q2.toFixed(0)+' m³/h (يتناسب مع السرعة)\n3) الضغط الجديد = '+v.P1+' × '+r.toFixed(3)+' × '+r.toFixed(3)+' = '+P2.toFixed(0)+' Pa (يتناسب مع مربع السرعة)\n4) القدرة الجديدة = '+v.kW1+' × '+r.toFixed(3)+' × '+r.toFixed(3)+' × '+r.toFixed(3)+' = '+kW2.toFixed(2)+' kW (تتناسب مع مكعب السرعة)',
        status: r > 1.15 ? 'warn' : 'ok',
        note:'قوانين التشابه للمراوح: التدفق يتناسب طردياً مع السرعة، الضغط مع مربع السرعة، والقدرة مع مكعب السرعة. تنطبق بشرط نفس المروحة ونفس نظام المسارات (نفس منحنى النظام، بدون تغيير دامبر أو ريش أو بوابات)، وكثافة الهواء ثابتة. زيادة السرعة 20% ترفع القدرة حوالي 73% وتزود الضوضاء بوضوح — ده أشهر سبب لحرق موتور مروحة بعد «تكبير السرعة شوية».'
      };
    }
  },
wallU:{
    name:'معامل انتقال الحرارة U للجدار',
    fields:[
      {k:'t1', label:'الطبقة 1 — السمك', unit:'mm', def:200},
      {k:'k1', label:'الطبقة 1 — التوصيل k', unit:'W/m·K', def:0.72},
      {k:'t2', label:'الطبقة 2 — السمك', unit:'mm', def:50},
      {k:'k2', label:'الطبقة 2 — التوصيل k', unit:'W/m·K', def:0.035},
      {k:'t3', label:'الطبقة 3 — السمك', unit:'mm', def:15},
      {k:'k3', label:'الطبقة 3 — التوصيل k', unit:'W/m·K', def:0.5},
      {k:'rsi', label:'مقاومة السطح الداخلي Rsi', unit:'m²K/W', def:0.13},
      {k:'rso', label:'مقاومة السطح الخارجي Rso', unit:'m²K/W', def:0.04},
      {k:'dT', label:'فرق الحرارة بين الوجهين', unit:'K', def:15},
    ],
    run(v){
      const layers=[[v.t1,v.k1],[v.t2,v.k2],[v.t3,v.k3]].filter(l=>l[0]>0 && l[1]>0);
      let Rs=0, rows=[];
      layers.forEach((l,i)=>{ const R=(l[0]/1000)/l[1]; Rs+=R; rows.push('الطبقة '+(i+1)+': '+(l[0]/1000).toFixed(3)+' ÷ '+l[1]+' = '+R.toFixed(3)); });
      const Rt = v.rsi + Rs + v.rso;
      const U = 1/Rt;
      const q = U*v.dT;
      return {
        main:'<bdi>U = '+U.toFixed(3)+' W/m²·K</bdi> · المقاومة الكلية <bdi>'+Rt.toFixed(3)+' m²K/W</bdi> · الفقد <bdi>'+q.toFixed(1)+' W/m²</bdi>',
        steps:'1) مقاومة كل طبقة = السمك بالمتر ÷ التوصيلية\n'+rows.join('\n')+'\n2) مقاومة الطبقات = '+Rs.toFixed(3)+'\n3) المقاومة الكلية = '+v.rsi+' + '+Rs.toFixed(3)+' + '+v.rso+' = '+Rt.toFixed(3)+' m²K/W\n4) U = 1 ÷ '+Rt.toFixed(3)+' = '+U.toFixed(3)+' W/m²·K\n5) التدفق الحراري = U × ΔT = '+U.toFixed(3)+' × '+v.dT+' = '+q.toFixed(1)+' W/m²',
        status: U > 1.5 ? 'warn' : 'ok',
        note:'U = 1 ÷ (Rsi + Σ سمك/توصيلية + Rso) — قانون التوصيل في الحالة المستقرة (ASHRAE Fundamentals / ISO 6946). مقاومة السطح الداخلي 0.13 والخارجي 0.04 للجدران ذات التدفق الأفقي (ISO 6946)؛ الأسقف والأرضيات ليها قيم مختلفة. توصيلية المواد (k) بتتغير مع الرطوبة والحرارة — خدها من كتالوج المادة أو الكود المحلي. حدود U المسموحة تختلف حسب الكود وموقع المشروع، راجع الاشتراط المعتمد عندك — الحاسبة بتحسب القيمة الفعلية بس ومش بتحكم على المطابقة.'
      };
    }
  },
pipeHeatLoss:{
    name:'فقد الحرارة من ماسورة معزولة',
    fields:[
      {k:'od', label:'القطر الخارجي للماسورة', unit:'mm', def:60},
      {k:'t', label:'سمك العزل', unit:'mm', def:30},
      {k:'k', label:'توصيلية العزل', unit:'W/m·K', def:0.04},
      {k:'tf', label:'حرارة السائل داخل الماسورة', unit:'°C', def:6},
      {k:'ta', label:'حرارة الهواء المحيط', unit:'°C', def:32},
      {k:'rh', label:'الرطوبة النسبية للهواء', unit:'%', def:60},
      {k:'h', label:'معامل الحمل الحراري السطحي', unit:'W/m²·K', def:8},
      {k:'L', label:'طول الماسورة', unit:'m', def:20},
    ],
    run(v){
      const r1=v.od/2000, r2=r1+v.t/1000;
      const Ri=Math.log(r2/r1)/(2*Math.PI*v.k);
      const Ro=1/(v.h*2*Math.PI*r2);
      const Rt=Ri+Ro;
      const qp=(v.tf-v.ta)/Rt;
      const qabs=Math.abs(qp);
      const ts=v.ta+qp*Ro;
      const g=Math.log(v.rh/100)+(17.62*v.ta)/(243.12+v.ta);
      const td=(243.12*g)/(17.62-g);
      const cond = ts < td;
      const total=Math.abs(qp)*v.L/1000;
      return {
        main:'فقد <bdi>'+qabs.toFixed(1)+' W/m</bdi> · إجمالي <bdi>'+total.toFixed(2)+' kW</bdi> · حرارة السطح <bdi>'+ts.toFixed(1)+'°C</bdi>',
        steps:'1) نصف القطر الداخلي للعزل r₁ = '+v.od+' ÷ 2000 = '+r1.toFixed(4)+' m\n2) نصف القطر الخارجي r₂ = '+r1.toFixed(4)+' + '+(v.t/1000).toFixed(3)+' = '+r2.toFixed(4)+' m\n3) مقاومة العزل = ln(r₂/r₁) ÷ (2π × k) = '+Math.log(r2/r1).toFixed(4)+' ÷ '+(2*Math.PI*v.k).toFixed(4)+' = '+Ri.toFixed(3)+' K·m/W\n4) مقاومة السطح = 1 ÷ (h × 2π × r₂) = '+Ro.toFixed(3)+' K·m/W\n5) الفقد لكل متر = ΔT ÷ (مقاومة العزل + السطح) = '+(v.tf-v.ta).toFixed(1)+' ÷ '+Rt.toFixed(3)+' = '+qp.toFixed(1)+' W/m\n6) حرارة السطح = حرارة الهواء + (الفقد × مقاومة السطح) = '+v.ta+' + ('+qp.toFixed(1)+' × '+Ro.toFixed(3)+') = '+ts.toFixed(1)+'°C\n7) نقطة الندى عند '+v.ta+'°C و'+v.rh+'% ≈ '+td.toFixed(1)+'°C',
        status: cond ? 'bad' : 'ok',
        note:(cond ? '⚠ حرارة سطح العزل ('+ts.toFixed(1)+'°C) أقل من نقطة الندى ('+td.toFixed(1)+'°C) — السطح هيتكثف عليه ماء. زوّد سمك العزل أو استخدم عزل ببخار حاجز (Vapor Barrier) مناسب. ' : 'حرارة السطح أعلى من نقطة الندى، فلا تكاثف متوقع عند الظروف المدخلة. ')+'المقاومة الحرارية للماسورة الأسطوانية = ln(r₂/r₁)/(2πk) والحمل السطحي 1/(h·2π·r₂) (ASHRAE Fundamentals — توصيل في الحالة المستقرة). نقطة الندى بمعادلة Magnus. معامل الحمل السطحي h = 8 W/m²·K قيمة شائعة للهواء الساكن/حركة هواء طبيعية؛ في الهواء المفتوح أو غرف الماكينات قيمته أعلى. الحساب بيفترض سطح خارجي نضيف وإشعاع مضمن داخل h.'
      };
    }
  },
valveKv:{
    name:'معامل التدفق للصمام Kv',
    fields:[
      {k:'kv', label:'معامل الصمام Kv', unit:'m³/h', def:10},
      {k:'dp', label:'فرق الضغط عبر الصمام', unit:'bar', def:0.5},
      {k:'sg', label:'الكثافة النوعية للسائل', unit:'-', def:1},
    ],
    run(v){
      const Q = v.kv*Math.sqrt(v.dp/v.sg);
      const cv = v.kv*1.156;
      return {
        main:'التدفق <bdi>'+Q.toFixed(2)+' m³/h</bdi> · يعادل <bdi>'+cv.toFixed(1)+' Cv</bdi>',
        steps:'1) قانون الصمام: Q = Kv × √(ΔP ÷ SG)\n2) Q = '+v.kv+' × √('+v.dp+' ÷ '+v.sg+') = '+v.kv+' × '+Math.sqrt(v.dp/v.sg).toFixed(3)+' = '+Q.toFixed(2)+' m³/h\n3) التحويل: Cv = Kv × 1.156 = '+v.kv+' × 1.156 = '+cv.toFixed(1),
        status: v.dp<=0 ? 'warn' : 'ok',
        note:'Kv هو تدفق الماء بالمتر المكعب/ساعة عند فرق ضغط 1 بار (عند 15°C تقريبًا)، وCv هو التدفق بالجالون الأمريكي/دقيقة عند فرق ضغط 1 psi — والعلاقة Cv = 1.156 × Kv. القانون Q = Kv√(ΔP/SG) صالح للسوائل في التدفق المضطرب (الوضع الطبيعي لصمامات التحكم)، وللغازات له صيغة مختلفة تمامًا (بتعتمد على الضغط المطلق ودرجة الحرارة). الصمام بيتختار بحيث يشتغل في نطاق 20-80% من Kv بتاعه عند التصميم، وبفرق ضغط كافي (سلطة الصمام) عشان يقدر يتحكم فعلاً.'
      };
    }
  },
waterHeater:{
    name:'قدرة سخان المياه',
    fields:[
      {k:'vol', label:'حجم الخزان', unit:'L', def:200},
      {k:'dT', label:'فرق الحرارة المطلوب', unit:'K', def:50},
      {k:'hrs', label:'زمن التسخين المطلوب', unit:'ساعة', def:2},
      {k:'eff', label:'كفاءة السخان', unit:'%', def:90},
    ],
    run(v){
      const E = v.vol*4.186*v.dT;              // kJ
      const kWh = E/3600;
      const kWnet = E/(v.hrs*3600);
      const kWin = kWnet/(v.eff/100);
      const kWhin = kWh/(v.eff/100);
      return {
        main:'القدرة المطلوبة <bdi>'+kWin.toFixed(2)+' kW</bdi> · الطاقة <bdi>'+kWhin.toFixed(1)+' kWh</bdi>',
        steps:'1) الطاقة = الحجم × 4.186 × ΔT = '+v.vol+' × 4.186 × '+v.dT+' = '+E.toFixed(0)+' kJ (= '+kWh.toFixed(1)+' kWh)\n2) القدرة الصافية = الطاقة ÷ الزمن = '+E.toFixed(0)+' ÷ '+(v.hrs*3600)+' ثانية = '+kWnet.toFixed(2)+' kW\n3) القدرة الكهربائية = '+kWnet.toFixed(2)+' ÷ '+(v.eff/100)+' = '+kWin.toFixed(2)+' kW\n4) الاستهلاك = '+kWh.toFixed(1)+' ÷ '+(v.eff/100)+' = '+kWhin.toFixed(1)+' kWh',
        status: v.eff<70 ? 'warn' : 'ok',
        note:'الحرارة النوعية للماء 4.186 kJ/kg·K والكثافة 1 كجم/لتر. القدرة الكهربائية = القدرة الصافية ÷ الكفاءة (السخان الكهربائي عادة 95-100%، وسخانات الغاز/السخان الحراري كفاءتها أقل). زمن التسخين المطلوب هو اللي بيحدد القدرة: نفس الخزان لو عايزه يسخن في ساعة بدل ساعتين القدرة بتتضاعف. الحساب مش بيشمل الفواقد الحرارية من الخزان ولا معدل السحب المستمر (recovery) — لو الاستخدام متواصل احسب على أساس السحب اليومي (لتر/يوم × ΔT) مش حجم الخزان.'
      };
    }
  },
staticHead:{
    name:'الضغط الاستاتيكي من المنسوب',
    fields:[
      {k:'h', label:'فرق المنسوب', unit:'m', def:20},
      {k:'sg', label:'الكثافة النوعية للسائل', unit:'-', def:1},
    ],
    run(v){
      const kPa = 9.81*v.h*v.sg;
      const bar = kPa/100;
      const psi = bar*14.5038;
      const floors = v.h/3;
      return {
        main:'الضغط <bdi>'+bar.toFixed(2)+' bar</bdi> · <bdi>'+kPa.toFixed(0)+' kPa</bdi> · يعادل <bdi>'+v.h.toFixed(1)+' m</bdi> عمود ماء',
        steps:'1) P = ρ × g × h = 1000 × '+v.sg+' × 9.81 × '+v.h+' = '+(1000*v.sg*9.81*v.h).toFixed(0)+' Pa\n2) = '+kPa.toFixed(1)+' kPa = '+bar.toFixed(2)+' bar\n3) = '+psi.toFixed(1)+' psi\n4) ما يعادل '+v.h.toFixed(1)+' متر عمود ماء (≈ '+floors.toFixed(1)+' دور بارتفاع 3 م)',
        status: bar>10 ? 'warn' : 'ok',
        note:'الضغط الاستاتيكي = ρgh، وبالماء 1 متر عمود ماء ≈ 9.81 kPa ≈ 0.0981 بار ≈ 1.42 psi. ده الضغط من فرق المنسوب بس (بدون فواقد الاحتكاك) — الضغط الفعلي عند الصنبور = ضغط المصدر + الاستاتيكي − فواقد الاحتكاك، وده اللي بتحسبه حاسبة فقد الضغط. الضغوط العالية في الأبراج (فوق 10 بار تقريبًا) بتستدعي تقسيم المنظومة لمناطق ضغط أو استخدام صمامات تخفيض، ولو حساسية المعدات بتحدد حد أدنى للضغط فاتأكد من الاشتراط.'
      };
    }
  },
pvArray:{
    name:'حجم منظومة شمسية (kWp)',
    fields:[
      {k:'e', label:'الاستهلاك اليومي', unit:'kWh/يوم', def:20},
      {k:'psh', label:'ساعات الشمس المكافئة', unit:'h/يوم', def:5},
      {k:'pr', label:'معامل الأداء PR', unit:'%', def:75},
      {k:'wp', label:'قدرة اللوح الواحد', unit:'Wp', def:550},
    ],
    run(v){
      const kWp = v.e/(v.psh*(v.pr/100));
      const panels = Math.ceil(kWp*1000/v.wp);
      const actual = panels*v.wp/1000;
      return {
        main:'القدرة المطلوبة <bdi>'+kWp.toFixed(2)+' kWp</bdi> · عدد الألواح <bdi>'+panels+'</bdi> لوح <bdi>'+v.wp+' Wp</bdi>',
        steps:'1) الطاقة المطلوبة = القدرة ÷ (ساعات الشمس × PR)\n2) = '+v.e+' ÷ ('+v.psh+' × '+(v.pr/100)+') = '+v.e+' ÷ '+(v.psh*(v.pr/100)).toFixed(2)+' = '+kWp.toFixed(2)+' kWp\n3) عدد الألواح = ('+kWp.toFixed(2)+' × 1000) ÷ '+v.wp+' = '+(kWp*1000/v.wp).toFixed(1)+' → '+panels+' لوح (تقريب لأعلى)\n4) القدرة المركبة الفعلية = '+panels+' × '+v.wp+' = '+actual.toFixed(2)+' kWp',
        status: v.pr<70 ? 'warn' : 'ok',
        note:'الطاقة اليومية ÷ (ساعات الشمس المكافئة PSH × معامل الأداء PR) = القدرة الذروية المطلوبة. PR بيجمع فواقد الحرارة والغبار والأسلاك والعاكس وكفاءة الألواح، والقيمة الشائعة 0.70-0.80 في المناخ الحار. ساعات الشمس المكافئة (PSH) هي متوسط الإشعاع اليومي مقسومًا على 1000 W/m² — خدها من بيانات الإشعاع لموقعك الفعلي مش من رقم عام. الحساب بيفترض تغطية الاستهلاك اليومي كامل، ومش بيغطي الاحتياطي للبطاريات (زوّد فواقد الشحن والتفريغ لو المنظومة بتشحن بطارية) ولا مساحة الأسطح ولا تيارات الـString (للكابلات استخدم حاسبة كابل الـString).'
      };
    }
  },
rainWater:{
    name:'تصريف مياه الأمطار',
    fields:[
      {k:'a', label:'مساحة السطح المخدومة', unit:'m²', def:500},
      {k:'i', label:'شدة المطر التصميمية', unit:'mm/h', def:100},
      {k:'c', label:'معامل الجريان C', unit:'-', def:0.9},
      {k:'v', label:'سرعة التصريف المستهدفة', unit:'m/s', def:1.5},
    ],
    run(v){
      const lps = v.c*v.i*v.a/3600;
      const m3h = lps*3.6;
      const area = (lps/1000)/v.v;
      const d = Math.sqrt(4*area/Math.PI)*1000;
      const sizes=[32,40,50,63,75,90,110,125,160,200,250,315,400];
      const dn = sizes.find(x=>x>=d) || Math.ceil(d/50)*50;
      return {
        main:'التصريف <bdi>'+lps.toFixed(2)+' L/s</bdi> · <bdi>'+m3h.toFixed(1)+' m³/h</bdi> · ماسورة ≈ <bdi>DN '+dn+'</bdi>',
        steps:'1) Q = C × i × A ÷ 3600 = '+v.c+' × '+v.i+' × '+v.a+' ÷ 3600 = '+lps.toFixed(2)+' L/s\n2) = '+lps.toFixed(2)+' × 3.6 = '+m3h.toFixed(1)+' m³/h\n3) مقطع الماسورة = Q ÷ السرعة = '+(lps/1000).toFixed(4)+' ÷ '+v.v+' = '+area.toFixed(5)+' م²\n4) القطر = √(4A/π) = '+(d).toFixed(0)+' مم → أقرب مقاس قياسي DN '+dn,
        status: v.i>150 ? 'warn' : 'ok',
        note:'طريقة Rational Method: Q = C·i·A، والنتيجة هنا L/s عند i بالمليمتر/ساعة و A بالمتر المربع. معامل الجريان C بيتوقف على نوع السطح: أسطح صلبة/خرسانة 0.85-0.95، بلاط 0.75-0.85، حصى 0.5-0.7، حدائق 0.1-0.3. شدة المطر التصميمية خدها من بيانات الأمطار لموقعك (منحنى الشدة-المدة-التكرار) وفترة الرجوع المعتمدة في الكود — مفيش رقم عام صالح لكل مدينة. القطر المحسوب هو حد أدنى هيدروليكي عند السرعة المدخلة؛ راجع الحد الأدنى للقطر وعدد المصارف واشتراطات NFPA 5000 / الكود المحلي لأعمال الصرف، وكمان الميول والمسافة بين المصارف.'
      };
    }
  },
eerCop:{
    name:'كفاءة التبريد (EER/COP)',
    fields:[
      {k:'eer', label:'EER (BTU/Wh)', unit:'-', def:12},
      {k:'tr', label:'قدرة التبريد', unit:'TR', def:100},
    ],
    run(v){
      const cop = v.eer/3.412;
      const kwth = v.tr*3.517;
      const kwel = kwth/cop;
      const kwPerTr = 3.517/cop;
      return {
        main:'COP <bdi>'+cop.toFixed(2)+'</bdi> · القدرة الكهربائية <bdi>'+kwel.toFixed(1)+' kW</bdi> · <bdi>'+kwPerTr.toFixed(3)+' kW/TR</bdi>',
        steps:'1) COP = EER ÷ 3.412 = '+v.eer+' ÷ 3.412 = '+cop.toFixed(2)+'\n2) قدرة التبريد بالكيلوواط = '+v.tr+' × 3.517 = '+kwth.toFixed(1)+' kW\n3) القدرة الكهربائية = قدرة التبريد ÷ COP = '+kwth.toFixed(1)+' ÷ '+cop.toFixed(2)+' = '+kwel.toFixed(1)+' kW\n4) نصيب الطن تبريد = 3.517 ÷ '+cop.toFixed(2)+' = '+kwPerTr.toFixed(3)+' kW/TR',
        status: cop<2.8 ? 'warn' : 'ok',
        note:'1 طن تبريد = 3.517 kW تبريد، و1 BTU/Wh = 0.293 W/W، فالعلاقة COP = EER ÷ 3.412. EER بيقيس الكفاءة عند ظروف ثابتة (35°C خارجي نموذجي)، وSEER متوسط موسمي مش قابل للتحويل المباشر لـEER — فمتستخدمش نفس المعامل مع SEER. الأرقام دي كفاءة لحظية عند ظروف التسمية: كفاءة التشغيل الفعلية أقل بسبب الحمل الجزئي والاتساخ وظروف الموقع.'
      };
    }
  },
freshAir:{
    name:'هواء التهوية المطلوب (ASHRAE 62.1)',
    fields:[
      {k:'p', label:'عدد شاغلي المنطقة', unit:'شخص', def:20},
      {k:'rp', label:'معدل الفرد Rp', unit:'L/s·شخص', def:2.5},
      {k:'a', label:'مساحة المنطقة', unit:'m²', def:200},
      {k:'ra', label:'معدل المساحة Ra', unit:'L/s·m²', def:0.3},
    ],
    run(v){
      const vp=v.rp*v.p, va=v.ra*v.a, tot=vp+va;
      return {
        main:'الهواء المطلوب للمنطقة <bdi>'+tot.toFixed(0)+' L/s</bdi> · <bdi>'+(tot*3.6).toFixed(0)+' m³/h</bdi>',
        steps:'1) نصيب الأشخاص = Rp × P = '+v.rp+' × '+v.p+' = '+vp.toFixed(1)+' L/s\n2) نصيب المساحة = Ra × A = '+v.ra+' × '+v.a+' = '+va.toFixed(1)+' L/s\n3) الإجمالي (Vbz) = '+vp.toFixed(1)+' + '+va.toFixed(1)+' = '+tot.toFixed(1)+' L/s\n4) = '+tot.toFixed(1)+' × 3.6 = '+(tot*3.6).toFixed(0)+' m³/h',
        status:'ok',
        note:'ده حساب معدل الهواء النقي في منطقة التنفس Vbz = Rp×Pz + Ra×Az بطريقة ASHRAE 62.1 (Ventilation Rate Procedure). القيم الافتراضية (2.5 L/s لكل شخص + 0.3 L/s لكل م²) هي قيم المكاتب في جدول 6.1 — لأي استخدام تاني (قاعات، مطاعم، صالات رياضية، مستشفيات) خد Rp وRa من الجدول حسب نوع المنطقة وكثافة الإشغال الفعلية. الحساب ده قبل معامل توزيع الهواء Ez وكفاءة تهوية المنظومة Ev؛ معدل الهواء الخارجي المطلوب على مستوى المنظومة Vot = Vbz ÷ (Ez × Ev).'
      };
    }
  },
boilerFuel:{
    name:'استهلاك وقود الغلاية',
    fields:[
      {k:'q', label:'قدرة الغلاية (خرج)', unit:'kW', def:300},
      {k:'eff', label:'كفاءة الغلاية', unit:'%', def:88},
      {k:'fuel', label:'نوع الوقود', type:'select', opts:[['diesel','ديزل (L)'],['gas','غاز طبيعي (m³)'],['lpg','بوتاجاز LPG (L)']], def:'diesel'},
      {k:'hrs', label:'ساعات التشغيل في السنة', unit:'h/سنة', def:2000},
    ],
    run(v){
      const qin=v.q/(v.eff/100);
      const mj = v.fuel==='diesel'?35.9 : v.fuel==='gas'?35.5 : 25.3;
      const unit = v.fuel==='gas'?'m³':'L';
      const perH = qin*3600/(mj*1000);
      const yearly = perH*v.hrs;
      return {
        main:'الاستهلاك <bdi>'+perH.toFixed(2)+' '+unit+'/h</bdi> · سنويًا <bdi>'+yearly.toFixed(0)+' '+unit+'</bdi>',
        steps:'1) دخل الطاقة = القدرة ÷ الكفاءة = '+v.q+' ÷ '+(v.eff/100)+' = '+qin.toFixed(1)+' kW\n2) القيمة الحرارية المستخدمة = '+mj+' MJ لكل '+unit+'\n3) الاستهلاك لكل ساعة = ('+qin.toFixed(1)+' × 3600) ÷ ('+mj+' × 1000) = '+perH.toFixed(2)+' '+unit+'/h\n4) سنويًا = '+perH.toFixed(2)+' × '+v.hrs+' = '+yearly.toFixed(0)+' '+unit,
        status: v.eff<80 ? 'warn' : 'ok',
        note:'دخل الطاقة = قدرة الخرج ÷ الكفاءة، والاستهلاك = دخل الطاقة ÷ القيمة الحرارية للوقود. القيم الحرارية المستخدمة هي القيمة الحرارية الصغرى (LHV) التقريبية: ديزل 35.9 MJ/L، غاز طبيعي 35.5 MJ/m³، بوتاجاز 25.3 MJ/L — والقيم الفعلية بتختلف حسب المصدر والتركيب، فخدها من فاتورة/تحليل الوقود عندك لو متاحة. الكفاءة هنا كفاءة حرارية كلية (HHV/LHV) من كتالوج الغلاية، ومعدل التشغيل السنوي هو اللي بيحدد الاستهلاك الفعلي — الغلاية اللي بتشتغل على حمل جزئي أطول استهلاكها النوعي بيزيد.'
      };
    }
  },
demandFactor:{
    name:'الحمل الأقصى ومعامل الطلب',
    fields:[
      {k:'load', label:'مجموع الأحمال المركبة', unit:'kW', def:200},
      {k:'df', label:'معامل الطلب', unit:'%', def:70},
      {k:'pf', label:'معامل القدرة', unit:'-', def:0.9},
      {k:'v', label:'جهد المنظومة', unit:'V', def:400},
    ],
    run(v){
      const md=v.load*v.df/100;
      const kva=md/v.pf;
      const amps=kva*1000/(Math.sqrt(3)*v.v);
      return {
        main:'أقصى طلب <bdi>'+md.toFixed(1)+' kW</bdi> · <bdi>'+kva.toFixed(1)+' kVA</bdi> · تيار <bdi>'+amps.toFixed(0)+' A</bdi>',
        steps:'1) الحمل الأقصى = المركب × معامل الطلب = '+v.load+' × '+(v.df/100)+' = '+md.toFixed(1)+' kW\n2) القدرة الظاهرية = '+md.toFixed(1)+' ÷ '+v.pf+' = '+kva.toFixed(1)+' kVA\n3) التيار (3 فاز) = ('+kva.toFixed(1)+' × 1000) ÷ (√3 × '+v.v+') = '+amps.toFixed(0)+' A',
        status: v.pf<0.85 ? 'warn' : 'ok',
        note:'معامل الطلب = أقصى حمل فعلي متوقع ÷ مجموع الأحمال المركبة، وهو أقل من 1 لأن كل الأحمال ما بتشتغلش مع بعض بكامل قدرتها. القيمة بتختلف حسب نوع المبنى ونوع الحمل (إضاءة، مقابس، تكييف، موتورات) — خدها من جداول الكود المعتمد (NEC 220 / الكود المحلي) أو من قياسات مبنى مشابه، مش من رقم عام. التيار هنا للتوازن التام على 3 فاز؛ عند توزيع غير متوازن احسب كل فاز لوحده. ومعامل قدرة أقل من 0.85 بيرفع التيار والقدرة الظاهرية وبالتالي مقاس الكابل واللوحة — راجع حاسبة تصحيح معامل القدرة.'
      };
    }
  },
solarBattery:{
    name:'سعة بطارية منظومة شمسية',
    fields:[
      {k:'e', label:'الاستهلاك اليومي', unit:'kWh/يوم', def:10},
      {k:'days', label:'أيام الاستقلال', unit:'يوم', def:1},
      {k:'dod', label:'عمق التفريغ DoD', unit:'%', def:80},
      {k:'v', label:'جهد بنك البطاريات', unit:'V', def:48},
      {k:'eff', label:'كفاءة المنظومة (عاكس + شحن)', unit:'%', def:90},
    ],
    run(v){
      const kWh=v.e*v.days/((v.dod/100)*(v.eff/100));
      const ah=kWh*1000/v.v;
      return {
        main:'السعة المطلوبة <bdi>'+kWh.toFixed(1)+' kWh</bdi> · <bdi>'+ah.toFixed(0)+' Ah</bdi> عند <bdi>'+v.v+' V</bdi>',
        steps:'1) الطاقة المطلوبة = (الاستهلاك اليومي × أيام الاستقلال) ÷ (DoD × الكفاءة)\n2) = ('+v.e+' × '+v.days+') ÷ ('+(v.dod/100)+' × '+(v.eff/100)+') = '+kWh.toFixed(1)+' kWh\n3) السعة بالساعات الأمبيرية = ('+kWh.toFixed(1)+' × 1000) ÷ '+v.v+' = '+ah.toFixed(0)+' Ah',
        status: v.dod>90 ? 'warn' : 'ok',
        note:'السعة = الطاقة المطلوبة ÷ (عمق التفريغ × كفاءة المنظومة). عمق التفريغ DoD: بطاريات الرصاص الحمضية 50% للحفاظ على العمر، بطاريات الليثيوم 80-90%. الكفاءة بتجمع فواقد العاكس وفواقد الشحن/التفريغ (عادة 85-92% للمنظومة كاملة). لازم كمان تراعي معدل تفريغ البطارية (C-rate) المطابق لحمل الذروة، ودرجة حرارة التشغيل (السعة الفعلية بتقل في الحرارة العالية)، وتيار الشحن من الألواح — السعة المحسوبة هي حد أدنى نظري، والاختيار النهائي من كتالوج البطارية عند ظروف موقعك.'
      };
    }
  },
boltTorque:{
    name:'عزم ربط المسامير (Bolt Torque)',
    fields:[
      {k:'d', label:'قطر المسمار', unit:'mm', def:20},
      {k:'f', label:'قوة الشد المطلوبة (Clamp Load)', unit:'kN', def:100},
      {k:'k', label:'معامل العزم K', unit:'-', def:0.2},
    ],
    run(v){
      const T = v.k*v.f*v.d;
      const ftlb = T*0.7376;
      return {
        main:'عزم الربط <bdi>'+T.toFixed(0)+' N·m</bdi> · <bdi>'+ftlb.toFixed(0)+' ft·lb</bdi>',
        steps:'1) T = K × F × d = '+v.k+' × '+v.f+' × '+v.d+' = '+T.toFixed(1)+' N·m\n2) = '+T.toFixed(0)+' × 0.7376 = '+ftlb.toFixed(0)+' ft·lb\n(K = معامل العزم، F بالكيلونيوتن، d بالمليمتر)',
        status: v.k<0.12 || v.k>0.3 ? 'warn' : 'ok',
        note:'القانون T = K·F·d (طريقة طول المسمار الموحدة): T عزم الربط، F قوة الشد المطلوبة، d قطر المسمار. معامل العزم K بيعتمد على التشحيم ونوع الجنط: جاف 0.20، مشحّم 0.16، موليبدينوم 0.12 تقريبًا — وده أكبر مصدر خطأ، لأن فرق 0.04 في K معناه 20% فرق في العزم لنفس القوة. قوة الشد F نفسها بتتحسب من مساحة المقطع الفعال × إجهاد الخضوع × نسبة استغلال (عادة 70% من إجهاد الخضوع)، وخدها من جداول المسمار (Grade 8.8 / 10.9). العزم المحسوب هو حد استرشادي للربط — التطبيق الفعلي بيحتاج مفتاح معاير وطريقة ربط متسلسل، ولو الربط حرج (فلنجات ضغط عالي، أعمدة معدات) اتبع كتالوج الصانع قبل أي حساب.'
      };
    }
  },
ductWeight:{
    name:'وزن الدكت الصاج',
    fields:[
      {k:'w', label:'عرض الدكت', unit:'mm', def:800},
      {k:'h', label:'ارتفاع الدكت', unit:'mm', def:400},
      {k:'t', label:'سماكة الصاج', unit:'mm', def:0.8},
      {k:'l', label:'الطول الكلي', unit:'m', def:20},
    ],
    run(v){
      const per=(2*(v.w+v.h)/1000)*(v.t/1000)*7850;
      const tot=per*v.l;
      const area=(2*(v.w+v.h)/1000)*v.l;
      return {
        main:'الوزن <bdi>'+per.toFixed(2)+' kg/m</bdi> · الإجمالي <bdi>'+tot.toFixed(0)+' kg</bdi> · مساحة الصاج <bdi>'+area.toFixed(1)+' m²</bdi>',
        steps:'1) المحيط = 2 × (العرض + الارتفاع) = 2 × ('+v.w+' + '+v.h+') = '+(2*(v.w+v.h))+' مم = '+(2*(v.w+v.h)/1000).toFixed(2)+' m\n2) الوزن لكل متر = المحيط × السماكة × كثافة الصلب = '+(2*(v.w+v.h)/1000).toFixed(2)+' × '+(v.t/1000).toFixed(4)+' × 7850 = '+per.toFixed(2)+' kg/m\n3) الإجمالي = '+per.toFixed(2)+' × '+v.l+' = '+tot.toFixed(0)+' kg\n4) مساحة الصاج = المحيط × الطول = '+(2*(v.w+v.h)/1000).toFixed(2)+' × '+v.l+' = '+area.toFixed(1)+' م²',
        status: v.t<0.5 ? 'warn' : 'ok',
        note:'الوزن = محيط الدكت × السماكة × كثافة الصلب (7850 كجم/م³). الحساب للصاج المجلفن فقط وبدون الدعامات والفلنجات والبراغي والعزل — في المقايسة زوّد عادة نسبة للفلنجات والدعامات، وخد نسبة الزيادة من بنود المقايسة المعتمدة. السماكة بتتحدد من الكود حسب مقاس الدكت وضغط التشغيل (SMACNA أو الكود المعتمد عندك) — الحاسبة بتحسب الوزن للسماكة اللي تدخلها مش بتختارها.'
      };
    }
  },
airflowCooling:{
    name:'تدفق الهواء لحمل تبريدي',
    fields:[
      {k:'kw', label:'حمل التبريد المحسوس', unit:'kW', def:50},
      {k:'dt', label:'فرق حرارة الهواء (رجوع − إمداد)', unit:'K', def:10},
    ],
    run(v){
      const m3s = v.kw/(1.2*1.005*v.dt);
      const m3h = m3s*3600;
      const cfm = m3h*0.5886;
      return {
        main:'التدفق <bdi>'+m3s.toFixed(2)+' m³/s</bdi> · <bdi>'+m3h.toFixed(0)+' m³/h</bdi> · <bdi>'+cfm.toFixed(0)+' CFM</bdi>',
        steps:'1) Q = الحمل ÷ (ρ × cp × ΔT) = '+v.kw+' ÷ (1.2 × 1.005 × '+v.dt+') = '+m3s.toFixed(2)+' m³/s\n2) = '+m3s.toFixed(2)+' × 3600 = '+m3h.toFixed(0)+' m³/h\n3) = '+m3h.toFixed(0)+' × 0.5886 = '+cfm.toFixed(0)+' CFM',
        status: v.dt<6 ? 'warn' : 'ok',
        note:'القانون Q = kW ÷ (ρ·cp·ΔT) بكثافة هواء 1.2 كجم/م³ وحرارة نوعية 1.005 kJ/kg·K (ASHRAE Fundamentals عند ظروف قريبة من 20°C). الحساب للحمل المحسوس فقط — لو الحمل كلي (محسوس + كامن) لازم تفصل الكامن وتتعامل معاه بالرطوبة مش بفرق الحرارة. فرق حرارة الهواء 8-12 كلفن هو النطاق الشائع لوحدات مناولة الهواء؛ أقل من 6 كلفن معناه تدفق كبير جدًا ومقاسات دكت ومراوح أكبر، وأكبر من 14 كلفن بيحتاج ملفات أعمق ويقلل الراحة. التدفق ده لازم يتحقق معه توزيع الهواء (عدد الديفيوزرات والسرعة) واشتراط الهواء النقي في نفس الوقت.'
      };
    }
  },
motorStarting:{
    name:'تيار بدء المحرك',
    fields:[
      {k:'kw', label:'قدرة المحرك', unit:'kW', def:30},
      {k:'v', label:'الجهد', unit:'V', def:400},
      {k:'pf', label:'معامل القدرة', unit:'-', def:0.86},
      {k:'eff', label:'الكفاءة', unit:'%', def:92},
      {k:'lrc', label:'تيار البدء المباشر (LRC) كأضعاف التيار', unit:'×', def:6},
    ],
    run(v){
      const In = v.kw*1000/(Math.sqrt(3)*v.v*v.pf*(v.eff/100));
      const Ist = In*v.lrc;
      const kvaSt = Math.sqrt(3)*v.v*Ist/1000;
      return {
        main:'التيار المقنن <bdi>'+In.toFixed(1)+' A</bdi> · تيار البدء <bdi>'+Ist.toFixed(0)+' A</bdi> · <bdi>'+kvaSt.toFixed(0)+' kVA</bdi>',
        steps:'1) التيار المقنن = (kW × 1000) ÷ (√3 × V × pf × الكفاءة) = ('+v.kw+' × 1000) ÷ (√3 × '+v.v+' × '+v.pf+' × '+(v.eff/100)+') = '+In.toFixed(1)+' A\n2) تيار البدء = '+In.toFixed(1)+' × '+v.lrc+' = '+Ist.toFixed(0)+' A\n3) القدرة الظاهرية عند البدء = √3 × '+v.v+' × '+Ist.toFixed(0)+' ÷ 1000 = '+kvaSt.toFixed(0)+' kVA',
        status: v.lrc>7 ? 'warn' : 'ok',
        note:'تيار البدء المباشر (DOL) للمحرك الحثي عادة 5-8 أضعاف التيار المقنن، وخده من كتالوج المحرك (Locked Rotor Current) مش من رقم عام. القدرة الظاهرية عند البدء هي اللي بتحكم هبوط الجهد على المحول والمولد وبتحدد لو محتاج طريقة بدء مخفّضة (Star-Delta أو Soft Starter أو Inverter). القاطع والفاصل لازم يتحملوا تيار البدء وزمنه، والكابل لازم يتحقق من هبوط الجهد أثناء البدء. للحمل الكامل بعد البدء استخدم حاسبة تيار المحرك الموجودة.'
      };
    }
  },
pumpTDH:{
    name:'الارتفاع الكلي للمضخة TDH',
    fields:[
      {k:'hs', label:'الارتفاع الاستاتيكي', unit:'m', def:20},
      {k:'hf', label:'فواقد الاحتكاك الكلية', unit:'m', def:5},
      {k:'p', label:'الضغط المطلوب عند المخرج', unit:'bar', def:1},
    ],
    run(v){
      const hp = v.p*10.197;
      const tdh = v.hs+v.hf+hp;
      return {
        main:'TDH = <bdi>'+tdh.toFixed(1)+' m</bdi> · منها ضغط مخرج <bdi>'+hp.toFixed(1)+' m</bdi>',
        steps:'1) ضغط المخرج بالمتر = '+v.p+' × 10.197 = '+hp.toFixed(1)+' m\n2) TDH = استاتيكي + احتكاك + ضغط مخرج = '+v.hs+' + '+v.hf+' + '+hp.toFixed(1)+' = '+tdh.toFixed(1)+' m\n3) يعادل '+((tdh*9.81)/100).toFixed(2)+' بار',
        status: v.hs<0 ? 'bad' : 'ok',
        note:'الارتفاع الكلي TDH = الارتفاع الاستاتيكي (فرق المنسوب من منسوب الماء في الخزان/البئر لمنسوب أعلى مخرج) + فواقد الاحتكاك في المواسير والوصلات والصمامات (من حاسبة فقد الضغط) + الضغط المطلوب عند المخرج محولًا لمتر (1 بار ≈ 10.197 متر عمود ماء). لو المضخة بتسحب من أسفل (شفط) لازم تحسب الشفط سالب وتضيف فقد الاحتكاك في خط الشفط، وتتأكد من NPSH المتاح مقابل المطلوب من كتالوج المضخة لتجنب الـCavitation. الـTDH ده هو مدخل حاسبة قدرة المضخة.'
      };
    }
  },
ductEquiv:{
    name:'القطر المكافئ للدكت',
    fields:[
      {k:'a', label:'بُعد الدكت الأول', unit:'mm', def:800},
      {k:'b', label:'بُعد الدكت الثاني', unit:'mm', def:400},
      {k:'q', label:'التدفق', unit:'m³/h', def:2000},
    ],
    run(v){
      const de = 1.3*Math.pow(v.a*v.b,0.625)/Math.pow(v.a+v.b,0.25);
      const area = (v.a/1000)*(v.b/1000);
      const vel = (v.q/3600)/area;
      const ac = Math.PI*Math.pow(de/2000,2);
      const velc = (v.q/3600)/ac;
      return {
        main:'القطر المكافئ <bdi>'+de.toFixed(0)+' mm</bdi> · سرعة الدكت <bdi>'+vel.toFixed(2)+' m/s</bdi>',
        steps:'1) القطر المكافئ = 1.3 × (a·b)^0.625 ÷ (a+b)^0.25 = 1.3 × ('+(v.a*v.b)+')^0.625 ÷ ('+(v.a+v.b)+')^0.25 = '+de.toFixed(0)+' مم\n2) مقطع الدكت = '+(v.a/1000).toFixed(3)+' × '+(v.b/1000).toFixed(3)+' = '+area.toFixed(3)+' م²\n3) السرعة = ('+v.q+' ÷ 3600) ÷ '+area.toFixed(3)+' = '+vel.toFixed(2)+' م/ث\n4) الدائري المكافئ بنفس الفقد: قطره '+de.toFixed(0)+' مم وسرعته '+velc.toFixed(2)+' م/ث',
        status: vel>9 ? 'warn' : 'ok',
        note:'القطر المكافئ بمعادلة Huebscher: De = 1.3 (a·b)^0.625 / (a+b)^0.25 — بيربط الدكت المستطيل بدكت دائري بنفس الفقد النوعي ونفس التدفق (ASHRAE Fundamentals). لاحظ إن السرعة في الدائري المكافئ أعلى من السرعة في المستطيل لأن مساحة المقطع أقل، فمتستخدمش القطر المكافئ لحساب السرعة الفعلية في المستطيل. الحساب للهواء القياسي وبنفس خشونة السطح. حدود السرعة للضوضاء بتتوقف على نوع المكان (ASHRAE / SMACNA) — السرعات فوق 9 م/ث في الفروع الرئيسية بتبقى مصدر إزعاج في الأماكن الهادية.'
      };
    }
  },
airReceiver:{
    name:'حجم خزان الهواء المضغوط',
    fields:[
      {k:'fad', label:'إنتاج الكمبروسر (FAD)', unit:'m³/min', def:2},
      {k:'t', label:'زمن التشغيل المطلوب بين الضغطين', unit:'min', def:3},
      {k:'p1', label:'ضغط القطع (Cut-out)', unit:'bar', def:8},
      {k:'p2', label:'ضغط التشغيل (Cut-in)', unit:'bar', def:6.5},
    ],
    run(v){
      const dp=v.p1-v.p2;
      const V = dp>0 ? v.fad*v.t*1.013/dp : NaN;
      return {
        main: dp>0 ? 'حجم الخزان <bdi>'+V.toFixed(2)+' m³</bdi> · فرق الضغط <bdi>'+dp.toFixed(1)+' bar</bdi>' : 'ضغط القطع لازم يكون أعلى من ضغط التشغيل',
        steps:'1) فرق الضغط = '+v.p1+' − '+v.p2+' = '+dp.toFixed(1)+' بار\n2) الهواء الحر المطلوب = '+v.fad+' × '+v.t+' = '+(v.fad*v.t).toFixed(2)+' m³\n3) حجم الخزان = (الهواء الحر × الضغط الجوي) ÷ فرق الضغط = ('+(v.fad*v.t).toFixed(2)+' × 1.013) ÷ '+dp.toFixed(1)+' = '+(isNaN(V)?'—':V.toFixed(2)+' m³'),
        status: dp<=0 ? 'bad' : 'ok',
        note:'الحجم محسوب من قانون الغاز المثالي عند درجة حرارة ثابتة: كمية الهواء الحر اللي بتتخزن بين ضغط القطع والتشغيل = حجم الخزان × فرق الضغط ÷ الضغط الجوي (1.013 بار). الحساب بيضمن إن الكمبروسر مايدورش أكتر من دورة كل الزمن المدخل، وده اللي بيحمي الموتور من الدوران المتكرر. في التطبيقات اللي فيها استهلاك مفاجئ كبير (صدمات هواء) الخزان بيحتاج أكبر من كده لتعويض الصدمة، ولو الكمبروسر بيقف تمامًا (standby) احسب على أساس سحب النظام مش على إنتاج الكمبروسر. راجع كتالوج الكمبروسر لتحديد أقصى عدد دورات في الساعة.'
      };
    }
  },
lightingLPD:{
    name:'كثافة قدرة الإضاءة LPD',
    fields:[
      {k:'n', label:'عدد وحدات الإضاءة', unit:'وحدة', def:40},
      {k:'w', label:'قدرة الوحدة', unit:'W', def:36},
      {k:'a', label:'مساحة المكان', unit:'m²', def:200},
    ],
    run(v){
      const tot=v.n*v.w/1000;
      const lpd=v.n*v.w/v.a;
      return {
        main:'القدرة الكلية <bdi>'+tot.toFixed(2)+' kW</bdi> · كثافة القدرة <bdi>'+lpd.toFixed(2)+' W/m²</bdi>',
        steps:'1) القدرة الكلية = '+v.n+' × '+v.w+' = '+(v.n*v.w)+' W = '+tot.toFixed(2)+' kW\n2) كثافة القدرة = '+(v.n*v.w)+' ÷ '+v.a+' = '+lpd.toFixed(2)+' W/m²\n3) الاستهلاك في 10 ساعات تشغيل = '+(tot*10).toFixed(1)+' kWh',
        status: lpd>15 ? 'warn' : 'ok',
        note:'كثافة قدرة الإضاءة LPD = إجمالي قدرة الإضاءة ÷ مساحة المكان، وهي المقياس اللي بيستخدمه كود الطاقة (ASHRAE 90.1 / الكود المحلي) للتحقق من كفاءة الإضاءة. الحدود المسموحة بتختلف حسب نوع المكان وطريقة التحكم — خدها من جدول الكود المعتمد عندك، والرقم هنا حساب فعلي مش حكم مطابقة. في الإضاءة الحديثة زوّد قدرة السواقة (Driver) لو مش داخلة في رقم الوحدة، ولو المكان فيه تحكم إضاءة نهاري أو حساسات حركة فالـLPD المسموح بيزيد بنسبة مسموحة في معظم الأكواد.'
      };
    }
  },
heatRecovery:{
    name:'كفاءة استرجاع الحرارة (ERV)',
    fields:[
      {k:'to', label:'حرارة الهواء الخارجي', unit:'°C', def:35},
      {k:'tr', label:'حرارة هواء الرجوع', unit:'°C', def:24},
      {k:'ts', label:'حرارة هواء الإمداد', unit:'°C', def:28},
      {k:'q', label:'تدفق الهواء', unit:'m³/h', def:2000},
    ],
    run(v){
      const dt = v.tr-v.to;
      const eff = dt!==0 ? (v.ts-v.to)/dt*100 : NaN;
      const kw = Math.abs(1.2*1.005*(v.q/3600)*(v.ts-v.to));
      return {
        main: isNaN(eff) ? 'حرارة الرجوع والخارج متساويتان — الكفاءة غير محددة' : 'الكفاءة <bdi>'+eff.toFixed(0)+'%</bdi> · الطاقة المسترجعة <bdi>'+kw.toFixed(1)+' kW</bdi>',
        steps:'1) فرق المرجع = حرارة الرجوع − حرارة الخارج = '+v.tr+' − '+v.to+' = '+dt.toFixed(1)+' كلفن\n2) الكفاءة = (حرارة الإمداد − الخارج) ÷ فرق المرجع = ('+v.ts+' − '+v.to+') ÷ '+dt.toFixed(1)+' = '+(isNaN(eff)?'—':(eff).toFixed(1)+'%')+'\n3) الطاقة المسترجعة = ρ × cp × التدفق × (الإمداد − الخارج) = 1.2 × 1.005 × '+(v.q/3600).toFixed(3)+' × '+(v.ts-v.to).toFixed(1)+' = '+kw.toFixed(1)+' kW',
        status: isNaN(eff) ? 'warn' : (eff>90 || eff<0 ? 'warn' : 'ok'),
        note:'كفاءة الاسترجاع (الحسية) = (حرارة الإمداد − حرارة الخارج) ÷ (حرارة الرجوع − حرارة الخارج) — وبتتحسب كمان على المحتوى الحراري (Enthalpy) لو الوحدة بترجع الرطوبة كذلك، وساعتها النتيجة بتختلف عن الكفاءة الحسية. الطاقة المسترجعة = ρ·cp·التدفق·فرق الحرارة بكثافة 1.2 كجم/م³ وحرارة نوعية 1.005 kJ/kg·K. الكفاءة الفعلية بتتوقف على نوع المبادل (لوحي، عجلة دوارة، أنابيب حرارية) وسرعة الهواء وتوازن التدفقين؛ الكتالوج بيحددها عند ظروف التسمية. أي كفاءة فوق 90% حسية لازم تتأكد منها من بيانات الصانع قبل الاعتماد عليها في حسابات التوفير.'
      };
    }
  },
grilleSizing:{
    name:'مقاس شبكة الهواء',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/h', def:600},
      {k:'v', label:'السرعة الوجهية', unit:'m/s', def:2.5},
    ],
    run(v){
      const A = (v.q/3600)/v.v;
      const side = Math.sqrt(A)*1000;
      return {
        main:'المساحة الصافية <bdi>'+A.toFixed(3)+' m²</bdi> · مربع ≈ <bdi>'+side.toFixed(0)+' × '+side.toFixed(0)+' مم</bdi>',
        steps:'1) المساحة = التدفق ÷ السرعة = ('+v.q+' ÷ 3600) ÷ '+v.v+' = '+A.toFixed(3)+' م²\n2) مربع مكافئ = √'+A.toFixed(3)+' = '+(side/1000).toFixed(3)+' م = '+side.toFixed(0)+' مم لكل ضلع\n3) لو مستطيل بنسبة 2:1 → ≈ '+(side*1.41).toFixed(0)+' × '+(side*0.71).toFixed(0)+' مم',
        status: v.v>4 ? 'warn' : 'ok',
        note:'المساحة الصافية للشبكة = التدفق ÷ السرعة الوجهية. السرعة الوجهية بتتحكم في الضوضاء ورمي الهواء: شبكات الإمداد في الأماكن الهادية 2-3 م/ث، الأماكن العادية 3-4 م/ث، الرجوع 3-5 م/ث (قيم استرشادية شائعة، والحدود الدقيقة من كتالوج الشبكة ومنحنى الصوت NC). المساحة المحسوبة مساحة صافية للهواء — المقاس الاسمي للشبكة أكبر منها حسب نسبة المساحة الحرة (Free Area) في الكتالوج، ولو الشبكة بمقاس ثابت خد المساحة الحرة من جدول الصانع.'
      };
    }
  },
pipeWallThickness:{
    name:'سمك جدار الماسورة (ASME B31.3)',
    fields:[
      {k:'p', label:'ضغط التصميم', unit:'bar', def:16},
      {k:'d', label:'القطر الخارجي', unit:'mm', def:114.3},
      {k:'s', label:'الإجهاد المسموح S', unit:'MPa', def:138},
      {k:'e', label:'معامل الوصلة E', unit:'-', def:1},
      {k:'y', label:'معامل Y', unit:'-', def:0.4},
      {k:'c', label:'بدل التآكل', unit:'mm', def:1.5},
    ],
    run(v){
      const P = v.p/10;
      const t = (P*v.d)/(2*(v.s*v.e + P*v.y)) + v.c;
      const tNoC = (P*v.d)/(2*(v.s*v.e + P*v.y));
      return {
        main:'السمك المطلوب <bdi>'+t.toFixed(2)+' mm</bdi> · منها بدل تآكل <bdi>'+v.c+' mm</bdi>',
        steps:'1) الضغط بالـMPa = '+v.p+' ÷ 10 = '+P.toFixed(2)+' MPa\n2) t = (P × D) ÷ [2 × (S·E + P·Y)] = ('+P.toFixed(2)+' × '+v.d+') ÷ [2 × ('+(v.s*v.e).toFixed(0)+' + '+(P*v.y).toFixed(2)+')] = '+tNoC.toFixed(2)+' mm\n3) + بدل التآكل '+v.c+' = '+t.toFixed(2)+' mm\n4) ده الحد الأدنى — السماكة الاسمية المختارة من الجدول (Schedule) لازم تكون أكبر منه.',
        status: v.e<0.8 ? 'warn' : 'ok',
        note:'المعادلة من ASME B31.3 (سمك الجدار تحت الضغط الداخلي): t = P·D ÷ [2(S·E + P·Y)] + بدل التآكل. S هو الإجهاد المسموح للمادة عند درجة حرارة التصميم (من جداول B31.3، مش قيمة عامة)، E معامل كفاءة الوصلة الملحومة (1.0 لمواسير سيملس)، Y معامل بيتوقف على المادة ودرجة الحرارة (0.4 للحديد الكربوني في نطاق الحرارة العادي). الرقم الناتج حد أدنى نظري لضغط التصميم — اختيار السماكة الفعلي من جداول Schedule ثم التحقق من الأحمال الأخرى (وزن، تمدد، دعامات، صدمة) والكود المعتمد للمشروع. مش بديل عن مراجعة مهندس المواسير المسؤول.'
      };
    }
  },
pipeVolume:{
    name:'حجم الماء داخل المواسير',
    fields:[
      {k:'d', label:'القطر الداخلي', unit:'mm', def:50},
      {k:'l', label:'طول المواسير', unit:'m', def:100},
    ],
    run(v){
      const A = Math.PI*Math.pow(v.d/2000,2);
      const m3 = A*v.l;
      return {
        main:'الحجم <bdi>'+m3.toFixed(3)+' m³</bdi> · <bdi>'+(m3*1000).toFixed(1)+' لتر</bdi>',
        steps:'1) مقطع الماسورة = π × (D/2)² = π × '+(v.d/2000).toFixed(4)+'² = '+A.toFixed(6)+' م²\n2) الحجم = '+A.toFixed(6)+' × '+v.l+' = '+m3.toFixed(4)+' م³\n3) = '+(m3*1000).toFixed(1)+' لتر',
        status:'ok',
        note:'الحجم = مساحة مقطع الماسورة × الطول، والقطر المستخدم هو القطر الداخلي (مش الاسمي) — الفرق بينهم مهم في المقاسات الصغيرة. الحجم ده بيفيد في حساب كمية ماء الغسيل والاختبار (Flushing) وكمية المواد الكيميائية للمعالجة وحجم التمدد في المنظومة. مش بيشمل حجم fittings وصمامات (زوّد نسبة صغيرة لو محتاج تقدير أدق) ولا حجم الماء في المعدات (مبادلات، غلايات، وحدات مناولة).'
      };
    }
  },
dhwDemand:{
    name:'الطلب اليومي للمياه الساخنة',
    fields:[
      {k:'n', label:'عدد المستخدمين', unit:'شخص', def:100},
      {k:'use', label:'الاستهلاك اليومي للفرد', unit:'L/يوم', def:50},
      {k:'th', label:'حرارة الماء الساخن', unit:'°C', def:60},
      {k:'tc', label:'حرارة الماء البارد', unit:'°C', def:20},
      {k:'hrs', label:'زمن التسخين المتاح', unit:'ساعة', def:4},
    ],
    run(v){
      const vol=v.n*v.use;
      const dt=v.th-v.tc;
      const kwh=vol*4.186*dt/3600;
      const kw=kwh/v.hrs;
      return {
        main:'الاستهلاك <bdi>'+vol.toFixed(0)+' L/يوم</bdi> · الطاقة <bdi>'+kwh.toFixed(0)+' kWh</bdi> · القدرة <bdi>'+kw.toFixed(1)+' kW</bdi>',
        steps:'1) الحجم اليومي = '+v.n+' × '+v.use+' = '+vol.toFixed(0)+' لتر\n2) فرق الحرارة = '+v.th+' − '+v.tc+' = '+dt.toFixed(0)+' كلفن\n3) الطاقة = (الحجم × 4.186 × ΔT) ÷ 3600 = ('+vol.toFixed(0)+' × 4.186 × '+dt.toFixed(0)+') ÷ 3600 = '+kwh.toFixed(1)+' kWh/يوم\n4) القدرة = '+kwh.toFixed(1)+' ÷ '+v.hrs+' = '+kw.toFixed(1)+' kW (لو التسخين موزع على '+v.hrs+' ساعة)',
        status: v.hrs<2 ? 'warn' : 'ok',
        note:'الطاقة اليومية = الحجم × 4.186 × ΔT ÷ 3600، والقدرة = الطاقة ÷ زمن التسخين المتاح (اللي بيحدده نمط الاستخدام: فندق بيوزع على اليوم، وشقة بتسخن في ساعة الذروة). معدل الاستهلاك للفرد بيتوقف على نوع المبنى والاستخدام — خده من جداول الكود/المرجع المعتمد عندك (سكني، فندقي، مستشفى، مطعم كل واحد ليه رقم مختلف). الحساب مش بيشمل فواقد توزيع المواسير ولا فواقد الوقوف في الخزان (Standby losses) — في المنظومات الكبيرة زوّد نسبة فواقد، والحل الاقتصادي غالبًا خزان سعة كافية + قدرة تسخين أقل شغل على مدار اليوم.'
      };
    }
  },
dewPoint:{
    name:'نقطة الندى ونسبة الرطوبة (g/kg هواء جاف)',
    fields:[
      {k:'t', label:'حرارة الهواء', unit:'°C', def:32},
      {k:'rh', label:'الرطوبة النسبية', unit:'%', def:60},
    ],
    run(v){
      const e = (v.rh/100)*6.112*Math.exp(17.67*v.t/(v.t+243.5));
      const ln = Math.log(e/6.112);
      const td = 243.5*ln/(17.67-ln);
      const w = 622*e/(1013.25-e);
      return {
        main:'نقطة الندى <bdi>'+td.toFixed(1)+'°C</bdi> · نسبة الرطوبة <bdi>'+w.toFixed(1)+' g/kg هواء جاف</bdi>',
        steps:'1) ضغط بخار الماء = (RH ÷ 100) × 6.112 × e^(17.67·T ÷ (T+243.5)) = '+(v.rh/100)+' × 6.112 × e^'+(17.67*v.t/(v.t+243.5)).toFixed(4)+' = '+e.toFixed(2)+' hPa\n2) نقطة الندى = 243.5 × ln(e/6.112) ÷ (17.67 − ln(e/6.112)) = '+td.toFixed(1)+'°C\n3) نسبة الرطوبة (Humidity Ratio) = 622 × e ÷ (1013.25 − e) = '+w.toFixed(1)+' جم ماء لكل كجم هواء جاف',
        status: td>v.t-1 ? 'warn' : 'ok',
        note:'معادلات Magnus/Bolton: ضغط البخار e = (RH/100)·6.112·exp(17.67T/(T+243.5))، ونقطة الندى من نفس المعاملات، ونسبة الرطوبة (humidity ratio) w = 622e/(P−e) عند ضغط جوي 1013.25 hPa، وحدتها جم ماء لكل كجم هواء جاف (g/kg) — ودي مش الرطوبة المطلقة بالمعنى الفيزيائي (اللي بتكون جم ماء لكل م³ هواء، g/m³). نقطة الندى هي الحرارة اللي عندها الهواء بيبقى مشبع — أي سطح تحته بيتكثف عليه ماء، وده أساس فحص التكاثف على المواسير والدكت والأسطح الباردة. نسبة الرطوبة (g/kg هواء جاف) هي المقياس الصح لمقارنة محتوى الرطوبة بين حالتين مختلفتين في الحرارة — الرطوبة النسبية لوحدها مضللة عند تغير الحرارة. الحساب لضغط جوي مستوى البحر؛ على ارتفاعات أعلى الضغط بيقل والقيم بتتغير قليلًا.'
      };
    }
  },
ductFriction:{
    name:'فقد الضغط النوعي في الدكت',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/h', def:2000},
      {k:'d', label:'القطر الداخلي (أو المكافئ)', unit:'mm', def:400},
      {k:'l', label:'طول مجرى الدكت', unit:'m', def:30},
      {k:'e', label:'خشونة السطح', unit:'mm', def:0.15},
    ],
    run(v){
      const A=Math.PI*Math.pow(v.d/2000,2);
      const V=(v.q/3600)/A;
      const Re=V*(v.d/1000)/1.5e-5;
      const f=0.25/Math.pow(Math.log10((v.e/v.d)/3.7 + 5.74/Math.pow(Re,0.9)),2);
      const dpl=f/(v.d/1000)*(1.2*V*V/2);
      return {
        main:'السرعة <bdi>'+V.toFixed(2)+' m/s</bdi> · الفقد <bdi>'+dpl.toFixed(2)+' Pa/m</bdi> · الإجمالي <bdi>'+(dpl*v.l).toFixed(0)+' Pa</bdi>',
        steps:'1) المقطع = π × ('+(v.d/2000).toFixed(4)+')² = '+A.toFixed(4)+' م²\n2) السرعة = ('+v.q+' ÷ 3600) ÷ '+A.toFixed(4)+' = '+V.toFixed(2)+' م/ث\n3) رقم رينولدز = V·D/ν = ('+V.toFixed(2)+' × '+(v.d/1000).toFixed(3)+') ÷ 0.000015 = '+Re.toFixed(0)+'\n4) معامل الاحتكاك f (Swamee-Jain) = '+f.toFixed(4)+'\n5) الفقد النوعي = f/D × (ρV²/2) = ('+f.toFixed(4)+' ÷ '+(v.d/1000).toFixed(3)+') × '+(1.2*V*V/2).toFixed(2)+' = '+dpl.toFixed(2)+' Pa/m\n6) الإجمالي على '+v.l+' م = '+(dpl*v.l).toFixed(0)+' Pa',
        status: V>9 ? 'warn' : 'ok',
        note:'فقد الضغط = f × (L/D) × (ρV²/2)، ومعامل الاحتكاك f من تقريب Swamee-Jain لمعادلة Colebrook: f = 0.25 ÷ [log₁₀(ε/3.7D + 5.74/Re^0.9)]². الخشونة ε: صاج مجلفن 0.15 مم، صاج أسود 0.15-0.25، فلكسبل مجعد أعلى بكثير (0.5-3 مم حسب النوع) — وده اللي بيخلي الفلكسبل يفقد ضغط أكبر بكتير من نفس القطر الصاج. الكثافة 1.2 كجم/م³ واللزوجة الحركية 1.5×10⁻⁵ م²/ث للهواء القياسي. الفقد ده للدكت المستقيم فقط — الوصلات والكواع والبوابات بتضاف كمعاملات فقد موضعية أو بطول مكافئ. الحساب بالقطر الدائري؛ للدكت المستطيل استخدم القطر المكافئ من الحاسبة الأخرى.'
      };
    }
  },
tankFillTime:{
    name:'زمن ملء الخزان',
    fields:[
      {k:'v', label:'حجم الخزان', unit:'m³', def:50},
      {k:'q', label:'تصرف المضخة', unit:'m³/h', def:20},
      {k:'kw', label:'قدرة المضخة', unit:'kW', def:7.5},
    ],
    run(v){
      const t=v.v/v.q;
      const kwh=v.kw*t;
      return {
        main:'زمن الملء <bdi>'+t.toFixed(2)+' ساعة</bdi> · طاقة <bdi>'+kwh.toFixed(1)+' kWh</bdi>',
        steps:'1) الزمن = الحجم ÷ التصرف = '+v.v+' ÷ '+v.q+' = '+t.toFixed(2)+' ساعة = '+(t*60).toFixed(0)+' دقيقة\n2) الطاقة المستهلكة = القدرة × الزمن = '+v.kw+' × '+t.toFixed(2)+' = '+kwh.toFixed(1)+' kWh',
        status: t>8 ? 'warn' : 'ok',
        note:'الزمن = الحجم ÷ تصرف المضخة عند نقطة التشغيل الفعلية (مش التصرف الأقصى على الكتالوج — خد التصرف عند ارتفاع الضغط الفعلي). الطاقة = قدرة المضخة × الزمن، والقدرة هنا القدرة المدخلة للمحرك مش القدرة الهيدروليكية. الحساب بيفترض تصرف ثابت؛ المضخة الطاردة المركزية تصرفها بيقل مع زيادة الارتفاع، فلو الخزان عالي أو الخط طويل راجع منحنى المضخة ونقطة التقاطع مع منحنى المنظومة (استخدم حاسبة TDH وقدرة المضخة).'
      };
    }
  },
cableTray:{
    name:'مقاس صينية الكابلات',
    fields:[
      {k:'n', label:'عدد الكابلات', unit:'كابل', def:12},
      {k:'d', label:'قطر الكابل (متوسط)', unit:'mm', def:30},
      {k:'h', label:'عمق الصينية', unit:'mm', def:100},
      {k:'fill', label:'نسبة الامتلاء المسموحة', unit:'%', def:40},
    ],
    run(v){
      const one=Math.PI*Math.pow(v.d/2,2);
      const tot=one*v.n;
      const need=tot/(v.fill/100);
      const w=need/v.h;
      const std=[100,150,200,300,400,500,600,800,900];
      const chosen=std.find(x=>x>=w)||Math.ceil(w/100)*100;
      return {
        main:'مساحة الكابلات <bdi>'+tot.toFixed(0)+' mm²</bdi> · العرض المطلوب <bdi>'+w.toFixed(0)+' mm</bdi> · صينية <bdi>'+chosen+' mm</bdi>',
        steps:'1) مساحة كابل واحد = π × (D/2)² = π × '+(v.d/2).toFixed(1)+'² = '+one.toFixed(0)+' مم²\n2) إجمالي مساحة الكابلات = '+one.toFixed(0)+' × '+v.n+' = '+tot.toFixed(0)+' مم²\n3) مقطع الصينية المطلوب = '+tot.toFixed(0)+' ÷ '+(v.fill/100)+' = '+need.toFixed(0)+' مم²\n4) العرض = '+need.toFixed(0)+' ÷ '+v.h+' = '+w.toFixed(0)+' مم → أقرب مقاس قياسي '+chosen+' مم',
        status: v.fill>50 ? 'warn' : 'ok',
        note:'المساحة المطلوبة = مجموع مقاطع الكابلات ÷ نسبة الامتلاء المسموحة، والعرض = المقطع المطلوب ÷ عمق الصينية. نسبة الامتلاء الشائعة في الأكواد 40% للكابلات متعددة القلوب (وقد تزيد لنفس النوع حسب الكود المعتمد — راجع NEC 392 / IEC والاشتراط المحلي). القطر المستخدم هنا قطر الكابل الخارجي الفعلي من الكتالوج؛ وللكابلات المسطحة أو الحزم احسب المقطع المستطيل الفعلي. الحساب هندسي فقط — لازم كمان تتحقق من حمل الصينية والدعامات، ونصف قطر الانحناء، والفصل بين كابلات القوى والتحكم، والتهوية (Derating) لو الكابلات محتاجة تصحيح لطريقة التمديد.'
      };
    }
  },
pipeDN:{
    name:'تحويل مقاسات المواسير (DN ↔ بوصة)',
    fields:[
      {k:'mode', label:'نوع الإدخال', type:'select', opts:[['dn','DN (مم)'],['in','بوصة']], def:'dn'},
      {k:'val', label:'القيمة', unit:'', def:100},
    ],
    run(v){
      const t=[[15,'1/2"'],[20,'3/4"'],[25,'1"'],[32,'1 1/4"'],[40,'1 1/2"'],[50,'2"'],[65,'2 1/2"'],[80,'3"'],[100,'4"'],[125,'5"'],[150,'6"'],[200,'8"'],[250,'10"'],[300,'12"'],[350,'14"'],[400,'16"'],[450,'18"'],[500,'20"'],[600,'24"']];
      let row;
      if(v.mode==='dn'){ row=t.reduce((p,c)=>Math.abs(c[0]-v.val)<Math.abs(p[0]-v.val)?c:p); }
      else { const inch=Math.round(v.val*8)/8; const map={'0.5':15,'0.75':20,'1':25,'1.25':32,'1.5':40,'2':50,'2.5':65,'3':80,'4':100,'5':125,'6':150,'8':200,'10':250,'12':300,'14':350,'16':400,'18':450,'20':500,'24':600}; row=[map[String(inch)]||Math.round(inch*25.4), inch+'"']; }
      return {
        main:'DN <bdi>'+row[0]+'</bdi> ≈ <bdi>'+row[1]+'</bdi>',
        steps:'المقاس المدخل: '+v.val+' '+(v.mode==='dn'?'مم':'بوصة')+'\nأقرب مقاس قياسي: DN '+row[0]+' = '+row[1]+'\nالتحويل النظري: 1 بوصة = 25.4 مم — لكن DN رقم رمزي مش القطر الفعلي، فالقطر الخارجي بيتغير حسب الجدول (Schedule).',
        status:'ok',
        note:'DN رقم رمزي للمقاس وليس قطرًا فعليًا: DN 100 بيقابل 4 بوصة تقريبًا، لكن القطر الخارجي الفعلي 114.3 مم والقطر الداخلي بيتغير حسب السماكة (Schedule 40 / 80 ...). المقاسات المذكورة هي المقاسات القياسية الشائعة في المواسير الفولاذية (ASME B36.10M). لمواسير البلاستيك (PVC/PPR) المقاسات بتختلف (63، 90، 110، 160، 200 مم) — راجع جدول الصانع لو المشروع بلاستيك. استخدم القطر الداخلي الفعلي في حسابات التدفق وفقد الضغط، مش الرقم الرمزي.'
      };
    }
  },
npshAvailable:{
    name:'NPSH المتاح للمضخة',
    fields:[
      {k:'patm', label:'الضغط الجوي', unit:'bar', def:1.013},
      {k:'tw', label:'حرارة الماء', unit:'°C', def:30},
      {k:'hs', label:'ارتفاع الشفط (سالب لو المضخة أعلى)', unit:'m', def:-2, allowNeg:true},
      {k:'hf', label:'فواقد الاحتكاك في خط الشفط', unit:'m', def:1.5},
      {k:'sg', label:'الكثافة النوعية', unit:'-', def:1},
      {k:'npshr', label:'NPSH المطلوب من الكتالوج', unit:'m', def:4},
    ],
    run(v){
      const pv=Math.pow(10,8.07131-1730.63/(233.426+v.tw))*0.00133322;
      const ha=(v.patm-pv)*10.197/v.sg;
      const npsha=ha+v.hs-v.hf;
      const margin=npsha-v.npshr;
      return {
        main:'NPSHa = <bdi>'+npsha.toFixed(2)+' m</bdi> · الهامش <bdi>'+margin.toFixed(2)+' m</bdi>',
        steps:'1) ضغط بخار الماء عند '+v.tw+'°C ≈ '+pv.toFixed(4)+' بار\n2) ضغط السطح = ('+v.patm+' − '+pv.toFixed(4)+') × 10.197 ÷ '+v.sg+' = '+ha.toFixed(2)+' م\n3) NPSHa = ضغط السطح + ارتفاع الشفط − فواقد الشفط = '+ha.toFixed(2)+' + ('+v.hs+') − '+v.hf+' = '+npsha.toFixed(2)+' م\n4) الهامش = '+npsha.toFixed(2)+' − NPSHr '+v.npshr+' = '+margin.toFixed(2)+' م',
        status: margin<0 ? 'bad' : (margin<0.5 ? 'warn' : 'ok'),
        note:'NPSHa = (P_atm − P_v)/ρg + h_s − h_f. ضغط بخار الماء محسوب من معادلة Antoine، و1 بار = 10.197 متر عمود ماء. ارتفاع الشفط سالب لو سطح الماء تحت المضخة (سحب من بئر/خزان سفلي) وموجب لو أعلى منها. الهامش الآمن المطلوب: NPSHa أكبر من NPSHr من الكتالوج بهامش لا يقل عن 0.5-1 متر (والهامش بيزيد مع سخونة الماء والحمل الجزئي). لو الهامش سالب أو صغير: كبّر خط الشفط، قلل الكواع، قرّب المضخة من سطح الماء، أو برد الماء. تجنب أي كوع قريب من مدخل المضخة.'
      };
    }
  },
pumpEfficiency:{
    name:'كفاءة المضخة المقاسة',
    fields:[
      {k:'q', label:'التصرف', unit:'m³/h', def:50},
      {k:'h', label:'الارتفاع الكلي TDH', unit:'m', def:40},
      {k:'p', label:'القدرة على عمود المضخة', unit:'kW', def:9},
      {k:'sg', label:'الكثافة النوعية', unit:'-', def:1},
    ],
    run(v){
      const q=(v.q/3600);
      const hyd=1000*v.sg*9.81*q*v.h/1000;
      const eff=hyd/v.p*100;
      return {
        main:'الكفاءة <bdi>'+eff.toFixed(1)+'%</bdi> · القدرة الهيدروليكية <bdi>'+hyd.toFixed(2)+' kW</bdi>',
        steps:'1) القدرة الهيدروليكية = ρ × g × Q × H = 1000 × '+v.sg+' × 9.81 × '+(q).toFixed(4)+' × '+v.h+' ÷ 1000 = '+hyd.toFixed(2)+' kW\n2) الكفاءة = القدرة الهيدروليكية ÷ القدرة على العمود = '+hyd.toFixed(2)+' ÷ '+v.p+' = '+eff.toFixed(1)+'%',
        status: eff<40 ? 'warn' : 'ok',
        note:'الكفاءة = القدرة الهيدروليكية ÷ القدرة على عمود المضخة (Shaft power) × 100. القدرة الهيدروليكية = ρ·g·Q·H. مهم: القدرة المدخلة للمحرك مش القدرة على العمود — لازم تقرأ القدرة على العمود من كتالوج المضخة عند نفس نقطة التشغيل، أو تحسبها من قدرة المحرك الكهربائي × كفاءة المحرك. الكفاءة المقاسة أقل من منحنى الكتالوج بفرق معناه تآكل في الريش أو خلوصات كبيرة أو تشغيل بعيد عن نقطة التصميم. القياس الميداني الفعلي بيحتاج تصرف مقاس وارتفاع مقاس وقدرة مقاسة في نفس اللحظة.'
      };
    }
  },
orificeFlow:{
    name:'التدفق من فتحة (Orifice)',
    fields:[
      {k:'d', label:'قطر الفتحة', unit:'mm', def:25},
      {k:'dp', label:'فرق الضغط عبر الفتحة', unit:'bar', def:0.5},
      {k:'cd', label:'معامل التصريف Cd', unit:'-', def:0.62},
      {k:'sg', label:'الكثافة النوعية', unit:'-', def:1},
    ],
    run(v){
      const A=Math.PI*Math.pow(v.d/2000,2);
      const V=Math.sqrt(2*(v.dp*100000)/(1000*v.sg));
      const Q=A*V*v.cd;
      return {
        main:'التدفق <bdi>'+(Q*1000).toFixed(2)+' L/s</bdi> · <bdi>'+(Q*3600).toFixed(2)+' m³/h</bdi>',
        steps:'1) مقطع الفتحة = π × ('+(v.d/2000).toFixed(4)+')² = '+A.toFixed(6)+' م²\n2) سرعة نظرية = √(2ΔP/ρ) = √(2 × '+(v.dp*100000)+' ÷ '+(1000*v.sg)+') = '+V.toFixed(2)+' م/ث\n3) التدفق = Cd × A × V = '+v.cd+' × '+A.toFixed(6)+' × '+V.toFixed(2)+' = '+(Q*1000).toFixed(2)+' لتر/ث = '+(Q*3600).toFixed(2)+' m³/h',
        status: v.cd>0.7 ? 'warn' : 'ok',
        note:'قانون الفتحة: Q = Cd·A·√(2ΔP/ρ). معامل التصريف Cd بيتوقف على شكل الفتحة ونسبة الضغط: فتحة حادة الحواف حوالي 0.60-0.62، فتحة مدورة الحواف 0.80-0.98، وفوهة (Nozzle) 0.95-0.99. الحساب بيفترض سائل غير قابل للانضغاط وتدفق مضطرب، ومش صالح للغازات ولا للفتحات الصغيرة جدًا (تأثير اللزوجة). الاستخدامات: قياس التدفق، تنفيس، معايرة صمامات موازنة — وللقياس الدقيق استخدم جهاز معاير مش حساب نظري.'
      };
    }
  },
tankVolume:{
    name:'حجم ووزن خزان مستطيل',
    fields:[
      {k:'l', label:'الطول', unit:'m', def:3},
      {k:'w', label:'العرض', unit:'m', def:2},
      {k:'h', label:'عمق الماء (أو الارتفاع)', unit:'m', def:2},
    ],
    run(v){
      const vol=v.l*v.w*v.h;
      const kg=vol*1000;
      return {
        main:'الحجم <bdi>'+vol.toFixed(2)+' m³</bdi> · وزن الماء <bdi>'+kg.toFixed(0)+' kg</bdi> ('+(kg/1000).toFixed(2)+' طن)',
        steps:'1) الحجم = الطول × العرض × العمق = '+v.l+' × '+v.w+' × '+v.h+' = '+vol.toFixed(2)+' م³\n2) = '+(vol*1000).toFixed(0)+' لتر\n3) وزن الماء = '+vol.toFixed(2)+' × 1000 = '+kg.toFixed(0)+' كجم = '+(kg/1000).toFixed(2)+' طن',
        status:'ok',
        note:'الحجم = الطول × العرض × عمق الماء (مش ارتفاع الخزان كامل لو فيه مساحة حرة). وزن الماء 1000 كجم لكل متر مكعب. الوزن ده هو الحمل اللي بيتنقل للسقف/القاعدة — لازم تضيف عليه وزن جسم الخزان نفسه (حديد أو خرسانة) ووزن العزل والمعاملات، وتراجع قدرة تحمل البلاطة مع المهندس الإنشائي. لو الخزان مرتفع على أعمدة، الحمل المائي الكامل بيبقى حمل تصميم حرج — خد رأي الإنشائي قبل التوريد.'
      };
    }
  },
altitudeCorrection:{
    name:'تصحيح كثافة الهواء للارتفاع',
    fields:[
      {k:'h', label:'الارتفاع عن سطح البحر', unit:'m', def:1000},
    ],
    run(v){
      const p=101.325*Math.pow(1-2.25577e-5*v.h,5.2559);
      const ratio=p/101.325;
      const rho=1.2*ratio;
      return {
        main:'الضغط الجوي <bdi>'+p.toFixed(1)+' kPa</bdi> · الكثافة <bdi>'+rho.toFixed(3)+' kg/m³</bdi>',
        steps:'1) الضغط = 101.325 × (1 − 2.25577×10⁻⁵ × h)^5.2559 = 101.325 × (1 − 0.0225577)^5.2559 = '+p.toFixed(2)+' kPa\n2) نسبة الكثافة للقياسي = '+p.toFixed(2)+' ÷ 101.325 = '+ratio.toFixed(4)+'\n3) الكثافة عند '+v.h+' م = 1.2 × '+ratio.toFixed(4)+' = '+rho.toFixed(3)+' كجم/م³',
        status: v.h>2000 ? 'warn' : 'ok',
        note:'الضغط الجوي بيقل مع الارتفاع بالمعادلة القياسية للغلاف الجوي (ISA): P = 101.325(1 − 2.25577×10⁻⁵ h)^5.2559. كثافة الهواء بتقل بنفس نسبة الضغط تقريبًا، ولأن قدرة المروحة على إنتاج الضغط وقدرة تبريد المحرك بتعتمد على كثافة الهواء، فالأرقام اللي على الكتالوج (عند مستوى البحر) لازم تتعدل عند الارتفاعات العالية. الضغط اللي المروحة تقدر تنتجه بيقل بنفس النسبة تقريبًا، وكتلة الهواء المدفوعة بتقل كمان. راجع تعليمات الصانع لمعاملات التخفيض (Derating) الخاصة بكل مروحة/محرك — الحاسبة بتعطي نسبة الكثافة اللي بتستخدمها في التصحيح.'
      };
    }
  },
boilerEfficiency:{
    name:'كفاءة الغلاية من القراءات',
    fields:[
      {k:'q', label:'قدرة الخرج المقاسة', unit:'kW', def:300},
      {k:'rate', label:'استهلاك الوقود المقاس', unit:'وحدة/ساعة', def:35},
      {k:'fuel', label:'نوع الوقود', type:'select', opts:[['diesel','ديزل (L/h)'],['gas','غاز طبيعي (m³/h)'],['lpg','بوتاجاز LPG (L/h)']], def:'diesel'},
    ],
    run(v){
      const cv = v.fuel==='diesel'?9.972 : v.fuel==='gas'?9.861 : 7.028;
      const qin=v.rate*cv;
      const eff=v.q/qin*100;
      return {
        main:'الكفاءة <bdi>'+eff.toFixed(1)+'%</bdi> · دخل الطاقة <bdi>'+qin.toFixed(1)+' kW</bdi>',
        steps:'1) القيمة الحرارية المستخدمة = '+cv.toFixed(3)+' kWh لكل وحدة\n2) دخل الطاقة = '+v.rate+' × '+cv.toFixed(3)+' = '+qin.toFixed(1)+' kW\n3) الكفاءة = '+v.q+' ÷ '+qin.toFixed(1)+' × 100 = '+eff.toFixed(1)+'%',
        status: eff>100 ? 'bad' : (eff<80 ? 'warn' : 'ok'),
        note:'الكفاءة = قدرة الخرج ÷ (استهلاك الوقود × القيمة الحرارية) × 100. القيم المستخدمة (LHV تقريبية): ديزل 9.972 kWh/L، غاز طبيعي 9.861 kWh/m³، بوتاجاز 7.028 kWh/L — والقيم الفعلية بتختلف حسب المصدر، فالأدق تستخدم القيمة من فاتورة الوقود أو تحليل الغاز. كفاءة أعلى من 100% معناها خطأ في القياس (عداد وقود أو قدرة خرج غير دقيقة أو وحدة غاز مختلفة). القياس الميداني محتاج استقرار الحمل لفترة كافية وقياس الوقود بعداد معاير. الكفاءة المنخفضة (أقل من 80% للغازي) عادة سببها نسبة هواء زائدة أو حرارة عادم عالية أو اتساخ أسطح التبادل.'
      };
    }
  },
hazenWilliams:{
    name:'فقد الضغط (Hazen-Williams)',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/h', def:50},
      {k:'d', label:'القطر الداخلي', unit:'mm', def:100},
      {k:'l', label:'طول الخط', unit:'m', def:100},
      {k:'c', label:'معامل الخشونة C', unit:'-', def:120},
    ],
    run(v){
      const Q=v.q/3600, D=v.d/1000;
      const hf=10.67*v.l*Math.pow(Q,1.852)/(Math.pow(v.c,1.852)*Math.pow(D,4.87));
      const vel=Q/(Math.PI*Math.pow(D/2,2));
      return {
        main:'الفقد <bdi>'+hf.toFixed(2)+' m</bdi> · <bdi>'+(hf/v.l*1000).toFixed(1)+' m/كم</bdi> · سرعة <bdi>'+vel.toFixed(2)+' m/s</bdi>',
        steps:'1) التدفق = '+v.q+' ÷ 3600 = '+Q.toFixed(4)+' m³/s\n2) hf = 10.67 × L × Q^1.852 ÷ (C^1.852 × D^4.87)\n   = 10.67 × '+v.l+' × '+(Math.pow(Q,1.852)).toExponential(3)+' ÷ ('+(Math.pow(v.c,1.852)).toFixed(0)+' × '+(Math.pow(D,4.87)).toExponential(3)+')\n   = '+hf.toFixed(2)+' م\n3) التدرج = '+(hf/v.l*1000).toFixed(1)+' م لكل كيلومتر\n4) السرعة = '+vel.toFixed(2)+' م/ث',
        status: vel>3 ? 'warn' : 'ok',
        note:'معادلة Hazen-Williams: hf = 10.67·L·Q^1.852 ÷ (C^1.852·D^4.87) بوحدات SI (Q بالمتر المكعب/ثانية وD بالمتر). معامل C: حديد جديد 120-130، حديد قديم/صدأ 80-100، بلاستيك PVC/PE 140-150، نحاس 130-140 — والقيم دي هي اللي بتحكم الفرق الكبير في النتائج، فخدها من واقع حالة الشبكة. المعادلة صالحة للمياه في الأنابيب المضغوطة (مش للصرف بالجاذبية ولا للغازات). الفقد ده احتكاكي في المستقيم فقط؛ الوصلات والكواع والصمامات بتضاف كأطوال مكافئة أو بمعاملات فقد موضعية.'
      };
    }
  },
tempConvert:{
    name:'تحويل درجات الحرارة',
    fields:[
      {k:'val', label:'القيمة', unit:'', def:25, allowNeg:true},
      {k:'from', label:'من وحدة', type:'select', opts:[['c','°C مئوية'],['f','°F فهرنهايت'],['k','K كلفن']], def:'c'},
    ],
    run(v){
      let c;
      if(v.from==='c') c=v.val;
      else if(v.from==='f') c=(v.val-32)*5/9;
      else c=v.val-273.15;
      const f=c*9/5+32, k=c+273.15;
      return {
        main:'<bdi>'+c.toFixed(2)+'°C</bdi> · <bdi>'+f.toFixed(2)+'°F</bdi> · <bdi>'+k.toFixed(2)+' K</bdi>',
        steps:'1) تحويل المدخل إلى مئوية: '+v.val+' '+(v.from==='c'?'°C':v.from==='f'?'°F → ('+v.val+' − 32) × 5/9':'K → '+v.val+' − 273.15')+' = '+c.toFixed(2)+'°C\n2) فهرنهايت = C × 9/5 + 32 = '+f.toFixed(2)+'°F\n3) كلفن = C + 273.15 = '+k.toFixed(2)+' K',
        status: k<0 ? 'warn' : 'ok',
        note:'العلاقات: °F = °C × 9/5 + 32، وK = °C + 273.15. فرق الحرارة (ΔT) بيتحول بمعامل 1.8 فقط بين مئوية وفهرنهايت — بدون إضافة 32، وده أكتر خطأ شائع في حسابات الأحمال. الكلفن والمئوية ليهم نفس مقدار الدرجة، فالفرق فيهم متساوي.'
      };
    }
  },
gasMeterCorrection:{
    name:'تصحيح قراءة عداد الغاز',
    fields:[
      {k:'q', label:'قراءة العداد', unit:'m³/h', def:100},
      {k:'p', label:'ضغط الغاز عند العداد', unit:'bar (gauge)', def:2},
      {k:'t', label:'حرارة الغاز', unit:'°C', def:30},
    ],
    run(v){
      const abs=v.p+1.013;
      const ratio=abs/1.013;
      const tr=288.15/(273.15+v.t);
      const qn=v.q*ratio*tr;
      return {
        main:'التدفق القياسي <bdi>'+qn.toFixed(1)+' m³/h</bdi> · معامل التصحيح <bdi>'+(ratio*tr).toFixed(3)+'</bdi>',
        steps:'1) الضغط المطلق = '+v.p+' + 1.013 = '+abs.toFixed(3)+' بار\n2) تصحيح الضغط = '+abs.toFixed(3)+' ÷ 1.013 = '+ratio.toFixed(4)+'\n3) تصحيح الحرارة = 288.15 ÷ (273.15 + '+v.t+') = '+tr.toFixed(4)+'\n4) التدفق القياسي = '+v.q+' × '+ratio.toFixed(4)+' × '+tr.toFixed(4)+' = '+qn.toFixed(1)+' m³/h',
        status: v.t<0 ? 'warn' : 'ok',
        note:'عدادات الغاز بتقرأ الحجم عند ظروف التشغيل (ضغط وحرارة الموقع)، والحجم القياسي (Normal) هو عند 1.013 بار و15°C — والتصحيح: Qn = Qm × (P_abs ÷ 1.013) × (288.15 ÷ (273.15 + T)). الفرق مهم جدًا: غاز بضغط 2 بار و30°C بيقرأ 100 m³/h على العداد لكنه بيعادل حوالي 283 m³/h قياسي، فأي حساب قدرة أو كفاءة بالحجم لازم يستخدم القيمة القياسية. راجع تعريف الظروف القياسية في العقد/الكود المحلي (بعض الجهات بتستخدم 0°C أو 20°C) — الفرق بيأثر على الرقم النهائي.'
      };
    }
  },
motorLoading:{
    name:'نسبة تحميل المحرك من القياس',
    fields:[
      {k:'v', label:'الجهد المقاس', unit:'V', def:400},
      {k:'i', label:'التيار المقاس', unit:'A', def:45},
      {k:'pf', label:'معامل القدرة المقاس', unit:'-', def:0.85},
      {k:'pr', label:'القدرة المقننة للمحرك', unit:'kW', def:30},
      {k:'eff', label:'كفاءة المحرك المقننة', unit:'%', def:92},
    ],
    run(v){
      const pin=Math.sqrt(3)*v.v*v.i*v.pf/1000;
      const prated=v.pr/(v.eff/100);
      const load=pin/prated*100;
      return {
        main:'نسبة التحميل <bdi>'+load.toFixed(0)+'%</bdi> · القدرة المدخلة <bdi>'+pin.toFixed(1)+' kW</bdi>',
        steps:'1) القدرة المدخلة = √3 × V × I × pf ÷ 1000 = √3 × '+v.v+' × '+v.i+' × '+v.pf+' ÷ 1000 = '+pin.toFixed(1)+' kW\n2) القدرة المدخلة المقننة = '+v.pr+' ÷ '+(v.eff/100)+' = '+prated.toFixed(1)+' kW\n3) نسبة التحميل = '+pin.toFixed(1)+' ÷ '+prated.toFixed(1)+' = '+load.toFixed(0)+'%',
        status: load>105 ? 'bad' : (load<50 ? 'warn' : 'ok'),
        note:'نسبة التحميل = القدرة المدخلة المقاسة ÷ القدرة المدخلة المقننة. القياس لازم يكون عند حمل ثابت وبعد استقرار الحرارة، والجهد والتيار ومعامل القدرة مقاسين في نفس اللحظة. المحرك المحمّل أقل من 50% بيشتغل بكفاءة أقل ومعامل قدرة أسوأ (خسارة طاقة)، والمحمّل فوق 105% بيقصّر عمره ويحمّل الحماية. القياس بالكلامب ميتر للمحركات الصغيرة دقيق كفاية؛ للمحركات الكبيرة استخدم تحليل القدرة أو قراءة من الـVFD. معامل القدرة المقاس مش المقنن — لازم قياس فعلي.'
      };
    }
  },
condensateDrain:{
    name:'تصريف مكثفات التكييف',
    fields:[
      {k:'lat', label:'الحمل الكامن', unit:'kW', def:5},
    ],
    run(v){
      const kgh=v.lat*3600/2450;
      const lph=kgh;
      return {
        main:'المكثفات <bdi>'+kgh.toFixed(1)+' kg/h</bdi> · <bdi>'+lph.toFixed(1)+' لتر/ساعة</bdi>',
        steps:'1) حرارة التبخير الكامنة للماء ≈ 2450 kJ/kg\n2) كتلة المكثفات = (الحمل الكامن × 3600) ÷ 2450 = ('+v.lat+' × 3600) ÷ 2450 = '+kgh.toFixed(2)+' كجم/ساعة\n3) = '+lph.toFixed(2)+' لتر/ساعة (كثافة الماء 1 كجم/لتر)',
        status:'ok',
        note:'المكثفات المتكوّنة = الحمل الكامن ÷ حرارة التبخير الكامنة (حوالي 2450 kJ/kg عند ظروف التكييف العادية)، محوّلة للوحدة بالساعة. الرقم ده بيحدد مقاس ماسورة التصريف والميل المطلوب وعدد نقاط التصريف — والملاحظة المهمة إن الحمل الكامن هو اللي بيولّد مكثفات، مش الحمل المحسوس. في المناخ الرطب الحمل الكامن بيكون نسبة كبيرة من الحمل الكلي. ماسورة التصريف بتحتاج ميل لا يقل عن 1% وقطر أدنى حسب الكود، وفاصل هواء (Air Gap) عند الصرف، ومصيدة للتأكد من عدم انسدادها بالغبار.'
      };
    }
  },
instantHeater:{
    name:'سخان مياه فوري (kW)',
    fields:[
      {k:'q', label:'التدفق المطلوب', unit:'L/min', def:8},
      {k:'ti', label:'حرارة الماء الداخل', unit:'°C', def:20},
      {k:'to', label:'حرارة الماء الخارج', unit:'°C', def:50},
    ],
    run(v){
      const dt=v.to-v.ti;
      const kw=v.q*4.186*dt/60;
      return {
        main:'القدرة المطلوبة <bdi>'+kw.toFixed(1)+' kW</bdi> · ΔT <bdi>'+dt.toFixed(0)+' K</bdi>',
        steps:'1) ΔT = '+v.to+' − '+v.ti+' = '+dt.toFixed(0)+' كلفن\n2) القدرة = (التدفق × 4.186 × ΔT) ÷ 60 = ('+v.q+' × 4.186 × '+dt.toFixed(0)+') ÷ 60 = '+kw.toFixed(1)+' kW',
        status: kw>24 ? 'warn' : 'ok',
        note:'السخان الفوري بيحتاج قدرة = التدفق (لتر/دقيقة) × 4.186 × ΔT ÷ 60. القدرة دي كبيرة جدًا مقارنة بالخزان لأن التسخين لحظي: 8 لتر/دقيقة بفرق 30 كلفن محتاجة حوالي 17 kW، ولو عايز تدفق أكبر أو ماء أسخن القدرة بتزيد خطيًا. سخانات كهربائية فوق 24 kW غالبًا بتحتاج تغذية ثلاثية الطور ولوحة مخصصة — راجع حاسبة الحمل والتيار. في الشتاء حرارة الماء الداخل بتقل فالقدرة الفعلية المطلوبة بتزيد لنفس التدفق.'
      };
    }
  },
pipeFriction:{
    name:'فقد الاحتكاك في الماسورة (Darcy تلقائي)',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/h', def:50},
      {k:'d', label:'القطر الداخلي', unit:'mm', def:100},
      {k:'l', label:'طول الخط', unit:'m', def:100},
      {k:'e', label:'خشونة السطح', unit:'mm', def:0.045},
    ],
    run(v){
      const Q=v.q/3600, D=v.d/1000;
      const A=Math.PI*Math.pow(D/2,2);
      const V=Q/A;
      const Re=V*D/1e-6;
      const f=0.25/Math.pow(Math.log10((v.e/v.d)/3.7+5.74/Math.pow(Re,0.9)),2);
      const hf=f*(v.l/D)*(V*V/(2*9.81));
      return {
        main:'الفقد <bdi>'+hf.toFixed(2)+' m</bdi> · <bdi>'+(hf/v.l*1000).toFixed(1)+' m/كم</bdi> · سرعة <bdi>'+V.toFixed(2)+' m/s</bdi>',
        steps:'1) المقطع = π × ('+(D/2).toFixed(4)+')² = '+A.toFixed(6)+' م²\n2) السرعة = '+Q.toFixed(4)+' ÷ '+A.toFixed(6)+' = '+V.toFixed(2)+' م/ث\n3) رينولدز = V·D/ν = ('+V.toFixed(2)+' × '+D.toFixed(3)+') ÷ 0.000001 = '+Re.toFixed(0)+'\n4) f (Swamee-Jain) = '+f.toFixed(4)+'\n5) hf = f × (L/D) × V²/2g = '+f.toFixed(4)+' × '+(v.l/D).toFixed(0)+' × '+(V*V/(2*9.81)).toFixed(4)+' = '+hf.toFixed(2)+' م\n6) التدرج = '+(hf/v.l*1000).toFixed(1)+' م لكل كيلومتر',
        status: V>3 ? 'warn' : 'ok',
        note:'hf = f·(L/D)·V²/2g مع معامل احتكاك f محسوب تلقائيًا من رقم رينولدز والخشونة النسبية بتقريب Swamee-Jain لمعادلة Colebrook. الخشونة ε: فولاذ جديد 0.045 مم، فولاذ صدأ/قديم 0.5-2 مم، حديد زهر 0.26، نحاس/بلاستيك 0.0015-0.007 — والخشونة هي أكبر سبب للفرق بين حساب نظري وشبكة قديمة. اللزوجة الحركية 1×10⁻⁶ م²/ث (ماء 20°C). الحساب للماء البارد؛ الماء الساخن لزوجته أقل والفرق بسيط في التدفق المضطرب. الفقد ده للمستقيم فقط — الوصلات بتضاف كأطوال مكافئة.'
      };
    }
  },
cylTankVolume:{
    name:'حجم ووزن خزان أسطواني',
    fields:[
      {k:'d', label:'القطر', unit:'m', def:2},
      {k:'h', label:'عمق الماء', unit:'m', def:2.5},
    ],
    run(v){
      const vol=Math.PI*Math.pow(v.d/2,2)*v.h;
      const kg=vol*1000;
      return {
        main:'الحجم <bdi>'+vol.toFixed(2)+' m³</bdi> · وزن الماء <bdi>'+kg.toFixed(0)+' kg</bdi>',
        steps:'1) المساحة = π × (D/2)² = π × '+(v.d/2).toFixed(2)+'² = '+(Math.PI*Math.pow(v.d/2,2)).toFixed(3)+' م²\n2) الحجم = المساحة × العمق = '+(Math.PI*Math.pow(v.d/2,2)).toFixed(3)+' × '+v.h+' = '+vol.toFixed(2)+' م³\n3) = '+(vol*1000).toFixed(0)+' لتر = '+kg.toFixed(0)+' كجم ماء',
        status:'ok',
        note:'الحجم = مساحة القاعدة × عمق الماء. الوزن ده حمل الماء فقط — أضف وزن جسم الخزان (حديد/خرسانة) وملحقاته، وراجع تحمل القاعدة/السقف مع الإنشائي. لو الخزان أفقي (أسطوانة نائمة) الحجم = مساحة الدائرة × الطول، والمساحة تتأثر بارتفاع منسوب الماء لو الخزان مش ممتلئ — ساعتها الحجم المحسوب هنا مبالغ فيه.'
      };
    }
  },
sprinklerDemand:{
    name:'طلب شبكة المرشات (Sprinkler Demand)',
    fields:[
      {k:'den', label:'كثافة التصميم', unit:'L/min·m²', def:4.1, min:0},
      {k:'area', label:'مساحة التشغيل (Design Area)', unit:'m²', def:139, min:0},
      {k:'sprArea', label:'مساحة المرشة الواحدة', unit:'m²', def:12, min:0},
      {k:'hose', label:'بدل الخراطيم (Hose Allowance)', unit:'gpm', def:250, min:0},
    ],
    run(v){
      const qs=v.den*v.area;                 // L/min
      const qsGpm=qs/3.78541;
      const n=v.sprArea>0?Math.ceil(v.area/v.sprArea):0;
      const totalGpm=qsGpm+v.hose;
      const totalLmin=totalGpm*3.78541;
      const totalLs=totalLmin/60;
      const over=v.sprArea>20.9;
      return {
        main:'<bdi>'+totalLmin.toFixed(0)+' L/min</bdi> · <bdi>'+totalGpm.toFixed(0)+' gpm</bdi> · <bdi>'+totalLs.toFixed(1)+' L/s</bdi>',
        steps:'1) طلب المرشات = كثافة التصميم × مساحة التشغيل = '+v.den+' × '+v.area+' = '+qs.toFixed(1)+' L/min\n2) بالجالون = '+qs.toFixed(1)+' ÷ 3.785 = '+qsGpm.toFixed(1)+' gpm\n3) عدد المرشات المشتعلة في مساحة التشغيل = '+v.area+' ÷ '+v.sprArea+' = '+n+' مرشة\n4) إجمالي الطلب = '+qsGpm.toFixed(1)+' + بدل خراطيم '+v.hose+' = '+totalGpm.toFixed(0)+' gpm\n5) = '+totalLmin.toFixed(0)+' L/min = '+totalLs.toFixed(1)+' L/s',
        status: over?'warn':'ok',
        note:'الطلب المائي في NFPA 13 = كثافة تصميم (L/min·m²) × مساحة تشغيل + بدل خراطيم. تحويلات: 1 gpm/ft² = 40.746 L/min·m²، و1 gpm = 3.785 L/min. الكثافة ومساحة التشغيل مش قيم ثابتة — بيتحددوا من منحنيات الكثافة/المساحة حسب تصنيف الخطر (خفيف / عادي / عالي)، فخدهم من جدول التصميم المعتمد للمشروع. أقصى مساحة تغطية للمرششة الواحدة في NFPA 13: خفيف 20.9 m²، عادي 12.1 m²، عالي 9.3 m² — لو عدّيتها الحاسبة بتحذّر. بدل الخراطيم بيتحدد من جدول NFPA 13 حسب تصنيف الخطر (خفيف 100 gpm، عادي 250 gpm، عالي 500 gpm في الحالة القصوى) — راجع الجدول في الإصدار المعتمد عندك. الناتج ده تدفق الطلب اللي بيتصمم عليه طلمبة الحريق وبيتضاف عليه فقد الشبكة عند أسوأ مسار.'
      };
    }
  },
standpipeDemand:{
    name:'طلب الهيدرانت والـStandpipe (NFPA 14)',
    fields:[
      {k:'n', label:'عدد الـStandpipes المشتغلة', unit:'-', def:2, min:1},
      {k:'first', label:'تدفق أول Standpipe', unit:'gpm', def:500, min:0},
      {k:'add', label:'تدفق كل Standpipe إضافي', unit:'gpm', def:250, min:0},
      {k:'cap', label:'الحد الأقصى للتدفق', unit:'gpm', def:1250, min:0},
      {k:'res', label:'الضغط المطلوب عند أبعد مخرج', unit:'psi', def:100, min:0},
      {k:'h', label:'فرق المنسوب من المضخة لأعلى مخرج', unit:'m', def:40, min:0},
      {k:'fric', label:'فقد الاحتكاك الكلي في المواسير', unit:'bar', def:1.5, min:0},
    ],
    run(v){
      const raw=v.first+v.add*Math.max(0,v.n-1);
      const q=Math.min(raw,v.cap);
      const capped=raw>v.cap;
      const lmin=q*3.78541, ls=lmin/60;
      const resBar=v.res*0.0689476;
      const elevBar=v.h*0.0981;
      const pumpBar=resBar+elevBar+v.fric;
      return {
        main:'<bdi>'+q.toFixed(0)+' gpm</bdi> · <bdi>'+lmin.toFixed(0)+' L/min</bdi> · ضغط مضخة <bdi>'+pumpBar.toFixed(2)+' bar</bdi>',
        steps:'1) التدفق قبل الحد = '+v.first+' + '+v.add+' × ('+v.n+' − 1) = '+raw.toFixed(0)+' gpm\n2) بعد تطبيق الحد الأقصى '+v.cap+' gpm = '+q.toFixed(0)+' gpm = '+lmin.toFixed(0)+' L/min = '+ls.toFixed(1)+' L/s\n3) الضغط عند أبعد مخرج = '+v.res+' psi × 0.06895 = '+resBar.toFixed(2)+' bar\n4) فرق المنسوب = '+v.h+' × 0.0981 = '+elevBar.toFixed(2)+' bar\n5) فقد الاحتكاك = '+v.fric+' bar\n6) ضغط المضخة المطلوب = '+resBar.toFixed(2)+' + '+elevBar.toFixed(2)+' + '+v.fric+' = '+pumpBar.toFixed(2)+' bar',
        status: capped?'warn':'ok',
        note:'NFPA 14 للـstandpipe من النوع الأول: 500 gpm عند 100 psi متبقية عند أبعد مخرج (خرطوم 65 mm)، و250 gpm لكل standpipe إضافي مشتغل، والحد الأقصى 1250 gpm. لو التدفق المحسوب عدّى الحد الحاسبة بتحذّر — معناها عدد الـstandpipes أكبر من اللي الكود بيعتمده، فراجع التصميم بدل ما تكبّر الطلمبة. ضغط المضخة = الضغط المطلوب عند المخرج + فرق المنسوب (0.0981 bar لكل متر ماء) + فقد الاحتكاك عند أسوأ مسار. القيم دي حد أدنى في الكود، والدفاع المدني أو المهندس المسؤول ممكن يطلبوا أعلى — والفقد هنا لازم يتحسب من الهيدروليك الفعلي مش تقدير.'
      };
    }
  },
liftTraffic:{
    name:'حساب حركة الأسانسير (Lift Traffic)',
    fields:[
      {k:'pop', label:'عدد السكان المخدومين', unit:'شخص', def:300, min:1},
      {k:'cars', label:'عدد الكابينات', unit:'-', def:4, min:1},
      {k:'cap', label:'سعة الكابينة', unit:'شخص', def:13, min:1},
      {k:'lf', label:'معامل التحميل', unit:'-', def:0.8, min:0.1},
      {k:'rtt', label:'زمن الرحلة الكاملة RTT', unit:'ثانية', def:90, min:1},
    ],
    run(v){
      const trips=300/v.rtt;
      const hc=trips*v.cap*v.lf*v.cars;
      const interval=v.rtt/v.cars;
      const pct=v.pop>0?hc/v.pop*100:0;
      const bad=interval>30||pct<10;
      return {
        main:'قدرة تشغيل <bdi>'+hc.toFixed(0)+' شخص/5 دقائق</bdi> · فاصل <bdi>'+interval.toFixed(1)+' ثانية</bdi> · <bdi>'+pct.toFixed(1)+'%</bdi>',
        steps:'1) رحلات الكابينة الواحدة في 5 دقائق = 300 ÷ '+v.rtt+' = '+trips.toFixed(2)+'\n2) قدرة التشغيل = '+trips.toFixed(2)+' × '+v.cap+' شخص × '+v.lf+' تحميل × '+v.cars+' كابينة = '+hc.toFixed(1)+' شخص/5 دقائق\n3) الفاصل الزمني = RTT ÷ عدد الكابينات = '+v.rtt+' ÷ '+v.cars+' = '+interval.toFixed(1)+' ثانية\n4) نسبة السكان المخدومة في 5 دقائق = '+hc.toFixed(1)+' ÷ '+v.pop+' = '+pct.toFixed(1)+'%',
        status: bad?'warn':'ok',
        note:'طريقة مبسطة لتحليل حركة الأسانسير (CIBSE Guide D وISO 8100-32): قدرة التشغيل = (300 ÷ RTT) × سعة الكابينة × معامل التحميل × عدد الكابينات، والفاصل = RTT ÷ عدد الكابينات. معايير المكاتب: فاصل 25–30 ثانية وقدرة تشغيل 10–15% من السكان كل 5 دقائق (المباني المرموقة 20–25 ثانية)؛ السكني: 4–7% كل 5 دقائق وفاصل أطول مقبول. الحاسبة بتحذّر لو الفاصل عدّى 30 ثانية أو النسبة قلت عن 10%. معامل التحميل عادة 0.8. RTT نفسه لازم يتحسب من ارتفاع المبنى وسرعة الكابينة وعدد الوقفات وأزمنة فتح/غلق الأبواب وتسارع/تباطؤ الكابينة — القيمة الافتراضية هنا مجرد مثال، استبدلها بالـRTT المحسوب لمشروعك.'
      };
    }
  },
feedTankTower:{
    name:'خزان التغذية للأبراج (استهلاك + حريق)',
    fields:[
      {k:'occ', label:'عدد السكان', unit:'شخص', def:400, min:0},
      {k:'cons', label:'الاستهلاك للفرد', unit:'L/يوم', def:200, min:0},
      {k:'days', label:'أيام التخزين', unit:'يوم', def:1, min:0},
      {k:'fireFlow', label:'طلب الحريق', unit:'L/min', def:2000, min:0},
      {k:'fireDur', label:'مدة الإمداد المطلوبة للحريق', unit:'دقيقة', def:60, min:0},
      {k:'usable', label:'الحجم الصافي ÷ الحجم الكلي', unit:'-', def:0.9, min:0.3},
      {k:'depth', label:'عمق الماء', unit:'m', def:3, min:0.5},
    ],
    run(v){
      const dom=v.occ*v.cons*v.days;
      const fire=v.fireFlow*v.fireDur;
      const usableL=dom+fire;
      const usableM3=usableL/1000;
      const grossM3=usableM3/v.usable;
      const area=v.depth>0?grossM3/v.depth:0;
      const side=Math.sqrt(area);
      const warn=(v.usable>0.95||v.usable<0.6);
      return {
        main:'حجم كلي <bdi>'+grossM3.toFixed(1)+' m³</bdi> · صافي <bdi>'+usableM3.toFixed(1)+' m³</bdi> · قاعدة <bdi>'+area.toFixed(1)+' m²</bdi>',
        steps:'1) مياه الاستهلاك = '+v.occ+' × '+v.cons+' × '+v.days+' = '+dom.toFixed(0)+' L\n2) مياه الحريق = '+v.fireFlow+' L/min × '+v.fireDur+' دقيقة = '+fire.toFixed(0)+' L\n3) الحجم الصافي المطلوب = '+usableL.toFixed(0)+' L = '+usableM3.toFixed(1)+' m³\n4) الحجم الكلي = '+usableM3.toFixed(1)+' ÷ '+v.usable+' = '+grossM3.toFixed(1)+' m³\n5) مساحة القاعدة لعمق '+v.depth+' m = '+area.toFixed(1)+' m² (مربع حوالي '+side.toFixed(1)+' × '+side.toFixed(1)+' m)',
        status: warn?'warn':'ok',
        note:'خزان التغذية بيتقسم لحجمين منفصلين: مياه الاستهلاك ومياه الحريق. مياه الحريق لازم تكون محجوزة ومينفعش تتسحب للاستهلاك (NFPA 13/22). مدة الإمداد في NFPA 13 حسب تصنيف الخطر: خفيف 30 دقيقة، عادي 60–90 دقيقة، عالي 90–120 دقيقة. تخزين الاستهلاك (عدد الأيام) بيتحدد من الكود المحلي وممارسة المشروع: الشائع يوم واحد للأبراج السكنية، وبيزيد لو المصدر متقطع أو فيه سعات إضافية. نسبة الحجم الصافي للحجم الكلي بتعتمد على منسوب السحب ووضع المضخات — عادة 85–95%، والباقي حجم ميت؛ الحاسبة بتحذّر لو النسبة خرجت عن 60–95%. الأبعاد هنا تقديرية لهندسة الخزان، والتصميم النهائي يحتاج تحقق إنشائي وحساب ضغوط الشبكة.'
      };
    }
  },
liftRTT:{
    name:'زمن الرحلة الكاملة للأسانسير (RTT)',
    fields:[
      {k:'n', label:'عدد الأدوار المخدومة', unit:'دور', def:10, min:1},
      {k:'fh', label:'ارتفاع الدور', unit:'m', def:3.2, min:1},
      {k:'v', label:'سرعة الكابينة', unit:'m/s', def:1.6, min:0.1},
      {k:'cap', label:'سعة الكابينة', unit:'شخص', def:13, min:1},
      {k:'lf', label:'معامل التحميل', unit:'-', def:0.8, min:0.1},
      {k:'door', label:'زمن فتح وغلق الأبواب لكل وقفة', unit:'ثانية', def:2.5, min:0},
      {k:'tp', label:'زمن صعود/نزول الراكب', unit:'ثانية', def:1.2, min:0},
    ],
    run(v){
      const p=Math.round(v.cap*v.lf);
      const stops=v.n*(1-Math.pow(1-1/v.n,p));
      const H=v.n*v.fh;
      const travel=2*H/v.v;
      const doorT=stops*v.door;
      const paxT=2*p*v.tp;
      const rtt=travel+doorT+paxT;
      return {
        main:'RTT <bdi>'+rtt.toFixed(0)+' ثانية</bdi> · وقفات محتملة <bdi>'+stops.toFixed(1)+'</bdi> · حركة <bdi>'+travel.toFixed(0)+' ثانية</bdi>',
        steps:'1) عدد الركاب في الرحلة = '+v.cap+' × '+v.lf+' = '+p+' راكب\n2) الوقفات المحتملة = N × (1 − (1 − 1/N)^P) = '+v.n+' × (1 − (1 − 1/'+v.n+')^'+p+') = '+stops.toFixed(2)+' وقفة\n3) مسافة الحركة = عدد الأدوار × ارتفاع الدور = '+v.n+' × '+v.fh+' = '+H.toFixed(1)+' m\n4) زمن الحركة = 2 × '+H.toFixed(1)+' ÷ '+v.v+' = '+travel.toFixed(1)+' ثانية\n5) زمن الأبواب = '+stops.toFixed(2)+' × '+v.door+' = '+doorT.toFixed(1)+' ثانية\n6) زمن الركاب = 2 × '+p+' × '+v.tp+' = '+paxT.toFixed(1)+' ثانية\n7) RTT = '+travel.toFixed(1)+' + '+doorT.toFixed(1)+' + '+paxT.toFixed(1)+' = '+rtt.toFixed(1)+' ثانية',
        status: rtt>180?'warn':'ok',
        note:'ده حساب مبسط لزمن الرحلة الكاملة (Round Trip Time) على طريقة CIBSE Guide D: زمن الحركة (ذهاب وعودة) + زمن الوقفات المحتملة + زمن صعود ونزول الركاب. عدد الوقفات المحتملة بمعادلة الاحتمال S = N × (1 − (1 − 1/N)^P) حيث N عدد الأدوار المخدومة وP عدد الركاب في الكابينة. الحساب ده بيفترض تشغيل ممتلئ من الدور الأرضي للأعلى (صعود فقط) وبيتجاهل زمن التسارع والتباطؤ — للارتفاعات الكبيرة استخدم برنامج تحليل حركة معتمد أو جداول الشركة المصنعة. الناتج ده هو اللي تحطه في حاسبة حركة الأسانسير كـRTT بدل التقدير.'
      };
    }
  },
liftCarsRequired:{
    name:'عدد الكابينات المطلوبة',
    fields:[
      {k:'pop', label:'عدد السكان المخدومين', unit:'شخص', def:300, min:1},
      {k:'cap', label:'سعة الكابينة', unit:'شخص', def:13, min:1},
      {k:'lf', label:'معامل التحميل', unit:'-', def:0.8, min:0.1},
      {k:'rtt', label:'زمن الرحلة الكاملة RTT', unit:'ثانية', def:90, min:1},
      {k:'ti', label:'أقصى فاصل زمني مقبول', unit:'ثانية', def:30, min:1},
      {k:'pct', label:'أدنى نسبة سكان كل 5 دقائق', unit:'%', def:12, min:0.1},
    ],
    run(v){
      const perCar=(300/v.rtt)*v.cap*v.lf;
      const byInterval=Math.ceil(v.rtt/v.ti);
      const byCapacity=Math.ceil((v.pop*v.pct/100)/perCar);
      const cars=Math.max(byInterval,byCapacity,1);
      const hc=perCar*cars;
      const interval=v.rtt/cars;
      const served=v.pop>0?hc/v.pop*100:0;
      return {
        main:'مطلوب <bdi>'+cars+' كابينة</bdi> · فاصل <bdi>'+interval.toFixed(1)+' ثانية</bdi> · تغطية <bdi>'+served.toFixed(1)+'%</bdi>',
        steps:'1) قدرة الكابينة الواحدة = (300 ÷ '+v.rtt+') × '+v.cap+' × '+v.lf+' = '+perCar.toFixed(1)+' شخص/5 دقائق\n2) شرط الفاصل: عدد الكابينات ≥ RTT ÷ أقصى فاصل = '+v.rtt+' ÷ '+v.ti+' = '+byInterval+' كابينة\n3) شرط التغطية: عدد الكابينات ≥ (السكان × النسبة) ÷ قدرة الكابينة = ('+v.pop+' × '+v.pct+'%) ÷ '+perCar.toFixed(1)+' = '+byCapacity+' كابينة\n4) المطلوب = أكبر القيمتين = '+cars+' كابينة\n5) الناتج: قدرة تشغيل '+hc.toFixed(0)+' شخص/5 دقائق، فاصل '+interval.toFixed(1)+' ثانية، تغطية '+served.toFixed(1)+'% من السكان',
        status: (interval>v.ti+0.5||served<v.pct-0.5)?'warn':'ok',
        note:'الحساب ده معاكس لحاسبة حركة الأسانسير: بيحدد أقل عدد كابينات يحقق شرطين مع بعض — أقصى فاصل زمني مقبول وأدنى نسبة من السكان تتخدم في 5 دقائق. المعايير المرجعية (CIBSE Guide D / ISO 8100-32): المكاتب فاصل 25–30 ثانية وتغطية 10–15% كل 5 دقائق، والمباني المرموقة 20–25 ثانية؛ السكني 4–7% كل 5 دقائق. العدد النهائي بيتأثر كمان بتوزيع الكابينات (مجمعة/منفصلة)، ومناورات الحريق، وأبعاد بئر الأسانسير — فده عدد أدنى للتصميم مش قرار نهائي.'
      };
    }
  },
gravityTankHead:{
    name:'ارتفاع الخزان العلوي للضغط بالجاذبية',
    fields:[
      {k:'p', label:'الضغط المطلوب عند أبعد نقطة', unit:'bar', def:1.5, min:0},
      {k:'fric', label:'فقد الاحتكاك الكلي في الشبكة', unit:'bar', def:0.5, min:0},
      {k:'extra', label:'ارتفاع أمان إضافي', unit:'m', def:0, min:0},
    ],
    run(v){
      const totalBar=v.p+v.fric;
      const h=totalBar*10.197+v.extra;
      return {
        main:'فرق منسوب مطلوب <bdi>'+h.toFixed(1)+' m</bdi> · ضغط كلي <bdi>'+totalBar.toFixed(2)+' bar</bdi>',
        steps:'1) الضغط الكلي المطلوب = الضغط عند أبعد نقطة + فقد الاحتكاك = '+v.p+' + '+v.fric+' = '+totalBar.toFixed(2)+' bar\n2) عمود الماء المكافئ = '+totalBar.toFixed(2)+' × 10.197 = '+(totalBar*10.197).toFixed(1)+' m\n3) + ارتفاع الأمان = '+h.toFixed(1)+' m\n4) يعني منسوب أدنى مستوى ماء في الخزان لازم يكون أعلى من أبعد نقطة بـ '+h.toFixed(1)+' m',
        status: h>60?'warn':'ok',
        note:'1 bar = 10.197 متر عمود ماء (و1 psi = 0.703 متر). الضغط بالجاذبية = فرق المنسوب × 0.0981 bar لكل متر. الحساب هنا للفرق المطلوب بين أدنى منسوب ماء في الخزان وأعلى/أبعد نقطة استهلاك، وبيضاف عليه فقد الاحتكاك في الشبكة عند أسوأ مسار. لو الفرق طلع كبير (أكتر من ~60 m) الضغط عند الأدوار السفلية هيبقى عالي ويحتاج مخفضات ضغط (PRV) على كل فرع، أو تقسيم المبنى لمناطق ضغط. الضغط المطلوب عند الأجهزة عادة 1.0–2.0 bar حسب الكود المحلي ونوع الجهاز — راجع جدول الأجهزة في الكود المعتمد.'
      };
    }
  },
sprinklerSpacing:{
    name:'توزيع الرشاشات ومسافاتها (NFPA 13)',
    fields:[
      {k:'area', label:'مساحة المكان', unit:'m²', def:200, min:1},
      {k:'hz', label:'تصنيف الخطر', type:'select', opts:[['light','خفيف Light Hazard'],['ord','عادي Ordinary Hazard'],['extra','عالي Extra Hazard']], def:'light'},
      {k:'s', label:'مسافة التوزيع بين الرشاشات', unit:'m', def:4.0, min:0.5},
    ],
    run(v){
      const lim={light:{sp:4.6,cov:20.9},ord:{sp:4.6,cov:12.1},extra:{sp:3.7,cov:9.3}}[v.hz];
      const cov=v.s*v.s;
      const minHeads=Math.ceil(v.area/cov);
      const side=Math.sqrt(v.area);
      const rows=Math.ceil(side/v.s), cols=Math.ceil(side/v.s);
      const heads=rows*cols;
      const actual=v.area/heads;
      const badSp=v.s>lim.sp, badCov=cov>lim.cov;
      return {
        main:'<bdi>'+heads+'</bdi> رشاشة · تغطية فعلية <bdi>'+actual.toFixed(1)+' m²</bdi> · شبكة <bdi>'+rows+'×'+cols+'</bdi>',
        steps:'1) تغطية الرشاشة الواحدة عند مسافة '+v.s+' m = '+v.s+' × '+v.s+' = '+cov.toFixed(2)+' m²\n2) الحد الأدنى بالمساحة = المساحة ÷ التغطية = '+v.area+' ÷ '+cov.toFixed(2)+' = '+minHeads+' رشاشة\n3) طول الضلع = √'+v.area+' = '+side.toFixed(1)+' m\n4) الشبكة العملية = '+rows+' صف × '+cols+' عمود = '+heads+' رشاشة بمسافة '+v.s+' m\n5) التغطية الفعلية للرشاشة = '+v.area+' ÷ '+heads+' = '+actual.toFixed(2)+' m²\n6) حدود تصنيف الخطر المختار: أقصى مسافة '+lim.sp+' m وأقصى تغطية '+lim.cov+' m² للمرششة',
        status: (badSp||badCov)?'warn':'ok',
        note:'حدود NFPA 13 لتوزيع المرشات: أقصى مسافة بين الرشاشات وأقصى مساحة تغطية للمرششة الواحدة بتعتمد على تصنيف الخطر — خفيف 4.6 m و20.9 m²، عادي 4.6 m و12.1 m²، عالي 3.7 m و9.3 m² (والقيم دي بتختلف شوية حسب نظام الرشاش ونوع السقف). لو المسافة أو التغطية عدّت الحد الحاسبة بتحذّر. التوزيع هنا على شبكة مربعة منتظمة؛ التصميم الفعلي لازم يحترم حدود الجدران والكمرات والمسافة من الحوائط (نصف المسافة المسموحة) والتغطية تحت الأسقف المعلقة.'
      };
    }
  },
waterPipeSize:{
    name:'قطر ماسورة المياه من التدفق',
    fields:[
      {k:'q', label:'التدفق', unit:'L/s', def:5, min:0.01},
      {k:'vmax', label:'أقصى سرعة مسموحة', unit:'m/s', def:1.5, min:0.1},
    ],
    run(v){
      const qm3=v.q/1000;
      const A=qm3/v.vmax;
      const d=Math.sqrt(4*A/Math.PI)*1000;
      const std=[15,20,25,32,40,50,65,80,100,125,150,200,250,300,350,400];
      const pick=std.find(x=>x>=d)||Math.ceil(d);
      const dIn=pick/1000;
      const Areal=Math.PI*Math.pow(dIn/2,2);
      const vreal=qm3/Areal;
      return {
        main:'قطر نظري <bdi>'+d.toFixed(1)+' mm</bdi> · مقاس قياسي <bdi>'+pick+' mm</bdi> · سرعة فعلية <bdi>'+vreal.toFixed(2)+' m/s</bdi>',
        steps:'1) المساحة المطلوبة = Q ÷ V = ('+v.q+' ÷ 1000) ÷ '+v.vmax+' = '+A.toFixed(6)+' m²\n2) القطر النظري = √(4A ÷ π) = '+(d/1000).toFixed(4)+' m = '+d.toFixed(1)+' mm\n3) أقرب مقاس قياسي أكبر = '+pick+' mm\n4) السرعة الفعلية في المقاس المختار = '+qm3.toFixed(5)+' ÷ '+Areal.toFixed(6)+' = '+vreal.toFixed(2)+' m/s',
        status: vreal>v.vmax*1.15?'warn':'ok',
        note:'القطر بيتحدد من معادلة الاستمرارية Q = A × V، بحد سرعة أقصى: الشبكات المنزلية والتغذية عادة 1.0–2.0 m/s (السرعة العالية بترفع الفقد والصوت)، وشبكات الحريق بتسمح بسرعات أعلى لكن الفقد بيرتفع بمربع السرعة تقريبًا. المقاسات القياسية المستخدمة هنا: 15 حتى 400 mm. القطر ده قطر داخلي نظري — لازم تراعي جدول سماكات الماسورة (Schedule) ونوع المادة لأن القطر الداخلي بيختلف من مادة لمادة، وتتحقق من الفقد الفعلي بمعادلة Hazen-Williams على أطول مسار.'
      };
    }
  },
pumpHeadTower:{
    name:'رأس مضخة التغذية للأبراج',
    fields:[
      {k:'h', label:'ارتفاع أعلى نقطة فوق المضخة', unit:'m', def:60, min:0},
      {k:'pf', label:'الضغط المطلوب عند أعلى نقطة', unit:'bar', def:1.5, min:0},
      {k:'fric', label:'فقد الاحتكاك الكلي', unit:'bar', def:1.0, min:0},
      {k:'suct', label:'ضغط السحب المتاح', unit:'bar', def:0.3, min:0},
    ],
    run(v){
      const staticBar=v.h*0.0981;
      const totalBar=staticBar+v.pf+v.fric-v.suct;
      const totalM=totalBar*10.197;
      return {
        main:'رأس المضخة <bdi>'+totalM.toFixed(1)+' m</bdi> · <bdi>'+totalBar.toFixed(2)+' bar</bdi>',
        steps:'1) الضغط الاستاتيكي للارتفاع = '+v.h+' × 0.0981 = '+staticBar.toFixed(2)+' bar\n2) + الضغط المطلوب عند أعلى نقطة = '+v.pf+' bar\n3) + فقد الاحتكاك = '+v.fric+' bar\n4) − ضغط السحب المتاح = '+v.suct+' bar\n5) رأس المضخة = '+totalBar.toFixed(2)+' bar = '+totalM.toFixed(1)+' m',
        status: totalBar<=0?'warn':'ok',
        note:'رأس المضخة = الضغط الاستاتيكي للارتفاع (0.0981 bar لكل متر) + الضغط المطلوب عند أبعد/أعلى نقطة + فقد الاحتكاك في الشبكة − ضغط السحب المتاح في الخزان. الفقد لازم يتحسب على أسوأ مسار هيدروليكي (Hazen-Williams أو Darcy) مش تقدير. لو الناتج صفر أو سالب معناها إن ضغط المصدر كافي والتصميم ممكن يحتاج مخفض ضغط بدل مضخة — الحاسبة بتحذّر. ضغط السحب لازم يفضل موجب عند أقصى تدفق وإلا المضخة تدخل في cavitation، فتحقق من NPSH من منحنى المضخة.'
      };
    }
  },
pressureZones:{
    name:'عدد مناطق الضغط في المبنى',
    fields:[
      {k:'h', label:'ارتفاع المبنى', unit:'m', def:60, min:1},
      {k:'pmax', label:'أقصى ضغط مسموح عند أقل نقطة', unit:'bar', def:4.0, min:0.5},
      {k:'pmin', label:'أقل ضغط مطلوب عند أعلى نقطة', unit:'bar', def:1.5, min:0.1},
      {k:'fh', label:'ارتفاع الدور', unit:'m', def:3.2, min:1},
    ],
    run(v){
      const diff=v.pmax-v.pmin;
      const zoneH=diff/0.0981;
      const zones=Math.max(1,Math.ceil(v.h/zoneH));
      const floorsPerZone=Math.floor(zoneH/v.fh);
      const totalFloors=Math.floor(v.h/v.fh);
      return {
        main:'<bdi>'+zones+'</bdi> منطقة ضغط · ارتفاع المنطقة <bdi>'+zoneH.toFixed(1)+' m</bdi> · <bdi>'+floorsPerZone+'</bdi> دور/منطقة',
        steps:'1) فرق الضغط المتاح في المنطقة = '+v.pmax+' − '+v.pmin+' = '+diff.toFixed(2)+' bar\n2) ارتفاع المنطقة = '+diff.toFixed(2)+' ÷ 0.0981 = '+zoneH.toFixed(1)+' m\n3) عدد المناطق = ارتفاع المبنى ÷ ارتفاع المنطقة = '+v.h+' ÷ '+zoneH.toFixed(1)+' = '+zones+' منطقة\n4) عدد الأدوار في المنطقة ≈ '+zoneH.toFixed(1)+' ÷ '+v.fh+' = '+floorsPerZone+' دور (المبنى حوالي '+totalFloors+' دور)',
        status: (zones>4)?'warn':'ok',
        note:'تقسيم مناطق الضغط بيعتمد على إن الضغط الاستاتيكي بيزيد 0.0981 bar لكل متر نزول. أقصى ضغط عند الأجهزة عادة 4–5.5 bar حسب الكود المحلي (IPC بيحدد 80 psi ≈ 5.5 bar كأقصى ضغط للأجهزة)، وأقل ضغط مطلوب عند أعلى نقطة 1.0–2.0 bar. لو المبنى طلع أكتر من 4 مناطق يبقى الأنسب مراجعة التصميم (خزانات وسيطة أو مضخات في السطح) بدل سلسلة مخفضات — الحاسبة بتحذّر عند 4 مناطق. المناطق بتتنفذ بمخفضات ضغط (PRV) على كل منطقة أو بمضخات منفصلة، وكل منطقة لازم يتحقق فيها الضغط عند أسوأ حالة (أقصى تدفق).'
      };
    }
  },
towerDemand:{
    name:'الطلب المائي اليومي وأقصى ساعة (أبراج)',
    fields:[
      {k:'occ', label:'عدد السكان', unit:'شخص', def:400, min:1},
      {k:'cons', label:'الاستهلاك للفرد', unit:'L/يوم', def:200, min:1},
      {k:'pf', label:'معامل أقصى ساعة', unit:'-', def:2.5, min:1},
    ],
    run(v){
      const daily=v.occ*v.cons;
      const avgH=daily/24;
      const peakH=avgH*v.pf;
      const peakS=peakH/3600;
      return {
        main:'يومي <bdi>'+(daily/1000).toFixed(1)+' m³</bdi> · أقصى ساعة <bdi>'+peakH.toFixed(0)+' L/h</bdi> · <bdi>'+peakS.toFixed(2)+' L/s</bdi>',
        steps:'1) الطلب اليومي = '+v.occ+' × '+v.cons+' = '+daily.toFixed(0)+' L/يوم = '+(daily/1000).toFixed(2)+' m³\n2) متوسط الساعة = '+daily.toFixed(0)+' ÷ 24 = '+avgH.toFixed(0)+' L/h\n3) أقصى ساعة = '+avgH.toFixed(0)+' × '+v.pf+' = '+peakH.toFixed(0)+' L/h\n4) أقصى تدفق لحظي = '+peakH.toFixed(0)+' ÷ 3600 = '+peakS.toFixed(2)+' L/s',
        status: v.pf>4?'warn':'ok',
        note:'الاستهلاك للفرد بيتحدد من الكود المحلي ونوع الإشغال (سكني فاخر 200–350 L/يوم، سكني متوسط 150–200). معامل أقصى ساعة عادة 2–3 للسكني بدون تخزين، وبيقل لو فيه خزان علوي بيكوّن احتياطي. الرقم المهم للتصميم هو أقصى ساعة لأنه اللي بيتحدد عليه معدل تغذية الخزان وقطر ماسورة التغذية، بينما الطلب اليومي بيتحدد عليه حجم الخزان. الحاسبة بتحذّر لو معامل أقصى ساعة عدّى 4 — نادر في السكني وممكن يكون مبالغة في التصميم.'
      };
    }
  },
firePumpCurveCheck:{
    name:'فحص منحنى طلمبة الحريق (NFPA 20)',
    fields:[
      {k:'dem', label:'الطلب المطلوب من الشبكة', unit:'gpm', def:1000, min:1},
      {k:'rated', label:'تصرف الطلمبة المقنن', unit:'gpm', def:1000, min:1},
      {k:'pr', label:'الضغط المقنن', unit:'bar', def:8, min:0.1},
      {k:'p150', label:'الضغط عند 150% من التصرف', unit:'bar', def:5.5, min:0},
      {k:'pshut', label:'ضغط الغلق (Shutoff)', unit:'bar', def:10, min:0},
    ],
    run(v){
      const need150=0.65*v.pr, maxShut=1.40*v.pr;
      const c1=v.rated>=v.dem;
      const c2=v.p150>=need150;
      const c3=v.pshut<=maxShut;
      const fails=[];
      if(!c1) fails.push('التصرف المقنن أقل من الطلب');
      if(!c2) fails.push('الضغط عند 150% أقل من 65% من المقنن');
      if(!c3) fails.push('ضغط الغلق أعلى من 140% من المقنن');
      return {
        main:(fails.length? 'مرفوض: '+fails.join(' · ') : 'مطابق للمنحنى')+' · <bdi>'+v.rated+'/'+v.dem+' gpm</bdi>',
        steps:'1) شرط السعة: التصرف المقنن '+v.rated+' ≥ الطلب '+v.dem+' → '+(c1?'مطابق':'غير مطابق')+'\n2) شرط 150%: الضغط عند 150% لازم ≥ 65% × '+v.pr+' = '+need150.toFixed(2)+' bar، والقيمة '+v.p150+' → '+(c2?'مطابق':'غير مطابق')+'\n3) شرط الغلق: ضغط الغلق لازم ≤ 140% × '+v.pr+' = '+maxShut.toFixed(2)+' bar، والقيمة '+v.pshut+' → '+(c3?'مطابق':'غير مطابق')+'\n4) النتيجة: '+(fails.length? fails.join(' / ') : 'الطلمبة تقع داخل حدود منحنى NFPA 20'),
        status: fails.length? 'bad':'ok',
        note:'NFPA 20 بيحدد شكل منحنى طلمبة الحريق: تصرف مقنن (100%) وضغط مقنن، وعند 150% من التصرف المقنن الضغط لازم يفضل 65% على الأقل من الضغط المقنن، وضغط الغلق (بدون تصرف) مينفعش يزيد عن 140% من المقنن. كمان التصرف المقنن لازم يغطي طلب الشبكة المحسوب من NFPA 13/14 (مرشات + خراطيم أو standpipes). الحاسبة دي فحص سريع للاختيار مش بديل عن منحنى الشركة المصنعة المعتمد — القيم لازم تكون من المنحنى الفعلي للطلمبة اللي هتتورّد.'
      };
    }
  },
hydrantFlowTest:{
    name:'تدفق الهيدرانت من اختبار التدفق (NFPA 291)',
    fields:[
      {k:'p', label:'ضغط البيتوت', unit:'psi', def:40, min:0.1},
      {k:'d', label:'قطر فوهة الاختبار', unit:'inch', def:2.5, min:0.5},
      {k:'c', label:'معامل الفوهة C', unit:'-', def:0.9, min:0.3},
    ],
    run(v){
      const q=29.83*v.c*v.d*v.d*Math.sqrt(v.p);
      const lmin=q*3.78541;
      return {
        main:'<bdi>'+q.toFixed(0)+' gpm</bdi> · <bdi>'+lmin.toFixed(0)+' L/min</bdi> · <bdi>'+(lmin/60).toFixed(1)+' L/s</bdi>',
        steps:'1) Q = 29.83 × C × d² × √P\n2) = 29.83 × '+v.c+' × '+v.d+'² × √'+v.p+'\n3) = 29.83 × '+v.c+' × '+(v.d*v.d).toFixed(2)+' × '+Math.sqrt(v.p).toFixed(3)+'\n4) = '+q.toFixed(1)+' gpm = '+lmin.toFixed(0)+' L/min = '+(lmin/60).toFixed(2)+' L/s',
        status: v.c>1?'warn':'ok',
        note:'معادلة اختبار تدفق الهيدرانت في NFPA 291: Q = 29.83 × C × d² × √P، حيث Q بالجالون/دقيقة، d قطر الفوهة بالبوصة، P ضغط البيتوت بالpsi، وC معامل الفوهة (0.9 للفوهة الملساء، وبيقل حسب نوع الفوهة وحالتها). الاختبار بيقيس التدفق عند ضغط متبقي معروف، وبعدها بنمد خط على رسم الشبكة (أو نحسب بمعامل الانخفاض) للوصول للتدفق المتاح عند ضغط متبقي 20 psi — وده الرقم اللي بيتقارن بطلب المرشات. لازم يتسجل مع القراءة: ضغط السكون، الضغط المتبقي، وقطر ومقاس الفوهة.'
      };
    }
  },
alarmDetectorSpacing:{
    name:'توزيع كواشف الإنذار (NFPA 72)',
    fields:[
      {k:'area', label:'مساحة المكان', unit:'m²', def:200, min:1},
      {k:'tp', label:'نوع الكاشف', type:'select', opts:[['smoke','دخان — سقف مستوى'],['heat','حرارة']], def:'smoke'},
    ],
    run(v){
      const lim={smoke:{sp:9.1,cov:84},heat:{sp:15.2,cov:232}}[v.tp];
      const byArea=Math.ceil(v.area/lim.cov);
      const side=Math.sqrt(v.area);
      const rows=Math.ceil(side/lim.sp), cols=Math.ceil(side/lim.sp);
      const grid=rows*cols;
      const n=Math.max(byArea,grid);
      const actual=v.area/n;
      return {
        main:'<bdi>'+n+'</bdi> كاشف · تغطية <bdi>'+actual.toFixed(1)+' m²</bdi> · شبكة <bdi>'+rows+'×'+cols+'</bdi>',
        steps:'1) الحد الأدنى بالمساحة = '+v.area+' ÷ '+lim.cov+' m² = '+byArea+' كاشف\n2) طول الضلع = √'+v.area+' = '+side.toFixed(1)+' m\n3) الشبكة = '+rows+' × '+cols+' = '+grid+' كاشف بمسافة أقصاها '+lim.sp+' m\n4) العدد المطلوب = أكبر القيمتين = '+n+' كاشف\n5) التغطية الفعلية للكاشف = '+v.area+' ÷ '+n+' = '+actual.toFixed(1)+' m²',
        status: actual>lim.cov?'warn':'ok',
        note:'NFPA 72 للسقوف المستوية: كاشف الدخان أقصى مسافة 9.1 m (30 ft) وأقصى مساحة تغطية 84 m² (900 ft²) للكاشف، وكاشف الحرارة 15.2 m (50 ft) و232 m² (2500 ft²). المسافات دي بتقل مع ارتفاع السقف وبوجود الكمرات أو السقوف المعلقة، ولازم كمان مسافة 0.9 m على الأقل من الحوائط. الكواشف مش بتتوزع على المساحة بس — لازم تراعي مخارج الهواء والتكييف والمناطق اللي فيها دخان عادي (مطابخ/حمامات) حسب متطلبات الكود.'
      };
    }
  },
pumpPowerWater:{
    name:'قدرة مضخة المياه',
    fields:[
      {k:'q', label:'التصرف', unit:'L/s', def:10, min:0.01},
      {k:'h', label:'الرأس الكلي', unit:'m', def:50, min:0},
      {k:'ef', label:'كفاءة المضخة', unit:'%', def:70, min:1},
      {k:'mg', label:'هامش المحرك', unit:'%', def:15, min:0},
    ],
    run(v){
      const qm3=v.q/1000, ef=v.ef/100;
      const hyd=1000*9.81*qm3*v.h/1000;
      const shaft=hyd/ef;
      const motor=shaft*(1+v.mg/100);
      const std=[0.37,0.55,0.75,1.1,1.5,2.2,3,4,5.5,7.5,11,15,18.5,22,30,37,45,55,75,90,110,132,160,200];
      const pick=std.find(x=>x>=motor)||Math.ceil(motor);
      return {
        main:'قدرة هيدروليكية <bdi>'+hyd.toFixed(2)+' kW</bdi> · عمود الإدارة <bdi>'+shaft.toFixed(2)+' kW</bdi> · محرك <bdi>'+pick+' kW</bdi>',
        steps:'1) القدرة الهيدروليكية = ρ·g·Q·H = 1000 × 9.81 × '+(qm3).toFixed(4)+' × '+v.h+' ÷ 1000 = '+hyd.toFixed(2)+' kW\n2) قدرة عمود الإدارة = '+hyd.toFixed(2)+' ÷ '+ef.toFixed(2)+' = '+shaft.toFixed(2)+' kW\n3) قدرة المحرك المطلوبة = '+shaft.toFixed(2)+' × (1 + '+v.mg+'%) = '+motor.toFixed(2)+' kW\n4) أقرب مقاس محرك قياسي ≥ المطلوب = '+pick+' kW',
        status: v.ef>90?'warn':'ok',
        note:'القدرة الهيدروليكية = ρ·g·Q·H (بالمتر المكعب/ثانية والمتر)، وقدرة عمود الإدارة = القدرة الهيدروليكية ÷ كفاءة المضخة. كفاءة مضخات الطرد المركزي عادة 60–80% حسب نقطة التشغيل وحجم المضخة، وبتنزل بسرعة لو التشغيل بعيد عن نقطة الكفاءة القصوى (BEP). هامش المحرك عادة 10–20% لتغطية انحراف المنحنى وظروف التشغيل. المقاسات القياسية للمحركات IEC: 0.37 حتى 200 kW. لو الكفاءة عدّت 90% الحاسبة بتحذّر لأنها قيمة غير واقعية للمضخات العادية.'
      };
    }
  },
chlorinationDose:{
    name:'جرعة كلور لتعقيم الخزان/الشبكة',
    fields:[
      {k:'vol', label:'حجم المياه', unit:'m³', def:200, min:0.1},
      {k:'dose', label:'الجرعة المطلوبة', unit:'mg/L', def:50, min:1},
      {k:'avail', label:'الكلور المتاح في المادة', unit:'%', def:65, min:1},
    ],
    run(v){
      const clG=v.dose*v.vol;             // g of chlorine (mg/L × m³ = g)
      const prodKg=clG/1000/(v.avail/100);
      return {
        main:'كلور فعّال <bdi>'+(clG/1000).toFixed(2)+' kg</bdi> · مادة تجارية <bdi>'+prodKg.toFixed(2)+' kg</bdi>',
        steps:'1) الكلور الفعّال المطلوب = الجرعة × الحجم = '+v.dose+' mg/L × '+v.vol+' m³ = '+clG.toFixed(0)+' جرام = '+(clG/1000).toFixed(2)+' كجم\n2) المادة التجارية = '+clG.toFixed(0)+' ÷ '+(v.avail/100).toFixed(2)+' = '+prodKg.toFixed(2)+' كجم\n3) يعني '+(prodKg*1000).toFixed(0)+' جرام من المادة بنسبة كلور متاح '+v.avail+'%',
        status: v.dose>100?'warn':'ok',
        note:'الحساب: جرعة (mg/L) × حجم (m³) = جرام كلور فعّال، وبعدها القسمة على نسبة الكلور المتاح في المادة (هيبوكلوريت الكالسيوم 65–70%، هيبوكلوريت الصوديوم 10–12%، مسحوق تبييض 3–5%). جرعة تعقيم الخزانات والشبكات الجديدة الشائع 50 mg/L مع مدة تلامس 24 ساعة ثم غسيل، وجرعات أقل (1–2 mg/L) للتعقيم المستمر أو مياه الشرب حسب الكود المحلي. الحاسبة بتحذّر لو الجرعة عدّت 100 mg/L لأنها تخرج عن حدود التعقيم المعتادة. التعامل مع الكلور المركز يحتاج معدات حماية ومكان جيد التهوية، والقياس النهائي بالجهاز مش بالحساب.'
      };
    }
  },
fireAlarmNotification:{
    name:'تغطية أجهزة الإنذار الصوتية (NFPA 72)',
    fields:[
      {k:'src', label:'مستوى الصوت عند مسافة المرجع', unit:'dBA', def:90, min:1},
      {k:'ref', label:'مسافة المرجع', unit:'m', def:3, min:0.1},
      {k:'dist', label:'أبعد مسافة مطلوب تغطيتها', unit:'m', def:15, min:0.1},
      {k:'amb', label:'الضوضاء المحيطة', unit:'dBA', def:60, min:0},
      {k:'mg', label:'الهامش المطلوب فوق الضوضاء', unit:'dBA', def:15, min:0},
    ],
    run(v){
      const att=20*Math.log10(v.dist/v.ref);
      const at=v.src-att;
      const need=Math.max(v.amb+v.mg,65);
      const low=at<need, high=at>110;
      return {
        main:'عند <bdi>'+v.dist+' m</bdi> الصوت <bdi>'+at.toFixed(1)+' dBA</bdi> · المطلوب <bdi>'+need.toFixed(0)+' dBA</bdi>',
        steps:'1) الانخفاض بالمسافة = 20 × log('+v.dist+' ÷ '+v.ref+') = '+att.toFixed(1)+' dB\n2) المستوى عند أبعد نقطة = '+v.src+' − '+att.toFixed(1)+' = '+at.toFixed(1)+' dBA\n3) المطلوب = الضوضاء المحيطة + الهامش = '+v.amb+' + '+v.mg+' = '+(v.amb+v.mg)+' dBA (وبحد أدنى 65 dBA)\n4) المقارنة: '+(at>=need?'مطابق':'غير مطابق')+(high?' — بس عدّى الحد الأقصى 110 dBA':'')+'\n5) عدد الأجهزة المطلوب تقريبًا لو الجهاز الواحد مش كافي = '+Math.max(1,Math.ceil(Math.pow(10,(need-at)/10)))+' جهاز بمسافات متساوية (كل جهاز بيضيف 3 dB)',
        status: (low||high)?'bad':'ok',
        note:'NFPA 72 في وضع الإنذار العام: مستوى الصوت لازم يبقى أعلى من متوسط الضوضاء المحيطة بـ15 dBA (أو 5 dBA أعلى من أقصى ضوضاء مستمرة، أيهما أعلى)، وبحد أدنى 65 dBA عند الوسادة، ومينفعش يزيد عن 110 dBA عند أقل مسافة سماع. الصوت بيقل 6 dB كل مرة تتضاعف فيها المسافة (20 log)، والحساب ده في الهواء الطلق — في الممرات والمباني الانخفاض أكتر بسبب الانعكاسات والجدران، فالأرقام دي تقديرية ولازم تتأكد بقياس ميداني. راجع الإصدار المعتمد من NFPA 72 عندك للحدود الدقيقة.'
      };
    }
  },
expansionTank:{
    name:'حجم خزان التمدد (أنظمة مغلقة)',
    fields:[
      {k:'vol', label:'حجم مياه النظام', unit:'L', def:500, min:1},
      {k:'tc', label:'حرارة الماء البارد', unit:'°C', def:10, min:0},
      {k:'th', label:'حرارة الماء الساخن', unit:'°C', def:60, min:1},
      {k:'p1', label:'ضغط الشحن الاستاتيكي', unit:'bar', def:2, min:0},
      {k:'p2', label:'أقصى ضغط مسموح', unit:'bar', def:4, min:0.5},
    ],
    run(v){
      const rho={0:999.84,5:999.97,10:999.70,15:999.10,20:998.21,25:997.05,30:995.65,35:994.03,40:992.22,45:990.21,50:988.03,55:985.69,60:983.20,65:980.55,70:977.76,75:974.84,80:971.79,85:968.61,90:965.31};
      const pick=t=>{const ks=Object.keys(rho).map(Number).sort((a,b)=>a-b);const tt=Math.min(Math.max(t,ks[0]),ks[ks.length-1]);let r=rho[ks[0]];for(let i=0;i<ks.length-1;i++){if(tt>=ks[i]&&tt<=ks[i+1]){const f=(tt-ks[i])/(ks[i+1]-ks[i]);r=rho[ks[i]]+f*(rho[ks[i+1]]-rho[ks[i]]);break;}}return {t:tt,r:r};};
      const c=pick(v.tc), h=pick(v.th);
      const e=c.r/h.r-1;
      const p1a=v.p1+1.013, p2a=v.p2+1.013;
      const ves=v.vol*e/(1-p1a/p2a);
      return {
        main:'نسبة التمدد <bdi>'+(e*100).toFixed(2)+'%</bdi> · حجم الخزان <bdi>'+ves.toFixed(1)+' L</bdi>',
        steps:'1) كثافة الماء عند '+c.t+'°C = '+c.r+' kg/m³، وعند '+h.t+'°C = '+h.r+' kg/m³\n2) نسبة التمدد = ('+c.r+' ÷ '+h.r+') − 1 = '+(e*100).toFixed(3)+'%\n3) حجم التمدد = '+v.vol+' × '+(e*100).toFixed(3)+'% = '+(v.vol*e).toFixed(2)+' L\n4) الضغوط المطلقة: شحن = '+p1a.toFixed(3)+' bar، أقصى = '+p2a.toFixed(3)+' bar\n5) حجم الخزان = '+(v.vol*e).toFixed(2)+' ÷ (1 − '+p1a.toFixed(3)+' ÷ '+p2a.toFixed(3)+') = '+ves.toFixed(1)+' L',
        status: (v.p2<=v.p1)?'bad':'ok',
        note:'حجم خزان التمدد = حجم التمدد ÷ (1 − p1/p2) بالضغوط المطلقة، وحجم التمدد = حجم مياه النظام × نسبة التمدد بين حرارة الملء وحرارة التشغيل (من فروق كثافة الماء). القيم المستخدمة كثافات الماء القياسية من 0 حتى 90°C. لازم ضغط الشحن يبقى أعلى من الضغط الاستاتيكي عند الخزان (وإلا الخزان يفضى منه الماء) وأقل من ضغط صمام الأمان — لو أقصى ضغط أقل من أو يساوي الشحن الحاسبة بترفض. الحساب ده للأنظمة المغلقة (مياه ساخنة / تسخين) ومش للأنظمة المفتوحة.'
      };
    }
  },
pumpNPSH:{
    name:'NPSH المتاح للمضخة',
    fields:[
      {k:'t', label:'حرارة الماء', unit:'°C', def:30, min:0},
      {k:'patm', label:'الضغط الجوي', unit:'bar', def:1.013, min:0.1},
      {k:'hs', label:'الرأس الاستاتيكي على السحب', unit:'m', def:3, min:-10, allowNeg:true},
      {k:'hf', label:'فقد الاحتكاك في خط السحب', unit:'m', def:1.5, min:0},
    ],
    run(v){
      const pv={0:0.0061,10:0.0123,20:0.0234,30:0.0425,40:0.0738,50:0.1235,60:0.1994,70:0.3119,80:0.4739,90:0.7011};
      const ks=Object.keys(pv).map(Number).sort((a,b)=>a-b);
      const tt=Math.min(Math.max(v.t,ks[0]),ks[ks.length-1]);
      let vapor=pv[ks[0]];
      for(let i=0;i<ks.length-1;i++){ if(tt>=ks[i]&&tt<=ks[i+1]){ const f=(tt-ks[i])/(ks[i+1]-ks[i]); vapor=pv[ks[i]]+f*(pv[ks[i+1]]-pv[ks[i]]); break; } }
      const ha=(v.patm-vapor)*10.197;
      const npsha=ha+v.hs-v.hf;
      return {
        main:'NPSHa <bdi>'+npsha.toFixed(2)+' m</bdi> · ضغط البخار <bdi>'+vapor+' bar</bdi>',
        steps:'1) ضغط بخار الماء عند '+v.t.toFixed(1)+'°C = '+vapor.toFixed(4)+' bar\n2) الرأس الجوي المتاح = ('+v.patm+' − '+vapor+') × 10.197 = '+ha.toFixed(2)+' m\n3) + الرأس الاستاتيكي = '+v.hs+' m\n4) − فقد السحب = '+v.hf+' m\n5) NPSHa = '+ha.toFixed(2)+' + '+v.hs+' − '+v.hf+' = '+npsha.toFixed(2)+' m',
        status: npsha<3?'bad':(npsha<5?'warn':'ok'),
        note:'NPSH المتاح = (الضغط الجوي − ضغط بخار الماء) + الرأس الاستاتيكي على السحب − فقد الاحتكاك في خط السحب، وكله بالمتر. لازم NPSHa يبقى أكبر من NPSH المطلوب من منحنى المضخة (NPSHr) بهامش أمان لا يقل عن 0.5–1 m. تحت 3 m الخطر عالي جدًا وcavitation شبه مؤكد (الحاسبة بترفض)، وبين 3 و5 m بتحذّر. ضغط البخار بيزيد بسرعة مع الحرارة — مياه 60°C ضغط بخارها 0.2 bar يعني حوالي 1.9 m من الرأس الجوي بتضيع قبل أي فقد. الرأس الاستاتيكي ممكن يكون سالب لو المضخة فوق منسوب المياه (سحب lift).'
      };
    }
  },
fireWaterVolume:{
    name:'حجم مياه الإطفاء المطلوب (NFPA 13)',
    fields:[
      {k:'q', label:'طلب الشبكة', unit:'L/min', def:2000, min:1},
      {k:'hz', label:'تصنيف الخطر / مدة الإمداد', type:'select', opts:[['l','خفيف — 30 دقيقة'],['o1','عادي 1 — 60 دقيقة'],['o2','عادي 2 — 90 دقيقة'],['e','عالي — 120 دقيقة']], def:'o1'},
    ],
    run(v){
      const dur={l:30,o1:60,o2:90,e:120}[v.hz];
      const vol=v.q*dur/1000;
      return {
        main:'مدة <bdi>'+dur+' دقيقة</bdi> · حجم مياه <bdi>'+vol.toFixed(1)+' m³</bdi>',
        steps:'1) مدة الإمداد لتصنيف الخطر المختار = '+dur+' دقيقة\n2) الحجم = الطلب × المدة = '+v.q+' L/min × '+dur+' = '+(v.q*dur).toFixed(0)+' L\n3) = '+vol.toFixed(2)+' m³',
        status: vol>500?'warn':'ok',
        note:'NFPA 13 بيحدد مدة إمداد المياه حسب تصنيف الخطر: خفيف 30 دقيقة، عادي 60–90 دقيقة، عالي 90–120 دقيقة. الحجم ده هو مياه الحريق اللي لازم تكون محجوزة في الخزان ومينفعش تتسحب للاستهلاك. الحساب هنا على الطلب الكامل طول المدة (أسوأ حالة)؛ لو الشبكة مغذاة من مصدر عام بضغط كافي ممكن مفيش خزان، لكن لو فيه خزان أو بئر لازم الحجم ده محجوز. لو الحجم طلع كبير جدًا (أكتر من 500 m³) راجع الطلب نفسه — غالبًا الطلب محسوب على تصنيف خطر أعلى من المطلوب.'
      };
    }
  },
floorPressure:{
    name:'الضغط عند دور معين',
    fields:[
      {k:'p', label:'الضغط عند المصدر', unit:'bar', def:4.0, min:0},
      {k:'n', label:'رقم الدور', unit:'دور', def:5, min:0},
      {k:'fh', label:'ارتفاع الدور', unit:'m', def:3.2, min:1},
      {k:'ff', label:'فقد الاحتكاك لكل دور', unit:'bar', def:0.15, min:0},
    ],
    run(v){
      const h=v.n*v.fh;
      const stat=h*0.0981;
      const fric=v.n*v.ff;
      const p=v.p-stat-fric;
      return {
        main:'الضغط عند الدور <bdi>'+p.toFixed(2)+' bar</bdi> · استاتيكي <bdi>'+stat.toFixed(2)+' bar</bdi>',
        steps:'1) الارتفاع عند الدور '+v.n+' = '+v.n+' × '+v.fh+' = '+h.toFixed(1)+' m\n2) الفقد الاستاتيكي = '+h.toFixed(1)+' × 0.0981 = '+stat.toFixed(2)+' bar\n3) فقد الاحتكاك = '+v.n+' × '+v.ff+' = '+fric.toFixed(2)+' bar\n4) الضغط المتاح = '+v.p+' − '+stat.toFixed(2)+' − '+fric.toFixed(2)+' = '+p.toFixed(2)+' bar',
        status: (p<1.0||p>5.5)?'bad':'ok',
        note:'الضغط عند أي دور = ضغط المصدر − الفقد الاستاتيكي (0.0981 bar لكل متر ارتفاع) − فقد الاحتكاك التراكمي. أقل ضغط مطلوب عند الأجهزة عادة 1.0–2.0 bar، وأقصى ضغط مسموح عند الأجهزة حوالي 5.5 bar (80 psi) حسب الكود. تحت 1.0 bar الحاسبة بترفض لأن الأجهزة مش هتشتغل صح، وفوق 5.5 bar بترفض لأن الأجهزة والماسورة بتتضرر ومحتاج مخفض ضغط. فقد الاحتكاك هنا تقدير لكل دور — التصميم الفعلي بيحسبه بالهيدروليك على أطول مسار.'
      };
    }
  },
waterSupplyAdequacy:{
    name:'كفاية مصدر المياه ضد الطلب',
    fields:[
      {k:'avail', label:'التدفق المتاح عند 20 psi', unit:'gpm', def:1500, min:1},
      {k:'dem', label:'الطلب المطلوب', unit:'gpm', def:1000, min:1},
      {k:'mg', label:'هامش الأمان المطلوب', unit:'%', def:10, min:0},
    ],
    run(v){
      const margin=(v.avail-v.dem)/v.dem*100;
      const need=v.dem*(1+v.mg/100);
      return {
        main:'هامش <bdi>'+margin.toFixed(1)+'%</bdi> · متاح <bdi>'+v.avail+'</bdi> / طلب <bdi>'+v.dem+' gpm</bdi>',
        steps:'1) الفرق = '+v.avail+' − '+v.dem+' = '+(v.avail-v.dem).toFixed(0)+' gpm\n2) الهامش = '+(v.avail-v.dem).toFixed(0)+' ÷ '+v.dem+' = '+margin.toFixed(1)+'%\n3) المطلوب بهامش '+v.mg+'% = '+v.dem+' × '+(1+v.mg/100).toFixed(2)+' = '+need.toFixed(0)+' gpm\n4) الحكم: '+(v.avail>=need?'المصدر كافي':'المصدر أقل من المطلوب'),
        status: v.avail<v.dem?'bad':(v.avail<need?'warn':'ok'),
        note:'المقارنة دي بتستخدم التدفق المتاح عند ضغط متبقي 20 psi (الناتج من اختبار تدفق الهيدرانت أو من بيانات جهة المياه) مقابل طلب الشبكة المحسوب من NFPA 13/14. الهامش المطلوب عادة 10–20% لتغطية عدم دقة الاختبار وتغيرات الشبكة. لو المتاح أقل من الطلب الحاسبة بترفض (المصدر مش كافي ومحتاج خزان أو مضخة حريق)، ولو المتاح كافي من غير الهامش بتحذّر. الاختبار لازم يكون حديث — تغير الشبكة أو استهلاك الحي بيغيّر التدفق المتاح.'
      };
    }
  },
stairPressDoor:{
    name:'فرق ضغط باب السلم و قوة الفتح',
    fields:[
      {k:'w', label:'عرض الباب', unit:'m', def:0.9, min:0.3},
      {k:'h', label:'ارتفاع الباب', unit:'m', def:2.1, min:1},
      {k:'f', label:'أقصى قوة فتح مسموحة', unit:'N', def:133, min:10},
      {k:'dp', label:'فرق الضغط المصمم', unit:'Pa', def:50, min:1},
    ],
    run(v){
      const a=v.w*v.h;
      const pmax=v.f/a;
      const force=v.dp*a;
      const ok=force<=v.f && pmax>=12.5;
      return {
        main:'قوة الفتح <bdi>'+force.toFixed(1)+' N</bdi> · أقصى فرق ضغط <bdi>'+pmax.toFixed(1)+' Pa</bdi>',
        steps:'1) مساحة الباب = '+v.w+' × '+v.h+' = '+a.toFixed(2)+' m²\n2) قوة الفتح عند '+v.dp+' Pa = '+v.dp+' × '+a.toFixed(2)+' = '+force.toFixed(1)+' N\n3) أقصى فرق ضغط يسمح به '+v.f+' N = '+v.f+' ÷ '+a.toFixed(2)+' = '+pmax.toFixed(1)+' Pa\n4) الحكم: '+(ok?'التصميم جوه الحدود':'تعديل مطلوب'),
        status: ok?'ok':'bad',
        note:'ضغط السلالم (stair pressurization) لازم يمنع دخول الدخان بفرق ضغط لا يقل عن 12.5 Pa (0.05 in. w.g.) على الباب المقفول حسب NFPA 92 و IBC، وفي نفس الوقت قوة فتح الباب ما تتعداش 133 N (30 lbf) حسب IBC 1010.1.3 لحد ما يقدر أي حد يفتحه في حالة الطوارئ. الحاسبة بتقارن الاتنين: لو فرق الضغط المصمم بيعمل قوة أكبر من المسموح، لازم تقلل الضغط أو تستخدم باب بمساحة أصغر أو باب أوتوماتيك، ولو أقصى فرق ضغط مسموح أقل من 12.5 Pa يبقى الباب كبير جدًا لنظام الضغط. القيم دي للحالة المقفولة؛ قوة الفتح في وجود تدفق الهواء بتبقى أعلى ومحتاج حساب تدفق (design airflow) مع سيناريو باب مفتوح.'
      };
    }
  },
liftMotorPower:{
    name:'قدرة موتور اللفت',
    fields:[
      {k:'q', label:'الحمولة المقدرة', unit:'kg', def:1000, min:100},
      {k:'v', label:'السرعة', unit:'m/s', def:1.6, min:0.1},
      {k:'bal', label:'نسبة موازنة الثقل', unit:'', def:0.45, min:0, max:0.6},
      {k:'eff', label:'كفاءة النظام', unit:'', def:0.85, min:0.4, max:1},
    ],
    run(v){
      const mech=v.q*9.81*v.v*(1-v.bal)/1000;
      const kw=mech/v.eff;
      const hp=kw*1.341;
      return {
        main:'قدرة الموتور <bdi>'+kw.toFixed(2)+' kW</bdi> · قدرة ميكانيكية <bdi>'+mech.toFixed(2)+' kW</bdi>',
        steps:'1) القدرة الميكانيكية = الحمولة × g × السرعة × (1 − الموازنة) ÷ 1000\n   = '+v.q+' × 9.81 × '+v.v+' × '+(1-v.bal).toFixed(2)+' ÷ 1000 = '+mech.toFixed(2)+' kW\n2) قدرة الموتور = '+mech.toFixed(2)+' ÷ '+v.eff+' = '+kw.toFixed(2)+' kW\n3) بالحصان = '+kw.toFixed(2)+' × 1.341 = '+hp.toFixed(2)+' HP',
        status:'ok',
        note:'قدرة موتور اللفت = (الحمولة × عجلة الجاذبية × السرعة × (1 − نسبة موازنة الثقل)) ÷ الكفاءة. نسبة الموازنة عادة 0.40–0.50 (يعني ثقل الموازنة بيوازن حوالي نص وزن الكابينة)، وكل ما زادت قلّت القدرة المطلوبة. الكفاءة الكلية للنظام الميكانيكي (موتور + ترس + بكرات) عادة 0.80–0.90. الحساب ده قدرة التشغيل المستقر؛ الاختيار الفعلي لازم يغطي عزم بدء التشغيل والتسارع (حوالي 1.0 m/s²) والحمل الزائد، فبتاخد القدرة المحسوبة وتضيف هامش أو ترجع لجدول المصنع.'
      };
    }
  },
rainwaterTank:{
    name:'حجم تانك مياه الأمطار',
    fields:[
      {k:'a', label:'مساحة التجميع (السطح)', unit:'m²', def:200, min:1},
      {k:'r', label:'أمطار الشهر', unit:'mm', def:30, min:0},
      {k:'c', label:'معامل التصريف للسطح', unit:'', def:0.85, min:0.1, max:1},
      {k:'eff', label:'كفاءة الفلتر', unit:'', def:0.9, min:0.3, max:1},
      {k:'d', label:'الاستهلاك اليومي', unit:'L/day', def:500, min:1},
    ],
    run(v){
      const vol=v.a*(v.r/1000)*v.c*v.eff;
      const days=vol*1000/v.d;
      return {
        main:'حصاد شهري <bdi>'+vol.toFixed(2)+' m³</bdi> · يغطي <bdi>'+days.toFixed(0)+' يوم</bdi>',
        steps:'1) الحجم = المساحة × الأمطار × معامل التصريف × كفاءة الفلتر\n   = '+v.a+' × '+(v.r/1000).toFixed(3)+' × '+v.c+' × '+v.eff+' = '+vol.toFixed(2)+' m³\n2) باللتر = '+(vol*1000).toFixed(0)+' L\n3) التغطية = '+(vol*1000).toFixed(0)+' ÷ '+v.d+' = '+days.toFixed(1)+' يوم',
        status: days<15?'warn':'ok',
        note:'حصاد مياه الأمطار = مساحة السطح × عمق الأمطار × معامل التصريف × كفاءة الفلتر. معامل التصريف للسطح الخرساني أو المعدني حوالي 0.85–0.90، والأسطح الخضراء أقل بكتير (0.3–0.5). الفلتر وفصل الشوائب بيضيّع 5–15% من الحجم. حجم التانك الفعلي بيبقى أقل من الحصاد الشهري لو الاستهلاك منتظم — التانك بيتحسب على أطول فترة جفاف متوقعة في السنة (أكبر عدد أيام بدون أمطار × الاستهلاك اليومي)، والحصاد الشهري بيقولك إنتاج إيه. لو التغطية أقل من 15 يوم يبقى المصدر لوحده مش كافي ومحتاج مصدر تكميلي.'
      };
    }
  },
pumpAffinity:{
    name:'قوانين التشابه للمضخة (تغيير السرعة)',
    fields:[
      {k:'n1', label:'السرعة الأصلية', unit:'rpm', def:1450, min:1},
      {k:'n2', label:'السرعة الجديدة', unit:'rpm', def:1200, min:1},
      {k:'q1', label:'التصرف عند السرعة الأصلية', unit:'m³/h', def:100, min:0.01},
      {k:'h1', label:'الرأس عند السرعة الأصلية', unit:'m', def:50, min:0.01},
      {k:'p1', label:'القدرة عند السرعة الأصلية', unit:'kW', def:15, min:0.01},
    ],
    run(v){
      const r=v.n2/v.n1;
      const q2=v.q1*r, h2=v.h1*r*r, p2=v.p1*r*r*r;
      return {
        main:'تصرف <bdi>'+q2.toFixed(1)+' m³/h</bdi> · رأس <bdi>'+h2.toFixed(1)+' m</bdi> · قدرة <bdi>'+p2.toFixed(2)+' kW</bdi>',
        steps:'1) نسبة السرعة = '+v.n2+' ÷ '+v.n1+' = '+r.toFixed(4)+'\n2) التصرف بيتغير خطيًا: '+v.q1+' × '+r.toFixed(4)+' = '+q2.toFixed(2)+' m³/h\n3) الرأس بيتغير بمربع النسبة: '+v.h1+' × '+r.toFixed(4)+'² = '+h2.toFixed(2)+' m\n4) القدرة بتتغير بمكعب النسبة: '+v.p1+' × '+r.toFixed(4)+'³ = '+p2.toFixed(2)+' kW\n5) نسبة القدرة الجديدة = '+(r*r*r*100).toFixed(1)+'% من الأصلية (توفير '+(100-r*r*r*100).toFixed(1)+'%)',
        status:'ok',
        note:'قوانين التشابه للمضخات الطاردة المركزية: التصرف ∝ السرعة، الرأس ∝ مربع السرعة، القدرة ∝ مكعب السرعة — ودي أساس التوفير في الطاقة عند استخدام محول تردد (VFD): تخفيض السرعة 20% بيقلل القدرة لحوالي 51% من الأصلية. القوانين دي صحيحة تقريبًا لما تكون نقطة التشغيل بتتحرك على نفس منحنى الكفاءة (نفس المضخة ونفس الهندسة)، وبتبقى أقل دقة لو السرعة اتغيرت كتير أو الكفاءة نزلت بعيد عن نقطة الكفاءة القصوى (BEP). لازم كمان تراعي إن الرأس الاستاتيكي الثابت في النظام مش بيقل مع السرعة، فالتصرف الفعلي بيطلع أقل من الحساب لو أغلب الحمل استاتيكي (مثال: رفع لخزان عالي) — في الحالة دي استخدم منحنى النظام مع منحنى المضخة على السرعة الجديدة.'
      };
    }
  },
pipeThermalExpansion:{
    name:'التمدد الحراري للمواسير',
    fields:[
      {k:'l', label:'طول الخط', unit:'m', def:50, min:0.1},
      {k:'dt', label:'فرق الحرارة (تركيب ← تشغيل)', unit:'K', def:60, min:0},
      {k:'mat', label:'مادة الماسورة', type:'select', opts:[['st','حديد/استانلس — 12 µm/m·K'],['cu','نحاس — 17 µm/m·K'],['ppr','PPR — 150 µm/m·K'],['pvc','PVC — 52 µm/m·K'],['pe','بولي إيثيلين — 200 µm/m·K']], def:'st'},
    ],
    run(v){
      const al={st:12e-6,cu:17e-6,ppr:150e-6,pvc:52e-6,pe:200e-6}[v.mat];
      const dl=v.l*al*v.dt;
      const perM=al*v.dt*1000;
      return {
        main:'التمدد <bdi>'+(dl*1000).toFixed(1)+' mm</bdi> · <bdi>'+perM.toFixed(2)+' mm/m</bdi>',
        steps:'1) معامل التمدد للمادة = '+(al*1e6).toFixed(0)+' µm/m·K\n2) التمدد لكل متر = '+al.toExponential(2)+' × '+v.dt+' = '+(perM).toFixed(3)+' mm/m\n3) التمدد الكلي = '+v.l+' × '+(perM).toFixed(3)+' = '+(dl*1000).toFixed(1)+' mm\n4) = '+(dl*100).toFixed(2)+' cm',
        status: dl>0.05?'warn':'ok',
        note:'التمدد الحراري = الطول × معامل التمدد × فرق الحرارة. المعاملات المستخدمة قيم شائعة للمواد: حديد/استانلس 12، نحاس 17، PVC 52، PPR 150، بولي إيثيلين 200 (ميكرومتر لكل متر لكل كلفن) — خد القيمة من كتالوج المادة المصنّعة لأنها بتختلف حسب التركيب. لو التمدد عدّى 50 mm على الخط يبقى لازم تعويض حراري (أكواع تمدد، حلقات، أو وصلات تمدد محورية) وإلا الضغط على التثبيتات والوصلات بيرتفع. المسافة بين التثبيتات المتحركة والثابتة بتتحسب حسب المادة والقطر من كود التصنيع، مش من الحاسبة دي.'
      };
    }
  },
ductVelocity:{
    name:'فحص سرعة الهواء في الدكت',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/h', def:2000, min:1},
      {k:'w', label:'عرض الدكت', unit:'mm', def:600, min:50},
      {k:'h', label:'ارتفاع الدكت', unit:'mm', def:400, min:50},
      {k:'app', label:'نوع الخط', type:'select', opts:[['sm','رئيسي تغذية — 4 إلى 7 m/s'],['br','فرعي تغذية — 3 إلى 5 m/s'],['rt','راجع — 4 إلى 6.5 m/s'],['ex','عادم — 5 إلى 8 m/s']], def:'sm'},
    ],
    run(v){
      const lim={sm:[4,7],br:[3,5],rt:[4,6.5],ex:[5,8]}[v.app];
      const A=v.w*v.h/1e6;
      const vel=v.q/3600/A;
      const low=lim[0], high=lim[1];
      const st = vel>high*1.15 ? 'bad' : (vel>high||vel<low?'warn':'ok');
      return {
        main:'السرعة <bdi>'+vel.toFixed(2)+' m/s</bdi> · المساحة <bdi>'+A.toFixed(3)+' m²</bdi> · النطاق <bdi>'+low+'–'+high+' m/s</bdi>',
        steps:'1) مساحة الدكت = ('+v.w+' × '+v.h+') ÷ 10⁶ = '+A.toFixed(4)+' m²\n2) التدفق بالمتر المكعب لكل ثانية = '+v.q+' ÷ 3600 = '+(v.q/3600).toFixed(4)+' m³/s\n3) السرعة = التدفق ÷ المساحة = '+(v.q/3600).toFixed(4)+' ÷ '+A.toFixed(4)+' = '+vel.toFixed(2)+' m/s\n4) النطاق الشائع لنوع الخط المختار = '+low+'–'+high+' m/s → '+(vel<low?'أقل من النطاق':(vel>high?'أعلى من النطاق':'داخل النطاق')),
        status: st,
        note:'السرعة = التدفق ÷ مساحة مقطع الدكت (استمرارية). النطاقات المستخدمة هنا هي نطاقات شائعة في مراجع تصميم التكييف التجاري (ASHRAE): رئيسي تغذية 4–7، فرعي 3–5، راجع 4–6.5، عادم 5–8 m/s — والحد الفعلي بيتحدد من الضوضاء المسموحة في الفراغ، والفقد، والمساحة المتاحة، واشتراطات المشروع. السرعة العالية بتقلل مقاس الدكت لكن بترفع الفقد والضوضاء (الفقد بيتناسب تقريبًا مع مربع السرعة)، والسرعة الواطية بتكبر المقاسات. الفحص ده للسرعة بس — مش بيحسب الفقد ولا الضوضاء ولا توزيع الهوا.'
      };
    }
  },
stairEgressWidth:{
    name:'عرض السلم المطلوب للخروج (IBC)',
    fields:[
      {k:'occ', label:'عدد شاغلي الدور', unit:'شخص', def:600, min:1},
      {k:'type', label:'نوع مسار الخروج', type:'select', opts:[['st','سلم — 7.6 mm/شخص'],['ot','ممر/باب — 5 mm/شخص']], def:'st'},
      {k:'prov', label:'العرض المتاح', unit:'m', def:1.2, min:0.3},
      {k:'minw', label:'أقل عرض مسموح', unit:'m', def:1.1, min:0.5},
    ],
    run(v){
      const f={st:7.6,ot:5}[v.type];
      const req=v.occ*f/1000;
      const okW=v.prov>=req, okMin=v.prov>=v.minw;
      const extra=v.prov>req*1.5;
      return {
        main:'مطلوب <bdi>'+req.toFixed(2)+' m</bdi> · متاح <bdi>'+v.prov+' m</bdi> · '+(okW&&okMin?'مطابق':'غير مطابق'),
        steps:'1) معامل العرض = '+f+' mm لكل شخص\n2) العرض المطلوب = '+v.occ+' × '+f+' ÷ 1000 = '+req.toFixed(3)+' m\n3) الحد الأدنى المطلق = '+v.minw+' m → '+(okMin?'مطابق':'غير مطابق')+'\n4) العرض المتاح '+v.prov+' m → '+(okW?'مطابق':'غير مطابق')+' للعرض المطلوب\n5) الزيادة على المطلوب = '+((v.prov-req)*1000).toFixed(0)+' mm',
        status: (okW&&okMin)?'ok':'bad',
        note:'IBC 1005.3.1 بيحدد عرض مسار الخروج من عدد الشاغلين: السلالم 7.6 mm (0.3 بوصة) لكل شخص، وباقي مسارات الخروج (ممرات/أبواب) 5 mm (0.2 بوصة) لكل شخص — والقيم دي في النظام الأمريكي، وبعض الأكواد المحلية بتستخدم معاملات مختلفة (راجع الكود المعتمد في مشروعك). فيه كمان حد أدنى مطلق لعرض السلم (حوالي 1.1 m للسلالم العادية حسب IBC) وحدود أعلى للعرض بتتحسب على أساس عدد خطوط الحركة. لو العرض المتاح أقل من المطلوب الحاسبة بترفض — الحل تقليل عدد شاغلي الدور أو زيادة عدد السلالم، مش توسيع سلم واحد أكتر من الحد. الحساب ده للعرض بس؛ لازم كمان تتحقق من عدد السلالم المطلوبة وسعة البوابات ومخارج الطوارئ.'
      };
    }
  },
coolingTowerMakeup:{
    name:'مياه التعويض لبرج التبريد',
    fields:[
      {k:'q', label:'معدل الدوران', unit:'m³/h', def:100, min:0.1},
      {k:'dt', label:'فرق حرارة الماء', unit:'K', def:5.5, min:0.1},
      {k:'coc', label:'عدد مرات التركيز (COC)', unit:'-', def:4, min:1.1},
      {k:'drift', label:'الفقد بالرزاز (Drift)', unit:'%', def:0.1, min:0},
    ],
    run(v){
      const evap=v.q*4.186*v.dt/2400;
      const drift=v.q*v.drift/100;
      const bd=evap/(v.coc-1)-drift;
      const makeup=evap+drift+Math.max(0,bd);
      return {
        main:'تعويض <bdi>'+makeup.toFixed(2)+' m³/h</bdi> · تبخير <bdi>'+evap.toFixed(2)+' m³/h</bdi> · تصريف <bdi>'+Math.max(0,bd).toFixed(2)+' m³/h</bdi>',
        steps:'1) التبخير = الدوران × 4.186 × ΔT ÷ 2400 = '+v.q+' × 4.186 × '+v.dt+' ÷ 2400 = '+evap.toFixed(3)+' m³/h\n2) الرزاز = '+v.q+' × '+v.drift+'% = '+drift.toFixed(3)+' m³/h\n3) التصريف (Blowdown) = التبخير ÷ (COC − 1) − الرزاز = '+evap.toFixed(3)+' ÷ '+(v.coc-1)+' − '+drift.toFixed(3)+' = '+bd.toFixed(3)+' m³/h\n4) التعويض = التبخير + الرزاز + التصريف = '+makeup.toFixed(3)+' m³/h\n5) نسبة التعويض من الدوران = '+(makeup/v.q*100).toFixed(2)+'%',
        status: (v.coc<2)?'warn':(makeup/v.q>0.03?'warn':'ok'),
        note:'التبخير = معدل الدوران × الحرارة النوعية للماء (4.186 kJ/kg·K) × فرق الحرارة ÷ حرارة التبخير الكامنة (حوالي 2400 kJ/kg) — يعني تقريبًا 1% من الدوران لكل 5.5 كلفن فرق حرارة. الرزاز عادة 0.05–0.2% من الدوران حسب نوع البرج والمراوح. التصريف (Blowdown) بيتحسب من ميزان الأملاح: التصريف = التبخير ÷ (COC − 1) − الرزاز، وعدد مرات التركيز عادة 3–5 حسب معالجة المياه وجودة مياه التغذية. التعويض = التبخير + الرزاز + التصريف، وبيتراوح عادة 1–2% من الدوران — لو الحساب طلع أعلى من 3% راجع فرق الحرارة أو COC. الحساب ده تقريبي؛ التصميم الفعلي بيستخدم بيانات البرج ومعالجة المياه.'
      };
    }
  },
pumpOperatingCost:{
    name:'تكلفة تشغيل المضخة السنوية',
    fields:[
      {k:'p', label:'القدرة المدخلة', unit:'kW', def:11, min:0.01},
      {k:'h', label:'ساعات التشغيل في اليوم', unit:'h', def:10, min:0},
      {k:'d', label:'أيام التشغيل في السنة', unit:'يوم', def:300, min:0},
      {k:'tar', label:'سعر الكيلوواط/ساعة', unit:'', def:1.5, min:0},
    ],
    run(v){
      const kwh=v.p*v.h*v.d;
      const cost=kwh*v.tar;
      const monthly=kwh/12*v.tar;
      return {
        main:'استهلاك <bdi>'+kwh.toFixed(0)+' kWh/سنة</bdi> · تكلفة <bdi>'+cost.toFixed(0)+'</bdi> سنويًا',
        steps:'1) الاستهلاك السنوي = القدرة × الساعات × الأيام = '+v.p+' × '+v.h+' × '+v.d+' = '+kwh.toFixed(0)+' kWh\n2) التكلفة السنوية = '+kwh.toFixed(0)+' × '+v.tar+' = '+cost.toFixed(0)+'\n3) متوسط شهري = '+monthly.toFixed(0)+'\n4) لو خفضت السرعة 20% (قوانين التشابه) القدرة تبقى 51% → التوفير السنوي حوالي '+(cost*0.49).toFixed(0),
        status: v.h>20?'warn':'ok',
        note:'التكلفة = القدرة المدخلة (من كتالوج المحرك أو المقاس الفعلي) × ساعات التشغيل × أيام التشغيل × سعر الكيلوواط/ساعة. استخدم القدرة المدخلة للمحرك مش القدرة الهيدروليكية — الفرق بينهم هو كفاءة المضخة والمحرك. سعر الكيلوواط/ساعة خده من فاتورة الكهرباء عندك (بيختلف حسب الشريحة ونوع التعريفة)، والحاسبة بتقبل أي عملة. لو التشغيل أكتر من 20 ساعة في اليوم الحاسبة بتحذّر لأن ده معناه مضخة أساسية شغالة بشكل شبه مستمر — راجع إن كان فيه مضخة احتياطية بتتبادل معاها. أكبر توفير عادة بييجي من تقليل السرعة (القدرة بتتغير بمكعب السرعة) أو تحسين اختيار المضخة عند نقطة الكفاءة القصوى.'
      };
    }
  },
chillerFlowRate:{
    name:'تدفق مياه المبرد (Chilled Water)',
    fields:[
      {k:'kw', label:'سعة التبريد', unit:'kW', def:350, min:0.1},
      {k:'dt', label:'فرق حرارة الماء', unit:'K', def:5.5, min:0.1},
      {k:'fl', label:'نوع السائل', type:'select', opts:[['w','مياه — 4.186 kJ/kg·K'],['g','جليكول 30% — 3.75 kJ/kg·K']], def:'w'},
    ],
    run(v){
      const cp={w:4.186,g:3.75}[v.fl];
      const rho={w:1000,g:1040}[v.fl];
      const kgs=v.kw/(cp*v.dt);
      const ls=kgs/rho*1000;
      const m3h=ls*3.6;
      const gpm=ls*15.8503;
      return {
        main:'تدفق <bdi>'+ls.toFixed(2)+' L/s</bdi> · <bdi>'+m3h.toFixed(1)+' m³/h</bdi> · <bdi>'+gpm.toFixed(0)+' gpm</bdi>',
        steps:'1) كتلة التدفق = السعة ÷ (الحرارة النوعية × ΔT) = '+v.kw+' ÷ ('+cp+' × '+v.dt+') = '+kgs.toFixed(3)+' kg/s\n2) بالحجم = '+kgs.toFixed(3)+' ÷ '+rho+' × 1000 = '+ls.toFixed(2)+' L/s\n3) = '+ls.toFixed(2)+' × 3.6 = '+m3h.toFixed(2)+' m³/h\n4) = '+ls.toFixed(2)+' × 15.85 = '+gpm.toFixed(0)+' gpm',
        status: (v.dt<4||v.dt>8)?'warn':'ok',
        note:'التدفق = سعة التبريد ÷ (الحرارة النوعية × فرق الحرارة)، وده نفس قانون Q = m·cp·ΔT. فرق الحرارة الشائع في دوائر المياه المبردة 5–7 كلفن (المباني الكبيرة والمبردات الطاردة المركزية بتشتغل أحيانًا على 4–5 كلفن لتقليل حجم المواسير). لو الفرق أقل من 4 كلفن التدفق بيكبر جدًا (مقاسات مواسير ومضخات وطاقة أكبر)، ولو أكبر من 8 كلفن بيحتاج ملفات أعمق وممكن يقلل كفاءة التبادل. الجليكول بيقلل الحرارة النوعية ويرفع الكثافة، فالتردد بيزيد لنفس السعة — خد الخصائص من كتالوج المادة عند النسبة الفعلية. التدفق ده لازم يتحقق معه أقل وأقصى تدفق مسموح للمبرد نفسه من كتالوجه.'
      };
    }
  },
fanPower:{
    name:'قدرة المروحة (Fan Shaft Power)',
    fields:[
      {k:'q', label:'التدفق', unit:'m³/s', def:2, min:0.01},
      {k:'dp', label:'فرق الضغط الكلي', unit:'Pa', def:500, min:1},
      {k:'eff', label:'كفاءة المروحة', unit:'%', def:65, min:10},
      {k:'mg', label:'هامش المحرك', unit:'%', def:15, min:0},
    ],
    run(v){
      const ef=v.eff/100;
      const shaft=v.q*v.dp/ef;
      const motor=shaft*(1+v.mg/100);
      return {
        main:'قدرة عمود الإدارة <bdi>'+(shaft/1000).toFixed(2)+' kW</bdi> · محرك <bdi>'+(motor/1000).toFixed(2)+' kW</bdi>',
        steps:'1) قدرة عمود الإدارة = التدفق × فرق الضغط ÷ الكفاءة = '+v.q+' × '+v.dp+' ÷ '+ef.toFixed(2)+' = '+shaft.toFixed(0)+' W\n2) = '+(shaft/1000).toFixed(3)+' kW\n3) قدرة المحرك = '+(shaft/1000).toFixed(3)+' × (1 + '+v.mg+'%) = '+(motor/1000).toFixed(3)+' kW\n4) بالحصان = '+(motor/1000*1.341).toFixed(2)+' HP',
        status: v.eff>85?'warn':'ok',
        note:'قدرة عمود إدارة المروحة = التدفق (m³/s) × فرق الضغط الكلي (Pa) ÷ كفاءة المروحة. الكفاءة الكلية للمراوح عادة 55–75% (مراوح طرد مركزي كبيرة ممكن توصل 80%)، وكفاءة أعلى من 85% غير واقعية للمراوح العادية فالحاسبة بتحذّر. هامش المحرك 10–20% لتغطية انحراف نقطة التشغيل واختلاف الكثافة. فرق الضغط لازم يكون الكلي (استاتيكي + ديناميكي) عند نقطة التشغيل الفعلية من منحنى المروحة، ومش فرق الضغط الاستاتيكي بس. الكثافة بتأثر: الهواء الساخن أو على ارتفاع عالي كثافته أقل، فالقدرة بتقل — الحساب هنا على كثافة قياسية 1.2 kg/m³ (القدرة = Q×ΔP بدون معامل كثافة صريح لأن Pa أصلاً ضغط).'
      };
    }
  },
sumpPumpSizing:{
    name:'دورة تشغيل مضخة الصرف',
    fields:[
      {k:'qin', label:'التدفق الداخل للبيارة', unit:'m³/h', def:20, min:0.01},
      {k:'qp', label:'تصرف المضخة', unit:'m³/h', def:40, min:0.01},
      {k:'vol', label:'الحجم الفعال (تشغيل/توقف)', unit:'m³', def:0.5, min:0.01},
      {k:'maxc', label:'أقصى عدد دورات مسموح/ساعة', unit:'-', def:10, min:1},
    ],
    run(v){
      const tf=v.vol/v.qin*3600;
      const tp=v.vol/Math.max(0.01,v.qp-v.qin)*3600;
      const cyc=3600/(tf+tp);
      const ok=v.qp>v.qin;
      return {
        main:'<bdi>'+cyc.toFixed(1)+'</bdi> دورة/ساعة · ملء <bdi>'+tf.toFixed(0)+' ث</bdi> · طرد <bdi>'+tp.toFixed(0)+' ث</bdi>',
        steps:'1) زمن الملء = الحجم الفعال ÷ التدفق الداخل = '+v.vol+' ÷ '+v.qin+' ساعة = '+tf.toFixed(0)+' ثانية\n2) زمن الطرد = الحجم الفعال ÷ (تصرف المضخة − التدفق الداخل) = '+v.vol+' ÷ ('+v.qp+' − '+v.qin+') = '+tp.toFixed(0)+' ثانية\n3) الزمن الكلي للدورة = '+tf.toFixed(0)+' + '+tp.toFixed(0)+' = '+(tf+tp).toFixed(0)+' ثانية\n4) عدد الدورات في الساعة = 3600 ÷ '+(tf+tp).toFixed(0)+' = '+cyc.toFixed(1)+' دورة/ساعة\n5) الحكم: '+(ok?'تصرف المضخة أكبر من الداخل':'تصرف المضخة أقل من الداخل — البيارة هتفيض')+(cyc>v.maxc?' · عدد الدورات أعلى من المسموح':' · عدد الدورات مقبول'),
        status: (!ok)?'bad':(cyc>v.maxc?'warn':'ok'),
        note:'المضخة الغاطسة بتشتغل بدورات: تمتلئ البيارة لحجم معين (الحجم الفعال بين مستوى التشغيل ومستوى التوقف) ثم المضخة تطرد. زمن الملء = الحجم الفعال ÷ التدفق الداخل، وزمن الطرد = الحجم الفعال ÷ (تصرف المضخة − التدفق الداخل)، وعدد الدورات في الساعة = 3600 ÷ مجموع الزمنين. معظم مصنّعي المضخات بيحددوا أقصى 10–15 دورة تشغيل في الساعة (المحرك والكونتاكتور بيتأثروا بعدد مرات البدء) — خد الرقم من كتالوج المضخة. لو الدورات كتير: كبّر الحجم الفعال أو اختار مضخة بتصرف أقرب للتدفق الداخل. لازم كمان يتحدد حجم البيارة الكلي (الحجم الفعال + الحجم تحت مستوى التوقف + المسافة من الأرضية لتفادي الطمي)، ويراعى تدفق الطوارئ.'
      };
    }
  },
ventACH:{
    name:'معدل تغيير الهواء (ACH)',
    fields:[
      {k:'q', label:'تدفق الهواء', unit:'m³/h', def:1200, min:0.1},
      {k:'a', label:'مساحة الغرفة', unit:'m²', def:30, min:1},
      {k:'h', label:'ارتفاع السقف', unit:'m', def:3, min:1},
    ],
    run(v){
      const vol=v.a*v.h;
      const ach=v.q/vol;
      const ls=v.q/3.6;
      return {
        main:'<bdi>'+ach.toFixed(1)+' ACH</bdi> · حجم الغرفة <bdi>'+vol.toFixed(0)+' m³</bdi> · <bdi>'+ls.toFixed(0)+' L/s</bdi>',
        steps:'1) حجم الغرفة = '+v.a+' × '+v.h+' = '+vol.toFixed(1)+' m³\n2) ACH = التدفق ÷ الحجم = '+v.q+' ÷ '+vol.toFixed(1)+' = '+ach.toFixed(2)+' مرة/ساعة\n3) التدفق بالتر/ثانية = '+v.q+' ÷ 3.6 = '+ls.toFixed(1)+' L/s',
        status:'ok',
        note:'ACH = تدفق الهواء (m³/h) ÷ حجم الغرفة (m³). الحاسبة بتحسب المعدل الفعلي بس ومش بتحكم عليه: المعدل المطلوب بيتحدد من الكود المعتمد ونوع الاستخدام (مثلاً ASHRAE 62.1 بيحدد معدل لكل شخص ولكل م² مش ACH ثابت، وASHRAE 170 للمستشفيات بيحدد ACH لكل نوع غرفة). قارن الناتج بالجدول المعتمد في مشروعك.'
      };
    }
  },
waterHeaterPower:{
    name:'قدرة تسخين المياه',
    fields:[
      {k:'v', label:'حجم المياه', unit:'L', def:200, min:1},
      {k:'t1', label:'حرارة البداية', unit:'°C', def:20, min:0},
      {k:'t2', label:'حرارة الهدف', unit:'°C', def:60, min:1},
      {k:'h', label:'زمن التسخين', unit:'h', def:2, min:0.05},
      {k:'eff', label:'كفاءة السخان', unit:'%', def:95, min:10, max:100},
    ],
    run(v){
      const kwh=v.v*4.186*(v.t2-v.t1)/3600;
      const kw=kwh/v.h/(v.eff/100);
      return {
        main:'قدرة <bdi>'+kw.toFixed(2)+' kW</bdi> · طاقة مفيدة <bdi>'+kwh.toFixed(2)+' kWh</bdi>',
        steps:'1) الطاقة المفيدة = الحجم × 4.186 × ΔT ÷ 3600 = '+v.v+' × 4.186 × '+(v.t2-v.t1)+' ÷ 3600 = '+kwh.toFixed(3)+' kWh\n2) القدرة = الطاقة ÷ الزمن ÷ الكفاءة = '+kwh.toFixed(3)+' ÷ '+v.h+' ÷ '+(v.eff/100).toFixed(2)+' = '+kw.toFixed(2)+' kW',
        status: v.t2<=v.t1?'bad':(v.t2<55?'warn':'ok'),
        note:'الطاقة = الكتلة × الحرارة النوعية للماء (4.186 kJ/kg·K) × فرق الحرارة (1 L ≈ 1 kg، و3600 kJ = 1 kWh). الحساب بدون فقد الخزان وفقد المواسير. تخزين المياه الساخنة تحت 55–60°C بيزود خطر نمو الليجيونيلا (إرشادات ASHRAE 188 / HSE)، فالحاسبة بتحذّر لو الهدف أقل من 55°C. لو الهدف أقل من أو يساوي حرارة البداية بترفض.'
      };
    }
  },
waterHammer:{
    name:'ضغطة المياه (Joukowsky)',
    fields:[
      {k:'v', label:'سرعة المياه قبل الغلق', unit:'m/s', def:2, min:0.01},
      {k:'a', label:'سرعة الموجة في الماسورة', unit:'m/s', def:1000, min:100},
      {k:'p0', label:'ضغط التشغيل', unit:'bar', def:5, min:0},
    ],
    run(v){
      const dp=1000*v.a*v.v/1e5;
      const pmax=v.p0+dp;
      return {
        main:'زيادة الضغط <bdi>'+dp.toFixed(1)+' bar</bdi> · أقصى ضغط <bdi>'+pmax.toFixed(1)+' bar</bdi>',
        steps:'1) Δp = ρ × a × Δv = 1000 × '+v.a+' × '+v.v+' = '+(1000*v.a*v.v).toFixed(0)+' Pa\n2) = '+dp.toFixed(2)+' bar\n3) أقصى ضغط = '+v.p0+' + '+dp.toFixed(2)+' = '+pmax.toFixed(2)+' bar',
        status: pmax>16?'bad':(pmax>10?'warn':'ok'),
        note:'معادلة Joukowsky للغلق السريع جدًا: Δp = ρ·a·Δv، وهي أسوأ حالة (غلق أسرع من زمن ذهاب وإياب الموجة 2L/a). سرعة الموجة a بتتوقف على مادة الماسورة: حوالي 1000–1300 m/s للصلب وأقل بكتير للبلاستيك (200–500 m/s) — خد القيمة من المصنّع. الحدود 10 و16 bar هنا حدود تنبيه عامة تقابل ضغوط تشغيل شائعة (PN10/PN16)، راجع ضغط الماسورة الفعلي. الغلق الأبطأ بيقلل الزيادة؛ الحل بمخمدات أو صمامات بطيئة الغلق.'
      };
    }
  },
manningPipe:{
    name:'تصريف ماسورة الصرف بالجاذبية (Manning)',
    fields:[
      {k:'d', label:'القطر الداخلي', unit:'mm', def:200, min:20},
      {k:'s', label:'الميل', unit:'%', def:1, min:0.01},
      {k:'n', label:'معامل Manning n', unit:'', def:0.013, min:0.005, max:0.05},
    ],
    run(v){
      const D=v.d/1000, S=v.s/100;
      const A=Math.PI*D*D/4, R=D/4;
      const V=Math.pow(R,2/3)*Math.sqrt(S)/v.n;
      const Q=V*A;
      return {
        main:'تصريف (ماسورة ممتلئة) <bdi>'+(Q*1000).toFixed(1)+' L/s</bdi> · سرعة <bdi>'+V.toFixed(2)+' m/s</bdi>',
        steps:'1) المساحة = π × '+D.toFixed(3)+'² ÷ 4 = '+A.toFixed(5)+' m²\n2) نصف القطر الهيدروليكي R = D ÷ 4 = '+R.toFixed(4)+' m\n3) السرعة V = (1/n) × R^(2/3) × S^(1/2) = (1/'+v.n+') × '+Math.pow(R,2/3).toFixed(4)+' × '+Math.sqrt(S).toFixed(4)+' = '+V.toFixed(3)+' m/s\n4) التصريف Q = V × A = '+V.toFixed(3)+' × '+A.toFixed(5)+' = '+(Q*1000).toFixed(2)+' L/s = '+(Q*3600).toFixed(1)+' m³/h',
        status: (V<0.6||V>3)?'warn':'ok',
        note:'معادلة Manning لسريان الجاذبية: V = (1/n)·R^(2/3)·S^(1/2). الحساب هنا للماسورة الممتلئة بالكامل (أقصى تصريف نظري)؛ التصميم الفعلي بيستخدم نسبة امتلاء أقل (عادة حتى 50–80%). معامل n شائع: 0.009–0.011 للبلاستيك الأملس، 0.013 للخرسانة أو الفخار — خد القيمة من المصنّع أو الكود. السرعة الدنيا للتنظيف الذاتي حوالي 0.6 m/s والقصوى حوالي 3 m/s (تحذير لو خارجها). مش بديل عن جداول الكود (IPC/UPC) لمقاسات الصرف الصحي.'
      };
    }
  },
fanAffinity:{
    name:'قوانين التشابه للمروحة',
    fields:[
      {k:'n1', label:'السرعة الأصلية', unit:'rpm', def:1450, min:1},
      {k:'n2', label:'السرعة الجديدة', unit:'rpm', def:1200, min:1},
      {k:'q1', label:'التدفق الأصلي', unit:'m³/s', def:2, min:0.01},
      {k:'p1', label:'الضغط الأصلي', unit:'Pa', def:500, min:1},
      {k:'w1', label:'القدرة الأصلية', unit:'kW', def:1.5, min:0.01},
    ],
    run(v){
      const r=v.n2/v.n1;
      const q2=v.q1*r, p2=v.p1*r*r, w2=v.w1*r*r*r;
      return {
        main:'تدفق <bdi>'+q2.toFixed(2)+' m³/s</bdi> · ضغط <bdi>'+p2.toFixed(0)+' Pa</bdi> · قدرة <bdi>'+w2.toFixed(2)+' kW</bdi>',
        steps:'1) نسبة السرعة = '+v.n2+' ÷ '+v.n1+' = '+r.toFixed(4)+'\n2) التدفق ∝ N: '+v.q1+' × '+r.toFixed(4)+' = '+q2.toFixed(3)+' m³/s\n3) الضغط ∝ N²: '+v.p1+' × '+(r*r).toFixed(4)+' = '+p2.toFixed(1)+' Pa\n4) القدرة ∝ N³: '+v.w1+' × '+(r*r*r).toFixed(4)+' = '+w2.toFixed(3)+' kW',
        status:'ok',
        note:'قوانين المراوح (Fan Laws): التدفق يتناسب مع السرعة، الضغط مع مربعها، والقدرة مع مكعبها، لنفس المروحة وكثافة الهواء. دقيقة تقريبًا لتغييرات السرعة المتوسطة ولو نقطة التشغيل بتتحرك على منحنى النظام نفسه. لو الكثافة اتغيرت (حرارة/ارتفاع) الضغط والقدرة بيتناسبوا مع الكثافة كمان. الحد الأقصى للسرعة لازم يتأكد من المصنّع.'
      };
    }
  },
copEerConv:{
    name:'تحويل COP / EER / kW لكل طن تبريد',
    fields:[
      {k:'cop', label:'COP', unit:'', def:3.2, min:0.5},
    ],
    run(v){
      const eer=v.cop*3.412;
      const kwtr=3.517/v.cop;
      return {
        main:'EER <bdi>'+eer.toFixed(2)+'</bdi> · <bdi>'+kwtr.toFixed(3)+' kW/TR</bdi>',
        steps:'1) EER (Btu/h لكل W) = COP × 3.412 = '+v.cop+' × 3.412 = '+eer.toFixed(2)+'\n2) kW لكل طن تبريد = 3.517 ÷ COP = 3.517 ÷ '+v.cop+' = '+kwtr.toFixed(3)+' kW/TR',
        status: v.cop>8?'warn':'ok',
        note:'COP = الحمل المفيد ÷ القدرة المدخلة (بدون وحدات). 1 W = 3.412 Btu/h فـ EER = 3.412 × COP. طن التبريد = 3.517 kW من الحمل، فـ kW/TR = 3.517 ÷ COP. القيم دي للمقارنة بين الأجهزة عند نفس ظروف الاختبار؛ COP المبرد بيتغير مع الحمل والحرارة الخارجية (IPLV/SEER بتغطي ده). لو COP أعلى من 8 راجع القيمة، نادرة لمعظم الأجهزة.'
      };
    }
  },
simplePayback:{
    name:'فترة الاسترداد البسيطة',
    fields:[
      {k:'extra', label:'التكلفة الإضافية للحل الموفر', unit:'', def:50000, min:1},
      {k:'save', label:'التوفير السنوي', unit:'', def:15000, min:0.01},
    ],
    run(v){
      const yrs=v.extra/v.save;
      return {
        main:'فترة الاسترداد <bdi>'+yrs.toFixed(1)+' سنة</bdi> · <bdi>'+(yrs*12).toFixed(0)+' شهر</bdi>',
        steps:'1) فترة الاسترداد = التكلفة الإضافية ÷ التوفير السنوي = '+v.extra+' ÷ '+v.save+' = '+yrs.toFixed(2)+' سنة\n2) = '+(yrs*12).toFixed(1)+' شهر',
        status: yrs>10?'warn':'ok',
        note:'فترة الاسترداد البسيطة = التكلفة الإضافية ÷ التوفير السنوي، من غير خصم ولا تضخم ولا تغير سعر الطاقة، فهي مقياس أولي بس للمفاضلة. العملة أي عملة بشرط تكون نفسها في الخانتين. لو الفترة أطول من 10 سنين الحاسبة بتحذّر لأنها غالبًا أطول من العمر الافتراضي لمعظم المعدات.'
      };
    }
  },
pvArrayEnergy:{
    name:'إنتاج الألواح الشمسية السنوي',
    fields:[
      {k:'p', label:'قدرة الحقل (DC)', unit:'kWp', def:10, min:0.1},
      {k:'psh', label:'ساعات الشمس الذروية يوميًا', unit:'h/يوم', def:5.5, min:1, max:8},
      {k:'pr', label:'نسبة الأداء (PR)', unit:'', def:0.78, min:0.4, max:0.95},
    ],
    run(v){
      const day=v.p*v.psh*v.pr;
      const yr=day*365;
      return {
        main:'<bdi>'+day.toFixed(1)+' kWh/يوم</bdi> · <bdi>'+yr.toFixed(0)+' kWh/سنة</bdi>',
        steps:'1) الإنتاج اليومي = القدرة × ساعات الشمس × PR = '+v.p+' × '+v.psh+' × '+v.pr+' = '+day.toFixed(2)+' kWh\n2) السنوي = '+day.toFixed(2)+' × 365 = '+yr.toFixed(0)+' kWh',
        status: v.pr>0.9?'warn':'ok',
        note:'الطاقة = قدرة الحقل (kWp) × ساعات الشمس الذروية (kWh/m²/يوم عند 1 kW/m²) × نسبة الأداء PR. ساعات الشمس لازم تتاخد من بيانات الموقع الفعلية (مثلاً PVGIS أو بيانات الأرصاد) لأنها بتختلف حسب الموقع والميل والفصل، ومفيش رقم عام. PR الشائع 0.75–0.85 (فقد الحرارة والأتربة والكابلات والانفرتر)؛ أعلى من 0.9 غير واقعي فالحاسبة بتحذّر. تقدير أولي، مش دراسة جدوى.'
      };
    }
  },
mixedAirTemp:{
    name:'حرارة خلط الهواء (خارجي + راجع)',
    fields:[
      {k:'qo', label:'هواء خارجي', unit:'m³/h', def:2000, min:0},
      {k:'qr', label:'هواء راجع', unit:'m³/h', def:6000, min:0},
      {k:'to', label:'حرارة الهواء الخارجي', unit:'°C', def:40, allowNeg:true},
      {k:'tr', label:'حرارة الهواء الراجع', unit:'°C', def:24, allowNeg:true},
    ],
    run(v){
      const q=v.qo+v.qr;
      const tm=q>0?(v.qo*v.to+v.qr*v.tr)/q:0;
      const frac=q>0?v.qo/q*100:0;
      return {
        main:'حرارة الخليط <bdi>'+tm.toFixed(1)+'°C</bdi> · نسبة الخارجي <bdi>'+frac.toFixed(0)+'%</bdi>',
        steps:'1) إجمالي التدفق = '+v.qo+' + '+v.qr+' = '+q+' m³/h\n2) الحرارة = (Qo×To + Qr×Tr) ÷ Q = ('+v.qo+'×'+v.to+' + '+v.qr+'×'+v.tr+') ÷ '+q+' = '+tm.toFixed(2)+'°C\n3) نسبة الهواء الخارجي = '+v.qo+' ÷ '+q+' = '+frac.toFixed(1)+'%',
        status: q<=0?'bad':'ok',
        note:'متوسط مرجّح بالتدفق الحجمي لحرارتين (ميزان طاقة حسّاس بافتراض كثافة وحرارة نوعية ثابتتين). دقيق للحرارة الحسّاسة فقط؛ الرطوبة لازم تتحسب بالإنثالبي من المخطط السيكرومتري. لو التدفقين بعيد عن بعض في الكثافة (ارتفاعات أو حرارات بعيدة) الخطأ يزيد شوية.'
      };
    }
  },
co2Ventilation:{
    name:'الهواء النقي من تركيز CO2 (حالة مستقرة)',
    fields:[
      {k:'n', label:'عدد الأشخاص', unit:'شخص', def:20, min:1},
      {k:'g', label:'إنتاج CO2 للشخص', unit:'L/s', def:0.0052, min:0.001},
      {k:'ci', label:'الحد المسموح داخل الفراغ', unit:'ppm', def:1000, min:400},
      {k:'co', label:'تركيز الهواء الخارجي', unit:'ppm', def:420, min:300},
    ],
    run(v){
      const dc=v.ci-v.co;
      const q=dc>0?v.n*v.g*1e6/dc:Infinity;
      const pp=q/v.n;
      return {
        main:'هواء نقي <bdi>'+(isFinite(q)?q.toFixed(1):'—')+' L/s</bdi> · <bdi>'+(isFinite(q)?(q*3.6).toFixed(0):'—')+' m³/h</bdi> · <bdi>'+(isFinite(pp)?pp.toFixed(1):'—')+' L/s/شخص</bdi>',
        steps:'1) الفرق = '+v.ci+' − '+v.co+' = '+dc+' ppm\n2) Q = N × G × 10⁶ ÷ ΔC = '+v.n+' × '+v.g+' × 10⁶ ÷ '+dc+' = '+(isFinite(q)?q.toFixed(2):'—')+' L/s\n3) للشخص = '+(isFinite(pp)?pp.toFixed(2):'—')+' L/s',
        status: dc<=0?'bad':(pp<2.5?'warn':'ok'),
        note:'معادلة الاتزان المستقر: Q = N·G ÷ (Ci − Co) مع G إنتاج CO2 للشخص (حوالي 0.0052 L/s لنشاط مكتبي خفيف حسب ASHRAE Fundamentals، ويزيد مع النشاط). الحد 1000 ppm مؤشر راحة شائع مش حد صحي في الكود. لو الحد الداخلي أقل من أو يساوي الخارجي الحاسبة بترفض. المعدل الفعلي المطلوب بيتحدد من ASHRAE 62.1 بمعدل لكل شخص ولكل م²، والحساب ده فحص مكمّل بس. تحذير لو أقل من 2.5 L/s للشخص.'
      };
    }
  },
hotWaterRecirc:{
    name:'تدفق إعادة دوران المياه الساخنة',
    fields:[
      {k:'loss', label:'فقد الحرارة من الشبكة', unit:'W', def:1500, min:1},
      {k:'dt', label:'هبوط الحرارة المسموح', unit:'K', def:5, min:0.5},
    ],
    run(v){
      const kgs=v.loss/(4186*v.dt);
      const lh=kgs*3600;
      return {
        main:'تدفق <bdi>'+lh.toFixed(0)+' L/h</bdi> · <bdi>'+(kgs).toFixed(3)+' L/s</bdi>',
        steps:'1) m = الفقد ÷ (cp × ΔT) = '+v.loss+' ÷ (4186 × '+v.dt+') = '+kgs.toFixed(4)+' kg/s\n2) = '+lh.toFixed(1)+' L/h (1 L ≈ 1 kg)',
        status: v.dt>8?'warn':'ok',
        note:'تدفق الدوران = فقد الحرارة ÷ (الحرارة النوعية 4186 J/kg·K × هبوط الحرارة المسموح). هبوط 5 كلفن شائع في التصميم (المياه ترجع للسخان أبرد بـ 5 كلفن). فقد الحرارة لازم يتحسب من طول المواسير وسمك العزل. فوق 8 كلفن الماء بيوصل بارد للمستهلك آخر الشبكة. احتفظ بحرارة التخزين 55–60°C على الأقل (الليجيونيلا).'
      };
    }
  },
lmtdExchanger:{
    name:'مبادل حراري (LMTD)',
    fields:[
      {k:'q', label:'الحمل الحراري', unit:'kW', def:100, min:0.1},
      {k:'u', label:'معامل انتقال الحرارة U', unit:'W/m²·K', def:1500, min:1},
      {k:'th1', label:'ساخن - دخول', unit:'°C', def:80, allowNeg:true},
      {k:'th2', label:'ساخن - خروج', unit:'°C', def:60, allowNeg:true},
      {k:'tc1', label:'بارد - دخول', unit:'°C', def:40, allowNeg:true},
      {k:'tc2', label:'بارد - خروج', unit:'°C', def:60, allowNeg:true},
    ],
    run(v){
      // counter-flow
      const d1=v.th1-v.tc2, d2=v.th2-v.tc1;
      if(d1<=0||d2<=0) return {main:'الفروق الحرارية غير صالحة (تقاطع حراري)', steps:'ΔT1 = '+d1+' · ΔT2 = '+d2+' (لازم الاتنين أكبر من صفر)', status:'bad', note:'في التيار المعاكس لازم خروج البارد يكون أقل من دخول الساخن وخروج الساخن أعلى من دخول البارد، وإلا المبادل مستحيل بالمعطيات دي.'};
      const lm=(d1===d2)?d1:(d1-d2)/Math.log(d1/d2);
      const A=v.q*1000/(v.u*lm);
      return {
        main:'LMTD <bdi>'+lm.toFixed(2)+' K</bdi> · مساحة <bdi>'+A.toFixed(2)+' m²</bdi>',
        steps:'1) ΔT1 = '+v.th1+' − '+v.tc2+' = '+d1.toFixed(1)+' K\n2) ΔT2 = '+v.th2+' − '+v.tc1+' = '+d2.toFixed(1)+' K\n3) LMTD = (ΔT1 − ΔT2) ÷ ln(ΔT1/ΔT2) = '+lm.toFixed(3)+' K\n4) A = Q ÷ (U × LMTD) = '+(v.q*1000)+' ÷ ('+v.u+' × '+lm.toFixed(3)+') = '+A.toFixed(3)+' m²',
        status: Math.min(d1,d2)<3?'warn':'ok',
        note:'Q = U·A·LMTD لمبادل بتيار معاكس (counter-flow). U من كتالوج المبادل أو من مراجع الـ heat transfer للسائلين المستخدمين، وتشمل التراكمات (fouling). لو أقل فرق حرارة طرفي أقل من 3 كلفن المساحة بتكبر بشدة ومبادل لوحي مش اقتصادي (الحاسبة بتحذّر). المبادل متعدد الممرات أو متقاطع بيحتاج معامل تصحيح F.'
      };
    }
  },
dbSum:{
    name:'جمع مستويات الصوت (dB)',
    fields:[
      {k:'l1', label:'المصدر 1', unit:'dB', def:60, min:0},
      {k:'l2', label:'المصدر 2', unit:'dB', def:60, min:0},
      {k:'l3', label:'المصدر 3', unit:'dB', def:60, min:1},
    ],
    run(v){
      const arr=[v.l1,v.l2,v.l3];
      const sum=arr.reduce((a,l)=>a+Math.pow(10,l/10),0);
      const L=10*Math.log10(sum);
      return {
        main:'المجموع <bdi>'+L.toFixed(1)+' dB</bdi>',
        steps:'1) L = 10 × log10( Σ 10^(Li/10) )\n2) = 10 × log10( '+arr.map(l=>'10^('+l+'/10)').join(' + ')+' )\n3) = 10 × log10('+sum.toExponential(3)+') = '+L.toFixed(2)+' dB',
        status:'ok',
        note:'مستويات الصوت بتتجمع لوغاريتميًا مش حسابيًا: مصدرين متساويين = +3 dB، وعشرة متساويين = +10 dB. الحساب لمصادر غير مترابطة (incoherent) وبنفس الوزن (dB أو dBA مش خليط). مفيش حكم على حد مسموح، راجع الكود المحلي لحدود الضوضاء.'
      };
    }
  },
transformerEfficiency:{
    name:'كفاءة المحول عند حمل معين',
    fields:[
      {k:'s', label:'قدرة المحول', unit:'kVA', def:1000, min:1},
      {k:'load', label:'نسبة التحميل', unit:'%', def:75, min:1, max:150},
      {k:'pf', label:'معامل القدرة', unit:'', def:0.9, min:0.1, max:1},
      {k:'pfe', label:'فقد الحديد (بدون حمل)', unit:'kW', def:1.7, min:0},
      {k:'pcu', label:'فقد النحاس عند الحمل الكامل', unit:'kW', def:10, min:0},
    ],
    run(v){
      const k=v.load/100;
      const out=v.s*k*v.pf;
      const loss=v.pfe+k*k*v.pcu;
      const eta=out/(out+loss)*100;
      const kopt=Math.sqrt(v.pfe/v.pcu)*100;
      return {
        main:'كفاءة <bdi>'+eta.toFixed(2)+'%</bdi> · فقد <bdi>'+loss.toFixed(2)+' kW</bdi> · أعلى كفاءة عند <bdi>'+kopt.toFixed(0)+'%</bdi> تحميل',
        steps:'1) القدرة الخارجة = '+v.s+' × '+k.toFixed(2)+' × '+v.pf+' = '+out.toFixed(1)+' kW\n2) الفقد = Pfe + k² × Pcu = '+v.pfe+' + '+(k*k).toFixed(3)+' × '+v.pcu+' = '+loss.toFixed(3)+' kW\n3) الكفاءة = '+out.toFixed(1)+' ÷ ('+out.toFixed(1)+' + '+loss.toFixed(3)+') = '+eta.toFixed(3)+'%\n4) أعلى كفاءة عند k = √(Pfe ÷ Pcu) = '+kopt.toFixed(1)+'%',
        status: v.load>100?'warn':'ok',
        note:'الكفاءة = القدرة الخارجة ÷ (الخارجة + فقد الحديد + k² × فقد النحاس) حيث k نسبة التحميل (IEC 60076-1). فقد الحديد وفقد النحاس لازم من ورقة بيانات المحول (اختبار الدائرة المفتوحة والمقصورة). أعلى كفاءة بتبقى لما فقد النحاس = فقد الحديد. تحميل فوق 100% الحاسبة بتحذّر لأن ده فوق التقنين.'
      };
    }
  },
airReceiverSize:{
    name:'حجم خزان الهواء المضغوط',
    fields:[
      {k:'q', label:'استهلاك الهواء (حر)', unit:'m³/min', def:2, min:0.01},
      {k:'t', label:'زمن التغطية المطلوب', unit:'s', def:30, min:1},
      {k:'p1', label:'ضغط الخزان الأعلى', unit:'bar(g)', def:8, min:0.5},
      {k:'p2', label:'أقل ضغط مقبول', unit:'bar(g)', def:6, min:0.1},
    ],
    run(v){
      const dp=v.p1-v.p2;
      if(dp<=0) return {main:'ضغط الخزان لازم يكون أعلى من أقل ضغط مقبول', steps:'p1 − p2 = '+dp.toFixed(2)+' bar', status:'bad', note:'فرق الضغط لازم يكون موجب.'};
      const vol=v.q/60*v.t*1.013/dp;
      return {
        main:'حجم الخزان <bdi>'+(vol*1000).toFixed(0)+' L</bdi> · <bdi>'+vol.toFixed(2)+' m³</bdi>',
        steps:'1) فرق الضغط = '+v.p1+' − '+v.p2+' = '+dp.toFixed(2)+' bar\n2) الاستهلاك = '+v.q+' ÷ 60 = '+(v.q/60).toFixed(4)+' m³/s\n3) V = Q × t × p0 ÷ Δp = '+(v.q/60).toFixed(4)+' × '+v.t+' × 1.013 ÷ '+dp.toFixed(2)+' = '+vol.toFixed(3)+' m³',
        status: vol>10?'warn':'ok',
        note:'الخزان بيغطي طلب الهواء أثناء زمن معين من غير دخول الضاغط: V = Q × t × p0 ÷ (p1 − p2)، مع p0 الضغط الجوي (1.013 bar) والـ Q هواء حر (FAD). الحساب بافتراض درجة حرارة ثابتة (isothermal) ومن غير تعويض الضاغط أثناء الفترة. الخزان لازم يتحقق من اشتراطات وعاء الضغط (ASME / PED) والمصنّع. فوق 10 m³ الحاسبة بتحذّر لأنه حجم غير معتاد.'
      };
    }
  },
};