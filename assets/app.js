/* Load modular course pages before initializing the learning app. */
(() => {
  const pages = window.CONTENT || [];
  const main = document.getElementById('main');
  const tabs = document.getElementById('tabs');
  if (!main || !tabs || !pages.length) return;

  const slug = (value) => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    .slice(0, 48) || 'bagian';

  main.innerHTML = pages.map(page =>
    `<section class="view" id="v-${page.id}">${page.html}</section>`
  ).join('');

  pages.forEach(page => {
    const view = document.getElementById(`v-${page.id}`);
    if (!view) return;
    let counter = 0;
    view.querySelectorAll('h1,h2,h3,h4').forEach(heading => {
      if (!heading.id) {
        heading.id = `${page.id}-${slug(heading.textContent)}-${counter++}`;
      }
    });
  });

  tabs.innerHTML = pages.filter(page => !page.hidden).map(page =>
    `<a href="#${page.id}" data-id="${page.id}" style="--c:${page.color || '#0d5c3f'}">${page.label}</a>`
  ).join('');
})();


{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- routing, sidebar, and global search ---------- */
const pages = window.CONTENT || [];
const views=$$('.view').map(v=>v.id.slice(2));
const pageById = Object.fromEntries(pages.map(p=>[p.id,p]));
const owner={};
for(const v of $$('.view'))for(const el of v.querySelectorAll('[id]'))owner[el.id]=v.id.slice(2);

function buildSide(viewId){
  const view=$('#v-'+viewId), side=$('#side');
  if(!view||!side)return;
  const hs=[...view.querySelectorAll('h2[id],h3[id]')];
  if(!hs.length){side.innerHTML='<div class="side-title">Daftar isi</div><p class="note">Tidak ada subbagian pada halaman ini.</p>';return}
  side.innerHTML='<div class="side-title">Daftar isi</div>'+hs.map(h=>{
    const sub=h.tagName.toLowerCase()==='h3'?' sub':'';
    return `<a class="${sub.trim()}" href="#${esc(h.id)}">${esc(h.textContent.trim())}</a>`;
  }).join('');
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||'beranda';
  const view=views.includes(h)?h:(owner[h]||'beranda');
  for(const v of $$('.view'))v.classList.toggle('on',v.id==='v-'+view);
  for(const a of $$('#tabs a'))a.classList.toggle('on',a.dataset.id===view||(view==='esai-jawaban'&&a.dataset.id==='esai'));
  const current=pageById[view];
  document.title=(current?.title||current?.label||'Ilmu Lingkungan SIL2221')+' · Ilmu Lingkungan';
  buildSide(view);
  if(views.includes(h)||!location.hash)window.scrollTo(0,0);
  else{const el=document.getElementById(h);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),40)}
  const on=$('#tabs a.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
}
addEventListener('hashchange',route);
route();

/* Global search indexes headings and their containing topic blocks. */
const searchIndex=[];
pages.forEach(page=>{
  const view=$('#v-'+page.id);
  if(!view)return;
  const headings=[...view.querySelectorAll('h1[id],h2[id],h3[id],h4[id]')];
  headings.forEach(h=>{
    const block=h.closest('article,.card,.meet,.essay,.calc')||h.parentElement||view;
    const txt=(block.innerText||block.textContent||'').replace(/\s+/g,' ').trim();
    searchIndex.push({id:h.id,title:h.textContent.trim(),page:page.label,text:txt.toLowerCase(),snippet:txt.slice(0,145)});
  });
});
const sr=$('#srch'),srbox=$('#srchres');
if(sr&&srbox){
  sr.addEventListener('input',()=>{
    const q=sr.value.trim().toLowerCase();
    if(q.length<2){srbox.style.display='none';srbox.innerHTML='';return}
    const hits=searchIndex.filter(x=>(x.title+' '+x.text).toLowerCase().includes(q)).slice(0,14);
    srbox.innerHTML=hits.length?hits.map(x=>`<a href="#${esc(x.id)}"><b>${esc(x.title)}</b><small>${esc(x.page)} · ${esc(x.snippet)}</small></a>`).join(''):'<p class="note" style="padding:10px">Tidak ditemukan. Coba kata kunci yang lebih umum.</p>';
    srbox.style.display='block';
  });
  sr.addEventListener('keydown',e=>{if(e.key==='Escape'){srbox.style.display='none';sr.blur()}});
  srbox.addEventListener('click',e=>{if(e.target.closest('a'))srbox.style.display='none'});
  document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))srbox.style.display='none'});
}

/* Sidebar follows the section currently being read. */
addEventListener('scroll',()=>{
  const active=$('.view.on');if(!active)return;
  const hs=[...active.querySelectorAll('h2[id],h3[id]')];let current=null;
  for(const h of hs)if(h.getBoundingClientRect().top<155)current=h.id;
  $$('#side a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+current));
},{passive:true});

/* ---------- progress ---------- */
const topics=[['p1','P1 Ruang lingkup'],['p2','P2 Adaptasi & produktivitas'],['p3','P3 Stabilitas & biodiversitas'],['p4','P4 Isu energi'],['p5','P5 Manusia & populasi'],['p6','P6 Hutan & satwa liar'],['p7','P7 Biomanajemen & ekolabel'],['p8','P8 Limbah ★'],['p9','P9 Bioremediasi ★'],['p10','P10 Rehabilitasi lahan ★'],['p11','P11 Tambang & tanah ★'],['p12','P12 Biomassa ★'],['p13','P13 Mitigasi iklim ★'],['p14','P14 Mitigation justice ★'],['pr-uts','Praktikum UTS'],['pr-uas','Praktikum UAS ★'],['lat-hit','Latihan hitungan'],['regulasi','Regulasi & biodiversitas'],['kasus-pencemaran','Kasus pencemaran']];
const done=store.get('il-done',{});
$('#progress').innerHTML=topics.map(([id,t])=>`<label class="card tick"><input type="checkbox" data-id="${id}" ${done[id]?'checked':''}> <a href="#${id}">${esc(t)}</a></label>`).join('');
function prog(){const n=topics.filter(t=>done[t[0]]).length;$('#progbar').style.width=(n/topics.length*100)+'%';$('#progtxt').textContent=`${n} dari ${topics.length} bagian dikuasai`}
$('#progress').addEventListener('change',e=>{const c=e.target;if(c.dataset.id){done[c.dataset.id]=c.checked;store.set('il-done',done);prog()}});prog();

/* ---------- bars ---------- */
const npp=[['Alga & terumbu karang',2500],['Hutan hujan tropis',2200],['Estuari',1500],['Hutan gugur iklim sedang',1200],['Savana',900],['Hutan boreal (taiga)',800],['Lahan budidaya',650],['Padang rumput iklim sedang',600],['Tundra',140],['Laut terbuka',125],['Gurun & semak gurun',90]];
$('#nppbars').innerHTML=npp.map(([n,v])=>`<div class="row"><span>${n}</span><div class="bar" style="width:${v/25}%"></div><span class="val">${v}</span></div>`).join('');
const ndc=[['Baseline 2019',1145],['CPOS 2030',1780],['CPOS 2035',1787],['LCCP_H 2030',1491],['LCCP_H 2035',1488],['LCCP_L 2030',1345],['LCCP_L 2035',1257]];
$('#ndcbars').innerHTML='<p class="note">Emisi (juta ton CO₂e), dari slide SNDC</p>'+ndc.map(([n,v])=>`<div class="row"><span>${n}</span><div class="bar" style="width:${v/18}%;${n.startsWith('Base')?'background:#7b8794':n.startsWith('CPOS')?'background:#e5483b':n.includes('_H')?'background:#ffb81c':''}"></div><span class="val">${v.toLocaleString('id-ID')}</span></div>`).join('');

/* ---------- calculators ---------- */
const num=id=>parseFloat(String($('#'+id).value).replace(',','.'));
const f=(x,d=3)=>Number.isFinite(x)?x.toLocaleString('id-ID',{maximumFractionDigits:d}):'—';
const calc={
bottle(){const I=num('bI'),L=num('bL'),D=num('bD'),T=num('bT'),PQ=num('bPQ');const R=I-D,N=L-I,G=L-D;
 return `Respirasi R = I − D = ${f(R)} mg O₂/L  (${f(R/T)} per jam)\nNPP = L − I = ${f(N)} mg O₂/L  (${f(N/T)} per jam)\nGPP = L − D = ${f(G)} mg O₂/L  (${f(G/T)} per jam)\nCek: NPP + R = ${f(N+R)}\nGPP karbon = ${f(G*1000*0.375/PQ,1)} mg C/m³ per ${f(T)} jam = ${f(G*1000*0.375/PQ/T,1)} mg C/m³/jam\nNPP karbon = ${f(N*1000*0.375/PQ/T,1)} mg C/m³/jam\nRespirasi karbon (RQ=1) = ${f(R*1000*0.375/T,1)} mg C/m³/jam`},
shannon(){const a=$('#shIn').value.split(/[;,\s]+/).map(Number).filter(x=>x>0);if(!a.length)return 'Masukkan angka positif.';const N=a.reduce((s,x)=>s+x,0),S=a.length;let H=0,D=0,rows=[];
 a.forEach((n,i)=>{const p=n/N,t=p*Math.log(p);H-=t;D+=p*p;rows.push(`sp${i+1}: n=${n}, p=${f(p,4)}, ln p=${f(Math.log(p),4)}, p·ln p=${f(t,4)}`)});
 const E=S>1?H/Math.log(S):1;const kat=H<1?'rendah':H<=3?'sedang':'tinggi';
 return rows.join('\n')+`\n\nN = ${N}, S = ${S}\nH′ = ${f(H,4)} (kategori ${kat})\nH′maks = ln S = ${f(Math.log(S),4)}\nKemerataan E = ${f(E,3)}\nSimpson D = Σp² = ${f(D,4)} → 1 − D = ${f(1-D,4)}\nMargalef = (S−1)/ln N = ${f(N>1?(S-1)/Math.log(N):0,3)}`},
pyramid(){const E=num('pyE'),p=num('pyP')/100,n=Math.min(10,Math.max(1,Math.round(num('pyN'))));let s=`Produsen: ${f(E,2)}`,e=E;for(let i=1;i<=n;i++){e*=p;s+=`\nKonsumen ${['I','II','III','IV','V','VI','VII','VIII','IX','X'][i-1]}: ${f(e,3)}  (hilang ${f(e/p-e,2)})`}return s+`\n\nFraksi energi produsen yang sampai ke puncak: ${f(Math.pow(p,n)*100,5)}%`},
chain(){const E=num('chE'),ps=$('#chP').value.split(/[;,\s]+/).map(Number).filter(x=>x>0);let e=E,s=`Awal: ${f(E)}`;ps.forEach((p,i)=>{const o=e*p/100;s+=`\nTahap ${i+1} (${p}%): ${f(e)} → ${f(o)}  (hilang ${f(e-o)})`;e=o});return s+`\n\nEfisiensi total = ${f(e/E*100,3)}%`},
bod(){const a=num('bo0'),b=num('bo5'),v=num('bov'),B=num('bob'),c=num('boc');const P=v/B,BOD=(a-b)/P;let s=`P = ${f(v)}/${f(B)} = ${f(P,4)}\nBOD₅ = (${f(a)} − ${f(b)}) / ${f(P,4)} = ${f(BOD,1)} mg/L`;if(a-b<2)s+='\n⚠ Deplesi < 2 mg/L: pengenceran terlalu besar.';if(b<1)s+='\n⚠ DO akhir < 1 mg/L: pengenceran kurang.';if(c>0){const r=BOD/c;s+=`\nBOD/COD = ${f(r,2)} → ${r>0.5?'mudah diolah biologis':r>=0.3?'cukup biodegradable':'sulit biodegradasi, perlu pretreatment'}`}return s},
load(){const i=num('ldi'),o=num('ldo'),q=num('ldq');return `Beban masuk = ${f(i)} × ${f(q)} / 1000 = ${f(i*q/1000,2)} kg/hari\nBeban keluar = ${f(o*q/1000,2)} kg/hari\nTersisihkan = ${f((i-o)*q/1000,2)} kg/hari\nEfisiensi = (${f(i)} − ${f(o)})/${f(i)} × 100 = ${f((i-o)/i*100,2)}%`},
waste(){const P=num('swP'),g=num('swG'),d=num('swD'),c=num('swC')/100;const day=P*g/1000,yr=day*365,toL=yr*(1-c);return `Timbulan = ${f(P,0)} × ${f(g)} = ${f(day,2)} t/hari = ${f(yr,0)} t/tahun\nDikompos (${f(c*100)}%): ${f(yr*c,0)} t/tahun\nKe landfill: ${f(toL,0)} t/tahun\nVolume landfill (cover 20%) = ${f(toL,0)}/${f(d)} × 1,2 = ${f(toL/d*1.2,0)} m³/tahun\nJika diinsinerasi semua: abu ${f(yr*0.25,0)} t/tahun (−75% berat), volume tinggal 10%`},
amend(){const A=num('amA'),H=num('amH'),B=num('amB'),p=num('amP')/100;const m=A*H*B;return `Massa tanah = ${f(A)} × ${f(H)} × ${f(B)} = ${f(m,0)} kg (${f(m/1000,1)} t)\nDosis ${f(p*100)}% = ${f(m*p,0)} kg (${f(m*p/1000,2)} t)\nPer m² = ${f(m*p/A,2)} kg/m²`},
biomass(){const g=num('etG'),e=num('etE')/100,M=num('bmM'),C=num('bmC'),n=num('bmN')/100;const et=g*0.51*e,MJ=M*C*n;return `Etanol = ${f(g)} × 0,51 × ${f(e,2)} = ${f(et,1)} kg = ${f(et/0.789,0)} L (ρ 0,789)\nCO₂ fermentasi = ${f(g*0.489*e,1)} kg\n\nEnergi listrik = ${f(M)} × ${f(C)} × ${f(n,2)} = ${f(MJ,0)} MJ = ${f(MJ/3.6,0)} kWh`},
emis(){const c=num('emC'),m=num('emM'),n=num('emN'),b=num('emB'),t=num('emT');const e=c+m*28+n*265;return `CO₂e = ${f(c)} + ${f(m)}×28 + ${f(n)}×265 = ${f(e,0)} t CO₂e (GWP AR5)\n\nPerubahan target vs baseline = (${f(t)} − ${f(b)})/${f(b)} × 100 = ${f((t-b)/b*100,2)}%`}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-calc]');if(b){$('#o-'+b.dataset.calc).textContent=calc[b.dataset.calc]()}});
for(const k in calc){const o=$('#o-'+k);if(o)o.textContent=calc[k]()}

/* ---------- quiz ---------- */
const Q=[
['uts','Ilmu lingkungan mempelajari hubungan antara…',['Jasad hidup (termasuk manusia) dengan lingkungannya','Manusia dengan teknologi','Hewan dengan tumbuhan saja','Iklim dengan cuaca'],0,'Definisi slide P1.'],
['uts','Konferensi Stockholm diselenggarakan pada…',['5–16 Juni 1972','12 Desember 2015','1992 di Rio','1968 di New York'],0,'UN Conference on the Human Environment, 5–16 Juni 1972, 113 negara.'],
['uts','Hasil KTT Bumi Rio 1992 BUKAN…',['Paris Agreement','Agenda 21','Konvensi Keanekaragaman Hayati','27 prinsip Deklarasi Rio'],0,'Paris Agreement diadopsi 2015 di COP21.'],
['uts','Sifat POPs yang membuatnya terakumulasi di rantai makanan adalah…',['Lipofilik dan tahan metabolisme','Hidrofilik dan mudah terurai','Ringan dan mudah menguap saja','Bersifat basa'],0,'Lipofilik + resistan metabolisme → bioakumulasi (Kelly et al. 2007).'],
['uts','NPP = …',['GPP − Ra','GPP − R_T','GPP + Ra','NEP − Rh'],0,'Ra = respirasi autotrof.'],
['uts','NEP dihitung dengan…',['GPP − respirasi total semua organisme','GPP − respirasi produsen','NPP + respirasi heterotrof','Biomassa ÷ waktu'],0,'NEP = GPP − R_T.'],
['uts','Efisiensi produksi burung dan mamalia sekitar…',['1–3%','10%','40%','90%'],0,'Endoterm boros energi untuk suhu tubuh.'],
['uts','Pada piramida slide, energi di konsumen tersier adalah…',['10 kkal','100 kkal','1.000 kkal','10.000 kkal'],0,'1.000.000 cahaya → 10.000 → 1.000 → 100 → 10.'],
['uts','Pengendali utama produksi primer di ekosistem akuatik adalah…',['Cahaya dan nutrien','Suhu dan kelembapan','Angin dan tanah','Herbivora'],0,'Terestrial: suhu & kelembapan.'],
['uts','Penambahan nutrien mana yang memicu pertumbuhan fitoplankton pada eksperimen di slide?',['Amonium','Fosfat','Silikat','Kalium'],0,'Fosfat tidak berpengaruh → N pembatas.'],
['uts','Kupu Viceroy meniru Monarch. Ini contoh…',['Mimikri','Kamuflase','Hibernasi','Migrasi'],0,'Adaptasi struktural: mimikri.'],
['uts','Hibernasi termasuk adaptasi…',['Perilaku','Struktural','Genetik buatan','Fisiologis tumbuhan'],0,'Slide: behavioural.'],
['uts','Menurut hipotesis gangguan menengah, keanekaragaman tertinggi terjadi pada gangguan…',['Sedang','Sangat rendah','Sangat tinggi','Tidak ada'],0,'Kurva punuk.'],
['uts','Suksesi setelah letusan Krakatau termasuk…',['Primer','Sekunder','Klimaks','Inhibisi'],0,'Dimulai tanpa tanah.'],
['uts','Model suksesi yang menyatakan juvenil spesies klimaks hadir sejak awal adalah…',['Toleransi','Fasilitasi','Inhibisi','Non-ekuilibrium'],0,'Tolerance model.'],
['uts','Pada Glacier Bay, nitrogen tanah naik cepat pada tahap…',['Alder','Spruce','Lumut','Rumput'],0,'Alder bersimbiosis pengikat N.'],
['uts','Indeks Shannon untuk 4 spesies dengan proporsi sama (25%) adalah…',['1,39','0,71','4,00','0,25'],0,'−4(0,25 ln 0,25) = 1,386.'],
['uts','Indeks Shannon bakteri tanah paling tinggi pada pH…',['7 (netral)','< 5','9','3'],0,'Slide P3.'],
['uts','Park Grass Experiment: plot dipupuk turun dari 49 menjadi … spesies.',['3','10','25','40'],0,'Sejak 1856, Rothamsted.'],
['uts','Hukum II termodinamika menyatakan…',['Setiap transformasi energi meningkatkan entropi','Energi dapat diciptakan','Energi berdaur sempurna','Materi tidak berdaur'],0,'Hukum I: kekekalan energi.'],
['uts','Efisiensi total lampu pijar dari 100 unit energi kimia adalah…',['1,2%','30%','24%','12%'],0,'0,30 × 0,80 × 0,05.'],
['uts','Organisme yang memakai CO₂ dan H₂S sebagai sumber energi disebut…',['Kemoautotrof','Fotoautotrof','Heterotrof','Saprofit'],0,'Chemosynthetic autotroph.'],
['uts','Hutan yang berfungsi pengatur tata air, pencegah banjir, dan erosi adalah…',['Hutan lindung','Hutan produksi','Taman buru','Hutan produksi konversi'],0,'Fungsi hidrologis.'],
['uts','Hutan produksi yang hanya boleh ditebang pilih adalah…',['HPT','HP','HPK','Tahura'],0,'Hutan Produksi Terbatas.'],
['uts','Areal Preservasi diperkenalkan oleh…',['UU 32/2024','UU 41/1999','UU 32/2009','Keppres 32/1990'],0,'Perubahan UU 5/1990.'],
['uts','Kawasan pelestarian alam untuk penelitian, ilmu pengetahuan, pendidikan adalah…',['Taman Hutan Raya','Taman Buru','Cagar Alam','Hutan produksi'],0,'Tahura.'],
['uts','Ekolabel palsu yang menyesatkan konsumen disebut…',['Greenwashing','Fair trade','Certification mark','SCP'],0,'Slide P7.'],
['uts','Jumlah ekolabel menurut slide adalah…',['457 di 199 negara','27 di 113 negara','100 di 50 negara','61 di 25 negara'],0,'Mencakup 25 sektor.'],
['uts','IUCN Green Status adalah…',['Ukuran tingkat pemulihan spesies','Daftar spesies yang sudah pulih','Daftar spesies punah','Sertifikat hutan'],0,'Slide: NOT a list of recovered species.'],
['uas','Pengelolaan limbah padat dengan lapisan impermeabel clay dan penimbunan berlapis disebut…',['Landfill','Insinerasi','Pengomposan','Reduksi sumber'],0,'Slide P8.'],
['uas','Insinerator mengurangi volume sampah sebesar…',['90%','75%','50%','25%'],0,'Bobot −75%.'],
['uas','Insinerator mulai digunakan luas sejak tahun…',['1940','1972','1990','1880'],0,'Amerika Utara & Eropa Barat.'],
['uas','Prinsip utama reduksi sumber adalah…',['Re-use','Pembakaran','Penimbunan','Ekspor'],0,'Slide P8.'],
['uas','Yang BUKAN faktor penentu kualitas/kuantitas lindi…',['Warna truk sampah','Curah hujan','Umur timbunan','Komposisi sampah'],0,'Faktor: hujan, komposisi, umur, pola operasional.'],
['uas','Beban pencemar dihitung dari…',['Konsentrasi × debit','Konsentrasi ÷ debit','Debit − konsentrasi','BOD + COD'],0,'Rumus slide.'],
['uas','Unit IPAL yang berfungsi menghomogenkan debit dan konsentrasi adalah…',['Ekualisasi','Grit','Disinfeksi','Klarifier'],0,'Unit ke-2.'],
['uas','Kunci teknis limbah industri menurut slide, KECUALI…',['Pengenceran dengan air sungai','Pemisahan aliran','Substitusi bahan','Pretreatment spesifik'],0,'Pengenceran bukan solusi.'],
['uas','Air asam tambang terbentuk karena…',['Oksidasi mineral sulfida','Reduksi karbonat','Fotosintesis alga','Pengendapan kapur'],0,'pH rendah memobilisasi logam.'],
['uas','Netralisasi air asam tambang umumnya memakai…',['Kapur','Garam dapur','Gula','Pestisida'],0,'Slide P8.'],
['uas','Grease trap paling tepat untuk…',['Dapur usaha kuliner','Air asam tambang','Limbah radioaktif','Gas metana'],0,'Lemak menyumbat pipa.'],
['uas','Persentase pestisida yang mengendap di tanah sebagai residu menurut slide…',['±70%','±10%','±30%','±95%'],0,'Soil sink.'],
['uas','Bioventing termasuk teknik…',['In situ','Ex situ fase slurry','Ex situ fase padat','Insinerasi'],0,'Zona tak jenuh.'],
['uas','Land farming, biopile, dan pengomposan termasuk…',['Ex situ fase padat','In situ engineered','Ex situ fase slurry','Fitoremediasi'],0,'Solid phase.'],
['uas','Bioaugmentasi berarti…',['Menambahkan mikroba spesialis','Menambah nutrien untuk mikroba asli','Membakar tanah','Menggali tanah saja'],0,'Biostimulasi = nutrien.'],
['uas','Efisiensi penyisihan DDT oleh B. thuringiensis & Flavobacterium dalam 8 minggu…',['94,3%','62%','86,8%','48,8%'],0,'99,46 → 5,67 mg/kg.'],
['uas','Sequencing batch reactor menyisihkan karbofuran sebesar…',['88–97%','10–20%','40–50%','100%'],0,'Optimasi pH, suhu, aerasi.'],
['uas','Pengikatan ion logam di luar dinding sel oleh EPS disebut…',['Biosorpsi','Bioakumulasi','Biomineralisasi','Fitovolatilisasi'],0,'Pasif, eksternal.'],
['uas','Proses yang mengubah logam terlarut menjadi mineral padat tak larut adalah…',['Biomineralisasi','Biosorpsi','Bioventing','Rizofiltrasi'],0,'Contoh MICP.'],
['uas','Bakteri yang dijuluki "pemburu hidrokarbon" adalah…',['Pseudomonas','Bacillus','Arthrobacter','Rhizobium'],0,'Juga PAH & logam.'],
['uas','Rhodococcus dan Mycobacterium khusus mendegradasi…',['PCB dan organik bandel','Nitrogen','Gula','Plastik saja'],0,'Stubborn organics taskforce.'],
['uas','Alga halotoleran untuk air limbah salinitas tinggi adalah…',['Dunaliella','Chlorella','Scenedesmus','Oocystis'],0,'Hypersaline.'],
['uas','Fikoremediasi menyisihkan nutrien air limbah sebesar…',['70–90%','5–10%','30–40%','99,9%'],0,'Slide P9.'],
['uas','Enzim fungi pelapuk putih yang mendegradasi lignin, KECUALI…',['Amilase','Lakase','Lignin peroksidase','Mangan peroksidase'],0,'Plus sitokrom P450.'],
['uas','Pleurotus ostreatus (jamur tiram) termasuk kelompok…',['Jamur pelapuk putih','Mikoriza','Kapang Ascomycetes','Bakteri'],0,'Basidiomycetes.'],
['uas','Fitoremediasi dengan akar mengunci kontaminan di tempat disebut…',['Fitostabilisasi','Fitoekstraksi','Fitovolatilisasi','Fitodegradasi'],0,'Sorpsi, presipitasi, reduksi valensi.'],
['uas','Fitoremediasi yang memindahkan polutan ke biomassa yang dipanen…',['Fitoekstraksi','Rizofiltrasi','Fitostabilisasi','Fitovolatilisasi'],0,'Harus dipanen.'],
['uas','Di constructed wetland pilot, WT sludge menyisihkan As total sebesar…',['97%','2%','50%','80%'],0,'Tanaman hanya ±2%.'],
['uas','Akar tanaman di CW menurunkan pH efluen hingga…',['1,3 unit','5 unit','0,1 unit','3 unit'],0,'Membuka kapasitas adsorpsi.'],
['uas','Wetland aliran bawah permukaan dibanding aliran permukaan…',['Filtrasi lebih intens di zona akar/substrat','Butuh lahan lebih luas','Lebih murah dan sederhana','Tidak memakai tanaman'],0,'Model 2.'],
['uas','Dalam diagram Bradshaw, jalur yang mengembalikan ekosistem persis seperti asli adalah…',['Restorasi','Rehabilitasi','Reklamasi','Mitigasi'],0,'Hijau.'],
['uas','Agroforestri di DAS kritis contoh dari…',['Rehabilitasi','Restorasi','Reklamasi','Suksesi alami'],0,'Field Report B.'],
['uas','Tambang Berau menjadi lapangan golf 55 ha dan danau 28 ha. Ini…',['Reklamasi/substitusi','Restorasi','Rehabilitasi','Konservasi'],0,'Field Report C.'],
['uas','Kriteria keberhasilan restorasi: tumbuhan endemik lebih dari…',['80%','75%','30%','50%'],0,'Rehabilitasi >75% tahun ke-3.'],
['uas','Ketebalan topsoil minimum kriteria reklamasi adalah…',['30 cm','10 cm','1 m','5 cm'],0,'Physical criteria.'],
['uas','Regulasi reklamasi tambang yang mengatur jaminan reklamasi di bank pemerintah…',['Kepmen ESDM 344/2025','PP 26/2020','Permen LHK 23/2021','UU 41/1999'],0,'Lampiran I.'],
['uas','Hambatan lahan kritis karena pH < 4 menyebabkan…',['Kelarutan Al toksik naik','Nitrogen berlebih','Tanah terlalu subur','Logam mengendap'],0,'Hara terkunci.'],
['uas','Fase kedua pemulihan tanah pascatambang adalah…',['Penyesuaian kimia (kapur/dolomit)','Revegetasi','Inokulasi','Penggantian topsoil'],0,'Topsoil → kimia → organik → biologis → revegetasi.'],
['uas','Campuran biochar pada tanah pascanikel menurut slide…',['7,5% bobot + kalsit','50% bobot','0,5% bobot','17% bobot'],0,'Kompos 17% (Konawe).'],
['uas','Riset UHO Kendari: Ni bebas turun dari 776 ppm menjadi…',['234 ppm','100 ppm','500 ppm','5 ppm'],0,'pH 5,76 → 6,57.'],
['uas','Bakteri Pseudomonas vancouverensis mengubah…',['As(III) menjadi As(V)','As(V) menjadi As(III)','Ni menjadi Fe','N₂ menjadi NH₃'],0,'Kurang mobil.'],
['uas','Pada jalur pertanian pascatambang nikel, target pH zona akar…',['6,0–6,5','4,0–4,5','8,0–8,5','3,0'],0,'0–20 cm.'],
['uas','Tanaman fase 2 (non-pangan) jalur pertanian adalah…',['Serai wangi atau vetiver','Padi sawah','Kangkung','Bayam'],0,'Logam tertahan di akar.'],
['uas','Metode tambang dengan ciri backfilling adalah…',['Open cut','Open pit','Quarry','Alluvial'],0,'KPC Sangatta, Bukit Asam.'],
['uas','Grasberg dan Batu Hijau adalah contoh…',['Open pit','Open cut','Quarry','Alluvial'],0,'Spiral benching.'],
['uas','Penambangan timah Bangka Belitung dengan kapal keruk termasuk…',['Alluvial/placer','Open pit','Quarry','Underground'],0,'Hidro-separasi.'],
['uas','Pirolisis berlangsung pada kondisi…',['Anaerob/oksigen sangat sedikit ±500 °C','Oksigen berlebih 50 °C','Dalam air 20 °C','Vakuum 2000 °C'],0,'Produk syngas & char.'],
['uas','Komponen utama syngas adalah…',['CO dan H₂','CH₄ dan N₂','CO₂ dan O₂','H₂S dan NH₃'],0,'Slide P12.'],
['uas','Bioetanol generasi kedua berbahan…',['Lignoselulosa (bagas, TKKS, sekam)','Gula tebu','Mikroalga','Jagung pipil'],0,'G1 gula/pati; G3 alga.'],
['uas','Hasil teoretis etanol dari glukosa adalah…',['0,51 kg/kg','1,0 kg/kg','0,25 kg/kg','0,9 kg/kg'],0,'2×46/180.'],
['uas','Biodiesel diproduksi melalui…',['Transesterifikasi','Fermentasi','Gasifikasi','Torefaksi'],0,'Minyak nabati/lemak.'],
['uas','Menurut FAO, biomassa hutan untuk energi berdiameter…',['≥ 10 cm','≤ 1 cm','≥ 1 m','Semua ukuran'],0,'Slide P12.'],
['uas','Hambatan biomassa karena sulit diangkut dan disimpan adalah…',['Bulk density rendah','Kadar abu','Warna','Nilai pH'],0,'Plus kadar air tinggi, komposisi beragam.'],
['uas','Paris Agreement mulai berlaku pada…',['4 November 2016','12 Desember 2015','Oktober 2025','1 Januari 2020'],0,'Setelah ratifikasi cukup.'],
['uas','Baseline Second NDC Indonesia adalah emisi tahun 2019 sebesar…',['1.145 juta t CO₂e','1.780 juta t CO₂e','472,6 juta t CO₂e','29%'],0,'Target absolut (cap).'],
['uas','Skenario SNDC dengan emisi 2035 terendah adalah…',['LCCP_L (1.257 Mt)','CPOS (1.787 Mt)','LCCP_H (1.488 Mt)','BAU'],0,'Dengan dukungan internasional.'],
['uas','Target Enhanced NDC 2030 adalah…',['31,89% (unconditional) – 43,20% (conditional)','29% – 41%','50% – 60%','10% – 20%'],0,'Dari BAU.'],
['uas','Kebutuhan investasi SNDC menurut slide…',['USD 472,6 miliar','USD 100 miliar','USD 1 triliun','USD 20 miliar'],0,''],
['uas','Aksi IPPU untuk industri semen adalah…',['Meningkatkan semen campuran (turunkan rasio klinker)','Menambah klinker','Membakar sampah terbuka','Impor semen'],0,'Blended cement.'],
['uas','NSCR dipakai untuk menghancurkan…',['N₂O di industri asam nitrat','CO₂ di semen','CH₄ di TPA','SO₂ di PLTU'],0,'Non-selective catalytic reduction.'],
['uas','Proyek POME → biometana menurunkan emisi dari 43.000 t CO₂/th menjadi…',['0 (bersih)','7.600','3.000','43.000'],0,'7.600 biogenik diimbangi fotosintesis.'],
['uas','Tiga prinsip keadilan iklim IPCC adalah…',['Distributif, inklusi/prosedural, rekognisi','Ekonomi, sosial, lingkungan','Mitigasi, adaptasi, pendanaan','Reduce, reuse, recycle'],0,'Fokus artikel: distributif.'],
['uas','Pada pemanasan 3,2 °C, PDB Indonesia dkk. bisa turun hingga…',['35–46%','5–10%','1–2%','80–90%'],0,'Negara kaya 5–10%.'],
['uas','Mitigation injustice adalah ketidakadilan yang disebabkan oleh…',['Strategi untuk menghentikan perubahan iklim','Perubahan iklim itu sendiri','Bencana alam','Perang'],0,'Reich et al. 2025.']
];

Q.push(
 ['reg','Regulasi utama yang mengatur persetujuan lingkungan, mutu air/udara/laut, dan pengelolaan limbah B3 adalah…',['PP 22 Tahun 2021','UU 18 Tahun 2008 saja','PP 23 Tahun 2021 saja','UU 32 Tahun 2024 saja'],0,'PP 22/2021 mengatur persetujuan lingkungan, mutu air, udara, laut, limbah B3/non-B3, pengawasan, dan sanksi.'],
 ['reg','Sebelum menilai rencana kebun di kawasan berhutan, langkah pertama adalah…',['Memastikan status dan fungsi kawasan serta kesesuaian tata ruang','Menghitung target produksi kebun','Memilih jenis pupuk','Membuat merek produk'],0,'Status dan fungsi kawasan menentukan bentuk pemanfaatan yang mungkin diperbolehkan.'],
 ['reg','PP 8 Tahun 2026 mengubah PP 23 Tahun 2021 terutama dengan…',['Menambahkan ketentuan khusus untuk kawasan perdagangan bebas dan pelabuhan bebas Batam','Membolehkan semua hutan menjadi perkebunan','Menghapus kewajiban reklamasi tambang','Mengubah seluruh kawasan konservasi menjadi kawasan industri'],0,'Perubahan ini terbatas pada penyesuaian penyelenggaraan kehutanan di Batam.'],
 ['reg','Kewajiban utama perusahaan tambang setelah kegiatan operasi adalah…',['Melaksanakan reklamasi dan pascatambang sesuai rencana dan kewajiban yang disetujui','Meninggalkan lokasi jika cadangan habis','Menutup semua data pemantauan','Mengalirkan air tambang langsung ke sungai'],0,'Perlindungan lingkungan pertambangan mencakup reklamasi dan pascatambang.'],
 ['reg','Pemanfaatan zona inti kawasan konservasi perairan pada prinsipnya dibatasi untuk…',['Perlindungan habitat dan populasi; pemanfaatan hanya terbatas untuk penelitian','Penangkapan ikan tanpa batas','Pembuangan limbah domestik','Pembangunan pelabuhan komersial bebas syarat'],0,'Zona inti memiliki perlindungan paling ketat; perubahan pemanfaatan harus mengikuti aturan.'],
 ['kasus','Temuan kontribusi lintas wilayah terhadap PM₂.₅ Jakarta menunjukkan bahwa…',['Pengendalian udara perlu dilakukan pada skala airshed lintas daerah','Polusi hanya berasal dari pusat kota','Pemantauan kualitas udara tidak diperlukan','Semua polutan berasal dari satu cerobong'],0,'Studi ITB 2026 memperkirakan sumber wilayah sekitar tetap berkontribusi pada PM₂.₅ Jakarta.'],
 ['kasus','BOD yang tinggi pada air limbah umumnya menunjukkan…',['Kebutuhan oksigen biologis untuk menguraikan bahan organik relatif tinggi','Air pasti bebas patogen','Konsentrasi oksigen terlarut pasti tinggi','Tidak ada bahan organik'],0,'Penguraian bahan organik dapat menghabiskan oksigen terlarut dan menekan biota akuatik.'],
 ['kasus','Mengapa pencemaran merkuri di tanah bekas tambang perlu pemetaan hotspot?',['Sebaran kontaminasi dapat sangat tidak merata sehingga prioritas remediasi perlu berbasis lokasi','Merkuri selalu tersebar seragam','Pemetaan menggantikan seluruh uji laboratorium','Semua tanah tercemar harus dibakar'],0,'Studi tanah bekas tambang 2026 menemukan variasi spasial tinggi dan hotspot lokal.'],
 ['kasus','Fasilitas kesehatan yang belum melaporkan limbah B3 melalui SPEED berarti…',['Data pengelolaannya belum tercatat; belum otomatis membuktikan limbah dibuang ilegal','Pasti membuang semua limbah ke sungai','Tidak menghasilkan limbah','Sudah pasti patuh'],0,'Kesenjangan pelaporan adalah risiko pengawasan, tetapi perlu investigasi untuk membuktikan pelanggaran.'],
 ['kasus','Strategi yang paling kuat untuk mengurangi pencemaran limbah cair adalah…',['Mengurangi pencemar di sumber, mengolah sesuai karakter limbah, dan memantau efluen','Mengencerkan limbah dengan air sungai','Membuang limbah saat malam hari','Mengandalkan satu unit IPAL untuk semua jenis limbah'],0,'Teknologi harus sesuai karakter air limbah, debit, dan baku mutu; pencegahan di sumber tetap utama.']
);

let qs=[],sc=0,an=0;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(){const t=$('#qzTopic').value,n=+$('#qzN').value;qs=shuffle(Q.filter(q=>t==='all'||q[0]===t)).slice(0,n);sc=0;an=0;
 $('#qzL').innerHTML=qs.map((q,i)=>{const o=shuffle(q[2].map((x,k)=>[x,k]));return `<div class="q" data-i="${i}"><b>${i+1}. ${esc(q[1])}</b> <span class="pill ${q[0]==='uas'?'r':'b'}">${q[0].toUpperCase()}</span><div class="opts">${o.map(([x,k])=>`<button data-k="${k}">${esc(x)}</button>`).join('')}</div><div class="why">${q[4]?'Pembahasan: '+esc(q[4]):''}</div></div>`}).join('');upd()}
function upd(){$('#qzS').textContent=`Skor: ${sc}/${an} dari ${qs.length}`}
$('#qzL').addEventListener('click',e=>{const b=e.target.closest('.opts button');if(!b)return;const box=b.closest('.q');if(box.classList.contains('done'))return;const q=qs[+box.dataset.i];box.classList.add('done');an++;
 for(const x of box.querySelectorAll('.opts button')){if(+x.dataset.k===q[3])x.classList.add('ok')}
 if(+b.dataset.k===q[3])sc++;else b.classList.add('no');upd()});
$('#qzGo').addEventListener('click',quiz);quiz();

/* ---------- flashcards ---------- */
const FC=[
['uts','Definisi ilmu lingkungan','Ilmu integratif yang mempelajari hubungan jasad hidup (termasuk manusia) dengan lingkungannya, memakai banyak disiplin.'],
['uts','5 variabel ilmu lingkungan','Energi, materi, ruang, waktu, keanekaragaman (interaksi).'],
['uts','Konservasi','Metode dan usaha memanfaatkan sumber daya agar terjamin keberlanjutannya di masa mendatang.'],
['uts','Stockholm 1972 (angka)','5–16 Juni; 113 negara, 400 LSM, 1.500 jurnalis, 6.000 orang, 19 badan antarpemerintah.'],
['uts','Hasil Rio 1992','27 prinsip Deklarasi Rio, Agenda 21, Konvensi Perubahan Iklim, Konvensi Keanekaragaman Hayati, prinsip kehutanan.'],
['uts','Sifat POPs','Toksik, persisten, karsinogenik, hidrofobik, lipofilik, transport jauh, waktu paruh panjang, bioakumulasi.'],
['uts','NPP vs NEP','NPP = GPP − Ra (respirasi produsen). NEP = GPP − R_T (respirasi semua organisme).'],
['uts','Efisiensi produksi','Burung/mamalia 1–3%; ikan ±10%; serangga/mikroba ≥40%.'],
['uts','Pengendali NPP','Akuatik: cahaya & nutrien (N). Terestrial: suhu & kelembapan (+nutrien).'],
['uts','Seleksi alam (Darwin)','Overproduksi, variasi genetik, perjuangan hidup, reproduksi diferensial.'],
['uts','Hipotesis gangguan menengah','Gangguan sedang → keanekaragaman tertinggi.'],
['uts','Model suksesi','Fasilitasi, toleransi, inhibisi.'],
['uts','Rumus Shannon','H′ = −Σ pᵢ ln pᵢ; pᵢ = nᵢ/N; E = H′/ln S.'],
['uts','3 level biodiversitas','Genetik, spesies, ekosistem.'],
['uts','Ancaman biodiversitas','Perusakan habitat, polusi, introduksi spesies, perubahan iklim, eksploitasi.'],
['uts','Hukum termodinamika','I: energi kekal (berubah bentuk). II: entropi selalu naik.'],
['uts','Efisiensi lampu pijar','100 → 30 → 24 → 1,2 unit cahaya = 1,2%.'],
['uts','Tiga fungsi hutan','Konservasi, lindung, produksi.'],
['uts','Kategori KPA','Taman Nasional, Taman Wisata Alam, Taman Hutan Raya.'],
['uts','Areal Preservasi (5 jenis)','Penyangga, koridor ekologis, nilai konservasi tinggi, konservasi kelola masyarakat, kearifan lokal.'],
['uts','Greenwashing','Klaim/ekolabel ramah lingkungan palsu; kepercayaan tinggi bila diakui pemerintah sebagai certification mark.'],
['uas','5 cara kelola limbah padat','Landfill, insinerasi, pengomposan, reduksi sumber (re-use), daur ulang (3R).'],
['uas','Isi lindi','Nitrat, nitrit, metana, CO₂, sulfat, sulfida, NH₃, air, mikroorganisme.'],
['uas','Faktor lindi','Curah hujan, komposisi sampah, umur timbunan, pola operasional TPA.'],
['uas','Insinerator','Sejak 1940; volume −90%, bobot −75%; mahal; untuk B3 & infeksius di Indonesia.'],
['uas','Beban pencemar','Konsentrasi × debit.'],
['uas','6 unit IPAL','Saring & grit → ekualisasi → pretreatment → biologis → pemisahan padatan → polishing & disinfeksi.'],
['uas','Kunci teknis limbah industri','Pemisahan aliran, substitusi bahan, pretreatment spesifik.'],
['uas','Air asam tambang','Oksidasi sulfida → pH rendah → logam termobilisasi; atasi dengan kolam pengendap, kapur, wetland pasif.'],
['uas','In situ vs ex situ','In situ: tanpa galian, murah, sulit dipantau. Ex situ: digali, kontrol presisi, ganggu ekosistem & lepas VOC.'],
['uas','Biostimulasi vs bioaugmentasi','Stimulasi: nutrien untuk mikroba lokal (murah, tak konsisten). Augmentasi: tambah mikroba spesialis (andal, berisiko gagal).'],
['uas','Degradasi pestisida 3 fase','Oksidasi & hidrolisis → konversi metabolik → konjugasi.'],
['uas','Biosorpsi vs bioakumulasi','Sorpsi: pasif, permukaan, sel mati pun bisa. Akumulasi: aktif, masuk sel, butuh metabolisme.'],
['uas','Enzim bakteri','Monooksigenase, dioksigenase, hidroksilase, dehalogenase (+lakase).'],
['uas','Enzim fungi','Lakase, lignin peroksidase, Mn peroksidase, sitokrom P450 (+epoksida hidrolase).'],
['uas','Jamur pelapuk putih','Phanerochaete chrysosporium, Trametes versicolor, Pleurotus ostreatus.'],
['uas','5 jalur fitoremediasi','Fitostabilisasi, rizofiltrasi, fitoekstraksi, fitodegradasi, fitovolatilisasi.'],
['uas','Peran tanaman di CW','Suplai O₂, perlambat aliran (sedimentasi), stabilkan bed, turunkan pH efluen 1,3 unit.'],
['uas','Kendala bioremediasi','Butuh kondisi tepat, sulit scale-up, lambat, tak ada definisi "100% bersih".'],
['uas','Bradshaw','Restorasi (asli), rehabilitasi (fungsi), reklamasi/penggantian (baru); suksesi alami; mitigasi offset.'],
['uas','Kriteria keberhasilan','Restorasi >80% endemik; rehabilitasi >75% tumbuh th-3; reklamasi lereng stabil, topsoil ≥30 cm, kanopi, air baku mutu.'],
['uas','4 hambatan lahan kritis','Logam berat (Ni, Fe), defisit NPK, pH <4 (Al), C-organik hilang.'],
['uas','5 fase pemulihan tanah','Topsoil → kimia (kapur) → organik (kompos, biochar) → inokulasi (mikoriza, Rhizobium) → revegetasi.'],
['uas','Angka UHO Kendari','pH 5,76 → 6,57; Ni bebas 776 → 234 ppm.'],
['uas','Metode tambang','Open pit (spiral bench), open cut (backfill), quarry (potong vertikal), alluvial (hidro-separasi).'],
['uas','Konversi biomassa','Mekanik; termal (insinerasi, pirolisis, torefaksi, gasifikasi, karbonisasi); biokimia (fermentasi, digesti anaerob, transesterifikasi).'],
['uas','Generasi bioetanol','G1 gula/pati; G2 lignoselulosa; G3 mikroalga & bakteri.'],
['uas','Hambatan biomassa','Kadar air tinggi, bulk density rendah, komposisi CE/HCE/LIG beragam.'],
['uas','Tujuan Paris Agreement','Suhu jauh <2 °C (upaya 1,5 °C); adaptasi; selaraskan pendanaan.'],
['uas','SNDC','Diserahkan Okt 2025; periode 2031–2035; target absolut; baseline 2019 = 1.145 Mt CO₂e; USD 472,6 miliar.'],
['uas','Skenario SNDC','CPOS 1.780/1.787; LCCP_L 1.345/1.257; LCCP_H 1.491/1.488 (Mt, 2030/2035).'],
['uas','Mitigasi sektor limbah','Sanitary landfill + LFG, kompos & 3R, PLTSa/SRF/RDF, pilah di sumber, BSF, pelet, landfill mining, IPAL, biodigester, IPLT.'],
['uas','Ekonomi sirkular','Tujuan: efisiensi, valorisasi, perpanjang pemanfaatan. Tantangan: kompleks, mahal, sulit, boros faktor produksi.'],
['uas','Mitigation justice','Keadilan dalam strategi mitigasi; prinsip distributif, inklusi/prosedural, rekognisi.']
];

FC.push(
 ['reg','Alur pengendalian lingkungan','Tata ruang → penilaian lingkungan → persetujuan/kewajiban → operasi dan pemantauan → penegakan dan pemulihan.'],
 ['reg','UU 32/2024','Perubahan atas UU 5/1990 tentang konservasi sumber daya alam hayati dan ekosistemnya.'],
 ['reg','PP 22/2021','Mengatur persetujuan lingkungan, mutu air/udara/laut, limbah B3 dan non-B3, pengawasan, serta sanksi.'],
 ['reg','Fungsi kawasan hutan','Konservasi, lindung, dan produksi; fungsi kawasan menentukan batas pemanfaatan.'],
 ['reg','PP 8/2026','Perubahan PP 23/2021 yang menambah ketentuan khusus penyelenggaraan kehutanan di Batam.'],
 ['reg','Perikanan berkelanjutan','Berbasis data stok, kuota/musim, zonasi, alat tangkap selektif, konservasi habitat, dan pengawasan.'],
 ['kasus','PM₂.₅ Jabodetabek 2026','Sumber emisi lintas wilayah membuat pengendalian perlu dilakukan pada skala airshed, bukan satu kota saja.'],
 ['kasus','Cisadane 2026','Kebakaran gudang pestisida menyebabkan bahan kimia masuk ke aliran sungai; tanggap darurat harus mencakup air, sedimen, biota, dan air baku.'],
 ['kasus','Merkuri tanah','Pemetaan hotspot membantu menentukan prioritas remediasi karena sebaran kontaminasi bisa sangat tidak merata.'],
 ['kasus','Open dumping','Risiko utama: lindi, metana, kebakaran, vektor penyakit, dan pencemaran tanah/air tanah.'],
 ['kasus','Limbah B3 medis','Pisahkan, identifikasi, label, simpan, catat dalam manifes, angkut, dan olah melalui rantai pengelolaan yang sesuai.'],
 ['kasus','Beban pencemar','Beban = konsentrasi × debit; konsentrasi saja tidak cukup untuk menilai total beban yang masuk ke badan air.']
);

let fcI=0,fcL=FC;
function fcShow(){const c=fcL[fcI];$('#fc').classList.remove('flip');$('#fcF').textContent=c[1];$('#fcB').textContent=c[2];$('#fcPos').textContent=`${fcI+1} / ${fcL.length}`}
function fcSet(){const t=$('#fcTopic').value;fcL=FC.filter(c=>t==='all'||c[0]===t);fcI=0;fcShow()}
$('#fc').addEventListener('click',()=>$('#fc').classList.toggle('flip'));
$('#fc').addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();$('#fc').classList.toggle('flip')}else if(e.key==='ArrowRight'){fcI=(fcI+1)%fcL.length;fcShow()}else if(e.key==='ArrowLeft'){fcI=(fcI-1+fcL.length)%fcL.length;fcShow()}});
$('#fcNext').addEventListener('click',()=>{fcI=(fcI+1)%fcL.length;fcShow()});
$('#fcPrev').addEventListener('click',()=>{fcI=(fcI-1+fcL.length)%fcL.length;fcShow()});
$('#fcShuf').addEventListener('click',()=>{fcL=shuffle([...fcL]);fcI=0;fcShow()});
$('#fcTopic').addEventListener('change',fcSet);fcSet();

/* ---------- glossary ---------- */
const G=[
['Adaptasi','Perubahan struktural (DNA) atau perilaku yang membantu makhluk hidup bertahan dan bereproduksi.','P2'],['Agenda 21','Rencana aksi pembangunan berkelanjutan hasil KTT Bumi Rio 1992.','P1'],['Agroforestri','Kombinasi pohon kehutanan dan tanaman produktif; contoh rehabilitasi DAS.','P10'],['Air asam tambang (AAT)','Air ber-pH rendah dari oksidasi batuan sulfida; memobilisasi logam.','P8'],['Air limbah','Air yang kualitasnya berubah akibat aktivitas manusia atau proses kegiatan.','P8'],['AMDAL','Analisis Mengenai Dampak Lingkungan; instrumen pencegahan UU 32/2009 (EIA).','P6–P7'],['Amelioran','Bahan pembenah tanah: kapur, dolomit, kompos, biochar, asam humat.','P11'],['Anabolisme','Penyusunan molekul kecil menjadi besar; butuh energi (ATP).','P4'],['Antroposen','Era geologis dominasi pengaruh manusia.','P5'],['Areal Preservasi','Areal di luar KSA/KPA yang dipertahankan kondisi ekologisnya (UU 32/2024).','P6'],['Autotrof','Organisme yang memakai sumber karbon dan energi anorganik.','P4'],
['Bioakumulasi','Penumpukan zat dalam tubuh organisme; pada mikroba: penyerapan aktif ke dalam sel.','P1, P9'],['Bioaugmentasi','Menambahkan mikroba spesialis ke lokasi tercemar.','P9'],['Biochar','Arang hasil pirolisis biomassa; menaikkan KTK, pH, retensi air, mengikat logam.','P11'],['Biodiesel','Bahan bakar dari transesterifikasi minyak nabati/lemak.','P12'],['Biodigester','Reaktor anaerob penghasil biogas (CH₄).','P8, P13'],['Bioenergi','Energi dari biomassa: panas, listrik, biofuel.','P12'],['Bioetanol','Etanol dari fermentasi gula/pati/selulosa.','P12'],['Biomagnifikasi','Kenaikan kadar zat persisten di tiap tingkat trofik lebih tinggi.','P1, P8'],['Bioma','Komunitas ekologi sangat luas menurut iklim & vegetasi dominan.','P2'],['Biomanajemen','Pengelolaan berkelanjutan sumber daya hayati, ekosistem, proses lingkungan.','P7'],['Biomassa','Bahan organik hidup; untuk energi: fraksi biodegradable produk, limbah, residu (Directive 2001/77/EC).','P2, P12'],['Biomineralisasi','Pengubahan logam terlarut menjadi mineral padat tak larut oleh mikroba.','P9'],['Biopile','Tumpukan tanah tercemar yang diaerasi untuk bioremediasi ex situ.','P9'],['Bioremediasi','Pemulihan lingkungan tercemar memakai organisme hidup.','P9'],['Biosorpsi','Pengikatan pasif polutan pada permukaan sel (hidup atau mati).','P9'],['Biosparging','Injeksi udara ke zona jenuh air tanah untuk stimulasi mikroba.','P9'],['Biostimulasi','Penambahan nutrien/oksigen untuk mengaktifkan mikroba asli.','P9'],['Bioventing','Aliran udara ke zona tak jenuh tanah untuk degradasi aerob in situ.','P9'],['BOD','Biochemical Oxygen Demand; oksigen yang dipakai mikroba mengurai bahan organik.','P8'],['BPDLH','Badan Pengelola Dana Lingkungan Hidup.','P13'],['Bulk density','Massa tanah/biomassa per volume; rendah = sulit diangkut.','P11, P12'],
['Carbon sink','Ekosistem yang menyimpan lebih banyak karbon daripada melepas.','P2'],['Cagar biosfer','Kawasan dengan zona inti, penyangga, transisi.','P6'],['COD','Chemical Oxygen Demand; oksigen untuk mengoksidasi bahan organik secara kimia.','P8'],['Constructed wetland','Lahan basah buatan untuk mengolah air limbah.','P9'],['CPOS','Current Policy Scenario dalam SNDC.','P13'],
['Daur ulang','Mengolah limbah menjadi bahan baru; sejak akhir abad ke-19; bagian dari 3R.','P8'],['Deklarasi Stockholm','Hasil konferensi PBB 1972 tentang lingkungan hidup manusia.','P1'],['Disturbance (gangguan)','Peristiwa yang merusak komunitas biologis.','P3'],['DNA barcode','Sekuens DNA pendek standar untuk identifikasi spesies.','P3'],['DO','Dissolved Oxygen, oksigen terlarut.','P8'],
['Efisiensi produksi','Proporsi energi asimilasi yang menjadi biomassa baru.','P2'],['Efisiensi trofik','Persentase energi yang berpindah antartingkat trofik (5–20%).','P2'],['Ekolabel','Label produk yang memenuhi standar lingkungan yang diakui.','P7'],['Ekonomi sirkular','Sistem yang memperpanjang pemanfaatan sumber daya lewat efisiensi & valorisasi.','P13'],['Ekosistem','Unit fungsional organisme dan lingkungan abiotiknya.','P2'],['Ekualisasi','Unit IPAL penyeragam debit dan konsentrasi.','P8'],['Energi kinetik','Energi gerak.','P4'],['Energi potensial','Energi karena posisi atau struktur.','P4'],['Energy poverty','Kekurangan akses energi.','P4'],['Entropi','Ukuran ketidakteraturan; selalu naik (Hukum II).','P4'],['EPS','Extracellular Polymeric Substances; jaring polimer luar sel pengikat logam.','P9'],['Eutrofikasi','Pengayaan nutrien (N, P) → ledakan alga → DO turun.','P8'],['Ex situ','Remediasi dengan memindahkan media tercemar.','P9'],
['Fair Trade','Ekolabel standar sosial-ekonomi-lingkungan (harga adil).','P7'],['Fikoremediasi','Bioremediasi memakai alga.','P9'],['Fitodegradasi','Penguraian polutan oleh enzim tumbuhan.','P9'],['Fitoekstraksi','Penyerapan polutan ke biomassa yang dipanen.','P9'],['Fitoremediasi','Pemulihan memakai tumbuhan.','P9'],['Fitostabilisasi','Penguncian polutan di zona akar.','P9'],['Fitovolatilisasi','Polutan ditranspirasikan ke atmosfer sebagai gas.','P9'],['FMA/AMF','Fungi Mikoriza Arbuskular; simbiosis akar, serap P, lindungi dari logam.','P11'],['FOLU','Forest and Other Land Use.','P13'],
['Gasifikasi','Konversi termal biomassa dengan oksigen terbatas menjadi gas CO + H₂.','P12'],['GPP','Gross Primary Production, produksi primer kotor.','P2'],['Greenwashing','Klaim ramah lingkungan palsu.','P7'],['Grit chamber','Unit pengendap pasir di awal IPAL.','P8'],['GWP','Global Warming Potential, faktor setara CO₂.','P13'],
['Habitat','Tempat spesifik suatu spesies hidup.','P2'],['Heterotrof','Organisme yang memakai molekul organik sebagai sumber C dan energi.','P4'],['Hibernasi','Tidur dalam dengan suhu & metabolisme turun.','P2'],['Hiperakumulator','Tumbuhan yang mampu menyerap logam dalam kadar sangat tinggi.','P9'],['HPT / HP / HPK','Hutan Produksi Terbatas / Tetap / yang dapat Dikonversi.','P6'],['Hutan lindung','Hutan pengatur tata air, pencegah banjir, erosi.','P6'],
['In situ','Remediasi di lokasi tanpa penggalian.','P9'],['Insinerasi','Pembakaran sampah terkendali; reduksi volume 90%.','P8'],['IPAL','Instalasi Pengolahan Air Limbah.','P8'],['IPLT','Instalasi Pengolahan Lumpur Tinja.','P13'],['IPPU','Industrial Process and Product Use.','P13'],['IUCN Red List','Daftar status keterancaman spesies.','P3, P6'],
['Katabolisme','Pemecahan molekul besar menjadi kecil; melepas energi.','P4'],['Kamuflase','Warna pelindung menyatu dengan lingkungan.','P2'],['Kemoautotrof','Autotrof yang memakai energi kimia anorganik (H₂S).','P4'],['Komunitas klimaks','Komunitas akhir suksesi yang stabil.','P3'],['Konservasi','Usaha memanfaatkan sumber daya agar berkelanjutan.','P1'],['Koridor ekologis','Penghubung antarhabitat untuk pergerakan satwa.','P6'],['KTK/CEC','Kapasitas Tukar Kation; kemampuan tanah menahan hara.','P11'],
['Land farming','Penyebaran tanah tercemar di permukaan untuk degradasi ex situ.','P9'],['Landfill','Penimbunan sampah berlapis dengan lapisan impermeabel.','P8'],['Landfill mining','Penggalian TPA lama untuk memulihkan material/energi & ruang.','P13'],['LCCP','Low Carbon Compatible Pathway (L/H) dalam SNDC.','P13'],['LFG','Landfill gas (metana).','P13'],['Lindi (leachate)','Cairan dari air hujan yang merembes ke timbunan sampah.','P8'],
['MICP','Microbially Induced Carbonate Precipitation; mengunci logam sebagai karbonat.','P9'],['Migrasi','Perpindahan hewan ke wilayah lain lalu kembali.','P2'],['Mikoremediasi','Bioremediasi memakai fungi.','P9'],['Mimikri','Meniru hewan lain untuk menipu predator.','P2'],['Mitigasi iklim','Tindakan mengurangi GRK atau meningkatkan penyerap karbon.','P13'],['Mitigation justice','Keadilan dalam strategi mitigasi perubahan iklim.','P14'],['Model non-ekuilibrium','Pandangan bahwa komunitas terus berubah karena gangguan.','P3'],
['NDC','Nationally Determined Contribution; komitmen iklim nasional.','P13'],['NEP','Net Ecosystem Production = GPP − respirasi total.','P2'],['NPP','Net Primary Production = GPP − Ra.','P2'],['NSCR','Non-Selective Catalytic Reduction untuk menghancurkan N₂O.','P13'],
['Open cut','Tambang parit horizontal dengan backfilling.','P11'],['Open dumping','Penimbunan sampah terbuka tanpa penutup/liner.','P8'],['Open pit','Tambang lubang terbuka dengan spiral bench.','P11'],
['Paris Agreement','Perjanjian iklim COP21 (12 Des 2015), berlaku 4 Nov 2016.','P13'],['PGPR','Plant Growth-Promoting Rhizobacteria.','P11'],['Pirolisis','Dekomposisi termal anaerob ±500 °C → syngas, char, bio-oil.','P12'],['PLTSa / PSEL','Pembangkit listrik tenaga sampah / Pengolahan Sampah menjadi Energi Listrik.','P13'],['POME','Palm Oil Mill Effluent, limbah cair pabrik sawit.','P13'],['POPs','Persistent Organic Pollutants.','P1'],['Produksi sekunder','Energi makanan konsumen yang menjadi biomassa baru.','P2'],
['Quarry','Penambangan batuan industri dengan pemotongan presisi.','P11'],
['RDF / SRF','Refuse/Solid Recovered Fuel, bahan bakar dari sampah.','P13'],['Reduksi sumber','Mengurangi limbah dari awal; prinsip re-use.','P8'],['Rehabilitasi','Pemulihan fungsi ekosistem dengan struktur berbeda.','P10'],['Reklamasi','Penataan lahan terganggu menjadi ekosistem/fungsi baru.','P10'],['Resiliensi','Kapasitas pulih cepat setelah gangguan.','P3'],['Restorasi','Pengembalian ekosistem ke kondisi asli.','P10'],['Rizofiltrasi','Akar menyerap dan mengendapkan polutan dari air.','P9'],
['Sanitary landfill','Landfill dengan liner, penutup harian, pengolahan lindi & gas.','P8'],['Seleksi alam','Sifat menguntungkan menghasilkan lebih banyak keturunan.','P2'],['Shannon-Wiener (H′)','Indeks keanekaragaman −Σ pᵢ ln pᵢ.','P3'],['Siderofor','Senyawa pengkelat besi yang dihasilkan mikroba.','P11'],['SNDC','Second NDC Indonesia, target absolut 2031–2035.','P13'],['SSP','Shared Socioeconomic Pathways (skenario IPCC).','P13'],['Suksesi primer','Suksesi di area tanpa tanah.','P3'],['Suksesi sekunder','Suksesi setelah gangguan dengan tanah tetap utuh.','P3'],['Syngas','Gas sintesis, komponen utama CO dan H₂.','P12'],
['Taman Buru','Kawasan konservasi untuk wisata berburu.','P6'],['TKKS (EFB)','Tandan Kosong Kelapa Sawit.','P12, P13'],['Torefaksi','Pemanggangan biomassa untuk membuang volatil → biocoal.','P12'],['TSS','Total Suspended Solids.','P8'],
['Valorisasi','Memberi nilai ekonomi pada limbah/produk samping.','P13'],['Zona inti','Bagian cagar biosfer dengan perlindungan paling ketat.','P6']
];

G.push(
 ['Airshed','Wilayah udara yang saling terhubung secara meteorologis; polusi dapat melintasi batas administrasi.','Regulasi/Kasus'],
 ['AMDAL','Analisis Mengenai Dampak Lingkungan untuk menilai dampak penting suatu rencana usaha/kegiatan.','Regulasi'],
 ['Persetujuan lingkungan','Keputusan kelayakan lingkungan hidup atau pernyataan kesanggupan pengelolaan lingkungan sesuai ketentuan.','Regulasi'],
 ['Kawasan hutan','Wilayah tertentu yang ditetapkan pemerintah untuk dipertahankan sebagai hutan tetap.','Regulasi'],
 ['Agroforestri','Sistem penggunaan lahan yang mengintegrasikan pohon dengan tanaman pertanian dan/atau ternak.','Regulasi'],
 ['PPKH','Persetujuan Penggunaan Kawasan Hutan untuk kegiatan yang diperbolehkan sesuai ketentuan kehutanan.','Regulasi'],
 ['Zona inti','Bagian kawasan konservasi dengan perlindungan paling ketat; pemanfaatannya sangat terbatas.','Regulasi'],
 ['PM2.5','Partikulat halus dengan diameter aerodinamis sekitar 2,5 mikrometer atau lebih kecil.','Kasus udara'],
 ['BOD','Biochemical Oxygen Demand; kebutuhan oksigen oleh mikroorganisme untuk menguraikan bahan organik.','Kasus air'],
 ['COD','Chemical Oxygen Demand; kebutuhan oksigen ekuivalen untuk oksidasi kimia bahan dalam air.','Kasus air'],
 ['SPEED','Sistem pelaporan dan evaluasi digital pengelolaan limbah B3 medis.','Kasus limbah'],
 ['SPALD-T','Sistem Pengelolaan Air Limbah Domestik Terpusat melalui jaringan perpipaan menuju IPAL.','Kasus limbah cair'],
 ['SPALD-S','Sistem Pengelolaan Air Limbah Domestik Setempat, misalnya tangki septik yang memenuhi persyaratan dan layanan lumpur tinja.','Kasus limbah cair'],
 ['Open dumping','Pembuangan sampah di TPA tanpa pengendalian dan pengolahan yang memadai.','Kasus limbah'],
 ['Hotspot kontaminasi','Lokasi dengan konsentrasi pencemar jauh lebih tinggi dibanding area sekitarnya.','Kasus tanah']
);

function gl(){const q=$('#glQ').value.trim().toLowerCase();const r=G.filter(g=>!q||g.join(' ').toLowerCase().includes(q));$('#glN').textContent=`${r.length} istilah`;$('#glL').innerHTML=r.map(g=>`<div class="card"><b>${esc(g[0])}</b> <span class="pill ${/P(8|9|1[0-4])/.test(g[2])?'r':'b'}">${esc(g[2])}</span><br>${esc(g[1])}</div>`).join('')}
$('#glQ').addEventListener('input',gl);gl();

route();
}
