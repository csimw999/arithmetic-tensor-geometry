// Licensed under GPL-3.0-or-later: https://www.gnu.org/licenses/gpl-3.0.html
function measure(h,angle){
  const p=[0,Math.cos(angle),.5*Math.cos(angle)+h*Math.sin(angle)];
  return {p,width:Math.max(...p)-Math.min(...p)};
}
function sweep(h,n=720){
  let total=0;
  for(let i=0;i<n;i++)total+=measure(h,Math.PI*(i+.5)/n).width;
  return Math.PI*total/(2*n);
}
function parseHash(hash){
  const m=/^(zh|en)(?:-(.*))?$/.exec(String(hash||'').replace(/^#/,''));
  if(!m)return null;
  const lang=m[1],rest=m[2]===undefined?'start':m[2];
  if(rest==='start')return {lang,chapter:1,section:0};
  if(/^\d+$/.test(rest))return {lang,chapter:1,section:Number(rest)};
  const c=/^ch-(\d+)(?:-(\d+))?$/.exec(rest);
  return c?{lang,chapter:Number(c[1]),section:Number(c[2]||0)}:null;
}
function reader(){
  const one=(selector,root=document)=>root.querySelector(selector);
  const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  let lang='zh', current={chapter:null,section:0}, angle=0, height=Math.sqrt(3)/2;
  const page=()=>one('#'+lang);
  const firstChapter=root=>{const first=one('.chapter',root);return first?Number(first.dataset.chapter):null};
  const chapterEl=()=>{
    const p=page();
    return p&&current.chapter!==null?one(`.chapter[data-chapter="${current.chapter}"]`,p):null;
  };
  function draw(){
    const root=chapterEl();
    if(!root)return;
    const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    const {p,width}=measure(height,a);
    const vertices=[[0,0],[1,0],[.5,height]];
    const origin=[.5,height/2],shift=origin[0]*c+origin[1]*s;
    const scale=142;
    const xy=([x,y])=>[220+scale*(x-origin[0]),150-scale*(y-origin[1])];
    const axis=t=>xy([origin[0]+t*c,origin[1]+t*s]);
    const line=(start,end,color,w,dash='')=>`<line x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
    const dot=([x,y],r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
    const teal='#0d625b',rust='#b94a26';
    let svg=`<polygon points="${vertices.map(xy).join(' ')}" fill="#e6f0e8" stroke="${teal}" stroke-width="2"/>`;
    svg+=line(axis(-.96),axis(.96),'#8aa59d',1.6);
    vertices.forEach((v,i)=>{svg+=line(xy(v),axis(p[i]-shift),'#627b79',1.2,'4 4')});
    svg+=line(axis(Math.min(...p)-shift),axis(Math.max(...p)-shift),rust,5);
    vertices.forEach((v,i)=>{
      const [x,y]=xy(v);
      svg+=dot([x,y],6,teal)+dot(axis(p[i]-shift),3.5,rust);
      svg+=`<text x="${x+[-21,13,-5][i]}" y="${y+[21,21,-13][i]}" font-size="18" fill="${teal}">${'ABC'[i]}</text>`;
    });
    for(const lab of all('.lab',root)){
      const plot=one('.plot',lab);
      if(!plot)continue;
      plot.innerHTML=svg;
      one('.width',lab).value=width.toFixed(3);
      one('.integral',lab).value=sweep(height).toFixed(3);
      one('.exact',lab).value=(.5+Math.hypot(.5,height)).toFixed(3);
      const angleInput=one('.angle',lab),heightInput=one('.height',lab);
      angleInput.value=angle;angleInput.nextElementSibling.value=angle+'°';
      heightInput.value=height;heightInput.nextElementSibling.value=height.toFixed(3);
    }
  }
  const scrollUpdate=()=>{
    const root=chapterEl();
    let section=0;
    if(root)for(const s of all('section',root))if(s.getBoundingClientRect().top<=110)section=Number(s.dataset.index);
    current.section=section;
    if(root)all('nav a',root).forEach((a,i)=>a.classList.toggle('current',i===section-1));
    one('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
  };
  function select(next,chapterKey,sectionIndex){
    const oldRoot=chapterEl();
    const opened=oldRoot&&one('.answers',oldRoot)?one('.answers',oldRoot).open:false;
    const nextPage=one('#'+next);
    if(!nextPage)return;
    let target=one(`.chapter[data-chapter="${Number(chapterKey)}"]`,nextPage);
    if(!target)target=one('.chapter',nextPage);
    if(!target)return;
    const sameChapter=!!oldRoot&&Number(oldRoot.dataset.chapter)===Number(target.dataset.chapter);
    lang=next;
    all('.edition').forEach(el=>el.hidden=el.id!==lang);
    all('.chapter').forEach(el=>el.hidden=true);
    target.hidden=false;
    current={chapter:Number(target.dataset.chapter),section:Number(sectionIndex)||0};
    all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
    document.documentElement.lang=nextPage.lang;
    one('#brand').textContent=lang==='zh'?'算术张量几何导读':'Arithmetic Tensor Geometry';
    one('#outline').textContent=lang==='zh'?'全书目录':'Outline';
    const answers=one('.answers',target);
    if(answers&&sameChapter)answers.open=opened;
    draw();
    const section=current.section>0?one(`section[data-index="${current.section}"]`,target):null;
    if(section)section.scrollIntoView();else window.scrollTo(0,0);
    scrollUpdate();
  }
  const route=()=>{
    const parsed=parseHash(location.hash);
    if(parsed){
      const p=one('#'+parsed.lang);
      if(p&&one(`.chapter[data-chapter="${parsed.chapter}"]`,p))select(parsed.lang,parsed.chapter,parsed.section);
      else select(parsed.lang,firstChapter(p),0);
    }else{
      const p=one('#zh');
      select('zh',firstChapter(p),0);
    }
  };
  for(const el of all('[data-lang]'))el.onclick=()=>{
    if(lang===el.dataset.lang)return;
    scrollUpdate();
    const sec=current.section>0?`-${current.section}`:'';
    location.hash=`${el.dataset.lang}-ch-${current.chapter}${sec}`;
  };
  for(const el of all('#outline,.open-toc'))el.onclick=()=>{
    const dialog=one('dialog',page());
    if(dialog&&!dialog.open){dialog.showModal();dialog.scrollTop=0;}
  };
  for(const el of all('dialog a'))el.onclick=()=>{const dialog=el.closest('dialog');if(dialog&&dialog.open)dialog.close();};
  for(const lab of all('.lab')){
    one('.angle',lab).oninput=e=>{angle=Number(e.target.value);draw();};
    one('.height',lab).oninput=e=>{height=Number(e.target.value);draw();};
    one('.reset',lab).onclick=()=>{angle=0;height=Math.sqrt(3)/2;draw();};
  }
  addEventListener('hashchange',route);
  addEventListener('scroll',scrollUpdate,{passive:true});
  addEventListener('resize',scrollUpdate);
  let oldOpen=false,printAnswers=null;
  addEventListener('beforeprint',()=>{
    const root=chapterEl();
    printAnswers=root?one('.answers',root):null;
    if(printAnswers){oldOpen=printAnswers.open;printAnswers.open=true;}
  });
  addEventListener('afterprint',()=>{if(printAnswers){printAnswers.open=oldOpen;printAnswers=null;}});
  route();
}
if(typeof document!=='undefined')reader();
