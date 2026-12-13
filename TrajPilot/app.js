'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
let en = new URLSearchParams(location.search).get('lang') === 'en';
const t=(zh,eng)=>en?eng:zh;
const icons={
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
  out:'<path d="M5 19 19 5M6 5h13v13"/>', right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  x:'<path d="M5 5l14 14M5 19 19 5"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  play:'<path fill="currentColor" d="M6 4a1 1 0 0 1 1.5-.9l13 8a1 1 0 0 1 0 1.8l-13 8A1 1 0 0 1 6 20Z"/>',
  pause:'<rect x="5" y="4" width="4" height="16" rx=".5" fill="currentColor"/><rect x="15" y="4" width="4" height="16" rx=".5" fill="currentColor"/>',
  camera:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-3v10l-6-3"/>',
  paper:'<path d="M5 4q0-2 2-2h7l5 5v13q0 2-2 2H7q-2 0-2-2ZM13 2v6h6m-10 5h6m-6 4h5"/>',
  code:'<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
  database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3.5 15v4q0 2 2 2h13q2 0 2-2v-4"/>',
  expand:'<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
  chat:'<path d="M9 19H4a2 2 0 0 1-2-2V6q0-2 2-2h16q2 0 2 2v11q0 2-2 2h-5l-3 3ZM7 9h10M7 13h6"/>',
  route:'<circle cx="5" cy="18" r="2.8"/><circle cx="19" cy="6" r="2.8"/><path d="M7.8 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9"/>',
  focus:'<path d="M8 3H4q-1 0-1 1v4m13-5h4q1 0 1 1v4M8 21H4q-1 0-1-1v-4m13 5h4q1 0 1-1v-4"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".55"/>',
  grip:'<path d="M9 2v4h6V2M6 6h12v4H6zM6 10l-3 6 4 5m11-11 3 6-4 5M9 10l-2 6 2 2m6-8 2 6-2 2"/>',
  reset:'<path d="M3 5v6h6M3 11a9 9 0 1 1 1.5 6"/>',
  list:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8m-8 4h5"/>'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const names={
 swap_blocks:['交换积木','Swap blocks'],stack_bowls:['叠放瓷碗','Stack bowls'],stack_blocks:['堆叠积木','Stack blocks'],
 beat_block_hammer:['用锤子敲积木','Tap a block with a hammer'],blocks_ranking_rgb:['按颜色排列积木','Order blocks by color'],
 click_alarmclock:['按闹钟','Press an alarm clock'],click_bell:['按铃','Ring the bell'],dump_bin_bigbin:['向大桶倾倒','Empty the small bin'],
 handover_mic:['双臂交接话筒','Hand over the microphone'],hanging_mug:['悬挂马克杯','Hang a mug'],lift_pot:['抬起锅具','Lift a pot'],
 move_can_pot:['将罐子移到锅旁','Move a can beside the pot'],move_playingcard_away:['移走扑克牌','Move the playing card'],
 move_stapler_pad:['将订书机移到垫上','Move the stapler to the pad'],open_microwave:['打开微波炉','Open the microwave'],
 pick_diverse_bottles:['抓取不同瓶子','Pick up assorted bottles'],pick_dual_bottles:['双手拿瓶','Pick up both bottles'],place_a2b_left:['将物体放到左侧','Place one object on the left'],
 place_bread_basket:['将面包放进篮子','Put bread in the basket'],place_burger_fries:['摆放汉堡和薯条','Serve a burger and fries'],
 place_can_basket:['用篮子提起罐子','Lift a can in a basket'],place_cans_plasticbox:['把易拉罐装盒','Put cans in a box'],
 place_container_plate:['将碗放到盘上','Place the bowl on a plate'],place_empty_cup:['放置空杯','Place an empty cup'],
 place_fan:['摆放风扇','Position a fan'],place_mouse_pad:['将鼠标放到垫上','Place the mouse on a pad'],
 place_object_basket:['用篮子提起物体','Lift an object in a basket'],place_object_scale:['把物体放到秤上','Place an object on the scale'],
 place_object_stand:['把物体放到支架上','Place an object on a stand'],place_phone_stand:['把手机放上支架','Put a phone on a stand'],
 place_shoe:['摆放鞋子','Position a shoe'],press_stapler:['按压订书机','Press the stapler'],
 put_object_cabinet:['将物体放入柜子','Put an object in the cabinet'],rotate_qrcode:['旋转二维码','Rotate the QR code'],
 stack_blocks_two:['堆叠两个积木','Stack two blocks'],stack_bowls_three:['堆叠三个碗','Stack three bowls'],
 stack_bowls_two:['堆叠两个碗','Stack two bowls'],stamp_seal:['盖章','Stamp a seal'],move_pillbottle_pad:['将药瓶放到垫上','Place the pill bottle on a pad']
};
const taskName=e=>t(...names[e.task]);
const lookup=id=>episodes.find(e=>e.id===id);
const ok=x=>x?t('成功','Pass'):t('失败','Fail');
const badge=x=>`<span class="${x?'pass':'fail'}">${ok(x)}</span>`;
const status=e=>`<span class="status">${badge(e.out[0])}${icon('arrow')}${badge(e.out[1])}</span>`;
const which=e=>e.group==='dojo'?'RoboDojo':'RoboTwin';
const cls=e=>e.group==='dojo'?'':'twin';
const source=e=>e.group==='dojo'?t('布局 ','Layout ')+e.seed:e.group==='post'?t('固定重抓 · 第 '+e.seed+' 次','Fixed regrasp · Run '+e.seed):t('种子 ','Seed ')+e.seed;
const media=(e,side='b',v='')=>'media/'+e.id+'-'+side+v+'.mp4';
const poster=(e,side='b')=>'stills/'+e.id+'-'+side+'.jpg';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const mobile=matchMedia('(max-width: 700px)');
const player=$('#player');
const dims=a=>a.map(x=>lookup(x));
// Stable episode IDs keep the featured examples independent of the CSV row order.
const featured=dims(['dojo-swap','dojo-bowls','dojo-stack','1c690dde57948390','269b45c4cd86ee12','968861766d2ce1b9','69846575393aefb2','ccf1ea8cadfce667','85a59893faa981a2']);
const deckSize=()=>mobile.matches?1:3;
let offset=0, suspended=reduce.matches, inView=true;
function updateMotion(){
 const running=!suspended&&inView&&!document.hidden&&!player.open;
 $$('#slides video').forEach(v=>{
   if(running){v.playbackRate=1.5; v.play().catch(()=>{});}else v.pause();
 });
 $('#toggle').innerHTML=icon(suspended?'play':'pause');
 $('#toggle').setAttribute('aria-label',suspended?t('播放','Play'):t('暂停','Pause'));
}
function renderSlides(){
 const n=deckSize();offset=Math.floor(offset/n)*n;
 const set=featured.slice(offset,offset+n);
 $('#slides').innerHTML=set.map(e=>`<button class="shot ${cls(e)}" data-pair="${e.id}" aria-label="${taskName(e)} · ${t('查看对照','Compare')}"><video muted loop playsinline preload="metadata" poster="${poster(e)}" src="${media(e)}"></video><span class="movie-name">${taskName(e)}</span><span class="enlarge">${icon('expand')}</span></button>`).join('');
 $('#deck-caption').textContent=which(set[0])+' · '+t('仿真回放','Simulation')+' 1.5×';
 $('#dots').innerHTML=Array.from({length:featured.length/n},(_,i)=>`<button data-dot="${i}" aria-label="${t('第 ','Set ')}${i+1}${t(' 组','')}" aria-pressed="${offset===i*n}"></button>`).join('');
 updateMotion();
}
function shiftDeck(dir){offset=(offset+dir*deckSize()+featured.length)%featured.length;renderSlides();}
$('#prev').onclick=()=>shiftDeck(-1);
$('#next').onclick=()=>shiftDeck(1);
$('#toggle').onclick=()=>{suspended=!suspended;updateMotion();};
$('#dots').onclick=e=>{let b=e.target.closest('[data-dot]');if(b){offset=Number(b.dataset.dot)*deckSize();renderSlides();}};
mobile.addEventListener('change',renderSlides);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updateMotion();}).observe($('#slides'));
let touch;
$('#slides').addEventListener('touchstart',ev=>touch=ev.touches[0],{passive:true});
$('#slides').addEventListener('touchend',ev=>{
 if(!touch)return;
 const curr=ev.changedTouches[0],d=touch.clientX-curr.clientX;
 if(Math.abs(d)>50&&Math.abs(d)>Math.abs(touch.clientY-curr.clientY)*1.5)shiftDeck(Math.sign(d));touch=null;
},{passive:true});
const priority=dims(['1c690dde57948390','968861766d2ce1b9','269b45c4cd86ee12','dojo-bowls','pf-b95c8-2','dojo-swap','dojo-stack','69846575393aefb2','dojo-drop','5ed5aacc983d4d27','pf-aeca5-2','ccf1ea8cadfce667','pf-c5eb5-2','17164de40520fa43','6898b7239730ff81']);
const library=[...new Set([...priority,...episodes])];
let filter='all', page=0,task='',list=library, preview=null;
const chunks=6;
const matches=(e,f)=>f==='all'||f===e.group||(f==='twin'&&!!e.demo)||(f==='regress'&&e.out[0]>e.out[1]);
function filters(){
 const a=[['all',t('全部','All')],['dojo','RoboDojo'],['twin',t('轨迹对齐','Alignment')],['post',t('抓后放置','Placement')],['regress',t('退化案例','Regressions')]];
 $('#filters').innerHTML=a.map(([k,x])=>`<button data-filter="${k}" aria-pressed="${filter===k}">${x}</button>`).join('');
 const choices=[...new Set(library.filter(e=>matches(e,filter)).map(e=>e.task))].sort((a,b)=>t(...names[a]).localeCompare(t(...names[b]),en?'en':'zh'));
 $('#task').innerHTML=`<option value="">${t('所有任务','All tasks')} (${choices.length})</option>`+choices.map(k=>`<option value="${k}">${t(...names[k])}</option>`).join('');
 $('#task').value=task;renderGrid();
}
function renderGrid(){
 stopPreview();
 list=library.filter(e=>matches(e,filter)&&(!task||task===e.task));
 const n=Math.ceil(list.length/chunks),start=page*chunks;
 $('#gallery').innerHTML=list.slice(start,start+chunks).map(e=>`<button class="card" data-pair="${e.id}"><span class="thumb ${cls(e)}"><img loading="lazy" src="${poster(e)}" alt=""><span class="start">${icon('play')}</span></span><span class="card-label"><strong>${taskName(e)}</strong>${status(e)}</span><span class="card-meta">${which(e)} · ${source(e)}</span></button>`).join('');
 $('#page-size').textContent=(start+1)+'–'+Math.min(start+chunks,list.length)+' / '+list.length+t(' 组对照',' pairs');
 $('#page').textContent=(page+1)+' / '+n;
 $('#prevpage').disabled=page===0;$('#nextpage').disabled=page+1===n;
 $$('.card').forEach(b=>{
   b.onpointerenter=ev=>{
    if(ev.pointerType!=='mouse'||reduce.matches||player.open)return;
    stopPreview();let v=document.createElement('video');preview=v;
    v.muted=true;v.playsInline=true;v.loop=true;v.src=media(lookup(b.dataset.pair));v.playbackRate=2;
    b.querySelector('.thumb').prepend(v);
    v.play().then(()=>v.classList.add('on')).catch(()=>{});
   };
   b.onpointerleave=stopPreview;
 });
}
function stopPreview(){if(preview){preview.pause();preview.remove();preview=null;}}
$('#task').onchange=e=>{task=e.target.value;page=0;renderGrid();};
$('#filters').onclick=e=>{let b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;task='';page=0;filters();}};
function flip(by){page+=by;renderGrid();if($('.gallery-tools').getBoundingClientRect().top<74) $('.gallery-tools').scrollIntoView({block:'start'});}
$('#prevpage').onclick=()=>flip(-1);$('#nextpage').onclick=()=>flip(1);

// Coordinates are integer millimeters in the robot frame. Keep the X and Y scales identical.
let traceID='1c690dde57948390';
function traceOptions(){
 $('#trace-task').innerHTML=library.filter(e=>e.demo).map(e=>`<option value="${e.id}">${taskName(e)} · ${e.seed}</option>`).join('');
 $('#trace-task').value=traceID;
 drawTrace(true);
}
const frame=$('#frame-video');
let callback;
function tracePause(){if(callback!==undefined)frame.cancelVideoFrameCallback(callback);callback=undefined;frame.pause();$('#trace-play').innerHTML=icon('play');$('#frame-time').textContent=$('#frame-time').textContent.split(' · ')[0];}
function tracePlayback(){
 if(!frame.paused){tracePause();return;}
 if(+$('#trace-step').value===+$('#trace-step').max||frame.ended)frame.currentTime=0;
 frame.playbackRate=1.5;
 frame.play().then(()=>$('#trace-play').innerHTML=icon('pause')).catch(()=>{});
}
$('#trace-play').onclick=tracePlayback;
frame.parentElement.onclick=tracePlayback;
if(frame.requestVideoFrameCallback){
 function updateFrame(){
   syncFrame();
   if(!frame.paused)callback=frame.requestVideoFrameCallback(updateFrame);
 }
 frame.onplay=()=>{callback=frame.requestVideoFrameCallback(updateFrame);};
}else frame.ontimeupdate=syncFrame;
frame.onended=()=>{syncFrame();tracePause();};
function syncFrame(){
 if(frame.paused&&!frame.ended)return;
 const {times}=plans[traceID];
 const i=times.findIndex(x=>x>=frame.currentTime);
 $('#trace-step').value=i===-1?times.length-1:i;
 drawTrace(false,true);
};
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)tracePause();}).observe(frame);
function drawTrace(reset,playing=false){
 const {a,b,arm,times}=plans[traceID];
 if(reset){
   tracePause();const e=lookup(traceID);
   frame.poster=poster(e);frame.src=media(e);frame.load();
 }
 const axis=k=>[...a,...b].map(p=>p[k]),m=k=>Math.min(...axis(k)),M=k=>Math.max(...axis(k));
 const scale=Math.min(408/Math.max(M(0)-m(0),1),184/Math.max(M(1)-m(1),1));
 const X=x=>264+scale*(x-(M(0)+m(0))/2),Y=y=>115-scale*(y-(M(1)+m(1))/2);
 const dist=a.map(([x,y],i)=>Math.hypot(x-b[i][0],y-b[i][1]));
 const slide=$('#trace-step');slide.max=times.length-1;
 if(reset)slide.value=dist.indexOf(Math.max(...dist.slice(0,times.length)));
 const i=+slide.value;
 const setFrame=()=>{if(!frame.paused)return;frame.currentTime=Math.min(times[+slide.value],frame.duration-.01);};
 if(!playing){if(frame.readyState>=1)setFrame();else frame.onloadedmetadata=setFrame;}
 $('#frame-time').textContent=(playing?frame.currentTime:times[i]).toFixed(2)+' s'+(playing&&!frame.paused?' · 1.5×':'');
 let svg='';
 const tick=[5,10,20,25,50,100,200,250,500,1000].find(v=>scale*v>=51)||1000;
 for(let k=0;k<2;k++){
   for(let j=Math.floor(m(k)/tick)-6;j<=Math.ceil(M(k)/tick)+6;j++){
    let v=j*tick, u=k?Y(v):X(v);
    if(!k&&u>43&&u<482)svg+=`<path d="M ${u} 12V220" stroke="#eceef1"/><text x="${u}" y="237" text-anchor="middle" fill="#747982">${v}</text>`;
    if(k&&u>12&&u<219)svg+=`<path d="M 42 ${u}H486" stroke="#eceef1"/><text x="35" y="${u+4}" text-anchor="end" fill="#747982">${v}</text>`;
   }
 }
 svg+='<text x="12" y="12" fill="#71747c">Y</text><text x="492" y="237" fill="#71747c">X</text>';
 const pt=([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2);
 for(const path of [a,b])svg+=`<polyline points="${path.map(pt).join(' ')}" stroke="${path===a?'#777f8e':'#f35d21'}" stroke-width="2.6" stroke-linejoin="round" stroke-dasharray="${path===a?'5 4':'none'}" fill="none"/>`;
 svg+=`<path d="M${pt(a[i])}L${pt(b[i])}" stroke="#14181c" stroke-dasharray="3 2"/>`;
 for(const path of [a,b])svg+=`<circle cx="${X(path[i][0])}" cy="${Y(path[i][1])}" r="6.6" fill="${path===a?'#555e6e':'#f35d21'}" stroke="white" stroke-width="2"/>`;
 $('#plot').innerHTML=svg;
 $('#trace-arm').textContent=(arm?t('右臂','Right arm'):t('左臂','Left arm'))+' · mm';
 $('#step').textContent=(i+1)+' / '+times.length;
 $('#delta').textContent='Δ '+Math.round(dist[i])+' mm';
}
$('#trace-step').oninput=()=>{tracePause();drawTrace(false);};
$('#trace-task').onchange=e=>{traceID=e.target.value;drawTrace(true);};
$('#trace-watch').onclick=()=>openPair(lookup(traceID),Array.from($('#trace-task').options,o=>lookup(o.value)));
let tab=0;
function results(){
 const studies=[
  {title:t('轨迹对齐','Alignment'),file:'paired-trials.csv',headline:t('相同示范，对齐后多成功 41 局','41 more completions with alignment'),
   text:t('固定 4B 答复、首图、视觉预测和检索示范。200 个新布局中 13 个初始化不稳定。有效的 187 局中，45 局从失败变为成功，4 局退化。另一组 137 个留出布局中，36 局改善，6 局退化。','Both conditions use the same skill reply, initial view, visual estimates and retrieved demonstration. Of 200 new layouts, 13 were unstable at reset. Alignment rescued 45 trials and lost 4. In 137 separate held-out layouts, it rescued 36 and lost 6.'),
   rows:[[t('新布局 · 原始示范','New seeds · Reference'),55,187],[t('新布局 · 端侧对齐','New seeds · Aligned'),96,187,1],[t('留出布局 · 原始示范','Held out · Reference'),46,137],[t('留出布局 · 端侧对齐','Held out · Aligned'),76,137,1]]},
  {title:t('一次规划','One-shot plans'),file:'reach_tables-same_source.csv',headline:t('一次规划的成功数从 17 提高到 52','One-shot planning improved from 17 to 52'),
   text:t('在 100 个 Sol 开发布局上，完整方案还引入了 4B 选技能、视觉定位和示范库。单独考察几何修正时，给出正确技能并固定示范，对齐让成功数从 28 提高到 57。两种信息条件分开解读。','The full system also adds 4B skill selection, vision and retrieval to 100 development plans from Sol. To isolate alignment, a separate control supplies the correct skill and holds the demonstration fixed. This increases successes from 28 to 57.'),
   rows:[[t('直接执行原规划','Execute original plan'),17,100],[t('选技能、检索与对齐','Route, retrieve and align'),52,100,1],[t('已知正确技能 · 原始示范','Given skill · Reference'),28,100],[t('已知正确技能 · 对齐','Given skill · Aligned'),57,100,1]]},
  {title:t('何时问云端','Cloud calls'),file:'native-router-costs.csv',headline:t('195 局中，67 局需要询问','67 requests across 195 layouts'),
   text:t('200 个双语布局中排除 5 个不稳定初态。固定端侧，仅在文本与首图不一致时询问。融合首答完成 111 局，再做 36 次带图复核只多完成一局。端侧单线程生成整段动作的中位耗时为 17.2 ms，不含服务和仿真。','Five of 200 bilingual layouts were unstable. With the action network fixed, the system asks only when text and vision disagree. Another 36 image reviews gained one completion over fusion. Median single-thread CPU plan generation took 17.2 ms, excluding service calls and simulation.'),
   rows:[[t('本地词典 · 0 次','Dictionary · 0 calls'),94,195],[t('只看首图 · 0 次','Image only · 0 calls'),102,195],[t('首答融合 · 67 次','Fusion · 67 calls'),111,195,1],[t('直接用首答 · 67 次','First answer · 67 calls'),112,195],[t('附图复核 · 103 次','Image review · 103 calls'),112,195]]},
  {title:t('独立复跑','Replication'),file:'ledger-repeat-contrasts.csv',headline:t('云端判断的收益仍有不确定性','The routing gain remains uncertain'),
   text:t('在相同的 195 个布局上重新执行，按需一问比纯首图净多成功 7 局。差值为 +3.59 个百分点，按任务重采样的 95% 区间为 −0.52 至 +8.29 个百分点。复跑没有增加独立布局数。','Fresh executions on the same 195 layouts gave seven additional successes with one-call fusion. The difference was +3.59 percentage points, with a task-bootstrap 95% interval from −0.52 to +8.29 points. The rerun adds no independent layouts.'),
   rows:[[t('首轮 · 只看首图','Initial · Image'),102,195],[t('首轮 · 按需一问','Initial · Fusion'),111,195,1],[t('复跑 · 只看首图','Rerun · Image'),101,195],[t('复跑 · 按需一问','Rerun · Fusion'),108,195,1]]},
  {title:t('视觉提示','Visual prompts'),file:'tables-marks_pairs.csv',headline:t('画圆和画叉，收益都不稳定','Visual marks gave mixed results'),
   text:t('在 100 个 Sol 开发布局中，圆与叉都标记第一次抓取的位置。每种提示都与同一模型关闭提示时配对。两组变化的 95% 区间都跨过零。这一对照没有检验用圆标抓点、用叉标放置区的方案。','Each mark indicates the first grasp in 100 Sol layouts. Each network is tested with its own prompt enabled and disabled. Both 95% intervals include zero. These trials do not test separate pick and place symbols.'),
   rows:[[t('圆形模型 · 无提示','Ring model · No mark'),20,100],[t('圆形模型 · 加圆','Ring model · Ring'),19,100,1],[t('叉形模型 · 无提示','Cross model · No mark'),18,100],[t('叉形模型 · 加叉','Cross model · Cross'),21,100,1]]},
  {title:t('未来预测','Forecasts'),file:'native-seeds-paired.csv',headline:t('未来画面预测还没有带来稳定增益','Forecast feedback did not reliably help'),
   text:t('在 194、142 和 195 局的三组测试中，单模型先预测候选动作之后的低分辨率画面，再用它微调动作。用训练中同类事件的平均画面替换预测，合计反而多成功 3 局。这里的 531 局包含上面的双语测试。','The local network predicts coarse future views to refine a candidate action. Replacing those views with averages from similar training events yielded three more completions across cohorts of 194, 142 and 195. The 531 trials include the bilingual cohort.'),
   rows:[[t('全图定位','Global localization'),290,531],[t('局部对齐与预测反馈','Alignment + forecast'),301,531,1],[t('以训练均值替换预测','Training mean'),304,531],[t('三模型集成','Three-model ensemble'),298,531]]},
  {title:'RoboDojo',file:'tables-retreat_summary.csv',headline:t('撤手也能影响任务成败','The withdrawal can change the outcome'),
   text:t('在 27 份 Astra 开发规划上，只把撤手插值参考点从法兰移到夹持中心，原规划多完成一局，配合 2B 修正时少完成一局。首页的堆叠积木就是前一种情况。这个几何对照和 RoboTwin 的示范对齐分别计分。','On 27 Astra plans, interpolating the gripper center during withdrawal gained one completion with the original plans but lost one with 2B correction. The featured block stack is the rescued case. This geometric test is separate from RoboTwin alignment.'),
   rows:[[t('原规划 · 法兰','Original · Flange'),12,27],[t('原规划 · 夹持中心','Original · Gripper center'),13,27,1],[t('2B 修正 · 法兰','2B · Flange'),13,27],[t('2B 修正 · 夹持中心','2B · Gripper center'),12,27,1]]},
  {title:'Cosmos Policy 2B',file:'value-measure-full-f4-contrasts.csv',headline:t('2B 评分器未超过固定对齐','The 2B scorer trailed fixed alignment'),
   text:t('用 660 个布局的 5,933 条执行样本做后训练和验证。固定四条候选动作，2B 联合预测与同场差分评分都未超过端侧对齐。若事后知道全部成败，四选一上限为 133 局。这个上限不能用于在线决策。','Post-training and validation used 5,933 executions from 660 layouts. The 2B scorers ranked four fixed candidates per layout. Both trailed fixed alignment. An oracle with access to final outcomes would solve 133 episodes, an upper bound unavailable at inference.'),
   rows:[[t('固定端侧对齐','Fixed alignment'),111,195,1],[t('2B 联合预测','2B joint prediction'),109,195],[t('2B 同场差分','2B paired prediction'),107,195],[t('事后四选一上限','Oracle upper bound'),133,195]]}
 ];
 $('#tabs').innerHTML=studies.map((s,i)=>`<button aria-pressed="${i===tab}" data-tab="${i}">${s.title}</button>`).join('');
 const s=studies[tab];
 const bars=s.rows.map(([name,v,n,hi])=>`<div class="bar-row ${hi?'hi':''}"><span>${name}</span><span class="den">${v} / ${n}</span><strong>${(100*v/n).toFixed(1)}%</strong><div class="track"><b style="width:${100*v/n}%"></b></div></div>`).join('');
 $('#study').innerHTML=`<div class="bars">${bars}</div><div><h3>${s.headline}</h3><p>${s.text}</p><a class="text-link" download href="downloads/${s.file}">${icon('download')} ${t('实验明细','Results')} · CSV</a></div>`;
}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=+b.dataset.tab;results();$('#tabs [aria-pressed=true]').focus({preventScroll:true});}};
function resources(){
 const files=[
 ['camera',t('一分钟演示','Highlight reel'),t('9 组同场景对照，含成功与退化案例。','Nine comparisons with both gains and regressions.'),'media/TrajPilot.mp4','MP4'],
 ['list',t('录像索引','Video index'),t('224 个原始录像文件的路径、结果与校验值。','Paths, outcomes and SHA-256 hashes for all 224 original videos.'),'downloads/video-index.csv','CSV'],
 ['database',t('轨迹对齐实验','Alignment trials'),t('两组共 324 个布局，含结果未变化的样本。','All 324 layouts, including unchanged outcomes.'),'downloads/paired-trials.csv','CSV']];
 $('#files').innerHTML=files.map(([ico,title,desc,path,type])=>`<a class="file" download href="${path}"><i>${icon(ico)}</i><h3>${title}</h3><p>${desc}</p><span class="file-cta">${t('下载','Download')} ${type} ${icon('download')}</span></a>`).join('');
 const cases=[['pf-aeca5-2',t('药瓶','Pill bottle')],['pf-c5eb5-2',t('碗','Bowl')],['pf-b95c8-2',t('鼠标','Mouse')]];
 $('#contact').innerHTML=cases.map(([id,title])=>`<button class="contact-row" data-pair="${id}"><span class="post-thumb twin"><img src="${poster(lookup(id))}" alt=""><span class="start">${icon('play')}</span></span><strong>${title}</strong><span class="status">${id==='pf-b95c8-2'?'2/3 '+icon('arrow')+'<span class="fail">0/3</span>':'0/3 '+icon('arrow')+'<span class="pass">3/3</span>'}</span></button>`).join('');
}

// A single clock for the two native videos. Leave the final frame on screen after the shorter run ends.
let clean=()=>{};
const timeText=x=>Math.floor(x/60)+':'+Math.floor(x%60).toString().padStart(2,'0')+'.'+Math.floor((x*10)%10);
function modal(title,tag){
  stopPreview();tracePause();clean();clean=()=>{};
  $('#player-title').textContent=title;
  $('#player-tag').textContent=tag;
  $('#stage').replaceChildren();$('#player-info').replaceChildren();
  if(!player.open)player.showModal();
  player.scrollTop=0;
  updateMotion();
}
function stopPlayer(){
 clean();clean=()=>{};$('#stage').replaceChildren();$('#player-info').replaceChildren();updateMotion();
}
player.addEventListener('close',stopPlayer);
$('#close').onclick=()=>player.close();
player.onclick=e=>{if(e.target===player){const r=player.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)player.close();}};
function openReel(){
 modal(t('一分钟看轨迹修正','Trajectory correction in one minute'),'TrajPilot   /   09 '+t('组对照','pairs')+'   /   01:01');
 $('#stage').innerHTML='<video id="reel" controls playsinline muted src="media/TrajPilot.mp4"></video>';
 const v=$('#reel');
 $('#player-info').innerHTML=`<div class="chapter-row">${chapters.map(({id},i)=>`<button data-chapter="${i}" title="${taskName(lookup(id))}">${String(i+1).padStart(2,'0')}</button>`).join('')}</div><div class="player-links"><button id="chapter-link" class="text-link"></button><a class="text-link" href="media/TrajPilot.mp4" download>${icon('download')} MP4</a></div>`;
 const sequence=chapters.map(ch=>lookup(ch.id));
 let active=-1;
 function update(){
  let n=0;chapters.forEach((ch,i)=>{if(ch.start<=v.currentTime+.015)n=i;});
  if(n===active)return;
  active=n;
  $$('.chapter-row button').forEach((b,i)=>b.setAttribute('aria-pressed',i===active));
  $('#chapter-link').innerHTML=taskName(sequence[active])+' · '+t('查看原片','View pair')+' '+icon('arrow');
 }
 v.ontimeupdate=update;update();
 $('#chapter-link').onclick=()=>openPair(sequence[active],sequence);
 $$('.chapter-row button').forEach(b=>b.onclick=()=>{v.currentTime=chapters[+b.dataset.chapter].start+.04;v.play().catch(()=>{});});
 clean=()=>{v.ontimeupdate=null;v.pause();};
 v.play().catch(()=>{});
}
$('#watch').onclick=openReel;
function info(e){
 if(e.group==='post')return t('两次执行采用相同的前 '+e.prefix+' 条重抓指令。调整组复用历史提起时估计的补偿，并更新放置目标区。重复执行可能产生不同的手内姿态。','Both runs share the first '+e.prefix+' regrasp commands. The adjusted run applies a previously estimated in-hand offset and updates the target area. The actual grasp can vary between runs.');
 if(e.group==='dojo'){
  if(e.model==='tip')return t('前 216 步相同。8.64 秒后，调整组将撤手插值的参考点从法兰移到夹持中心。本例仅改变几何插值，没有调用修正网络。','The first 216 steps match. At 8.64 s, the adjusted run interpolates the gripper center instead of the flange during withdrawal. This is a geometric control without a correction network.');
  return t('两次执行使用同一条 Astra 规划和相同布局。修正组启用 Cosmos 2B 的抓取修正。两段原生回放保留各自的终止时刻。','Both runs start from the same Astra plan and layout. The adjusted run uses Cosmos 2B grasp correction. Each simulator run keeps its own stopping time.');
 }
 return t('两次执行固定首图、4B 判断和示范 #'+e.demo+'。对照组直接执行示范，修正组按视觉预测调整位置和朝向。较短的录像会停在最后一帧。','Same initial view, 4B decision and demonstration #'+e.demo+'. The aligned run adapts position and orientation to the scene. The shorter run holds its final frame.');
}
function openPair(e,seq=list,view='',at=0,speed=1,auto=true){
 if(!seq.includes(e))seq=[e];
 const dojo=e.group==='dojo', post=e.group==='post';
 const labels=dojo?[t('原始规划','Original plan'),e.model==='tip'?t('夹持中心撤手','Tip withdrawal'):t('2B 抓取修正','2B correction')]:post?[t('原放置','Original placement'),t('调整放置','Adjusted placement')]:[t('直接执行示范','Reference'),t('端侧轨迹对齐','Aligned trajectory')];
 const views=dojo?[['',t('头部','Head')],['-left',t('左腕','Left wrist')],['-right',t('右腕','Right wrist')]]:[['',t('头部','Head')],['multi',t('三视角','Three views')]];
 const loc=seq.indexOf(e);
 modal(taskName(e),which(e)+'   /   '+source(e)+(post?'   /   PF4':e.demo?'   /   '+e.group:''));
 const src=s=>media(e,s,dojo?view:'');
 const btn=(id,name,title)=>`<button class="icon-btn" id="${id}" title="${title}" aria-label="${title}">${icon(name)}</button>`;
 $('#stage').innerHTML=`<div class="pair ${view==='multi'?'multi':''}">${['a','b'].map((s,k)=>`<div class="pair-pane"><div class="player-name"><span>${labels[k]}</span>${badge(e.out[k])}</div><div class="screen ${!dojo&&!view?'twin':''}"><video preload="auto" playsinline muted ${!dojo||!view?'poster="'+poster(e,s)+'"':''} src="${src(s)}"></video></div></div>`).join('')}</div>
 <div class="transport">
  ${btn('pp','play',t('播放或暂停','Play / pause'))}
  ${btn('reset','reset',t('重播','Replay'))}
  <input id="seek" type="range" min="0" step="0.001" max="1" value="0" aria-label="${t('进度','Time')}">
  <output id="timer"></output>
  <select id="speed" aria-label="${t('播放速度','Speed')}">${[.25,.5,1,1.5,2,3,4].map(x=>`<option ${x===speed?'selected':''} value="${x}">${x}×</option>`).join('')}</select>
 </div>`;
 $('#player-info').innerHTML=`<div class="toolbar"><div class="views">${views.map(([k,label])=>`<button data-view="${k}" aria-pressed="${view===k}">${label}</button>`).join('')}</div>
 <div class="arrows">${btn('prev-frame','left',t('上一帧','Previous frame'))}<span>${t('逐帧','Frame')}</span>${btn('next-frame','right',t('下一帧','Next frame'))}</div></div>
 <p>${info(e)}</p>
 <div class="player-links"><div class="views">${['a','b'].map((s,k)=>`<a href="${src(s)}" download class="text-link">${icon('download')} ${t(k?'修正组':'对照组',k?'Adjusted':'Original')}</a>`).join('')}</div>
 <div class="arrows" ${seq.length<2?'style="display:none"':''}>${btn('prev-case','left',t('上一组','Previous pair'))}<span>${loc+1} / ${seq.length}</span>${btn('next-case','right',t('下一组','Next pair'))}</div></div>`;
 if(e.demo){
  const b=document.createElement('button');b.className='text-link inspect-path';
  b.innerHTML=icon('route')+' '+t('查看这一组的指令轨迹','Inspect the command trajectories');
  b.onclick=()=>{traceID=e.id;traceOptions();player.close();$('.trace-box').scrollIntoView({block:'center'});};
  $('#player-info p').after(b);
 }
 const vids=$$('.pair video'),seek=$('#seek'),clock=$('#timer');
 let master,end=0,playing=false,live=true,raf=0,ready=false,resume=false;
 function paused(){
  playing=false;cancelAnimationFrame(raf);
  vids.forEach(v=>v.pause());
  if(live)$('#pp').innerHTML=icon('play');
 }
 function update(time){
  seek.value=time;
  clock.textContent=window.innerWidth>580?timeText(time)+' / '+timeText(end):timeText(time);
 }
 function jump(x){
  if(!ready)return;
  x=Math.max(0,Math.min(end,x));
  for(let v of vids)v.currentTime=Math.min(x,Math.max(0,v.duration-.005));
  update(x);
 }
 function tick(){
   if(!live||!playing)return;
   const now=master.currentTime;
   update(now);
   if(master.ended||now>=end-.001){paused();update(end);return;}
   for(let v of vids){
     if(v===master||v.seeking||master.seeking||now>=v.duration-.015)continue;
     if(Math.abs(now-v.currentTime)>.105)v.currentTime=now;
     if(v.paused&&v.readyState>=2)v.play().catch(()=>{});
   }
   raf=requestAnimationFrame(tick);
 }
 function play(){
  if(!ready||!live)return;
  if(master.ended||+seek.value>=end-.015)jump(0);
  playing=true;$('#pp').innerHTML=icon('pause');
  for(let v of vids)if(+seek.value<v.duration-.012)v.play().catch(err=>{if(live&&err.name==='NotAllowedError')paused();});
  cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
 }
 function init(){
  if(!live||ready||vids.some(v=>!isFinite(v.duration)||v.duration<=0))return;
  master=vids[0].duration>=vids[1].duration?vids[0]:vids[1];
  ready=true;end=master.duration;seek.max=end;
  vids.forEach(v=>v.playbackRate=speed);
  jump(at);if(auto)play();
 }
 function step(d){paused();jump(+seek.value+d*(dojo ? .04 : .128));}
 function move(k){openPair(seq[(loc+k+seq.length)%seq.length],seq,'',0,speed);}
 const toggle=()=>playing?paused():play();
 vids.forEach(v=>{
  v.onloadedmetadata=init;
  v.onerror=()=>{if(live){paused();clock.textContent=t('文件无法播放','Video unavailable');}};
  v.parentNode.onclick=toggle;
 });
 $('#pp').onclick=toggle;
 $('#reset').onclick=()=>{jump(0);play();};
 $('#speed').onchange=ev=>{speed=Number(ev.target.value);vids.forEach(v=>v.playbackRate=speed);};
 seek.onpointerdown=()=>{resume=playing;paused();};
 seek.oninput=()=>jump(+seek.value);
 seek.onchange=seek.onpointerup=()=>{if(resume){play();resume=false;}};
 $('#prev-frame').onclick=()=>step(-1);$('#next-frame').onclick=()=>step(1);
 $('#prev-case').onclick=()=>move(-1);$('#next-case').onclick=()=>move(1);
 $$('#player-info [data-view]').forEach(b=>b.onclick=()=>openPair(e,seq,b.dataset.view,+seek.value,speed,playing));
 function key(ev){
  if(ev.target.matches('input,select'))return;
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();step(ev.key==='ArrowLeft'?-1:1);}
  if(ev.code==='Space'&&!ev.target.matches('button,a')){ev.preventDefault();toggle();}
 }
 player.addEventListener('keydown',key);
 clean=()=>{live=false;paused();player.removeEventListener('keydown',key);vids.forEach(v=>{v.onloadedmetadata=v.onerror=null;v.removeAttribute('src');v.load();});};
 init();
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-pair]');
 if(b){
  let e=lookup(b.dataset.pair);
  openPair(e,b.closest('#slides')?featured:b.closest('#contact')?episodes.filter(v=>v.group==='post'&&v.seed===2):list);
 }
 if(!ev.composedPath().includes($('#menu'))&&$('#nav').classList.contains('open'))showNav(false);
});
function showNav(show){
 $('#menu').setAttribute('aria-expanded',show);
 $('#nav').classList.toggle('open',show);
 $('#menu').innerHTML=icon(show?'x':'menu');
}
$('#menu').onclick=()=>showNav(!$('#nav').classList.contains('open'));
document.addEventListener('visibilitychange',()=>{updateMotion();if(document.hidden){tracePause();stopPreview();if(player.open){if($('#reel'))$('#reel').pause();else if($('.pair video:not([hidden])')&&$$('.pair video').some(v=>!v.paused))$('#pp').click();}}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')showNav(false);});
const sections=$$('nav a').map(a=>[a,$(a.hash)]);
function navUpdate(){
 const current=sections.filter(([a,s])=>s.getBoundingClientRect().top<Math.min(260,innerHeight/2)).pop();
 sections.forEach(item=>item[0].classList.toggle('active',current===item));
}
window.addEventListener('scroll',navUpdate,{passive:true});
function localize(){
 document.documentElement.lang=en?'en':'zh-CN';
 $$('.lang span')[0].textContent=en?'中文':'EN';
 $$('[data-en]').forEach(x=>{if(!x.dataset.zh)x.dataset.zh=x.textContent;x.textContent=en?x.dataset.en:x.dataset.zh;});
 document.title='TrajPilot · '+$('.hero h2').textContent;
 renderSlides();filters();traceOptions();results();resources();navUpdate();
}
$('#lang').onclick=()=>{en=!en;localize();};
localize();

