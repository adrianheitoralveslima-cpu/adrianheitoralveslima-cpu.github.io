'use strict';
// ---------- base ----------
const $=s=>document.querySelector(s), tela=$('#tela');
const DIAS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const chave=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const atras=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const PADRAO={perfil:{peso:70,altura:170,idade:25,sexo:'m',obj:'manter'},dieta:{},agua:{},sono:{},split:'ABC',treinos:{},feitos:{},cargas:{},cardio:{},escolha:{},lembretes:false};
let S;try{S={...PADRAO,...JSON.parse(localStorage.vitrack||'{}')}}catch{S={...PADRAO}}
const salvar=()=>{try{localStorage.vitrack=JSON.stringify(S)}catch{avisar('Não consegui salvar')}};
let tAviso;
function avisar(t){const a=$('#aviso');a.textContent=t;a.style.display='block';clearTimeout(tAviso);tAviso=setTimeout(()=>a.style.display='none',3500)}
const barra=(v,m)=>`<div class="barra"><i style="width:${Math.min(100,v/m*100)}%"></i></div>`;
const opc=(l,s)=>l.map(o=>`<option ${o===s?'selected':''}>${esc(o)}</option>`).join('');

// ---------- cálculos (estimativas) ----------
let clima=null, diaDieta=new Date().getDay(), letra=null, rel=null;
const metaAgua=()=>Math.round((S.perfil.peso*35+(clima?.t>=28?300:0))/50)*50;
const aguaDe=k=>(S.agua[k]||[]).reduce((a,b)=>a+b,0);
const kcalItem=i=>Math.round(i.kcal*i.g/100);
const kcalDia=d=>REFEICOES.reduce((t,r)=>t+(S.dieta[d]?.[r]||[]).reduce((a,i)=>a+kcalItem(i),0),0);
function gasto(){const p=S.perfil,b=10*p.peso+6.25*p.altura-5*p.idade+(p.sexo==='m'?5:-161);
  return Math.round((b*1.5+({perder:-300,manter:0,ganhar:300})[p.obj])/10)*10}
const queima=(met,min)=>Math.round(met*3.5*S.perfil.peso/200*min);
const horas=s=>{if(!s)return 0;const m=t=>t.split(':').reduce((h,x)=>h*60+ +x,0);return ((m(s.a)-m(s.d)+1440)%1440)/60};
const fmtH=h=>`${Math.floor(h)}h${String(Math.round(h%1*60)).padStart(2,'0')}`;
function sequencia(){let n=0,i=aguaDe(chave())>=metaAgua()?0:1;while(aguaDe(chave(atras(i)))>=metaAgua()){n++;i++}return n}
const letras=()=>S.split.split('');
function treinoHoje(){const k=chave();if(S.escolha[k]&&letras().includes(S.escolha[k]))return S.escolha[k];
  const ant=Object.keys(S.escolha).filter(d=>d<k&&S.feitos[d]).sort().pop();
  return letras()[ant?(letras().indexOf(S.escolha[ant])+1)%letras().length:0]}
const grafico=(f,meta)=>{const v=[6,5,4,3,2,1,0].map(i=>[atras(i),f(chave(atras(i)))]),mx=Math.max(meta,...v.map(x=>x[1]))||1;
  return `<div class="graf">${v.map(([d,n])=>`<div><span>${n?Math.round(n*10)/10:''}</span><i style="height:${n/mx*70}%"></i>${DIAS[d.getDay()]}</div>`).join('')}</div>`};

// ---------- telas ----------
const TELAS={
inicio:{n:'Início',c:'#fff',h(){
  const k=chave(),d=new Date().getDay(),r=REFEICOES.find(r=>S.dieta[d]?.[r]?.length),t=treinoHoje(),h=horas(S.sono[k]),a=aguaDe(k),m=metaAgua(),
  ideia=IDEIAS[new Date().getDate()%IDEIAS.length];
  return `<h2>Seu dia</h2><p><small>🔥 ${sequencia()} dia(s) seguidos batendo a meta de água</small></p><br>
  <a class="card" style="--k:#a3e635" href="#dieta"><h3>${r||'Dieta'}</h3>${r?S.dieta[d][r].map(i=>esc(i.nome)).join(', '):'Monte sua primeira refeição.'}<br><small>Ideia de hoje: ${ideia[1]}</small></a>
  <a class="card" style="--k:#ef4444" href="#treino"><h3>Treino ${t}</h3>${(S.treinos[t]||[]).map(e=>esc(e.nome)).join(', ')||'Cadastre seus exercícios.'}</a>
  <a class="card" style="--k:#22d3ee" href="#agua"><h3>Água 💧</h3>${a} de ${m} ml<div style="--c:var(--k)">${barra(a,m)}</div>${a>=m?'Meta concluída! 🎉':'Que tal um copo agora?'}</a>
  <a class="card" style="--k:#a855f7" href="#sono"><h3>Sono</h3>${h?`Você dormiu ${fmtH(h)}. ${h<7?'😴 Tente descansar um pouco mais hoje!':'😄 Ótimo descanso!'}`:'Registre sua noite.'}</a>
  <a class="card" style="--k:#fff" href="#perfil"><h3>Perfil e cópia de segurança</h3><small>Peso, altura, objetivo e backup</small></a>`}},

dieta:{n:'Dieta',c:'#a3e635',h(){const d=diaDieta;return `<h2>Dieta</h2>
  <div class="f">${DIAS.map((n,i)=>`<button class="${i===d?'b':'o'}" data-a="dia:${i}">${n}</button>`).join('')}</div><br>
  <div class="card"><span class="grande">${kcalDia(d)}</span> kcal estimadas<br><small>Referência para seu objetivo: ~${gasto()} kcal/dia. São estimativas; um nutricionista ajusta melhor.</small></div>
  ${REFEICOES.map(r=>{const l=S.dieta[d]?.[r]||[];return l.length?`<div class="card"><h3>${r}</h3>${l.map((i,n)=>`<div class="f entre"><span>${esc(i.nome)} <small>${i.g} g · ${kcalItem(i)} kcal</small></span><button class="o" data-a="tirar:${r}:${n}">✕</button></div>`).join('')}</div>`:''}).join('')}
  <form class="card" data-f="comida"><h3>Adicionar alimento</h3><select name="ref">${opc(REFEICOES)}</select>
  <input name="nome" list="al" placeholder="Alimento" required><datalist id="al">${opc(Object.keys(ALIMENTOS))}</datalist>
  <div class="f"><input name="g" type="number" min="1" placeholder="gramas / ml" required><input name="kcal" type="number" min="0" placeholder="kcal por 100 g*"></div>
  <small>*Só se o alimento não estiver na lista.</small><br><br><button class="b">Adicionar</button></form>
  <div class="card"><h3>Repetir este dia em</h3><div class="f"><select id="para">${opc(DIAS)}</select><button class="o" data-a="copiar">Copiar</button></div></div>
  <h2>Ideias e receitas</h2>${IDEIAS.map((x,i)=>`<div class="card"><h3>${x[1]}</h3><small>${x[0]} · ~${x[3].reduce((a,[n,g])=>a+kcalItem({kcal:ALIMENTOS[n],g}),0)} kcal</small><p>${x[2]}</p><small>${x[3].map(([n,g])=>`${n} ${g} g`).join(', ')}</small><br><br><button class="o" data-a="ideia:${i}">+ Usar em ${DIAS[d]}</button></div>`).join('')}`}},

agua:{n:'Hidratação',c:'#22d3ee',h(){const k=chave(),a=aguaDe(k),m=metaAgua();return `<h2>Hidratação</h2>
  <div class="card">${clima?`🌡️ <b>${clima.t}°C</b> agora na sua região. ${clima.t>=28?'Dia quente: somei 300 ml à meta.':''}`:'<button class="o" data-a="clima">Mostrar clima da minha região</button>'}</div>
  <div class="card"><span class="grande">${a}</span> / ${m} ml${barra(a,m)}${a>=m?'<b>🎉 Você concluiu a meta diária de água!</b>':`Faltam ${m-a} ml`}</div>
  <div class="f">${[200,300,500,750].map(v=>`<button class="b" data-a="beber:${v}">+${v} ml</button>`).join('')}<button class="o" data-a="desfazer">Desfazer</button></div><br>
  <form class="f" data-f="agua"><input name="ml" type="number" min="1" placeholder="outra quantidade (ml)" required><button class="o">Registrar</button></form>
  <div class="card"><h3>Lembretes</h3><p><small>A cada 2 h, das 8h às 22h, até bater a meta.</small></p><br><button class="${S.lembretes?'o':'b'}" data-a="lembrar">${S.lembretes?'Ativados ✓':'Ativar notificações'}</button></div>
  <div class="card"><h3>Últimos 7 dias (ml)</h3>${grafico(aguaDe,m)}</div>`}},

treino:{n:'Treino',c:'#ef4444',h(){const k=chave(),t=letra||treinoHoje(),l=S.treinos[t]||[],f=S.feitos[k]||{},c=S.cardio[k]||[];
  const total=Object.values(f).reduce((a,b)=>a+b,0)+c.reduce((a,x)=>a+x.kcal,0);
  return `<h2>Treino</h2><select data-m="split">${['A','AB','ABC','ABCD','ABCDE'].map(s=>`<option value="${s}" ${s===S.split?'selected':''}>Divisão ${s}</option>`).join('')}</select>
  <div class="f">${letras().map(x=>`<button class="${x===t?'b':'o'}" data-a="letra:${x}">Treino ${x}</button>`).join('')}</div><br>
  <div class="card">~${total} kcal gastas hoje</div>
  <div class="card"><h3>⏱️ Descanso</h3><span class="grande" id="crono">00:00</span><div class="f"><button class="o" data-a="timer:30">30s</button><button class="o" data-a="timer:60">60s</button><button class="o" data-a="timer:90">90s</button><button class="o" data-a="timer:0">Zerar</button></div></div>
  ${l.map((e,i)=>{const id=`${t}:${e.id}`,ok=id in f,u=(S.cargas[e.nome]||[]).filter(x=>x.d<k).pop();return `<div class="card ${ok?'feito':''}"><div class="f entre"><h3>${esc(e.nome)}</h3><button class="o" data-a="apagar:${t}:${i}">✕</button></div>
   ${e.img!=null?`<details><summary>Ver execução</summary><img loading="lazy" src="img/${e.img}.jpg" alt="Início e fim do movimento"></details>`:''}
   <p>${e.s} séries × ${e.r} reps · descanso ${e.t}s</p><small>${u?`Última carga: ${u.kg} kg`:'Sem carga anterior'}</small>
   <div class="f"><input type="number" step="0.5" min="0" placeholder="carga (kg)" data-m="kg:${i}" value="${(S.cargas[e.nome]||[]).find(x=>x.d===k)?.kg??''}">
   <button class="o" data-a="timer:${e.t}">Descansar</button><button class="b" data-a="feito:${i}">${ok?`Feito · ${f[id]} kcal`:'Concluir'}</button></div></div>`}).join('')}
  <form class="card" data-f="ex"><h3>Adicionar ao treino ${t}</h3><input name="nome" list="exs" placeholder="Nome do exercício" required autocomplete="off">
  <datalist id="exs">${EXERCICIOS.map(e=>`<option value="${e[0]}">${e[1]}</option>`).join('')}</datalist>
  <div class="f"><input name="s" type="number" min="1" placeholder="séries" required><input name="r" placeholder="reps" required><input name="t" type="number" min="0" placeholder="pausa (s)" required></div><button class="b">Adicionar</button></form>
  <form class="card" data-f="cardio"><h3>Cardio de hoje</h3><div class="f"><select name="tipo">${opc(Object.keys(CARDIOS))}</select><input name="min" type="number" min="1" placeholder="minutos" required></div><button class="b">Registrar</button>
  ${c.map((x,i)=>`<div class="f entre"><span>${esc(x.tipo)} · ${x.min} min · ~${x.kcal} kcal</span><button class="o" data-a="semCardio:${i}">✕</button></div>`).join('')}</form>
  <div class="card"><h3>Atividades por dia</h3>${grafico(d=>Object.keys(S.feitos[d]||{}).length+(S.cardio[d]||[]).length,1)}</div>`}},

sono:{n:'Sono',c:'#a855f7',h(){const k=chave(),s=S.sono[k],h=horas(s);return `<h2>Sono</h2>
  <form class="card" data-f="sono"><label>Fui dormir às<input type="time" name="d" value="${s?.d||''}" required></label><label>Acordei às<input type="time" name="a" value="${s?.a||''}" required></label><button class="b">Salvar noite</button></form>
  ${h?`<div class="card"><span class="grande">${fmtH(h)}</span><p>${h<6?'😴 Descanso insuficiente. Tente dormir mais cedo hoje.':h<7?'🥱 Quase lá! O recomendado é pelo menos 7 horas.':h<=9?'😄 Dentro do recomendado.':'🛌 Bastante sono. Se for frequente e houver cansaço, vale falar com um médico.'}</p></div>`:''}
  <div class="card"><h3>Últimos 7 dias (horas)</h3>${grafico(d=>horas(S.sono[d]),9)}</div>
  <div class="card"><small>Referência: a American Academy of Sleep Medicine recomenda 7 h ou mais por noite para adultos. Dormir bem ajuda na recuperação muscular. O app mede só o tempo, não a qualidade.</small></div>`}},

perfil:{n:'Perfil',c:'#fff',h(){const p=S.perfil,n=(k,r)=>`<label>${r}<input type="number" name="${k}" value="${p[k]}" required min="1"></label>`;return `<h2>Perfil</h2>
  <form class="card" data-f="perfil">${n('peso','Peso (kg)')}${n('altura','Altura (cm)')}${n('idade','Idade')}
  <label>Sexo (para o cálculo)<select name="sexo"><option value="m" ${p.sexo==='m'?'selected':''}>Masculino</option><option value="f" ${p.sexo==='f'?'selected':''}>Feminino</option></select></label>
  <label>Objetivo<select name="obj">${[['perder','Perder peso'],['manter','Manter'],['ganhar','Ganhar massa']].map(([v,r])=>`<option value="${v}" ${p.obj===v?'selected':''}>${r}</option>`).join('')}</select></label><button class="b">Salvar</button></form>
  <div class="card"><h3>Cópia de segurança</h3><button class="b" data-a="exportar">Salvar meus dados</button><br><br><label>Restaurar de um arquivo<input type="file" accept=".json" data-m="importar"></label></div>`}}
};

// ---------- ações ----------
const lista=r=>((S.dieta[diaDieta]??={})[r]??=[]);
const marcar=()=>window.OneSignalDeferred?.push(os=>os.User.addTag('meta',aguaDe(chave())>=metaAgua()?chave():'nao'));
function beber(ml){const k=chave(),antes=aguaDe(k);(S.agua[k]??=[]).push(ml);
  if(antes<metaAgua()&&aguaDe(k)>=metaAgua())avisar('🎉 Parabéns! Meta diária de água concluída!');marcar()}
const A={
  dia:i=>diaDieta=+i,
  tirar:(r,n)=>lista(r).splice(+n,1),
  copiar(){const p=DIAS.indexOf($('#para').value);if(p===diaDieta)return;if(S.dieta[p]&&kcalDia(p)&&!confirm('Substituir a dieta desse dia?'))return;S.dieta[p]=structuredClone(S.dieta[diaDieta]||{});avisar('Dieta copiada!')},
  ideia(i){const x=IDEIAS[i];x[3].forEach(([nome,g])=>lista(x[0]).push({nome,g,kcal:ALIMENTOS[nome]}));avisar('Adicionado!')},
  beber:v=>beber(+v),
  desfazer(){S.agua[chave()]?.pop();marcar()},
  clima(){pegarClima()},
  async lembrar(){
    if(window.OneSignalDeferred){window.OneSignalDeferred.push(async os=>{await os.Notifications.requestPermission();S.lembretes=os.Notifications.permission;marcar();salvar();render()})}
    else if('Notification'in window&&await Notification.requestPermission()==='granted'){S.lembretes=true;salvar();render();avisar('Ativado! Sem o OneSignal, só avisa com o app aberto.')}
    else avisar('Permissão de notificação não concedida')},
  letra(x){letra=x;S.escolha[chave()]=x},
  apagar:(t,i)=>{if(confirm('Remover exercício?'))S.treinos[t].splice(+i,1)},
  feito(i){const t=letra||treinoHoje(),e=S.treinos[t][i],k=chave(),f=(S.feitos[k]??={}),id=`${t}:${e.id}`;S.escolha[k]=t;
    if(id in f)delete f[id];else f[id]=queima(5,e.s*((parseInt(e.r)||10)*4+ +e.t)/60);if(!Object.keys(f).length)delete S.feitos[k]},
  semCardio:i=>S.cardio[chave()].splice(+i,1),
  timer(seg){clearInterval(rel);let fim=Date.now()+seg*1000;const mostra=()=>{const r=Math.max(0,Math.ceil((fim-Date.now())/1000)),el=$('#crono');
      if(el)el.textContent=`${String(r/60|0).padStart(2,'0')}:${String(r%60).padStart(2,'0')}`;
      if(!r){clearInterval(rel);if(+seg){navigator.vibrate?.([300,100,300]);avisar('Descanso acabou! 💪')}}};mostra();rel=setInterval(mostra,250)},
  exportar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`vitrack-backup-${chave()}.json`;a.click()}
};
const F={
  comida(v){const kcal=v.kcal!==''?+v.kcal:ALIMENTOS[v.nome];if(kcal==null)return avisar('Informe as kcal por 100 g desse alimento'),false;lista(v.ref).push({nome:v.nome,g:+v.g,kcal})},
  agua:v=>beber(+v.ml),
  ex(v){const t=letra||treinoHoje(),e=EXERCICIOS.find(x=>x[0].toLowerCase()===v.nome.trim().toLowerCase());
    (S.treinos[t]??=[]).push({id:Date.now(),nome:e?e[0]:v.nome.trim(),img:e?.[2],s:+v.s,r:v.r,t:+v.t})},
  cardio(v){(S.cardio[chave()]??=[]).push({tipo:v.tipo,min:+v.min,kcal:queima(CARDIOS[v.tipo],+v.min)})},
  sono(v){S.sono[chave()]={d:v.d,a:v.a}},
  perfil(v){S.perfil={peso:+v.peso,altura:+v.altura,idade:+v.idade,sexo:v.sexo,obj:v.obj};avisar('Perfil salvo!')}
};

// ---------- navegação e eventos ----------
const atual=()=>TELAS[location.hash.slice(1)]?location.hash.slice(1):'inicio';
function render(){const t=TELAS[atual()];document.documentElement.style.setProperty('--c',t.c);tela.innerHTML=t.h()}
$('#menu').innerHTML=Object.entries(TELAS).map(([k,t])=>`<a href="#${k}" style="--k:${t.c}">${t.n}</a>`).join('');
$('#abrir').onclick=()=>document.body.classList.add('menu');
$('#veu').onclick=$('#menu').onclick=()=>document.body.classList.remove('menu');
addEventListener('hashchange',()=>{letra=null;render();scrollTo(0,0)});
tela.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();
  const [n,...p]=b.dataset.a.split(':');A[n](...p);if(n!=='timer'&&n!=='exportar'){salvar();const y=scrollY;if(n!=='copiar'){render();scrollTo(0,y)}}});
tela.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(F[f.dataset.f](Object.fromEntries(new FormData(f)))===false)return;salvar();const y=scrollY;render();scrollTo(0,y)});
tela.addEventListener('change',e=>{const m=e.target.dataset.m;if(!m)return;const v=e.target.value;
  if(m==='split'){S.split=v;letra=null}
  else if(m==='importar'){e.target.files[0]?.text().then(t=>{try{const d=JSON.parse(t);if(!d.perfil)throw 0;if(!confirm('Substituir os dados atuais?'))return;S={...PADRAO,...d};salvar();render();avisar('Dados restaurados!')}catch{avisar('Arquivo inválido')}});return}
  else{const ex=S.treinos[letra||treinoHoje()][m.split(':')[1]],k=chave(),l=(S.cargas[ex.nome]??=[]).filter(x=>x.d!==k);if(v!=='')l.push({d:k,kg:+v});S.cargas[ex.nome]=l;salvar();return}
  salvar();render()});

// ---------- clima (Open-Meteo, sem chave) ----------
function pegarClima(){navigator.geolocation?.getCurrentPosition(async({coords:c})=>{try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude.toFixed(2)}&longitude=${c.longitude.toFixed(2)}&current=temperature_2m`);
  clima={t:Math.round((await r.json()).current.temperature_2m)};render()}catch{avisar('Sem internet para o clima')}},()=>avisar('Permita a localização para ver o clima'))}
navigator.permissions?.query({name:'geolocation'}).then(p=>p.state==='granted'&&pegarClima()).catch(()=>{});

// ---------- lembretes ----------
if(ONESIGNAL_APP_ID){
  window.OneSignalDeferred=[async os=>{await os.init({appId:ONESIGNAL_APP_ID,serviceWorkerPath:'sw.js',serviceWorkerParam:{scope:'/'}});marcar()}];
  document.head.append(Object.assign(document.createElement('script'),{src:'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js',defer:true}));
}else{
  let ultimo='';
  setInterval(async()=>{const d=new Date(),h=d.getHours(),id=chave()+h;
    if(!S.lembretes||h<8||h>22||h%2||id===ultimo||aguaDe(chave())>=metaAgua())return;ultimo=id;
    (await navigator.serviceWorker?.ready)?.showNotification('VITRACK 💧',{body:'Já bebeu água? Lembre da sua meta diária!',icon:'icons/192.png'})},60000);
}
navigator.serviceWorker?.register('sw.js');
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!tela.contains(document.activeElement))render()});
render();
