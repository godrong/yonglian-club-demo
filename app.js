var gu=Object.defineProperty;var W=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(a){throw n=[a],a}};var qe=(e,t)=>{for(var n in t)gu(e,n,{get:t[n],enumerable:!0})};function Lt(e,t,n){let a=t.map((i,o)=>e+"-"+o);return"<defs>"+t.map(([i,o],l)=>`<linearGradient id="${a[l]}" x1="0" y1="0" x2="0.7" y2="1">
    <stop stop-color="${i}"/><stop offset="1" stop-color="${o}"/></linearGradient>`).join("")+"</defs>"+n(...a.map(i=>"url(#"+i+")"))}function $u(e){return Lt(e,[["#fff4aa","#ff8135"],["#d8f5ff","#58cfe7"]],(t,n)=>{let a=Me(0,0,59,"#310f58")+Me(0,-4,59,ie)+Re(8,i=>qa(0,-4,24+i*4,"#8967d4",1.3,.42))+ee("M0-4L-53-28A58 58 0 0 1-35-50ZM0-4L48 28A58 58 0 0 1 25 48Z",Ve,.12)+Me(0,-4,22,t)+qa(0,-4,17,Ve,1.4,.8)+Me(0,-4,5,ie),s=pe(-7,-14,14,69,6,"#115a89")+V("M0-10V46",n,10)+V("M-2 4V40",ne,1.5,.66)+V("M0 51V57",ie,6)+Oe(0,-18,17,19,ie)+Oe(0,-20,17,18,t)+Re(3,i=>V(`M-13 ${-25+i*6}Q0 ${-21+i*6} 13 ${-25+i*6}`,"#ce541e",1.6,.65))+V("M-16-18Q1-13 16-18",ne,3);return hn(50,120,-22)+te("translate(163 92) rotate(-16)",a)+V("M91 95C87 31 139 10 179 24C213 36 227 60 228 78",ie,9)+V("M90 91C89 30 138 8 179 21C214 33 230 59 230 80",t,8)+te("translate(89 85) rotate(-15)",pe(-6,-8,19,44,8,"#75313c")+pe(-9,-10,18,43,8,t)+V("M-4-3V17",ne,3))+te("translate(226 82) rotate(16)",pe(-12,-8,19,42,8,"#75313c")+pe(-9,-10,19,41,8,t)+V("M5-2V14",ne,3))+V("M166 152Q173 178 232 151T310 146","#74e3ef",4)+te("translate(189 102) rotate(28)",s)+te("translate(253 35) rotate(12)",V("M-3 19V-3L14-11V10",ne,3.6)+Oe(-8,19,7,5,ne)+Oe(9,11,7,5,ne))+me(108,45,.88)+me(229,137,1.1)})}function Ao(e,t){return Lt(e,t?[["#faff98","#a3da19"],["#5351c9","#221654"]]:[["#ffffe5","#f5bd31"],["#ffc755","#ec4634"]],(n,a)=>{let s=e+"-string",i=`<defs><clipPath id="${s}"><ellipse rx="40" ry="51"/></clipPath></defs>`+Oe(-2,3,46,57,ie)+Oe(0,0,46,57,a)+Oe(0,0,40,51,"#326478")+`<g clip-path="url(#${s})">`+Re(13,c=>V(`M${(c-6)*7} -55V55`,ne,1.1,.79))+Re(15,c=>V(`M-43 ${(c-7)*7}H43`,ne,1.1,.79))+"</g>"+V("M-42 3C-44-40-8-69 21-46",ne,3,.9)+V("M36 29Q32 39 23 43",yt,3),o=(t?V("M-36 32L-3 90H3L36 32",ie,9)+V("M-34 33L-3 88H3L34 33",a,6):V("M0 50V114",ie,7)+V("M1 50V114",Ve,3))+pe(-8,t?84:101,16,68,6,ie)+pe(-7,t?83:100,12,65,5,ne)+Re(8,c=>V(`M-7 ${106+c*6}l12 4`,"#437c89",2.5))+pe(-10,151,19,8,3,ie),l=ee("M-11 3L-31-48Q-26-56-18-52Q-14-61-7-55Q-1-62 6-55Q17-60 19-52Q28-56 31-48L11 3Z",ne)+ee("M5 0L20-52L29-50L10 3Z","#a4e2ee")+Re(7,c=>V(`M${(c-3)*3} 0L${(c-3)*9} -49`,"#6aaeba",1.55))+V("M-19-18Q0-12 19-18M-22-25Q0-19 22-25",Ve,3)+ee("M-13-4H13V5C13 22-13 22-13 5Z",n)+pe(-14,-6,28,7,2,ie),r=Me(1,4,25,"#30505b",.4)+Me(0,0,25,n)+V("M-23-8Q-5-6-8-23M23 8Q4 4 8 23",Ve,3.8)+V("M-20-12Q-15-20-5-22",Ve,2,.65);return hn(39,126,-19)+(t?te("translate(177 83) rotate(-38)",o+te("scale(1.06 1)",i)):te("translate(184 75) rotate(41)",o+te("scale(.9 .94)",i)))+(t?te("translate(114 111) rotate(-5)",r):te("translate(121 107) rotate(-27)",l))+me(225,48,1)+me(182,147,.82)+me(251,105,.56)})}function yu(e){return Lt(e,[["#ffbd3d","#f34a1e"],["#ffc672","#f97125"]],(t,n)=>{let a=ee("M0 0L19 50Q36 55 54 50L71 0Z",Ve,.19)+Re(5,i=>V(`M${i*13} 1L${19+i*8} 50M${70-i*13} 1L${53-i*8} 50`,ne,2.2,.89))+V("M-4 0H74",ie,9)+V("M-4-2H74","#ff6834",6);return te("translate(194 66) rotate(-10)",a)+hn(37,138,-27)+te("translate(153 94) rotate(-28)",Me(-2,6,60,"#ab1d18",.4)+Me(0,0,60,t)+ee("M-57-8Q-29-72 28-45Q-17-66-46-36Q-55-23-57-8",n)+ee("M-52 29C-10 65 56 29 56-18A59 59 0 0 1-52 29","#ce3524",.69)+V("M-59 0C-27-7 20 6 59 0M0-59Q-22-4 0 59M-29-51C-1-20-18 24-57 16M22 55C-1 18 13-16 57-17",ie,4.5)+qa(0,0,59,ie,2.4)+V("M-51-17A54 54 0 0 1-21-49",ne,3.8,.77)+V("M-8-53L-6-53",ne,4,.77))+me(235,126,1.1)+me(92,71,.65)})}function wu(e){return Lt(e,[["#ff9164","#f42449"],["#fff0a2","#e8a64a"]],(t,n)=>{let a=ee("M-7 26L-12 112Q-2 118 11 112L7 26Z",ie)+ee("M-6 26L-10 108Q-3 113 9 108L6 26Z",n)+V("M1 50V105","#ce593f",4)+ee("M-12 54C-30 45-47 25-48-3C-51-72 52-72 49-4C49 23 32 45 12 54Z",ie)+ee("M-11 50C-29 40-46 23-46-6C-48-71 50-71 47-7C47 20 30 40 13 50Z",n)+ee("M-12 40C-29 35-44 17-44-7C-46-68 48-68 45-7C45 15 29 35 12 40Z",t)+V("M-36-21Q-31-39-10-42","#ffd4ad",4)+V("M-12 41H13",ne,5);return te("translate(154 75) rotate(33)",a)+te("translate(210 113) rotate(-37)",hn(-76,-8,0)+Me(0,0,22,"#ba2741",.34)+Me(1,-4,22,n)+Me(-5,-10,12,ne,.76)+Me(-9,-14,4,Ve))+me(108,57,.71)+me(229,72,1.1)+me(177,137,.76)})}function ku(e){return Lt(e,[["#52def1","#2255b5"],["#fff289","#ffb328"]],(t,n)=>{let a=Re(25,o=>pe(o*13,0,11,16,4,Math.floor(o/4)%2?ne:"#ff6d3a")),s=Oe(0,5,41,28,ie)+Oe(0,2,41,29,n)+Oe(0,0,34,23,ie)+Oe(0,-1,31,20,t)+ee("M-29-4Q-24-20 1-20L-17 14Q-31 7-29-4M12-19L21-16L1 18H-9Z",Ve,.56)+V("M-21-10Q-15-16-4-16",Ve,3),i=Re(11,o=>qa(83+o*37%177,43+o*59%88,1+o%4,ne,1.6,.72));return te("translate(-7 165) rotate(-18)",a)+i+te("translate(160 100) rotate(19) scale(.94)",V("M-86 0C-125-75 114-96 86 0",ie,14)+V("M-86-1C-125-77 114-97 86-1",n,8)+V("M-14-3Q0-17 14-3",ie,12)+V("M-14-4Q0-18 14-4",n,7)+te("translate(-45 0) rotate(6)",s)+te("translate(45 0) rotate(-6)",s))+V("M50 112Q63 127 89 127M53 125Q75 141 109 137M189 153Q236 161 267 133",Ve,3,.88)+me(131,67,1)+me(236,101,.86)})}function Mu(e){return Lt(e,[["#ffce68","#ff6337"],["#ffffff","#b0d9ea"]],(t,n)=>{let a=ee("M-72-46L-63-34Q-45-21-30-34L-24-40L-18-39Q4-19 27-12L67-6Q88-3 87 12L77 23H-78Q-91 9-82-13L-79-36Z",ie)+ee("M-72-46L-62-34Q-43-17-26-34L-19-36Q5-16 29-10L66-4Q84-1 85 12Q43 19-5 8Q-46 2-82 9L-82-13L-76-35Z",t)+ee("M-53-27Q-31-11-18-31L18-8L1 9L-56 4Z","#ff6635")+ee("M-83-12L-64-31L-35-12L-54-9L-30 5L-82 10Z","#ec4425")+ee("M-67-17L-23-8L14-13L-19 0Z",yt)+ee("M-79-30L-85-45L-78-45L-75-36M-24-32L-31-47L-23-46L-12-33Z",ne)+V("M-22-24L-14-34M-12-18L-4-27M0-13L7-21M11-9L18-16",ne,4.5)+ee("M-82 6Q-40-4-12 5Q22 13 84 7L89 11L85 22Q58 35 12 29Q-12 24-28 24H-82Q-88 17-82 6Z",n)+ee("M-84 20H-32L-11 27H-80ZM5 23Q45 32 86 17L84 23Q44 39 7 30Z",ie)+V("M-71 12H-47M18 19Q41 23 57 17","#6d9ebf",3);return te("translate(162 104) rotate(-21) scale(.965)",a)+hn(29,120,-19)+hn(74,151,-18)+ee("M192 24L170 55L184 52L171 76L209 40L191 45L207 24Z",yt)+me(128,59,.7)+me(242,51,1)})}function xu(e){return Lt(e,[["#ff8c42","#cb2338"],["#fff2ac","#eaa048"]],(t,n)=>{let a=V("M-35 49V-14Q-35-31-18-31H18Q35-31 35-14V49",ie,11)+V("M-35 47V-14Q-35-34-18-34H18Q35-34 35-14V47",ne,8)+V("M-35-13V0M35-13V0M-10-34H10",t,8);return te("translate(199 71)",a)+Oe(178,142,83,9,"#063630",.32)+Me(199,118,26,t)+Me(196,114,12,ne)+Me(196,114,6,"#be242c")+V("M179 110Q182 99 193 96",Ve,3,.8)+te("translate(128 117) rotate(-9)",V("M0 0L22-101",ie,10)+V("M-2 0L20-102","#faf7e6",4)+V("M17-78L22-101",ie,12)+V("M14-79L19-101","#49688f",4)+pe(-33,-13,67,29,7,ie)+pe(-25,-13,50,29,4,n)+V("M-20-8H21",Ve,3,.78)+Oe(30,2,8,14,ie)+Oe(31,2,5,11,"#658095"))+me(233,45,.88)+me(99,79,.82)+me(219,137,.65)})}function Su(e){return Lt(e,[["#ff8b49","#ef243d"],["#fff998","#ffac32"]],(t,n)=>{let a=V("M0-105V-46",yt,2)+pe(-17,-49,34,10,3,n)+pe(-17,38,34,10,3,n)+Re(5,i=>V(`M${(i-2)*2} 51l${(i-2)*2} ${28-i%2*5}`,yt,2.5))+Me(0,52,6,"#f74137")+Oe(0,0,55,43,t)+Re(5,i=>V(`M${(i-2)*9}-40Q${(i-2)*34} 0 ${(i-2)*9} 40`,"#ffd160",1.8,.88))+ee("M0-26L24 0L0 26L-24 0Z",n)+ee("M0-16L9 0L0 16L-9 0Z","#e73643")+V("M-45-16Q-38-31-19-34",Ve,3,.6),s=Re(13,i=>te("rotate("+i*360/13+")",V("M0 6V18M0 23V25",i%2?ne:yt,2)));return te("translate(243 54) scale(.85)",s)+te("translate(93 89)",s)+te("translate(171 79) rotate(9)",a)+V("M16 159Q68 130 115 153T275 118",yt,4,.85)+me(106,126,.83)+me(221,104,1.2)})}function Cu(){let e=Re(30,a=>te("translate("+a*13+" 0)",ee("M-10 9Q-5-7-1-11Q4-17 10-12L13-8L3 11Q-1 18-8 13Z","#bb562c")+ee("M-10 4L-2-10Q4-17 11-11Q4-6 2 4Q-4 11-10 4Z",yt)+V("M-5 4Q-2-8 4-10",ne,2))),t=ee("M-9 8Q-36 39-66 26L-55 42L-66 50Q-32 62 1 13Z","#bb2539")+ee("M-4 8Q-9 48 35 76L33 58L58 60Q27 46 8 7Z","#f84941")+ee("M3 21Q13 42 36 56Q13 36 14 20Z","#ff8453")+pe(-12,-19,24,39,7,"#ff553b")+pe(-7,-21,10,38,4,"#e3293d")+V("M3-13V9","#ffaf5e",3),n=Re(3,a=>V("M"+a*17+"-11l-10 11l10 11",ne,5));return te("translate(158 88) rotate(-13)",te("translate(-47 -46)",n)+te("translate(47 -46) scale(-1 1)",n)+te("translate(-180 0)",e)+t)+me(109,76,.8)+me(214,120,1.05)+me(225,44,.72)}function Iu(e){return Lt(e,[["#fff9a1","#ff9e30"],["#fff9db","#ffce45"]],(t,n)=>{let a=V("M-36 0L-60 2Q-62 43-21 43M36 0H60Q62 43 21 43",t,9)+pe(-8,47,16,46,6,t)+pe(-24,84,48,12,4,n)+pe(-34,92,68,17,4,ie)+pe(-15,96,30,9,2,yt)+ee("M-42-8C-39 88 39 88 42-8Z",t)+V("M-32 0Q-30 28-17 37",ne,5)+pe(-47,-13,94,12,6,n)+ee("M0 4L6 14L18 16L9 25L11 36L0 31L-11 36L-9 25L-18 16L-6 14Z","#fb6a3c");return te("translate(162 45) rotate(8)",a)+me(217,111,1.3)+me(100,92,.88)+me(196,23,.64)})}function ju(){return te("translate(155 89) rotate(35)",pe(-45,-60,94,125,6,"#185761")+pe(-50,-62,94,125,6,ne)+pe(-46,-55,86,110,4,"#fffbe2")+V("M-32 27Q-10-22 21-29Q-26-28-27-1Q-22 15 18 7Q19 24-6 39",ie,7)+pe(21,33,11,11,2,"#df4821"))+te("translate(192 88) rotate(32)",pe(-7,-83,14,100,6,ie)+pe(-4,-79,7,88,4,"#ef9841")+pe(-10,8,20,12,2,yt)+ee("M-8 20Q-23 40 3 63Q2 51 11 43Q20 31 8 20Z",ie)+ee("M-8 20Q-16 28-8 40L-1 32 11 40Q16 28 8 20Z",ne))}function qu(){return V("M74 124C-5 59 166-20 228 39C301 113 101 104 207 135Q249 150 279 127","#e33664",9)+V("M74 122C-5 57 166-22 228 37C301 111 101 102 207 133Q249 148 279 125","#ffca69",5)+Me(164,35,10,ie)+Me(158,51,13,ne)+V("M101 49Q133 76 161 72Q192 65 205 36M161 69L156 99L119 147M159 98Q193 107 211 90",ne,9)+ee("M146 70L172 68L168 88Q181 98 209 100Q187 130 162 118Q136 108 106 117Q128 105 149 86Z",ie)+ee("M151 86L168 88Q185 109 210 98Q182 136 159 115Q137 101 106 117Q134 93 151 86Z","#fc517d")+me(98,78,1.3)+me(227,68,.75)}function Dt(e,t){let n=d=>Tu.find(([f])=>f.test(d||"")),[,a,s,i,o]=n(e?.name)||n(t||e?.clubName)||Lu,l="club-illustration-"+ ++vu,r=l+"-bg",c=l+"-dots";return`<svg xmlns="http://www.w3.org/2000/svg" class="yl-activity-art" viewBox="0 0 320 180"
    width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
    fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${r}" x1="0" y1="0.45" x2="1" y2="0.6">
        <stop stop-color="${a}"/><stop offset="1" stop-color="${s}"/>
      </linearGradient>
      <pattern id="${c}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
        <circle cx="2" cy="2" r="1.3" fill="#fff"/>
      </pattern>
    </defs>
    <path d="M0 0H320V180H0Z" fill="url(#${r})"/>
    <path d="M46 180L180 0H290L162 180Z" fill="${i}" opacity=".1"/>
    <path d="M0 174Q127 155 242 0H320V180H0Z" fill="${i}" opacity=".18"/>
    <path d="M0 65L122 85L0 180ZM241 180L320 60V180Z" fill="url(#${c})" opacity=".28"/>
    <circle cx="175" cy="91" r="73" fill="${i}" opacity=".24"/>
    ${Re(4,d=>V(`M-16 ${145+d*13}Q204 ${126+d*11} 329 ${-36+d*18}`,ne,1.4,.52))}
    ${V("M50 162L99 150M269 74L298 50M262 68L276 55",ne,4,.66)}
    ${Me(60,103,4,i)+Me(264,130,5,i)+me(289,99,.76)}
    ${o(l)}
  </svg>`}var vu,Re,te,ee,V,Me,Oe,pe,qa,ie,ne,Ve,yt,me,hn,Tu,Lu,Rn=W(()=>{vu=0,Re=(e,t)=>Array.from({length:e},(n,a)=>t(a)).join(""),te=(e,t)=>`<g transform="${e}">${t}</g>`,ee=(e,t,n=1)=>`<path d="${e}" fill="${t}" opacity="${n}"/>`,V=(e,t,n,a=1)=>`<path d="${e}" stroke="${t}" stroke-width="${n}" opacity="${a}"/>`,Me=(e,t,n,a,s=1)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${a}" opacity="${s}"/>`,Oe=(e,t,n,a,s,i=1)=>`<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${a}" fill="${s}" opacity="${i}"/>`,pe=(e,t,n,a,s,i)=>`<rect x="${e}" y="${t}" width="${n}" height="${a}" rx="${s}" fill="${i}"/>`,qa=(e,t,n,a,s,i=1)=>`<circle cx="${e}" cy="${t}" r="${n}" stroke="${a}" opacity="${i}" stroke-width="${s}"/>`,ie="#182350",ne="#fff6df",Ve="#fff",yt="#ffdc55",me=(e,t,n)=>te(`translate(${e} ${t}) scale(${n})`,ee("M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11",ne)),hn=(e,t,n)=>te(`translate(${e} ${t}) rotate(${n})`,V("M0 0H41M21 8H55M-15 8H7M-14 15H24",Ve,2,.8));Tu=[[/舞蹈|街舞|健美操/,"#922767","#fe849c","#ffe69a",qu],[/书画|绘画|书法|国画/,"#116465","#62c8b3","#dafcaa",ju],[/羽毛球|羽球/,"#007d79","#25c5a9","#e4fd78",e=>Ao(e,!1)],[/乒乓|乒赛/,"#177387","#43d6bc","#d3ff95",wu],[/篮球|三人篮/,"#ee5130","#ffb047","#ffdf8a",yu],[/游泳|泳池|泳姿|自由泳|蛙泳|泳道/,"#1852d3","#28cde4","#aafafa",ku],[/网球/,"#3358c1","#85aafa","#a9fdca",e=>Ao(e,!0)],[/门球/,"#006f70","#83d65f","#f5ef85",xu],[/拔河/,"#4533a5","#9679ea","#ffc974",Cu],[/跑步|慢跑|长跑|夜跑|乐跑|健跑|悦跑|跑团|跑吧|马拉松|晨跑|越野|徒步|健步/,"#2140ae","#4289f8","#9bdcff",Mu],[/新春|团拜|春晚|元宵|迎新|春节/,"#9f1048","#fa5356","#ffda73",Su],[/合唱|唱歌|管弦乐|器乐|声乐|乐团|音乐|歌唱|歌咏|歌会|歌手|演出|展演|舞台|汇演/,"#5033b2","#9982fc","#ffbdef",$u]],Lu=[null,"#2d4b9a","#58b5ea","#b7edff",Iu]});function Bt({esc:e},t,{joined:n=!0}={}){let{id:a,name:s,members:i,profile:o={}}=t,{organization:l,founded:r,intro:c}=o,d=[l,Number.isInteger(i)?`${i} 名会员`:"",r?"成立于 "+r.replace(/^(\d{4})-0?(\d+)-0?(\d+)$/,"$1年$2月$3日"):""].filter(Boolean),f=Object.keys(Ho).filter(p=>o[p]).map(p=>{let h=e(o[p]),v=p==="trainingTime"?h.replace(/\d{1,2}[:：]\d{2}\s*[-–至~～]\s*\d{1,2}[:：]\d{2}/g,'<span class="cp-time">$&</span>'):h;return`<div><dt>${Hu(p)}${Ho[p]}</dt><dd>${v}</dd></div>`}).join(""),u=c?.trim()||"",m=u.length>110||u.split(`
`).length>4,b=m?[...u.replace(/\s+/g," ")].slice(0,88).join(""):"",g=m?`<details class="cp-long"><summary><span>${e(b)}…</span><b>展开简介</b><b>收起简介</b></summary><div>${e(u)}</div></details>`:e(u);return`<div class="cp-card" data-club-card="${e(a)}" role="group" aria-label="${e(s)}">
    <div class="cp-heading">
      <span class="cp-art" aria-hidden="true">${Dt({name:s,clubId:a},s)}</span>
      <div class="cp-caption"><h3>${e(s)}</h3>${d.length?`<div>${e(d.join(" · "))}</div>`:""}</div>
      ${n?'<span class="cp-joined">已加入</span>':""}
    </div>
    ${u?`<div class="cp-intro">${g}</div>`:""}
    ${f?`<dl class="cp-facts">${f}</dl>`:""}
    ${!f&&!u?'<div class="cp-blank">简介与训练安排待俱乐部补充</div>':""}
  </div>`}var Au,Ho,Hu,On=W(()=>{Rn();Au={trainingTime:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",location:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",contact:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v1",requirements:"M8 5H5v16h14V5h-3M9 3h6v4H9zM9 14l2 2 4-5"},Ho={trainingTime:"常规训练",location:"训练地点",contact:"联系信息",requirements:"入会说明"},Hu=e=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Au[e]}"/></svg>`});var Eo={};qe(Eo,{openClubProfile:()=>Pu});function Eu([e,t,n,a,s]){let i=`name="${e}" maxlength="${n}" placeholder="${s}"`;return`<label class="cpe-${e}"><span>${t}${a?`<small><span data-length="${e}">0</span> / ${n}</small>`:""}</span>
    ${a?`<textarea ${i} rows="${a}"></textarea>`:`<input ${i}>`}</label>`}function Pu(e,t){if(!["M002","M004"].includes(e.role)||document.querySelector(".cpe-page[open]"))return;let n=e.data.clubs,a=n.find(S=>S.id===t)||n.find(S=>S.id==="C21")||n[0];if(!a?.profile)return e.toast("暂时无法读取俱乐部资料，请刷新页面。");let s=document.createElement("dialog");s.className="cpe-page",s.setAttribute("aria-labelledby","cpe-title"),s.innerHTML=`<header class="cpe-top">
    <button data-profile-back><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>返回</button>
    <h1 id="cpe-title" tabindex="-1" autofocus>俱乐部资料</h1>
    <button class="cpe-primary" data-profile-save form="cpe-form" type="submit">保存修改</button>
  </header>
  <main class="cpe-body">
    <div class="cpe-message" role="status" hidden><span></span><button data-profile-reload hidden>加载最新资料</button></div>
    <form id="cpe-form" autocomplete="off">
      <div class="cpe-selection">
        <label>编辑俱乐部
          <select name="profileClub">${n.map(S=>`<option value="${e.esc(S.id)}">${e.esc(S.name)}</option>`).join("")}</select>
        </label>
        <p class="cpe-meta"></p>
      </div>
      ${Ta.map(Eu).join("")}
      <p class="cpe-hint">常规训练信息仅供参考，修改资料不会调整已发布的排期。</p>
    </form>
    <section class="cpe-preview">
      <h2>会员端预览</h2>
      <p>保存后，会员可在「我的队伍」和入会申请页查看。</p>
      <div data-profile-preview></div>
    </section>
  </main>
  <dialog class="cpe-check" aria-labelledby="cpe-discard-title">
    <h2 id="cpe-discard-title">放弃未保存的修改？</h2>
    <p></p>
    <div><button data-profile-stay autofocus>继续编辑</button><button data-profile-discard class="cpe-primary">放弃修改</button></div>
  </dialog>`;let i=S=>s.querySelector(S),o=i("form"),l=o.elements.profileClub,r=i("[data-profile-preview]"),c=i("[data-profile-back]"),d=i("[data-profile-save]"),f=i("[data-profile-reload]"),u=i(".cpe-message"),m=i(".cpe-check"),b=!1,g=!1,p=!1;function h(S="",N=!1){u.hidden=!S,u.querySelector("span").textContent=S,u.classList.toggle("cpe-error",N),f.hidden=!p,S&&(s.scrollTop=0)}function v(){return Object.fromEntries(Ta.map(([S])=>[S,o.elements[S].value.trim()]))}function $(){let S=v();g=Ta.some(([j])=>S[j]!==a.profile[j]),d.disabled=b||!g||p;for(let j of o.querySelectorAll("[data-length]"))j.textContent=o.elements[j.dataset.length].value.length;let N=r.querySelector("details[open]");r.innerHTML=Bt(e,{...a,profile:{...a.profile,...S}},{joined:!1});let T=r.querySelector("details");N&&T&&(T.open=!0)}function k(S){a=S,l.value=a.id;let{profile:N}=a;for(let[T]of Ta)o.elements[T].value=N[T];i(".cpe-meta").textContent=N.updatedAt?`${N.updatedBy==="M004"?"后台管理员":"俱乐部负责人"}于 ${N.updatedAt.slice(0,16)} 更新`:"首次编辑 · 可填写或修改下方的公开信息",p=!1,h(),$()}function M(S){b=S,o.inert=b,c.disabled=f.disabled=b,d.disabled=b||!g||p}function w(S){if(!b){if(!g)return S();m.querySelector("p").textContent=`${a.name}的修改尚未保存，放弃后将无法恢复。`,i("[data-profile-discard]").onclick=()=>{m.close(),S()},m.showModal()}}async function x(S){M(!0);try{let T=(await e.fresh()).clubs.find(j=>j.id===S);if(!T?.profile)throw Error("暂时无法读取该俱乐部资料，请稍后重试。");k(T),s.scrollTop=0}catch(N){h(N.message,!0)}finally{M(!1)}}l.onchange=()=>{let S=l.value;l.value=a.id,S!==a.id&&w(()=>x(S))},f.onclick=()=>w(()=>x(a.id)),o.oninput=S=>{S.target!==l&&(p||h(),$())},o.onsubmit=async S=>{if(S.preventDefault(),!(b||!g||p)){M(!0),d.textContent="保存中…";try{let{profile:N}=await e.act("clubProfile.save",{clubId:a.id,version:a.profile.version,...v()});k({...a,profile:{...a.profile,...N}}),h(`${a.name}资料已保存，会员端已更新。`)}catch(N){p=N.status===409,h(p?"该俱乐部的资料已被其他人修改。请先复制需要保留的内容，再加载最新资料。":N.message,!0);return}finally{d.textContent="保存修改",M(!1)}try{await e.refresh()}catch{h("资料已保存，请刷新页面查看最新内容。")}}};let y=()=>w(()=>s.close()),I=S=>{g&&(S.preventDefault(),S.returnValue=!0)};c.onclick=y,i("[data-profile-stay]").onclick=()=>m.close(),s.oncancel=S=>{S.preventDefault(),y()},s.onclose=()=>{window.removeEventListener("beforeunload",I),s.remove()},k(a),document.body.append(s),s.showModal(),window.addEventListener("beforeunload",I)}var Ta,Po=W(()=>{On();Ta=[["intro","俱乐部简介",600,4,"介绍俱乐部特色、主要活动和适合人群"],["trainingTime","常规训练时间",120,0,"训练日与时间段"],["location","训练地点",120,0,"场馆及集合地点"],["contact","联系信息",80,0,"对会员公开的联系人或联系渠道"],["requirements","入会说明",240,3,"申请条件、需要准备的物品等"]]});var Te,Vn,Qn,gn,Ye,_t=W(()=>{Te="对外授课或交流",Vn=["组织","参与","协办",Te,"其他"],Qn=["国家级","省级","苏州市级","张家港市级","市级","村级","公司级","其他"],gn=["国家级","省级","市级","县级","镇级","村级","公司级","其他"],Ye={serviceUnit:"服务单位",lecturers:"授课或交流人员",teachingHours:"授课课时"}});function Do({role:e,data:t,esc:n}){if(e!=="M001")return"";let a=t.coachProfile;return`<section class="acp-card" aria-labelledby="acp-heading">
    <div><h2 id="acp-heading">${Nu}AI教练 · 个人资料</h2>
      ${a?"":"<p>填写身体信息，帮助 AI教练推荐活动和训练。</p>"}</div>
    <button type="button" data-coach-profile aria-haspopup="dialog">${a?"修改资料":"填写资料"}</button>
    ${a?`<dl>${[...As,["gender","性别",""]].map(([s,i,o])=>`<div><dt>${i}</dt><dd>${n(a[s])}${o?` <small>${o}</small>`:""}</dd></div>`).join("")}</dl>`:""}
  </section>`}function No(e,t){let n=e.data.coachProfile,a=document.createElement("dialog");a.className="acp-editor",a.setAttribute("aria-labelledby","acp-title"),a.innerHTML=`<header><h2 id="acp-title">AI教练 · 个人资料</h2>
    <button type="button" data-close aria-label="关闭">×</button></header>
    <form autocomplete="off">
      <div class="acp-numbers">${As.map(([f,u,m,b])=>`<label>${u}
        <span><input type="number" name="${f}" aria-label="${u}（${m}）" required max="${b}"
          ${f==="age"?'inputmode="numeric" min="1" step="1"':'inputmode="decimal" min="0.1" step="0.1"'}
          value="${e.esc(n?.[f]??"")}">${m}</span></label>`).join("")}</div>
      <fieldset><legend>性别</legend>
        <div class="acp-options">${["男","女","其他","不透露"].map(f=>`<label>
          <input type="radio" name="gender" value="${f}" required ${n?.gender===f?"checked":""}>
          <span>${f}</span></label>`).join("")}</div>
      </fieldset>
      <p>资料保存在本机。仅当你主动向外部 AI 发送咨询时，这四项资料才会随问题一起发送。</p>
      <footer>${n?'<button type="button" data-remove>删除资料</button>':""}
        <button type="button" data-cancel>取消</button><button type="submit">保存资料</button></footer>
    </form>
    <div class="acp-confirm" hidden>
      <p>删除后，AI教练将无法使用这份资料。再次使用时需要重新填写。</p>
      <footer><button type="button" data-keep>保留资料</button><button type="button" data-delete>确认删除</button></footer>
    </div>
    <p role="alert" hidden></p>`;let s=f=>a.querySelector(f),i=s("form"),o=s(".acp-confirm"),l=s("[role=alert]"),r=!1;function c(f){i.hidden=f,o.hidden=!f,l.hidden=!0,s("h2").textContent=f?"删除个人资料？":"AI教练 · 个人资料",s(f?"[data-keep]":"[data-remove]").focus()}async function d(f=!1){if(r)return;let u=f?null:Object.fromEntries(new FormData(i));if(u)for(let[b]of As)u[b]=Number(u[b]);r=!0,l.hidden=!0;let m=a.querySelectorAll("input,button");m.forEach(b=>b.disabled=!0);try{f?await e.act("coach.profile.clear"):await e.act("coach.profile.save",{profile:u})}catch(b){l.textContent=b.message,l.hidden=!1,r=!1,m.forEach(g=>g.disabled=!1);return}a.close();try{await e.refresh(),f||await t?.(),e.toast(f?"个人资料已删除":"个人资料已保存")}catch{e.toast("资料已更新，请刷新页面查看")}}s("[data-close]").onclick=s("[data-cancel]").onclick=()=>a.close(),n&&(s("[data-remove]").onclick=()=>c(!0),s("[data-keep]").onclick=()=>c(!1),s("[data-delete]").onclick=()=>d(!0)),i.onsubmit=f=>{f.preventDefault(),d()},a.oncancel=f=>{r&&f.preventDefault()},a.onclose=()=>a.remove(),document.body.append(a),a.showModal()}function Bo(e,t,{open:n=!1,onSaved:a}={}){let s=e.querySelector("[data-coach-profile]");t.role!=="M001"||!s||(s.onclick=()=>No(t),n&&No(t,a))}var As,Nu,Hs=W(()=>{As=[["height","身高","cm",300],["weight","体重","kg",600],["age","年龄","岁",130]],Nu=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
  <path d="M10 4c1.1 6.5 2.6 8 9 9-6.4 1-7.9 2.5-9 9-1.1-6.5-2.6-8-9-9 6.4-1 7.9-2.5 9-9Z"/><path d="M19 2v6m-3-3h6"/>
</svg>`});function Ro({date:e,endDate:t,frequency:n="daily",weeks:a}){if(!_o(e))return{error:"请选择有效的开始日期"};if(e<"2026-07-01"||e>"2026-12-31")return{error:"训练请选 2026 年下半年，上半年为只读月度台账"};if(n!=="daily"&&n!=="weekly")return{error:"请选择每天或每周训练"};let s=Date.parse(e);if(t===void 0)if(a!==void 0){if(!Number.isInteger(a)||a<1||a>12)return{error:"每次可连续排 1–12 周"};n="weekly",t=Es(s+(a-1)*7*864e5)}else t=e;if(!_o(t))return{error:"请选择有效的结束日期"};if(t<e)return{error:"结束日期不能早于开始日期"};if(t>"2026-12-31")return{error:"训练排期不能跨年，请调整结束日期"};let i=Date.parse(t),o=(n==="weekly"?7:1)*864e5,l=[];for(let r=s;r<=i;r+=o)l.push(Es(r));return{days:l,endDate:t,frequency:n}}var Es,_o,Oo=W(()=>{Es=e=>new Date(e).toISOString().slice(0,10),_o=e=>typeof e=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&Number.isFinite(Date.parse(e))&&Es(Date.parse(e))===e});var Qo={};qe(Qo,{openBoard:()=>Bu});function Du(e){return e?e.kind==="training"?["training","训练"]:e.kind==="event"?e.status==="待审批"?["pending","活动预占"]:["event","活动占用"]:e.name==="场馆自留"?["held","场馆自留"]:["booking","历史预约"]:["free","空闲"]}async function Bu(e,t,n){let{esc:a}=e,s=Vo(t)?t:Ps(),i=e.data,o=!1,l=document.createElement("dialog");l.className="vb-board",l.setAttribute("aria-label","场地情况"),l.innerHTML=`<header><div>
    <button data-vb="back">‹ 返回</button><h2>场地情况</h2>
    <button data-vb="refresh">刷新</button>
  </div></header>
  <section class="vb-body">
    <div class="vb-top">
      <div><h3>本机排期 <span>本地演示</span></h3>
      <p>仅显示本机占用，不代表微信余量。请在训练申请中预约场地。</p></div>
      <button data-vb="wechat">永联文体馆 · 微信小程序场次 <span aria-hidden="true">→</span></button>
    </div>
    <div class="vb-tools">
      <div class="vb-date">
        <button data-vb="prev" aria-label="前一天">‹</button>
        <input type="date" data-vb="date" aria-label="排期日期" min="2000-01-01" max="2099-12-31">
        <button data-vb="next" aria-label="后一天">›</button>
        <button data-vb="today">今天</button>
      </div>
      <div class="vb-count" aria-live="polite"></div>
    </div>
    <p class="vb-notice" role="status"></p>
    <div class="vb-matrix" role="region" aria-label="场地时段表" tabindex="0"></div>
  </section>`;let r=b=>l.querySelector(b),c=r("[data-vb=date]"),d=r(".vb-notice");function f(){c.value=s,r("[data-vb=prev]").disabled=s===c.min,r("[data-vb=next]").disabled=s===c.max,r("[data-vb=today]").setAttribute("aria-pressed",s===Ps());let{venues:b,slots:g,occupied:p}=i.leisure,h=new Map(i.clubs.map(M=>[M.id,M.name])),v=new Map(p.filter(M=>M.date===s).map(M=>[M.venueId+"|"+M.slot,M])),$=0;function k(M,w){let x=v.get(M.id+"|"+w),[y,I]=Du(x);x&&$++;let S=x?.name,N=h.get(x?.clubId)||x?.clubId;return`<td data-slot="${a(w)}" data-state="${y}">
        <time>${a(w)}</time><span>${I}</span>
        ${S&&S!==I?`<strong>${a(S)}</strong>`:""}
        ${N?`<small>${a(N)}</small>`:""}
      </td>`}r(".vb-matrix").innerHTML=`<table aria-label="${s} 场馆排期">
      <thead><tr><th scope="col">场地 / 北京时间</th>${g.map(M=>`<th scope="col">${a(M)}</th>`).join("")}</tr></thead>
      <tbody>${b.map(M=>`<tr data-venue-id="${a(M.id)}"><th scope="row">${a(M.name)}</th>${g.map(w=>k(M,w)).join("")}</tr>`).join("")}</tbody>
    </table>`,r(".vb-count").innerHTML=`${b.length} 处场地 <span>空闲 <b>${b.length*g.length-$}</b> 场次</span><span>占用 <b>${$}</b> 场次</span>`}async function u(){if(!(o||!l.open)){o=!0,r("[data-vb=refresh]").disabled=!0,d.textContent="";try{i=await e.fresh(),l.open&&f()}catch{d.textContent="刷新失败，当前显示上次读取的排期，请稍后重试。"}finally{o=!1,r("[data-vb=refresh]").disabled=!1}}}function m(b){i.revision!==b.detail&&!document.hidden&&u()}c.addEventListener("change",()=>{c.validity.valid&&Vo(c.value)&&(s=c.value),f()}),l.addEventListener("click",b=>{let g=b.target.closest("button")?.dataset.vb;if(g==="back")return l.close();if(g==="refresh")return u();if(g==="wechat")return n(s);["prev","next","today"].includes(g)&&(s=g==="today"?Ps():new Date(Date.parse(s)+(g==="next"?1:-1)*864e5).toISOString().slice(0,10),f())}),l.addEventListener("close",()=>{document.removeEventListener("yl-revision",m),l.remove()},{once:!0}),document.addEventListener("yl-revision",m),document.body.append(l),f(),l.showModal(),await u()}var Ps,Vo,Fo=W(()=>{Ps=()=>new Date(Date.now()+288e5).toISOString().slice(0,10),Vo=e=>/^20\d\d-\d\d-\d\d$/.test(e)&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e});var Zo={};qe(Zo,{editVenue:()=>Ru});async function Ru(e,t,n){if(e.role!=="M004")return e.toast("仅场馆管理员可核对和更新场次");let{esc:a,act:s}=e,{date:i,now:o}=t,l=new Map,r=C=>JSON.stringify([C.court,C.start,C.end]),c=t.records.filter(C=>C.sport===n),[d,f,u,m]=_u[n]||[[]];for(let C=f;C<=u;C+=m)for(let P of d){let D={court:P,start:Uo(C),end:Uo(C+m)};l.set(r(D),D)}for(let{court:C,start:P,end:D,status:Z,remaining:U,price:J}of c){let _={court:C,start:P,end:D};l.set(r(_),{..._,old:{status:Z,remaining:U,price:J}})}let b=document.createElement("dialog");b.className="ve-editor",b.setAttribute("aria-label","小程序场次核对");let g=C=>b.querySelector(C),p="",h=null,v=!1,$=[],k=!1,M=(C,P,D="")=>"<label>"+P+'<input name="'+C+'" '+D+"></label>";b.innerHTML=`<header><div><h2>${a(n)} · 场次核对</h2><small>永联文体馆　${a(i)}　北京时间</small></div>
    <button data-close aria-label="关闭">×</button></header>
    <section class="ve-tools">
      <div class="ve-line">
        ${[...Ns,"撤销核对","详情"].map((C,P)=>`<button data-mode="${C}" data-status="${P}" aria-pressed="${p===C}">${C}</button>`).join("")}
        ${c.length?"<button data-review>复核全部旧记录</button>":""}
      </div>
      <p>对照小程序选择状态后点格子，点击时间或场地可批量标记。灰色为未核对，点「详情」可填余量和价格。</p>
      <details ${l.size?"":"open"}><summary>增补或修改单场</summary>
        <form class="ve-line">
          ${M("court",n==="课程"?"课程 / 场地":"场地",'maxlength="80" required list="ve-courts"')}
          <datalist id="ve-courts"></datalist>
          ${M("start","开始",'type="time" required')}${M("end","结束",'type="time" required')}
          <label>状态<select name="status" required><option value="">请选择</option>${Ns.map(C=>"<option>"+C+"</option>").join("")}</select></label>
          ${M("remaining","余量",'type="number" min="0" step="1" placeholder="未知留空"')}
          ${M("price","价格",'maxlength="40" placeholder="按原文填写"')}
          <button class="ve-save">记入表格</button><button type="reset" data-clear>清空输入</button>
        </form>
      </details>
    </section>
    <div class="ve-grid"></div>
    <footer>
      <div class="ve-line">${M("checkedAt","核对时间（北京）",'type="datetime-local" required step="1" value="'+a(o.replace(" ","T"))+'"')}
      <div class="ve-count"></div></div>
      <div class="ve-warning" role="alert"></div>
      <div class="ve-line">
        <label class="ve-confirm"><input type="checkbox" name="verified"> 我已对照小程序核实所选场次，确认整批替换当日此项目记录</label>
        <button data-save class="ve-save" disabled>保存核对结果</button>
      </div>
    </footer>`;let w=g(".ve-grid"),x=g("form"),y=g("[name=verified]"),I=g("[data-save]"),S=C=>x.elements.namedItem(C),N=C=>g(".ve-warning").textContent=C;function T(){let C=$.filter(D=>D.mark).length,P=$.filter(D=>D.old&&!D.mark).length;g(".ve-count").textContent="已核对 "+C+" / "+$.length+" 场"+(P?" · 保存后移除 "+P+" 条未复核旧记录":""),I.disabled=v||k||!C||!y.checked||!g("[name=checkedAt]").value}function j(){y.checked=!1,N(""),T()}function L(){$=Array.from(l.values());let C=[...new Set($.map(J=>J.court))],P=[...new Set($.map(J=>J.start+"–"+J.end))].sort(),D=new Map($.map((J,_)=>[r(J),_]));if(g("#ve-courts").innerHTML=C.map(J=>'<option value="'+a(J)+'"></option>').join(""),!$.length){w.innerHTML="<p>请按小程序显示的实际场次录入。尚未核对任何场次。</p>",j();return}let Z=C.map((J,_)=>`<th><button data-col="${_}">${a(J)}</button></th>`).join(""),U=P.map((J,_)=>{let[q,E]=J.split("–"),R=C.map(B=>{let O=D.get(r({court:B,start:q,end:E}));if(O==null)return"<td></td>";let G=$[O],se=G.mark||G.old,re=G.mark?Ns.indexOf(se.status):-1,ue=a(B)+" "+J,de=se?(G.mark?"":"原 ")+se.status:"—",Se=se?[se.remaining==null?"":"余 "+se.remaining,se.price].filter(Boolean).join(" · "):"";return`<td><button data-cell="${O}" data-status="${re}" aria-label="${ue} ${de}" title="${ue} ${a(Se)}">${de}${Se?"<small>"+a(Se)+"</small>":""}</button></td>`}).join("");return`<tr><th><button data-row="${_}">${J}</button></th>${R}</tr>`}).join("");w.innerHTML=`<table><thead><tr><th><button data-all>全表</button></th>${Z}</tr></thead><tbody>${U}</tbody></table>`,j()}function A(C){let P={...C,...C.mark||C.old};for(let D of["court","start","end","status","remaining","price"])S(D).value=P[D]??"";g("details").open=!0,S("remaining").focus()}function H(C){if(k)return N("请先将单场信息记入表格，或清空输入");if(!p)return N("请先在上方选择核对状态或「详情」");if(p==="详情")return C.length!==1?N("请选择一个具体场次编辑详情"):A(C[0]);for(let P of C)p==="撤销核对"?delete P.mark:P.mark?.status!==p&&(P.mark={status:p,price:"",remaining:null});L()}return x.oninput=()=>{k=!0,j(),N("单场修改尚未记入表格")},x.onreset=()=>{k=!1,j()},x.onsubmit=C=>{if(C.preventDefault(),v)return;let{court:P,start:D,end:Z,status:U,price:J,remaining:_}=Object.fromEntries(new FormData(x)),q=_===""?null:Number(_);if(!P.trim()||D>=Z)return N("请填写场地名称，结束时间应晚于开始时间");if(U==="可约"&&q===0||U==="已满"&&q>0)return N("请检查余量和状态是否一致");let E={court:P.trim(),start:D,end:Z},R=r(E);l.set(R,{...l.get(R),...E,mark:{status:U,price:J.trim(),remaining:q}}),L(),g('[data-cell="'+$.indexOf(l.get(R))+'"]').scrollIntoView({block:"nearest",inline:"nearest"}),x.reset()},y.onchange=T,g("[name=checkedAt]").oninput=j,b.onclick=async C=>{let P=C.target.closest("button");if(!P||v)return;let D=P.dataset;if("close"in D)return b.close();if(D.mode&&(p=D.mode,b.querySelectorAll("[data-mode]").forEach(Z=>Z.setAttribute("aria-pressed",Z===P)),N("")),"review"in D){if(k)return N("请先将单场信息记入表格，或清空输入");for(let Z of $)Z.old&&!Z.mark&&(Z.mark={...Z.old});L()}if("cell"in D)return H([$[D.cell]]);if("all"in D)return H($);if("row"in D||"col"in D){let Z="row"in D?P.closest("tr").querySelectorAll("[data-cell]"):w.querySelectorAll("tbody tr td:nth-child("+(Number(D.col)+2)+") [data-cell]");return H(Array.from(Z,U=>$[U.dataset.cell]))}if("save"in D&&y.checked&&!I.disabled){let Z=$.filter(U=>U.mark).map(({court:U,start:J,end:_,mark:q})=>({court:U,start:J,end:_,...q}));v=!0,I.disabled=!0,b.inert=!0;try{h=await s("venue.update",{date:i,sport:n,rows:Z,checkedAt:g("[name=checkedAt]").value.replace("T"," ")}),b.close()}catch(U){N(U.message)}finally{b.inert=!1,v=!1,T()}}},b.oncancel=C=>{v&&C.preventDefault()},L(),document.body.append(b),b.showModal(),new Promise(C=>b.onclose=()=>{b.remove(),C(h)})}var Ns,Fn,Uo,_u,zo=W(()=>{Ns=["可约","已满","未开放","不可约"],Fn=(e,t)=>Array.from({length:e},(n,a)=>t(a+1)),Uo=e=>String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0"),_u={羽毛球:[["南区","北区"].flatMap(e=>Fn(4,t=>e+t+"号")),360,1200,60],篮球:[["南","北"].flatMap(e=>Fn(6,t=>e+(t===1?"半场":"-"+t))),480,1200,60],桌球:[Fn(6,e=>"桌球"+e),480,1200,60],乒乓球:[Fn(5,e=>"乒乓球"+e),360,1200,60],射击:[Fn(10,e=>"射击"+e),540,1230,30],健身房:[["健身房"],360,1200,60]}});function Aa(e,t){let n=t.personId??t.role;if(n==="M004"||!("IntersectionObserver"in window))return;let a=new Date(Date.now()+8*36e5).toISOString().slice(0,10);Ds!==a&&(La.clear(),Ds=a);let s=new Set(t.data.leisure.posts.filter(u=>u.author!==n).map(u=>u.id)),i=[...e.querySelectorAll("article[data-post]")].filter(u=>s.has(Number(u.dataset.post))&&!La.has(n+":"+u.dataset.post));if(!i.length)return;let o=new Map,l=new IntersectionObserver(u=>{for(let{target:m,intersectionRatio:b}of u)b>=.2?o.set(m,performance.now()):o.delete(m);c()},{threshold:.2,rootMargin:e.closest("dialog")?"0px":"-60px 0px -48px"}),r;function c(){if(clearTimeout(r),!o.size||document.hidden)return;let u=o.values().next().value;r=setTimeout(d,Math.max(0,Math.ceil(u+800-performance.now())))}function d(){if(document.hidden||!e.isConnected)return;let u=[],m=document.querySelector("dialog[open]");if(!(m&&!m.contains(e))){for(let[b,g]of o)if(!(performance.now()-g<800)&&(o.delete(b),l.unobserve(b),u.push(Number(b.dataset.post)),u.length===50))break;u.length&&t.act("leisure.view",{ids:u}).then(()=>{Ds===a&&u.forEach(b=>La.add(n+":"+b))}).catch(()=>{}),c()}}function f(){if(clearTimeout(r),l.disconnect(),o.clear(),!document.hidden&&e.isConnected)for(let u of i)La.has(n+":"+u.dataset.post)||l.observe(u)}return document.addEventListener("visibilitychange",f),document.addEventListener("close",f,!0),f(),()=>{clearTimeout(r),l.disconnect(),document.removeEventListener("visibilitychange",f),document.removeEventListener("close",f,!0)}}var La,Ds,Bs=W(()=>{La=new Set,Ds=""});var Ea={};qe(Ea,{nameOf:()=>Ee,openLeisure:()=>Fu,toJpeg:()=>Ha});function Ee(e,t,n=!1){let a=e.data.people?.find(s=>s.id===t)?.name||e.roles?.[t]?.name||t;return e.esc(n?[...a][0]:a)}async function Ha(e){if(!["image/jpeg","image/png","image/webp"].includes(e.type))throw Error("请选择 JPG、PNG 或 WebP 图片");let t=await createImageBitmap(e).catch(()=>null);if(!t)throw Error("图片无法读取，请改用其他照片");try{let n=document.createElement("canvas"),a=n.getContext("2d",{alpha:!1}),s=Math.max(t.width,t.height);for(let i of[1280,960,720,480]){let o=Math.min(1,i/s);n.width=Math.max(1,Math.round(t.width*o)),n.height=Math.max(1,Math.round(t.height*o)),a.fillStyle="white",a.fillRect(0,0,n.width,n.height),a.drawImage(t,0,0,n.width,n.height);let l=n.toDataURL("image/jpeg",.84);if(l.length<=85e4&&l.startsWith("data:image/jpeg;base64,"))return l}throw Error("图片过大，请改用其他照片")}finally{t.close()}}function Vu(e,t){let{data:n,esc:a,personId:s=e.role}=e,i=r=>n.clubs.map(c=>_s(a(c.id),a(c.name),r)).join(""),o=n.leisure.posts.filter(r=>!t.filter||r.clubId===t.filter),l=r=>{let c=r.likedBy.includes(s),d=n.clubs.find(f=>f.id===r.clubId);return`<article class="lx-card" data-post="${r.id}">
      <div class="lx-row"><span class="lx-avatar">${Ee(e,r.author,!0)}</span>
        <div class="lx-grow"><strong>${Ee(e,r.author)}</strong><small>${a(r.at.slice(5,16))}${r.sample?" · 示例":""}</small></div>
        <button type="button" class="lx-tag" data-tag="${a(r.clubId)}"># ${a(d?.name)}</button>
      </div>
      ${r.text?`<p>${a(r.text)}</p>`:""}
      ${r.hasImage?`<div data-photo="${r.id}" class="lx-photo">图片载入中…</div>`:""}
      <div class="lx-row lx-reactions">
        <button type="button" data-like="${r.id}" aria-pressed="${c}">${vn("like")}${c?"已赞":"点赞"} ${r.likedBy.length}</button>
        <button type="button" data-reply="${r.id}" aria-expanded="${t.reply===r.id}">${vn("comment")}评论 ${r.comments.length}</button>
      </div>
      ${r.comments.length?`<div class="lx-thread">${r.comments.map(f=>`<div><strong>${Ee(e,f.author)}</strong> ${a(f.text)}</div>`).join("")}</div>`:""}
      ${t.reply===r.id?`<div class="lx-row lx-reply">
        <input aria-label="评论内容" maxlength="200" data-comment="${r.id}" value="${a(t.comments[r.id])}" placeholder="写下评论">
        <button type="button" class="lx-primary" data-send="${r.id}">发送</button>
      </div>`:""}
    </article>`};return`<section class="lx-card lx-compose">
      <textarea aria-label="动态内容" rows="3" maxlength="500" placeholder="分享一段训练趣事或一张活动照片…">${a(t.text)}</textarea>
      ${t.image?`<figure><img alt="待发布图片" src="${t.image}"><button type="button" aria-label="移除图片" data-remove>${vn("close")}</button></figure>`:""}
      <div class="lx-row">
        <input type="file" hidden accept="image/jpeg,image/png,image/webp" data-file>
        <button type="button" data-pick>${vn("photo")}${t.image?"换图":"配图"}</button>
        <select aria-label="俱乐部标签" data-club>${i(t.clubId)}</select>
        <button type="button" class="lx-primary" data-publish>发布</button>
      </div>
    </section>
    <div class="lx-row lx-feed-title">
      <h3>最新动态 <small>${o.length}</small></h3>
      <select aria-label="筛选俱乐部" data-filter>${_s("","全部俱乐部",t.filter)}${i(t.filter)}</select>
    </div>
    ${o.map(l).join("")||'<div class="lx-empty">还没有这家俱乐部的动态。</div>'}`}function Qu(e,t){let{esc:n,role:a}=e,s=a==="M004",{venues:i,slots:o,reservations:l,occupied:r}=e.data.leisure,c=p=>n(i.find(h=>h.id===p)?.name||p),d=r.filter(p=>p.venueId===t.venueId&&p.date===t.date),f=l.filter(p=>s||p.member===a),u=f.filter(p=>!p.cancelledAt),m=f.filter(p=>p.cancelledAt),b=p=>{let h=d.find(v=>v.slot===p);return`<button type="button" data-slot="${n(p)}" aria-pressed="${p===t.slot}" ${h?"disabled":""}>
      <b>${n(p)}</b><small>${h?n(h.name):p===t.slot?"已选":s?"空闲":"可预约"}</small></button>`},g=p=>`<article class="lx-ticket">
    <div class="lx-row"><strong class="lx-grow">${c(p.venueId)}</strong>
      <small>${p.member==="M004"?p.cancelledAt?"已释放":"已自留":p.cancelledAt?p.cancelledBy==="M004"?"场馆端已取消":"已取消":"已预约"}</small></div>
    <div>${n(p.date)}　${n(p.slot)}</div>
    <div class="lx-row"><small class="lx-grow">${p.member==="M004"?"场馆自留":Ee(e,p.member)+" · "+(p.bookedBy==="M002"?"俱乐部负责人":"历史预约")}</small>
    ${p.cancelledAt?"":t.cancel===p.id?`<button type="button" data-keep>保留</button><button type="button" data-release="${p.id}">确认${p.member==="M004"?"释放":"取消"}</button>`:`<button type="button" data-cancel="${p.id}">${p.member==="M004"?"释放自留":"取消预约"}</button>`}
    </div></article>`;return`<div class="lx-layout">
    <section class="lx-card lx-schedule">
      <div class="lx-row lx-between"><h3>${s?"场馆自留":"查询场地"}</h3><button type="button" data-orders>${s?"占用记录":"我的预约"} ${u.length}</button></div>
      <div class="lx-selectors">
        <label>场馆<select data-venue>${i.map(p=>_s(n(p.id),n(p.name),t.venueId)).join("")}</select></label>
        <label>日期<input type="date" data-date min="2026-01-01" max="2026-12-31" value="${n(t.date)}"></label>
      </div>
      <h4>选择时段 <small>空闲 ${o.length-d.length} 个时段</small></h4>
      <div class="lx-slots">${o.map(b).join("")}</div>
      <button type="button" ${s?"data-hold":"data-book"} class="lx-primary" ${t.slot?"":"disabled"}>${s?"确认场馆自留":"模拟预约"}${t.slot?" · "+n(t.slot):""}</button>
    </section>
    <section class="lx-card lx-tickets">
      <h3>${s?"预约与场馆自留":"我的预约"} <small>${u.length} 条有效</small></h3>
      ${u.map(g).join("")||'<div class="lx-empty">暂无有效记录</div>'}
      ${m.length?`<details><summary>已取消 · ${m.length} 条</summary>${m.map(g).join("")}</details>`:""}
    </section>
  </div>`}function Fu(e,t){let n=t==="feed",a=e.role==="M004";if(!n&&!a&&e.role!=="M002")return e.toast("场地预约由俱乐部负责人办理");let s=n?"文体圈":"本地排期演示",i=document.createElement("dialog");i.className="lx "+(n?"lx-feed":"lx-venues"),i.setAttribute("aria-label",s),i.innerHTML=`<header>
    <div class="lx-row"><h2 class="lx-grow">${s}</h2>
      <button type="button" data-refresh>${vn("refresh")}刷新</button>
      <button type="button" data-close aria-label="关闭">${vn("close")}</button></div>
    <small>${n?"本地演示 · 动态和图片仅保存在本机":"本地演示 · "+(a?"场馆管理端":"俱乐部负责人端")+"，未连接外部场馆"}</small>
    <div role="status" hidden></div>
  </header><main></main>`;let o=i.querySelector("main"),l=i.querySelector("[role=status]"),r={text:"",image:"",clubId:"C21",filter:"",comments:{},reply:null,date:n?"":e.data.training.date,venueId:n?"":e.data.leisure.venues[0].id,slot:"",cancel:null},c=new Map,d=typeof BroadcastChannel=="function"?new BroadcastChannel("yl-demo"):null,f=!1,u=!1,m=0,b,g=new IntersectionObserver(w=>{for(let x of w)if(x.isIntersecting){let y=x.target,I=Number(y.dataset.photo);g.unobserve(y),c.has(I)||c.set(I,e.act("leisure.image",{id:I})),c.get(I).then(({image:S})=>{let N=new Image;N.alt="文体圈配图",N.src=S,y.replaceChildren(N)}).catch(()=>{c.delete(I),y.textContent="图片加载失败，请刷新"})}},{root:o,rootMargin:"320px"});function p(w="",x=!1){l.hidden=!w,l.textContent=w,l.className=x?"lx-error":""}function h(){let w=o.scrollTop;o.innerHTML=n?Vu(e,r):Qu(e,r),o.scrollTop=w,b?.(),n&&(b=Aa(o,e)),g.disconnect();for(let x of o.querySelectorAll("[data-photo]"))g.observe(x)}async function v(){let w=++m,x=await e.fresh();w!==m||!i.open||(e={...e,data:x},r.slot&&x.leisure.occupied.some(y=>y.venueId===r.venueId&&y.date===r.date&&y.slot===r.slot)&&(r.slot="",p("所选时段已被占用，请重新选择。",!0)),h())}async function $(w,x,y,I){let S=await e.act("leisure."+w,x);u=!0,I?.(S);try{await v(),p(y)}catch{h(),p("操作已保存，页面更新失败，请刷新。",!0)}}async function k(w){if(!f){f=!0,++m,o.inert=!0,p();try{await w()}catch(x){n||await v().catch(()=>{}),p(x.message,!0)}finally{f=!1,o.inert=!1}}}function M(){r.slot="",p(),h(),v().catch(w=>p(w.message,!0))}return i.addEventListener("input",w=>{let x=w.target;x.matches("textarea")&&(r.text=x.value),x.dataset.comment&&(r.comments[x.dataset.comment]=x.value)}),i.addEventListener("change",w=>{let{dataset:x,value:y,files:I}=w.target;"club"in x&&(r.clubId=y),"filter"in x&&(r.filter=y,h()),"date"in x&&(!y||!w.target.validity.valid?(w.target.value=r.date,p("日期未更改，请选择 2026 年内的有效日期。",!0)):(r.date=y,M())),"venue"in x&&(r.venueId=y,M()),"file"in x&&I[0]&&k(async()=>{p("正在处理图片…"),r.image=await Ha(I[0]),p(),h()})}),i.addEventListener("keydown",w=>{w.key==="Enter"&&!w.isComposing&&w.target.dataset.comment&&(w.preventDefault(),o.querySelector("[data-send]").click())}),i.addEventListener("click",w=>{let x=w.target.closest("button");if(!x||f)return;let y=x.dataset;if(p(),"close"in y)return i.close();if("refresh"in y)return k(v);if("pick"in y)return o.querySelector("[data-file]").click();if("remove"in y)return r.image="",h();if("tag"in y){r.filter=y.tag,r.clubId=y.tag,h(),o.scrollTop=0;return}if("reply"in y){r.reply=r.reply===Number(y.reply)?null:Number(y.reply),h(),o.querySelector("[data-comment]")?.focus();return}if("orders"in y)return o.querySelector(".lx-tickets").scrollIntoView({block:"nearest"});if("cancel"in y||"keep"in y)return r.cancel=Number(y.cancel)||null,h();if("slot"in y){r.slot=y.slot,h(),o.querySelector("[data-book],[data-hold]").scrollIntoView({block:"nearest"});return}k(async()=>{if("publish"in y&&(await $("post",{text:r.text,image:r.image,clubId:r.clubId},"动态已发布",()=>{r.text="",r.image="",r.filter=""}),o.scrollTop=0),"like"in y&&await $("like",{id:Number(y.like),liked:x.getAttribute("aria-pressed")!=="true"},""),"send"in y&&await $("comment",{id:Number(y.send),text:r.comments[y.send]},"评论已发送",()=>{delete r.comments[y.send],r.reply=null}),!n&&(a?"hold":"book")in y){let{date:I,slot:S,venueId:N}=r;await $(a?"hold":"book",{date:I,slot:S,venueId:N},a?"已自留本地场馆时段。":"已锁定本地演示时段，未向小程序订场。",()=>{r.slot=""}),o.querySelector(".lx-tickets")?.scrollIntoView({block:"nearest"})}!n&&"release"in y&&await $("cancel",{id:Number(y.release)},"时段已释放。",()=>{r.cancel=null})})}),d?.addEventListener("message",()=>{f||o.querySelector("textarea:focus,input:focus,select:focus")||v().catch(w=>p(w.message,!0))}),i.addEventListener("cancel",w=>{f&&w.preventDefault()}),i.addEventListener("close",()=>{d?.close(),b?.(),g.disconnect(),i.remove(),u&&e.refresh().catch(w=>e.toast(w.message))},{once:!0}),document.body.append(i),i.showModal(),h(),v().catch(w=>p(w.message,!0)),i}var Ou,vn,_s,Xt=W(()=>{Bs();Ou={photo:"M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4 M15 8h.1",like:"M12 21 3.7 12.4A5.7 5.7 0 0 1 12 4.7a5.7 5.7 0 0 1 8.3 7.7Z",comment:"M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",refresh:"M20 10a8 8 0 1 0-.5 6 M20 4v6h-6",close:"m6 6 12 12M18 6 6 18"},vn=e=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Ou[e]}"/></svg>`;_s=(e,t,n)=>`<option value="${e}" ${e===n?"selected":""}>${t}</option>`});var Vs={};qe(Vs,{openVenue:()=>Zu});async function Zu(e,t,{fromApplication:n=!1}={}){if(e.role==="M002"&&!n){let{openBoard:a}=await Promise.resolve().then(()=>(Fo(),Qo));return a(e,t||new URLSearchParams(location.search).get("date"),s=>Xo(e,s,!1))}return Xo(e,t,n)}async function Xo(e,t,n){let{act:a,esc:s,role:i}=e,o=i==="M004",l=i==="M002";if(!l&&!o)return e.toast("场地预约由俱乐部负责人办理");let r=l&&!n,c=document.createElement("dialog");c.className=l?"wv wv-page":"wv",c.setAttribute("aria-label","永联文体馆场次"),document.body.append(c),c.innerHTML=`<header>${l?'<button data-wv="close">‹ 返回</button>':""}<div><h2>永联文体馆</h2><p>微信小程序场次 · 北京时间</p></div>
    <button data-wv="reload">刷新记录</button>${o?'<button data-wv="close" aria-label="关闭" class="wv-x">×</button>':""}</header>
    <section class="wv-scroll"><div class="wv-view"></div></section>
    <footer><div class="wv-selected"></div><div class="wv-foot"></div>
      <div class="wv-guide" hidden><label>复制后到微信打开，也可直接搜索「永联文体馆」<input aria-label="小程序链接" value="${Wo}" readonly></label>
        <div data-guide></div></div><div role="status" aria-live="polite"></div></footer>`;let d=F=>c.querySelector(F),f=d(".wv-view"),u=d(".wv-scroll"),m=d("[role=status]"),b=new URLSearchParams(location.search),g=Go.includes(b.get("sport"))?b.get("sport"):"羽毛球",p="",h=!1,v=null,$,k=!1,M,w=0,x="browse",y=!1,I=[],S=!1,N=0,T=!1,j=typeof BroadcastChannel=="function"?new BroadcastChannel("yl-demo"):null,L=()=>Uu(Date.now()+w),A=()=>L().slice(0,10),H=F=>$.date+" "+F.start<=L(),C=()=>$.source==="live"||$.source==="sandbox",P=F=>F.status==="可约"&&F.remaining!==0&&!H(F),D=F=>!C()&&($.source==="offline"||Date.now()+w-Yo(F.checkedAt)>1800*1e3),Z=()=>l&&n&&C()&&$.canBook===!0,U=()=>v&&I.find(F=>F.source===$.source&&F.date===$.date&&["待确认","已确认","待支付"].includes(F.status)&&["sport","court","start","end"].every(X=>F[X]===v[X])),J=()=>Z()&&S&&v&&P(v)&&v.slotId&&v.quote&&!U(),_=F=>s(F.start)+"–"+s(F.end),q=(F,X,Y="")=>`<button type="button" data-wv="${F}" class="${Y}">${X}</button>`;function E(){let F={manual:"场馆接口待接入",offline:"场馆连接中断",sandbox:"联调沙箱 · 不占微信名额",live:"场馆接口"}[$.source]||"场馆接口待接入",X=C()?Z()?"每 30 秒更新余量":"仅查询 · 每 30 秒更新余量":$.source==="offline"?"历史记录仅供参考，已暂停下单":o?"人工核对 · 请对照微信小程序更新场次":r?"人工核对 · 非实时余量":"人工核对 · 请在微信完成预订",Y=l?q("orders","我的预约"):"";return`<section class="wv-connect ${$.source==="live"?"wv-on":""}"><div><strong>${F}</strong>
      <small>${X}</small>${$.notice?"<small>"+s($.notice)+"</small>":""}</div>${Y}</section>`}function R(){let F=d(".wv-selected"),X=d(".wv-foot");if(F.innerHTML="",x!=="browse"){d(".wv-guide").hidden=!0,X.innerHTML=q("browse",x==="review"?"返回修改":r?"返回场次":"返回选场")+(x==="review"?q("book",$.source==="sandbox"?"确认联调预约":"确认提交预约","wv-primary"):"");return}let Y=v?s(v.court.includes(g)?v.court:g+" · "+v.court)+" · "+_(v):s(g),Ce="在微信选择相同日期和场次，以小程序确认为准";if(o)Ce="场馆管理 · 仅俱乐部负责人可订场",X.innerHTML=C()?"":q("copy","复制核对链接");else if(r)Ce="此处仅供查询，请在训练申请中预约场地。活动方案不占用场地。",X.innerHTML="";else if(Z()){d(".wv-guide").hidden=!0;let Ie=U();Ce=S?Ie?"已有同场次订单 · "+s(Ie.status):v?J()?(v.price?s(v.price)+" · ":"")+($.source==="sandbox"?"联调订单不会占用微信名额":"场馆确认后才算占位"):"此场次暂不支持在线预约":"选择一个可约场地查看费用":"未能核对已有订单，请刷新后操作",X.innerHTML=Ie?q("orders","查看订单","wv-primary"):J()?q("review","核对预约","wv-primary"):""}else X.innerHTML=q("how","如何预订")+q("copy","复制小程序链接");F.innerHTML=`<strong>${Rs($.date)}　${Y}</strong><small>${Ce}</small>`,d("[data-guide]").textContent=o?"请核对所选日期的场次、余量和价格。":g==="课程"?"进入底部「预约」，选择日期和课程。":g==="游泳"?"在首页点「游泳」，查看门票列表。":"在首页点「"+g+"」，选择日期、场地与时段，核对后在小程序提交。"}function B(){let F=$.source==="sandbox";return`<section class="wv-sheet">
      <h3>${F?"核对联调预约":"核对预约信息"}</h3>
      <dl>${[["项目",g],["场地",v.court],["预约日期",$.date],["北京时间",v.start+"–"+v.end],["剩余名额",v.remaining??"场馆未提供数量"],["预约数量",1],["金额",v.price||"场馆未提供"]].map(([X,Y])=>"<div><dt>"+X+"</dt><dd>"+s(Y)+"</dd></div>").join("")}</dl>
      <p class="wv-warning">${F?"仅用于接口联调，不会向微信小程序下单或占位。":"将向场馆提交预约。场馆确认前不算占位，本端不会自动扣款。"}</p>
    </section>`}function O(){let F={待确认:"场馆尚未确认占位，请查询状态，勿重复提交。",待支付:"请在原微信小程序完成支付，是否占位以场馆订单为准。本端未扣款。",已确认:"场馆已确认占位，请核对场馆订单号。",已取消:"此预约已取消。",已过期:"此预约已过期。",未成功:"未预约成功，请重新核对场次。"};return"<h3>我的预约</h3>"+(I.map((Y,Ce)=>{let Ie=Y.source==="sandbox",rt=Ie?"联调记录，不占用微信场次，不产生支付。"+(Y.status==="待确认"?"请先查单，勿重复提交。":""):F[Y.status];return`<section class="wv-sheet wv-order">
        <div class="wv-head"><h3>${s(Y.sport)} · ${s(Y.court)}</h3>
          <b class="${Y.status==="已确认"?"wv-ok":"wv-mark"}">${Ie?"联调 · ":""}${s(Y.status)}</b></div>
        <strong>${s(Y.date)}　${_(Y)}${Y.price?"　"+s(Y.price):""}</strong>
        <p>${Y.reference?"场馆订单号　"+s(Y.reference):"请求编号　"+s(Y.requestId)}</p>
        <p class="wv-warning">${rt||"请向场馆核对订单状态。"}</p>
        <div class="wv-head"><small>${Y.updatedAt?s(Y.updatedAt)+" 更新":""}</small>
          <button data-wv="check" data-index="${Ce}">查询状态</button></div>
      </section>`}).join("")||'<div class="wv-blank">'+(S?"当前没有预约记录":"无法读取预约记录，请刷新重试")+"</div>")}function G(){if(!$||!c.open)return;if(d("[data-wv=reload]").textContent=x==="orders"?"刷新订单":C()?"刷新余量":"刷新记录",x==="review"&&!J()&&(x="browse"),R(),x!=="browse"){f.innerHTML=x==="review"?B():O();return}let F=$.records,X=F.filter(le=>le.sport===g),Y=X.length&&D(X[0]),Ce=[...new Set(X.map(le=>le.start))].sort(),Ie=Ce.filter(le=>!p||(p==="上午"?le<"12:00":p==="下午"?le>="12:00"&&le<"18:00":le>="18:00")),rt=le=>le.court.startsWith("南")?0:1,$t=le=>X.filter(Ze=>Ze.start===le).sort((Ze,tt)=>rt(Ze)-rt(tt)||Ze.court.localeCompare(tt.court,"zh-CN",{numeric:!0})),he=Ie.filter(le=>!h||$t(le).some(P)),Yt=Ce.filter(le=>$t(le).some(P)).length,Ae=s((X[0]?.checkedAt||$.now).slice(5)),Ia=C()?Ae+" 更新":X.length?`<span class="wv-mark">${$.source==="offline"?"历史记录":Y?"已超过 30 分钟，请复核":"人工核对 · 非实时"}</span> ${Ae} 更新`:"暂未核对 · 请到微信查询",du=["今天","明天","后天"].map((le,Ze)=>{let tt=Jo(A(),Ze);return Os("day",tt,le+" "+Rs(tt),tt===$.date)}).join(""),uu=Go.map(le=>{let Ze=F.filter(_n=>_n.sport===le),tt=new Set(Ze.filter(P).map(_n=>_n.start)).size,ja=Ze.length?tt?(D(Ze[0])?"曾可约 ":"可约 ")+tt+" 档":"暂无可约":C()?"暂无场次":le==="游泳"?"门票列表":"待核对";return Os("sport",le,"<b>"+le+"</b><small>"+ja+"</small>",le===g)}).join("");function pu(le){let Ze=$t(le),tt=Ze.filter(P),ja=H(Ze[0]),_n=ja?"已开始或已过":tt.length?(C()?"可约 ":Y?"上次可约 ":"核对时可约 ")+tt.length+" 项":"暂无可约",fu=Ze.map(He=>{if(h&&!P(He))return"";let bu=s(He.court)+(He.remaining!=null&&P(He)?" · 余 "+s(He.remaining)+(C()?"":" 人"):"")+(g==="课程"||C()?" · 至 "+s(He.end):"")+(He.price?" · "+s(He.price):""),hu=!["课程","健身房","游泳"].includes(g)&&!He.price&&He.remaining==null&&He.court.length<=5;return`<button type="button" data-court="${F.indexOf(He)}" ${hu?"data-matrix":""} aria-pressed="${v===He}" ${P(He)?"":"disabled"}>
        ${bu}${!P(He)&&!ja?"<small> "+s(He.status)+"</small>":""}</button>`}).join("");return`<article><div class="wv-time"><b>${s(le)}</b><small>${_n}</small></div><div class="wv-courts">${fu}</div></article>`}let Lo=o?C()?"场次与余量由场馆同步。":"请对照小程序核对日期、场地、时段及余量。":r?"场次与余量以永联文体馆微信小程序为准。":C()?"场次与余量可能变化，提交时会重新核对。":g==="游泳"?"小程序首页「游泳」进入门票列表，请在微信查看票种和余量。":g==="课程"?"会员专属团课请在微信小程序底部「预约」中查询。":"请从微信小程序首页点「"+g+"」，核对当日时段。",mu=C()?"所选时间没有符合条件的场次":X.length?h?"所选时间暂无已核对的可约场次":"所选时间没有核对记录":"这天还没有核对记录";f.innerHTML=E()+`
    <div class="wv-days">${du}<label class="wv-date"><input type="date" aria-label="预约日期" value="${$.date}" min="2000-01-01" max="2099-12-31"></label></div>
    <div class="wv-sports">${uu}</div>
    <section class="wv-results${Y?" wv-old":""}">
      <div class="wv-head"><h3>${s(g)} <span>${Rs($.date)}</span></h3>
      ${o&&!C()?'<button data-wv="edit">核对并更新场次</button>':X.length?"<span>"+(C()?"可约 ":"核对时可约 ")+Yt+" 档</span>":""}</div>
      <p class="wv-source">${Ia}</p>
      ${X.length?`<div class="wv-filter">${["","上午","下午","晚上"].map(le=>Os("period",le,le||"全天",p===le)).join("")}
      <label><input type="checkbox" data-only ${h?"checked":""}> 只看可约</label></div>`:""}
      ${he.length?he.map(pu).join(""):'<div class="wv-blank"><b>'+mu+"</b><p>"+Lo+"</p></div>"}
      ${he.length?'<p class="wv-tip">'+Lo+(C()?"":" 仅列出已核对时段，未显示的场次状态未知。")+"</p>":""}
    </section>
    ${o?'<button class="wv-demo" data-wv="demo">本地场馆管理 · 不会提交微信预约 →</button>':""}`}function se(F){x==="browse"&&(N=u.scrollTop),x=F,G(),u.scrollTop=F==="browse"?N:0}async function re(){try{let{orders:F}=await a("venue.orders");I=[...I.filter(Y=>Y.unknown&&!F.some(Ce=>Ce.requestId===Y.requestId)),...F],S=!0}catch{S=!1,m.textContent="订单列表读取失败，请刷新核对。"}}async function ue(F,X="",Y=!1){if(k||y||!c.open)return;k=!0;let Ce=d("[data-wv=book]");Ce&&(Ce.disabled=!0),Y||(m.textContent="正在查询场次…");try{let Ie=await a("venue.read",F?{date:F}:{});if(!c.open)return;let rt=$?.date===Ie.date,$t=$?.source;if(w=Yo(Ie.now)-Date.now(),rt||(p="",u.scrollTop=0,v=null),$={source:"manual",...Ie},m.textContent=X,l&&(C()||$.source==="offline")&&await re(),v){let he=["slotId","sport","court","start","end","remaining","price"],Yt=$.records.find(Ae=>he.every(Ia=>Ae[Ia]===v[Ia]));v=$t===$.source&&Yt&&P(Yt)?Yt:null,v||(m.textContent="场次、价格或余量有变化，请重新核对。")}}catch(Ie){v=null,$&&($={...$,source:"offline",canBook:!1,notice:""}),m.textContent=Ie.message}finally{k=!1,G()}}async function de(){k=!0,m.textContent="正在查询订单…",await re(),k=!1,S&&(m.textContent=""),se("orders")}async function Se(F){let X=I[F];if(X){k=!0,m.textContent="正在核对订单状态…";try{let{order:Y}=await a("venue.check",{requestId:X.requestId});I[F]=Y,m.textContent="最新订单状态 · "+Y.status}catch(Y){X.unknown&&Y.status===404?(I.splice(F,1),m.textContent="未查到该请求，请先向场馆核实再预约。"):m.textContent="暂时无法核对订单，显示上次结果，请勿重复提交。"}finally{k=!1,G()}}}async function bn(){if(x!=="review"||!J()||y){G();return}let F=crypto.randomUUID(),{slotId:X,quote:Y,court:Ce,start:Ie,end:rt,price:$t}=v,{date:he,source:Yt}=$;y=!0,c.querySelectorAll("button").forEach(Ae=>Ae.disabled=!0),m.textContent="正在提交预约，请勿重复操作…";try{let{order:Ae}=await a("venue.book",{date:he,slotId:X,quote:Y,requestId:F});if(!Ae?.status)throw Error("场馆未返回预约结果");I.unshift(Ae),m.textContent=Ae.status==="待确认"?"尚未确认占位，请先查询状态。":""}catch(Ae){if(Ae.status>=400&&Ae.status<500)return v=null,x="browse",y=!1,await ue(he,Ae.message);I.unshift({date:he,source:Yt,sport:g,court:Ce,start:Ie,end:rt,price:$t,requestId:F,status:"待确认",unknown:!0}),m.textContent="提交结果未返回，请查询该笔订单，勿重复提交。"}finally{y=!1,c.querySelectorAll("header button").forEach(Ae=>Ae.disabled=!1)}v=null,se("orders")}function Ca(){d(".wv-guide").hidden=!1,R()}c.addEventListener("click",async F=>{let X=F.target.closest("button");if(!X||X.disabled||y)return;let{wv:Y,day:Ce,period:Ie,sport:rt,court:$t}=X.dataset;if(Y==="close")return c.close();if(!k){if(m.textContent="",Y==="reload")return x==="orders"?de():ue($?.date);if(Y==="how"){d(".wv-guide").hidden?Ca():d(".wv-guide").hidden=!0;return}if(Y==="copy"){Ca();try{await navigator.clipboard.writeText(Wo),m.textContent=o?"链接已复制。请在微信核对场次。":"链接已复制。请在微信打开并完成预订。"}catch{let he=d(".wv-guide input");he.focus(),he.select(),m.textContent="请手动复制选中的小程序链接。"}return}if($){if(Ce)return ue(Ce);try{if(Y==="orders"&&l)return de();if(Y==="check"&&l&&x==="orders")return Se(Number(X.dataset.index));if(Y==="review"&&J())return se("review");if(Y==="book"&&F.detail<=1)return await bn();if(Y==="browse"){let he=x==="orders";se("browse"),he&&await ue($.date);return}if(Y==="edit"&&o&&!C()){T=!0;try{let he=await(await Promise.resolve().then(()=>(zo(),Zo))).editVenue(e,$,g);he&&await ue(he.date,"场次核对记录已更新，未向微信下单。")}finally{T=!1}return}if(Y==="demo"&&o){let{openLeisure:he}=await Promise.resolve().then(()=>(Xt(),Ea));return c.close(),he(e,"localVenues")}if(rt&&(g=rt,p="",v=null),Ie!==void 0&&(p=Ie,v=null),$t!==void 0){let he=$.records[Number($t)];if(!he||!P(he)){G();return}v=v===he?null:he}G()}catch(he){m.textContent=he.message}}}}),c.addEventListener("change",F=>{if(!(k||y)){if(F.target.type==="date"){if(F.target.value&&F.target.validity.valid)return ue(F.target.value);G()}F.target.hasAttribute("data-only")&&(h=F.target.checked,v=null,G())}});function Pt(){!$||!c.open||document.hidden||T||k||y||x==="orders"||c.querySelector("input:focus")||ue($.date,"",!0)}j?.addEventListener("message",F=>{F.data==="venue.updated"&&Pt()}),c.oncancel=F=>{y&&F.preventDefault()},window.addEventListener("focus",Pt),document.addEventListener("visibilitychange",Pt),c.addEventListener("close",()=>{clearInterval(M),window.removeEventListener("focus",Pt),document.removeEventListener("visibilitychange",Pt),j?.close(),c.remove()},{once:!0}),c.showModal(),M=setInterval(Pt,3e4);let Nt=t||b.get("date"),Ls=Nt&&/^20\d\d-\d\d-\d\d$/.test(Nt)&&Number.isFinite(Date.parse(Nt))&&Jo(Nt,0)===Nt;await ue(Ls?Nt:void 0)}var Wo,Go,Jo,Yo,Uu,Rs,Os,Qs=W(()=>{Wo="永联文体馆",Go=["羽毛球","篮球","乒乓球","桌球","健身房","射击","游泳","课程"],Jo=(e,t)=>new Date(Date.parse(e)+t*864e5).toISOString().slice(0,10),Yo=e=>Date.parse(e.replace(" ","T")+"+08:00"),Uu=e=>new Date(e+288e5).toISOString().slice(0,16).replace("T"," "),Rs=e=>e.slice(5,10).replace("-","/"),Os=(e,t,n,a)=>'<button type="button" data-'+e+'="'+t+'" aria-pressed="'+a+'">'+n+"</button>"});function wt(e,t,n,a){let s=n.map(r=>({id:String(r.id??r),name:String(r.name??r)})),i=s.findIndex(r=>r.id===String(a)),o=s.length>8,l=o?Math.floor(Math.max(i,0)/Kt):0;return`<div class="bk-choice" data-choice="${Pe(e)}" data-page="${l}" role="group" aria-label="${Pe(t)}">
    <input type="hidden" name="${Pe(e)}" value="${Pe(a)}">
    <div class="bk-caption"><strong>${Pe(t)}</strong>${o?`<b data-current>${Pe(s[i]?.name)}</b>`:""}</div>
    ${o?`<div class="bk-picker">
      <input type="search" data-search-choice autocomplete="off" aria-label="搜索${Pe(t)}" placeholder="搜索${Pe(t)}">
      <button type="button" data-turn="-1" aria-label="上一页" ${l===0?"disabled":""}>‹</button>
      <span data-page-count>${l+1} / ${Math.ceil(s.length/Kt)}</span>
      <button type="button" data-turn="1" aria-label="下一页" ${l===Math.floor((s.length-1)/Kt)?"disabled":""}>›</button>
    </div>`:""}
    <div class="bk-options ${o?"bk-many":""}">${s.map((r,c)=>`<button type="button" data-option="${Pe(r.id)}" aria-pressed="${i===c}" ${o&&Math.floor(c/Kt)!==l?"hidden":""}>${Pe(r.name)}</button>`).join("")}</div>
  </div>`}function Ko(e,t){let n=e.querySelector("[data-search-choice]").value.trim().toLowerCase(),a=[...e.querySelectorAll("[data-option]")],s=a.filter(l=>(l.textContent+" "+l.dataset.option).toLowerCase().includes(n)),i=Math.ceil(s.length/Kt),o=t?Math.max(0,Math.min(i-1,Number(e.dataset.page||0)+t)):0;e.dataset.page=o,a.forEach(l=>l.hidden=!0),s.slice(o*Kt,(o+1)*Kt).forEach(l=>l.hidden=!1),e.querySelector("[data-page-count]").textContent=i?`${o+1} / ${i}`:"无匹配",e.querySelector('[data-turn="-1"]').disabled=!o,e.querySelector('[data-turn="1"]').disabled=o+1>=i}function zu(e,t){if(!(!e||e.value===t)){e.value=t;for(let n of["input","change"])e.dispatchEvent(new Event(n,{bubbles:!0}))}}function Wu(e,t){let n=[...e.querySelectorAll("[data-option]")];for(let s of n)s.setAttribute("aria-pressed",s.dataset.option===t);let a=e.querySelector("[data-current]");a&&(a.textContent=n.find(s=>s.dataset.option===t)?.textContent||""),zu(e.querySelector("input[type=hidden]"),t)}function Fs(e){e.addEventListener("input",({target:t})=>{t.matches("[data-search-choice]")&&Ko(t.closest("[data-choice]"),0)}),e.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.matches("[data-search-choice]")&&t.preventDefault()}),e.addEventListener("click",t=>{let n=t.target.closest("button");if(!n||n.disabled)return;let a=n.closest("[data-choice]");if(n.hasAttribute("data-turn"))return Ko(a,Number(n.dataset.turn));if(n.hasAttribute("data-option")){let s=["activityType","level"].includes(a.dataset.choice)&&n.getAttribute("aria-pressed")==="true";return Wu(a,s?"":n.dataset.option)}})}function Gu(e){let t=e.elements.namedItem("date"),n=e.elements.namedItem("endDate"),a=e.elements.namedItem("frequency"),s=t.value;return()=>{let i=t.value;i&&i!==s&&(n.value===s||n.value<i)&&(n.value=i),i&&(s=i),n.min=i||t.min,i===n.value&&(a.value="daily");let o=Ro({date:i,endDate:n.value,frequency:a.value}),l=o.days?.length;return a.hidden=!l||i===n.value,l&&(a.options[1].textContent="每周"+"日一二三四五六"[new Date(i).getUTCDay()]),o}}function er(e,t,{venueId:n,slots:a=[],cache:s={}}){let i=e.querySelector("[data-booking]");Fs(e);let o=w=>e.querySelector(`[name="${w}"]`),l=w=>o(w)?.value||"",{leisure:r,trainingHub:c}=t.data,d=Gu(e),f=new Set(a),u=e.querySelector("[data-count]"),m=e.querySelector("[data-times]"),b=t.role==="M004"?"保存排期后锁定场次":"审批通过后锁定场次",g=r.venues,p=n||g[0]?.id||"";i.innerHTML=`<div class="bk-caption bk-top"><strong>场地预约</strong>
      <button type="button" data-reload-slots>刷新场次</button>
      ${t.role==="M002"?'<button type="button" data-wechat>微信场次 ↗</button>':""}</div>
    <p class="bk-note">本机排期 · 逐场检查冲突，${b}。微信小程序需另行确认。</p>
    ${wt("venueId","场馆",g,p)}
    <div data-selected hidden></div>
    <div data-slots></div><div data-summary aria-live="polite"></div>`;let h=i.querySelector("[data-summary]"),v=i.querySelector("[data-slots]");function $(){let w=l("venueId"),x=v.contains(document.activeElement)&&document.activeElement.dataset.slot,y=g.find(U=>U.id===w),{days:I,frequency:S,error:N}=d(),T=l("clubId"),j=l("coachId"),L=new Map;if(y&&I)for(let U of r.slots)for(let J of I){let _=(s.occupied??r.occupied).find(E=>E.venueId===w&&E.date===J&&E.slot===U),q=(s.sessions??c.busy??c.sessions).find(E=>E.date===J&&E.slot===U&&(E.clubId===T||j&&E.coachId===j));if(_||q){let E=_?"已占用":j&&q.coachId===j?"教练有课":"本队有课";L.set(U,{label:I.length>1?J.slice(5)+" "+E:E,title:[J,E,_?.name||q?.title].filter(Boolean).join(" · ")});break}}let A=r.slots.filter(U=>f.has(U)),H=A.find(U=>L.has(U)),C=!!(y&&I&&A.length&&!H),P=I?.length>1?`${I[0]} 至 ${I.at(-1)} · ${S==="weekly"?"每周":"每天"}`:I?.[0],D=(I?.length||0)*A.length;u.textContent=I?(I.length===1?"单天":I.length+" 天")+" · "+(H?"时段冲突":D?"共 "+D+" 场":"待选时段"):"请选择有效日期",m.innerHTML=A.length?A.map(U=>`<span${L.has(U)?' class="tr-conflict"':""}>${Pe(U)}</span>`).join(""):"请在下方选择预约时段",i.querySelector("[data-selected]").innerHTML=A.map(U=>`<input type="hidden" name="slots" value="${Pe(U)}">`).join("");let Z=N||(y?H?`${H} · ${L.get(H).title}。请取消冲突时段或调整安排。`:C?`${y.name} · ${P} · 共 ${D} 场`:"请选择至少一个可用时段":"请选择场馆");i.dataset.ready=String(C),i.dataset.message=Z,h.textContent=Z,h.className="bk-summary"+(C?" is-ready":N||H?" is-error":""),v.innerHTML=y&&I?`<div class="bk-caption"><strong>预约时段（可多选）</strong><span>${A.length?"已选 "+A.length+" 个时段 · ":""}每个时段 1 场</span></div>
      <div class="bk-slots" role="group" aria-label="预约时段，可多选">${r.slots.map(U=>{let J=L.get(U),_=f.has(U),q=J?_?"冲突 · 点此取消":J.label:_?"✓ 已选择":"可预约";return`<button type="button" data-slot="${Pe(U)}" aria-pressed="${_}" ${J?(_?'class="bk-conflict"':"disabled")+' title="'+Pe(J.title)+'"':""}>
          ${Pe(U)}<small>${Pe(q)}</small></button>`}).join("")}</div>`:"",x&&v.querySelector(`[data-slot="${x}"]`)?.focus({preventScroll:!0})}let k=i.querySelector("[data-reload-slots]");async function M(w){if(!k.disabled){k.disabled=!0;try{let x=await t.fresh();if(!e.isConnected)return;s.occupied=x.leisure.occupied,s.sessions=x.trainingHub.busy??x.trainingHub.sessions,s.revision=x.revision,$(),w||t.toast("场次已刷新")}catch(x){w||t.toast(x.message)}finally{k.disabled=!1}}}i.addEventListener("booking-revision",w=>{w.detail!==(s.revision??t.data.revision)&&M(!0)}),e.addEventListener("input",w=>{let x=w.target;["venueId","date","endDate","frequency","coachId","clubId","teachingMode"].includes(x.name)&&$()}),e.addEventListener("click",async w=>{let x=w.target.closest("button");if(!(!x||x.disabled)){if(x.hasAttribute("data-slot")){let y=x.dataset.slot;f.has(y)?f.delete(y):f.add(y),$();return}if(x===k)return M(!1);if(x.hasAttribute("data-wechat")){x.disabled=!0;try{await(await Promise.resolve().then(()=>(Qs(),Vs))).openVenue(t,l("date"),{fromApplication:!0})}catch(y){t.toast(y.message)}finally{x.disabled=!1}}}}),$()}var Pe,Kt,Pa=W(()=>{Oo();Pe=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Kt=6});function zs(e){let t=e?.activityType===Te?tr.concat(Object.keys(Ye)):tr;return Object.fromEntries(t.map(n=>[n,e?.[n]??""]))}function nr(e){let t=zs(e);return t.plannedParticipants=Un(e.plannedParticipants),t.plannedPerformers=Un(e.plannedPerformers),t.activityType===Te&&(t.teachingHours=Un(e.teachingHours)),t}function Na({role:e,esc:t,money:n},a,s=!1){let i=e==="M004"||e==="M002",o=[a.startTime,a.endDate&&a.endDate!==a.date?a.endDate:"",a.endTime].filter(Boolean).join(" — "),r=[["类型与级别",[a.activityType,a.level].filter(Boolean).join(" · ")],...i&&a.activityType===Te?Object.entries(Ye).map(([f,u])=>[u,a[f]]):[],["主办组织",a.organizer],["开展单位",a.implementer],["活动时间",o?a.date+" "+o:""],["活动地点",[a.venueName,a.startTime&&a.endTime?"":a.slot,a.location].filter(Boolean).join(" · ")],["报名截止",a.deadline?.replace("T"," ")],...i?[["报名范围",a.allowTrial===!1?"仅本俱乐部会员":"本队会员及其他俱乐部体验会员"],["经办人",a.handler],["参加人员",a.attendees],["计划参与人数",a.plannedParticipants],["计划演员人数",a.plannedPerformers],["实际参与人数",a.participants],["实际演员人数",a.performers],["获奖情况",a.award],["活动复盘",a.recap]]:[]].filter(([,f])=>f!=null&&f!=="").map(([f,u])=>`<div><dt>${f}</dt><dd>${t(u)}</dd></div>`).join(""),c=!s&&i&&a.lines.some(f=>f.actual!=null),d=i?a.attachments||[]:[];return!r&&!c&&!d.length?"":`<section class="ye-info">
    ${r?`<dl>${r}</dl>`:""}
    ${c?`<table><thead><tr><th>科目</th><th>批复</th><th>实付</th></tr></thead><tbody>
      ${a.lines.map(f=>`<tr><td>${t(f.category)}</td><td>¥${n(f.amount)}</td><td class="${f.actual>f.amount?"ye-danger":""}">¥${n(f.actual)}</td></tr>`).join("")}
    </tbody></table>`:""}
    ${d.length?`<div class="ye-files">${d.map((f,u)=>`<button type="button" data-event-file="${f.id}" data-order-id="${t(a.id)}">查看${Zs(f.kind)} ${u+1}</button>`).join("")}</div>`:""}
  </section>`}function Da(e,t){let n=document.createElement("dialog");n.className="ye-view";let a=document.createElement("button");a.type="button",a.textContent="关闭";let s=document.createElement("img");s.alt=t,s.src=e,n.append(s,a),document.body.append(n),n.onclose=()=>n.remove(),n.onclick=i=>{i.target!==s&&n.close()},n.showModal()}function Ba(e,t){e.querySelectorAll("[data-event-file]").forEach(n=>{n.onclick=async a=>{a.stopPropagation(),n.disabled=!0;try{let{image:s}=await t.act("eventFile",{id:n.dataset.orderId,fileId:Number(n.dataset.eventFile)});Da(s,n.textContent)}catch(s){t.toast(s.message)}finally{n.disabled=!1}}})}function ar(e,t,n){let a=(o,l)=>`<div class="yl-pair">${o}${l}</div>`,s='type="number" min="0" max="1000000" inputmode="numeric"',i=`<fieldset class="ye-outreach" ${e.activityType===Te?"":"hidden disabled"}>
    <legend>对外服务信息（选填）</legend>
    ${t("serviceUnit",Ye.serviceUnit,e.serviceUnit,'maxlength="160"')}
    ${n("lecturers",Ye.lecturers,e.lecturers,2,1200,"多人可用顿号分隔")}
    ${t("teachingHours",Ye.teachingHours,e.teachingHours,'type="number" min="0" max="1000000" step="any" inputmode="decimal" placeholder="可填小数，仅交流时可留空"')}
  </fieldset>`;return{basics:wt("activityType","活动类型",Vn,e.activityType)+i+wt("level","活动级别",Qn,e.level)+t("organizer","主办组织",e.organizer,'maxlength="160" placeholder="填写主办方全称"')+a(t("implementer","开展单位",e.implementer,'maxlength="160"'),t("handler","经办人",e.handler,'maxlength="40"')),time:a(t("date","活动日期",e.date,'type="date" required min="2026-01-01" max="2026-12-31"'),t("endDate","结束日期（跨天时填写）",e.endDate,'type="date" min="2026-01-01" max="2026-12-31"'))+a(t("startTime","开始时间",e.startTime,'type="time"'),t("endTime","结束时间",e.endTime,'type="time"'))+t("location","活动地点",e.location,'maxlength="160" placeholder="场地地址或集合地点"'),people:a(t("capacity","报名名额（人）",e.capacity,'inputmode="numeric" maxlength="5" required'),t("deadline","报名截止（北京时间）",e.deadline,'type="datetime-local" min="2026-01-01T00:00" max="2026-12-31T23:59"'))+`<label class="yl-trial"><input type="checkbox" name="allowTrial" ${e.allowTrial===!1?"":"checked"}>允许其他俱乐部会员报名体验</label>`+n("attendees","参加人员",e.attendees,2,1200,"可填写人员名单或团队，如一、二声部团员")+a(t("plannedParticipants","计划参与人数",e.plannedParticipants,s),t("plannedPerformers","计划演员人数",e.plannedPerformers,s))+'<p class="yl-note">计划人数与报名名额、保险数量分别填写。</p>'}}function sr(e){return{award:e.award,recap:e.recap,performers:Un(e.performers),participants:Un(e.participants),attachments:e.attachments.map(({id:t,kind:n,image:a})=>({id:t,kind:n,image:a}))}}function Us(e){return e.map((t,n)=>`<div>
    <button type="button" data-preview="${n}">查看${Zs(t.kind)} ${n+1}</button>
    <button type="button" data-remove-file="${n}">移除</button>
  </div>`).join("")}function ir(e,t,n){let a='type="number" min="0" max="1000000" inputmode="numeric"',s=i=>`<label>添加${Zs(i)}<input type="file" data-upload="${i}" accept="image/jpeg,image/webp,image/png" multiple></label>`;return`<div class="ye-evidence">
    <div class="yl-pair">${s("voucher")}${s("photo")}</div>
    <p class="yl-note">仅用演示样本。最多 4 张，图片压缩后保存在本地。</p>
    <div class="ye-file-list">${Us(e.attachments)}</div>
  </div>
  <details class="ye-more"><summary>参演人数、获奖与复盘 <small>选填</small></summary>
    <div class="yl-pair">${t("participants","实际参与人数",e.participants,a)}${t("performers","实际演员人数",e.performers,a)}</div>
    ${n("award","获奖情况",e.award,2,300,"结算后可登记奖项与获奖人")}
    ${n("recap","活动复盘",e.recap,3,1e3,"记录本次经验和改进建议")}
  </details>`}async function At(e){if(!["image/jpeg","image/webp","image/png"].includes(e.type)||e.size>8*1024*1024)throw Error("请选择 8 MB 以内的 JPG、PNG 或 WebP 图片");let t=await createImageBitmap(e);try{let n=document.createElement("canvas"),a=n.getContext("2d",{alpha:!1});for(let s of[1280,960,720]){let i=Math.min(1,s/Math.max(t.width,t.height));n.width=Math.max(1,Math.round(t.width*i)),n.height=Math.max(1,Math.round(t.height*i)),a.fillStyle="#fff",a.fillRect(0,0,n.width,n.height),a.drawImage(t,0,0,n.width,n.height);let o=n.toDataURL("image/jpeg",.78);if(o.length<=48e4)return o}throw Error("图片压缩后仍然过大，请选择更小的样本")}finally{t.close()}}function or(e,t,n){let a=e.querySelector(".ye-evidence");if(!a)return;let s=a.querySelector(".ye-file-list");a.onchange=async i=>{let o=i.target,l=[...o.files];if(!l.length||n.loading)return;let r=e.querySelector("[data-do=settle]");try{if(l.length+n.attachments.length>4)throw Error("凭证与现场照片合计最多 4 张");r.disabled=n.loading=!0,a.classList.add("ye-loading");let c=[];for(let d of l)c.push({kind:o.dataset.upload,image:await At(d)});n.attachments.push(...c),s.innerHTML=Us(n.attachments)}catch(c){t.toast(c.name==="InvalidStateError"?"无法读取这张图片":c.message)}finally{o.value="",a.classList.remove("ye-loading"),r.disabled=n.loading=!1}},s.onclick=async i=>{let o=i.target.closest("button");if(!(!o||n.loading))if(o.dataset.removeFile!=null)n.attachments.splice(Number(o.dataset.removeFile),1),s.innerHTML=Us(n.attachments);else{let l=n.attachments[Number(o.dataset.preview)];try{Da(l.image||(await t.act("eventFile",{id:n.id,fileId:l.id})).image,o.textContent)}catch(r){t.toast(r.message)}}}}var Zs,Un,tr,Rt=W(()=>{Pa();_t();Zs=e=>e==="voucher"?"结算凭证":"现场照片",Un=e=>e==null||e===""?null:Number(e),tr=["activityType","level","organizer","implementer","handler","location","startTime","endDate","endTime","deadline","attendees","plannedParticipants","plannedPerformers"]});var Ws={};qe(Ws,{deleteCertificate:()=>Yu,editCertificate:()=>Xu,viewCertificate:()=>Ju});function rr(e,t){let n=document.createElement("dialog");return n.className="cert-modal",n.setAttribute("aria-labelledby","cert-title"),n.innerHTML=`<header><h2 id="cert-title">${e}</h2><button type="button" data-cert-close aria-label="关闭">×</button></header>${t}`,n.onclick=a=>{a.target.closest("[data-cert-close]")&&n.close()},n.onclose=()=>n.remove(),document.body.append(n),n}async function Ju(e,t){try{let{image:n}=await e.act("certificate.view",{id:t.id}),a=rr(e.esc(t.name),'<img alt="证书照片">');a.classList.add("cert-preview"),a.querySelector("img").src=n,a.showModal()}catch(n){e.toast(n.message)}}function lr(e,t,n,a,s,i){let o=rr(t,`<form autocomplete="off">${n}
    <p role="alert" hidden></p>
    <footer><button type="button" data-cert-close>取消</button><button type="submit">${a}</button></footer>
  </form>`),l=o.querySelector("form"),r=l.querySelector("[role=alert]");return o.oncancel=c=>{l.inert&&c.preventDefault()},l.onsubmit=async c=>{if(c.preventDefault(),!l.inert){l.inert=!0,o.querySelector("header button").disabled=!0,r.hidden=!0;try{await i(new FormData(l))}catch(d){r.textContent=d.message,r.hidden=!1,r.scrollIntoView({block:"nearest"}),l.inert=!1,o.querySelector("header button").disabled=!1;return}o.close("saved");try{await e.refresh(),e.toast(s)}catch{e.toast(s+"，请刷新页面查看")}}},{form:l,open:()=>new Promise(c=>{o.addEventListener("close",()=>c(o.returnValue==="saved"),{once:!0}),o.showModal()})}}function Yu(e,t){let n=e.data.clubs.find(a=>a.id===t.clubIds[0]);return lr(e,"删除证书",`<p>确认删除${e.esc(t.personName)}在${e.esc(n?.name)}登记的「${e.esc(t.name)}」？删除后，俱乐部和管理员也将无法查看。此操作无法撤销。</p>`,"确认删除","证书已删除",()=>e.act("certificate.delete",{id:t.id})).open()}function Xu(e,{record:t,personId:n,clubId:a}={}){let{data:s,esc:i}=e,o=e.role==="M004",l=new Date(Date.now()+8*36e5).toISOString().slice(0,10),r=s.memberships.filter($=>(!$.join_date||$.join_date<=l)&&(!$.leave_date||$.leave_date>=l)),c=t?.clubIds[0]||a,d=t?.personId||n,f=t?"编辑证书":o?"登记证书":"添加证书",{form:u,open:m}=lr(e,f,`
    <p>${o?"保存后，对应俱乐部负责人和关联会员可查看。":"请从已加入的俱乐部中选择。保存后，该俱乐部负责人和管理员可查看。"}</p>
    ${o?'<label>持证人<select name="holder" required></select></label>':""}
    <label>对应俱乐部<select name="clubId" required></select></label>
    <label>证书名称<input name="name" required maxlength="60" placeholder="例如 三级社会体育指导员" value="${i(t?.name)}"></label>
    <div class="cert-fields">
      <label>发证单位 <small>选填</small><input name="issuer" maxlength="80" placeholder="填写发证单位" value="${i(t?.issuer)}"></label>
      <label>发证日期 <small>选填</small><input name="issued" type="date" value="${i(t?.issued)}"></label>
    </div>
    <label>证书照片 <small>选填</small>
      <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="cert-hint">
    </label>
    ${t?.hasImage?'<label class="cert-remove"><input type="checkbox" name="remove">移除原照片</label>':""}
    <small id="cert-hint">${t?.hasImage?"可选择新照片替换原照片。":""}本机演示请使用 8 MB 以内的 JPG、PNG 或 WebP 样本。</small>`,"保存证书","证书已保存",async $=>{let k={id:t?.id,clubId:$.get("clubId"),name:$.get("name"),issuer:$.get("issuer"),issued:$.get("issued")};if(o){let w=$.get("holder");w.startsWith("profile:")?k.profileId=w.slice(8):k.personId=w}let M=$.get("photo");M.name?k.image=await At(M):$.has("remove")&&(k.image=null),await e.act("certificate.save",k)}),{holder:b,clubId:g,photo:p,remove:h}=u.elements;h&&(p.onchange=()=>{h.disabled=!!p.files.length});function v(){let $=o?b.value:e.personId,k=new Set(r.filter(y=>y.person_id===$).map(y=>y.club_id)),M=s.clubs.filter(y=>k.has(y.id)||$.startsWith("profile:")),w=M.length?"请选择俱乐部":$?"暂无有效会籍":"请先选择持证人",x=g.value||c;g.replaceChildren(new Option(w,""),...M.map(y=>new Option(y.name,y.id))),M.some(y=>y.id===x)?g.value=x:M.length===1&&(g.value=M[0].id)}if(o){let $=function(M,w){let x=document.createElement("optgroup");x.label=M;for(let[y,I]of w)x.append(new Option(I,y));x.children.length&&b.append(x)};b.add(new Option("请选择会员或档案",""));let k=new Set(r.filter(M=>!c||M.club_id===c).map(M=>M.person_id));$("会员",s.people.filter(M=>k.has(M.id)||M.id===d).map(M=>[M.id,M.id+" · "+M.name])),$("未绑定会员的档案",s.trainingHub.coaches.filter(M=>!M.linked).map(M=>["profile:"+M.id,M.name])),b.value=d||(t?.profileId?"profile:"+t.profileId:""),b.onchange=v}return v(),m()}var Gs=W(()=>{Rt()});function ep(e){if(e.personId)return[e.personName,e.personId].filter(Boolean).join(" · ");let t=e.personName||"匿名档案";return[t,e.profileId&&!t.includes(e.profileId)&&e.profileId,"未关联会员"].filter(Boolean).join(" · ")}function ur(e,t){let{data:n,esc:a,role:s}=e,i=s==="M002",o=new Map(n.clubs.map(r=>[r.id,r.name])),l=r=>{let c=r.clubIds.map(m=>o.get(m)||m).join("、")||"未关联俱乐部",d=[r.issuer,r.issued&&"发证日期 "+r.issued].filter(Boolean).join(" · "),f=r.source==="会员填报"?"green":r.source==="管理员登记"?"violet":"grey",u=r.source+(r.row!=null?" · 第 "+r.row+" 行":"");return`<article class="cpt-entry" data-certificate-id="${a(r.id)}">
      <div class="cpt-info">
        <div class="cpt-name"><h3>${a(r.name)}</h3><span class="yl-tag ${f}">${a(u)}</span></div>
        ${d?`<p class="yl-note">${a(d)}</p>`:""}
        ${i?"":`<p class="yl-note">${a(c)}</p>`}
      </div>
      ${i?`<div class="cpt-holder"><b>${a(ep(r))}</b><p class="yl-note">${a(c)}</p></div>`:""}
      <div class="cpt-actions">
        ${r.hasImage?'<button type="button" class="yl-btn soft small" data-certificate-action="view" aria-haspopup="dialog">查看图片</button>':'<span class="yl-note">暂无图片</span>'}
        ${dr(e,r)?`<button type="button" class="yl-link" data-certificate-action="edit" aria-haspopup="dialog">编辑</button>
          <button type="button" class="yl-link" data-certificate-action="delete" aria-haspopup="dialog">删除</button>`:""}
      </div>
    </article>`};return!i||t.length<=3?t.map(l).join(""):t.slice(0,3).map(l).join("")+`<details class="mc-extra">
    <summary>其余 ${t.length-3} 张证书</summary>${t.slice(3).map(l).join("")}
  </details>`}function pr(e){if(e.role!=="M001")return"";let t=(e.data.certificates||[]).filter(n=>cr(e,n));return`<section class="cpt-panel" id="member-certificates" aria-labelledby="cpt-member-title">
    <div class="cpt-heading">
      <h2 id="cpt-member-title">${Ku}持证情况<span class="mc-total">${t.length} 张</span></h2>
      <button type="button" class="yl-btn soft small" data-certificate-action="add" aria-haspopup="dialog"><span aria-hidden="true">＋</span>添加证书</button>
    </div>
    ${t.length?ur(e,t):'<p class="yl-note">暂无持证记录。可填写证书信息并上传图片。</p>'}
  </section>`}function mr(e,t){let n=(e.data.certificates||[]).filter(a=>a.clubIds.includes(t.id));return`<section class="cpt-panel" id="club-certificates" aria-labelledby="cpt-club-title">
    <div class="mc-title">
      <h2 id="cpt-club-title">俱乐部人员持证情况<span class="mc-total">${n.length} 张</span></h2>
      <span class="yl-note">不限年份</span>
    </div>
    ${n.length?`<div class="mc-sheet">${ur(e,n)}</div>`:`<p class="mc-soft-empty">${e.esc(t.name)}暂无持证记录。<span>会员可在「我的」中添加证书。</span></p>`}
  </section>`}function fr(e,t){let n=e.querySelector(".cpt-panel");n&&(n.onclick=async a=>{let s=a.target.closest("[data-certificate-action]");if(!s||n.ariaBusy==="true")return;let i=s.dataset.certificateAction,o=s.closest("[data-certificate-id]")?.dataset.certificateId,l=t.data.certificates?.find(r=>r.id===o);n.ariaBusy="true";try{let{viewCertificate:r,editCertificate:c,deleteCertificate:d}=await Promise.resolve().then(()=>(Gs(),Ws));if(i==="add"&&t.role==="M001")return await c(t,{});if(!l)return t.toast("证书记录已变更，请刷新后查看");if(i==="view"&&l.hasImage)return await r(t,l);if(!dr(t,l))return;i==="edit"&&await c(t,{record:l}),i==="delete"&&await d(t,l)}catch(r){t.toast(r.message)}finally{n.ariaBusy="false"}})}var Ku,cr,dr,_a=W(()=>{Ku=`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <path d="M11 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9M6 7h10M6 11h4"/>
  <circle cx="16" cy="14" r="3.5"/><path d="M13.5 17v5l2.5-1.5 2.5 1.5v-5"/>
</svg>`,cr=(e,t)=>e.role==="M001"&&t.personId===(e.personId||e.data.personId||e.role),dr=(e,t)=>cr(e,t)&&t.source==="会员填报"});function Ys(e,t,n,a){let s=encodeURIComponent(e.id);return`<button type="button" class="sr-button sr-${n}" data-roster-action="${n}" data-kind="${t}" data-roster-id="${s}"
    ${n==="view"?'aria-haspopup="dialog"':n==="signup"&&e.outsideClub?"data-trial":""}>${a}</button>`}function en(e,t,n=!1){return e?.canViewRoster?Ys(e,t,"view",tp+(n?"<span>查看<wbr>报名名单</span>":"查看报名名单")):""}function Xs(e){return!e.registered||!e.notified||e.completed||e.cancelledAt||e.member?"":Ys(e,"training","cancel","取消报名")}function Zn(e){return!e.notified||e.completed||e.member?"":`<div class="sr-signup-row"><span>${e.registered?"已报名 · ":""}${Number(e.signupCount)||0} 人报名</span>
    ${e.registered?Xs(e):Ys(e,"training","signup",e.outsideClub?"报名体验":"报名训练")}</div>`}function Ks(e){return e.outsideClub?'<span class="sr-badge">非本队会员</span>':""}function ei(e){return/^\+?\d{7,15}$/.test(e)?`<a class="sr-phone" href="tel:${e}">${e}</a>`:'<span class="sr-no-phone">未填写</span>'}function zn(e,t,{checkin:n=!1,status:a,empty:s="本场暂无人报名"}={}){let i=o=>`<tr>
    <td>${e(o.name)}${Ks(o)}<small>${e(o.id)}</small></td>
    <td>${o.status==="未报名"?"—":ei(o.phone)}</td>
    <td>${a?a(o):e(o.status)}</td>
    ${n?`<td>${o.attended?'<span class="sr-present">已签到</span>':o.status==="候补"?"—":"未签到"}</td>`:""}
  </tr>`;return`<table class="sr-table ${n?"sr-with-sign":"sr-entries"}" aria-label="报名名单">
    <thead><tr><th>姓名</th><th>联系电话</th><th>报名</th>${n?"<th>签到</th>":""}</tr></thead>
    <tbody>${t.length?t.map(i).join(""):`<tr><td colspan="${n?4:3}" class="sr-empty">${e(s)}</td></tr>`}</tbody>
  </table>`}function np(e,t){let{esc:n}=e,a=document.createElement("dialog");a.className="sr-dialog",a.setAttribute("aria-label","报名名单");let i=t.kind==="training"&&e.role==="M002"&&typeof t.allowTrial=="boolean",o=t.outsideCount??t.rows.filter(m=>m.outsideClub).length,l=m=>m?"仅开放本场训练，报名体验不会自动入会。":o?"已停止跨队报名，已报名者仍可参加。":"当前仅限本队会员报名。",r=[["all","全部",()=>!0],["registered","已报名",m=>m.status==="已报名"],...t.kind==="event"?[["waiting","候补",m=>m.status==="候补"]]:[],["attended","已签到",m=>m.attended]];a.innerHTML=`<header><div><small>${n(t.clubName)} · ${n(t.date)}${t.slot?" "+n(t.slot):""}</small>
    <h2>${n(t.title)}</h2></div><button type="button" data-close aria-label="关闭">×</button></header>
    <div class="sr-totals"><b>报名名单</b>已报名 ${t.registered} 人${t.kind==="event"?` · 候补 ${t.waiting} 人`:""} · 已签到 ${t.attended} 人
      <button type="button" class="sr-outside" aria-pressed="false" ${o?"":"disabled"}>只看非本队会员（${n(o)} 人）</button>
    </div>
    <div class="sr-search"><input type="search" autocomplete="off" placeholder="搜索姓名、编号或电话" aria-label="搜索姓名、会员编号或联系电话">
      <select aria-label="按状态筛选">${r.map(([m,b])=>`<option value="${m}">${b}</option>`).join("")}</select></div>
    <div class="sr-results"></div>
    ${i?`<footer class="sr-scope">
      <div><b>允许其他俱乐部会员报名体验</b><small aria-live="polite">${l(t.allowTrial)}</small></div>
      <button type="button" role="switch" aria-label="允许其他俱乐部会员报名体验" aria-checked="${t.allowTrial}"></button>
    </footer>`:""}`;let c=m=>a.querySelector(m),d=c(".sr-outside"),f=c(".sr-scope button");f&&(f.onclick=async()=>{f.disabled=!0;try{let m=f.getAttribute("aria-checked")!=="true",b=await e.act("training.trial",{sessionId:t.id,allowTrial:m});f.setAttribute("aria-checked",String(b.allowTrial)),c(".sr-scope small").textContent=l(b.allowTrial)}catch(m){c(".sr-scope small").textContent=m.message}finally{f.disabled=!1}});function u(){let m=r.find(([v])=>c("select").value===v)[2],b=c("input").value.trim().toLowerCase(),g=d.getAttribute("aria-pressed")==="true",p=b.replace(/[ ()（）-]/g,""),h=t.rows.filter(v=>(!g||v.outsideClub)&&m(v)&&((v.name+" "+v.id).toLowerCase().includes(b)||p&&v.phone?.includes(p)));c(".sr-results").innerHTML=zn(n,h,{checkin:!0,empty:t.rows.length?"没有符合条件的人员":"本场暂无人报名"}),c(".sr-results").scrollTop=0}d.onclick=()=>{d.setAttribute("aria-pressed",String(d.getAttribute("aria-pressed")!=="true")),u()},c("input").oninput=c("select").onchange=u,c("[data-close]").onclick=()=>a.close(),a.onclose=()=>a.remove(),u(),document.body.append(a),a.showModal()}function Ra(e,t){if(Js.has(e)){Js.get(e).ctx=t;return}let n={ctx:t};Js.set(e,n),e.addEventListener("click",async a=>{let s=a.target.closest("[data-roster-action]");if(!s||s.disabled)return;a.preventDefault(),a.stopPropagation();let{ctx:i}=n,{rosterAction:o,kind:l,rosterId:r}=s.dataset;s.disabled=!0;try{let c=l==="training"?Number(r):decodeURIComponent(r),d=await i.act("roster."+o,{kind:l,id:c,...s.hasAttribute("data-trial")?{trial:!0}:{}});if(!s.isConnected)return;if(o==="view")return np(i,d);await i.refresh(),d.registered&&i.onTrainingSignup?.(c),i.toast(d.registered?"已报名本场训练":"已取消训练报名")}catch(c){i.toast(c.message)}finally{s.disabled=!1}})}var Js,tp,Wn=W(()=>{Js=new WeakMap,tp=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
  <circle cx="9" cy="8" r="3.8"/><path d="M2 20v-1q0-5 7-5t7 5v1m0-16a4 4 0 0 1 0 8m2 3q4 1 4 5"/></svg>`});function br({role:e,data:t,esc:n}){if(e!=="M001")return"";let a=t.myPhone;return`<section class="mp-card" aria-labelledby="mp-heading">
    <div><h2 id="mp-heading">${ap}报名联系电话</h2>
      <p>${a?"已填写 · 尾号 "+n(a.replace(/\D/g,"").slice(-4)):"选填，用于活动和训练报名。"}</p></div>
    <button type="button" class="yl-btn soft small" data-member-phone aria-haspopup="dialog">${a?"修改电话":"填写电话"}</button>
  </section>`}function hr(e,t){if(t.role!=="M001")return;let n=e.querySelector("[data-member-phone]");n&&(n.onclick=()=>sp(t))}function sp(e){let t=e.data.myPhone||"",n=document.createElement("dialog");n.className="mp-editor",n.setAttribute("aria-labelledby","mp-title"),n.innerHTML=`<form autocomplete="off">
    <h2 id="mp-title">报名联系电话</h2>
    <p id="mp-info">填写后，仅所报场次的负责人、带队教练和管理员可在报名名单中查看。当前为本机演示，请使用测试号码。</p>
    <label>手机或座机 <small>选填</small>
      <input type="tel" name="phone" maxlength="32" autofocus aria-describedby="mp-info" placeholder="请输入联系电话"></label>
    <p role="alert" hidden></p>
    <footer>
      ${t?'<button type="button" data-clear>清空</button>':""}
      <button type="button" data-cancel>取消</button>
      <button type="submit">保存</button>
    </footer>
  </form>`;let a=n.querySelector("form"),s=a.elements.phone,i=a.querySelector("[role=alert]"),o=a.querySelector("[type=submit]"),l=()=>{i.hidden=!0,o.disabled=s.value.trim()===t,o.textContent=t&&!s.value.trim()?"确认清空":"保存"};s.value=t,s.oninput=l,l(),t&&(a.querySelector("[data-clear]").onclick=()=>{s.value="",l(),s.focus()}),a.querySelector("[data-cancel]").onclick=()=>n.close(),n.oncancel=r=>{s.disabled&&r.preventDefault()},n.onclose=()=>n.remove(),a.onsubmit=async r=>{if(r.preventDefault(),o.disabled)return;let c=s.value.trim();for(let d of a.elements)d.disabled=!0;try{await e.act("member.phone",{phone:c})}catch(d){for(let f of a.elements)f.disabled=!1;i.textContent=d.message,i.hidden=!1,s.focus();return}n.close();try{await e.refresh(),e.toast(c?"报名联系电话已保存":"报名联系电话已清空")}catch{e.toast("联系电话已更新，请刷新页面查看")}},document.body.append(n),n.showModal()}var ap,ti=W(()=>{ap=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
  <path d="M5 3h3l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z"/>
</svg>`});function Gn(e){let[t,n]=(e.slot||e.time||"").match(/\d\d:\d\d/g)||[],a=e.startTime||t,s=e.endTime||(!e.startTime||a===t?n:""),i=(l,r)=>Date.parse(l+"T"+r+":00+08:00"),o=e.endDate||e.date;return{start:i(e.date,a||"00:00"),end:s?i(o,s):i(o,"00:00")+864e5}}function gr(e,t,n){let a=[],s=[],i=[],o=1/0;for(let r of e){if(r.cancelledAt)continue;let{start:c,end:d}=Gn(r);t(r)||n>=d?i.push(r):n<c?(a.push(r),o=Math.min(o,c)):(s.push(r),o=Math.min(o,d))}let l=(r,c)=>Gn(r).start-Gn(c).start;return{upcoming:a.sort(l),ongoing:s.sort(l),past:i.sort((r,c)=>l(c,r)),nextChange:o}}function Oa(e,t=Date.now()){let n=[...e.events,...$n(e)].filter(a=>a.status==="报名中"||ai.has(a.status));return gr(n,a=>a.status!=="报名中",t)}function ni(e){if(e.date||e.start_date)return e.date||e.start_date;let t=String(e.date_raw||e.year||""),n=Jn(t);return n?n[1]+"-"+n[2].padStart(2,"0"):t}function nn(e,{events:t=Oa(e)}={}){return[...new Map([...e.archives,...e.outreach||[],...t.past].map(a=>[a.id,a])).values()].sort((a,s)=>ni(s).localeCompare(ni(a)))}function ip(e,t=Date.now()){return gr(e,n=>n.completed,t)}function Va(e,t=Date.now()){let n=e.events.filter(o=>["待审批","已驳回"].includes(o.status)),a=Oa(e,t),s=ip(e.trainingHub.sessions,t),i=a.past.filter(o=>!o.isSample&&o.status!=="已结算");return{events:a,training:s,requests:n,unfinished:i,nextChange:Math.min(a.nextChange,s.nextChange)}}function lt(e,t=Date.now()){if(yn(e))return"待管理员结算";if(e.status!=="报名中")return e.status;let{start:n,end:a}=Gn(e);return t>=a?"待管理员结算":t>=n?"进行中":e.status}function Yn(e,t=Date.now()){return!e.cancelledAt&&(ai.has(e.status)||e.status==="报名中"&&t>=Gn(e).end)}function Qa(e,t=Date.now()){return e?.status==="报名中"&&Yn(e,t)?{...e,status:"待结算"}:e}var $n,ai,yn,Jn,tn,an=W(()=>{$n=e=>e.showcase||[e.sample].filter(Boolean),ai=new Set(["待结算","结算待审","结算退回","已结算"]),yn=e=>ai.has(e.status)&&e.status!=="已结算";Jn=e=>String(e||"").match(/^(\d{4})年(\d{1,2})月?(?:[-至—](\d{1,2})月)?$/);tn=e=>ni(e).match(/^(?:19|20)\d{2}(?!\d)/)?.[0]});function Mt(e,t=Ne(e)){return e.data.people?.find(n=>n.id===t)?.name||e.roles[t]?.name||t}function kr(e,t,n){let a=n.filter(i=>!i.wait).length,s=Mt(e);return`<div class="mc-hello">
    <span class="mc-kicker">永联文体　/　会员中心</span>
    <strong title="${e.esc(s)}" class="${s.length>4?"mc-long-name":""}">你好，${e.esc(s)}</strong>
    <span class="mc-summary">已加入 ${t} 家俱乐部 <i></i> 已报名 ${a} 场</span>
    <svg viewBox="0 0 260 172" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mc-sun" x2=".75" y2="1"><stop stop-color="#ffdd63"/><stop offset="1" stop-color="#ff9d24"/></linearGradient>
        <linearGradient id="mc-felt" x2=".72" y2="1"><stop stop-color="#efff80"/><stop offset=".65" stop-color="#c1f538"/><stop offset="1" stop-color="#a6d71d"/></linearGradient>
        <pattern id="mc-grid" width="7.5" height="7.5" patternUnits="userSpaceOnUse"><path d="M0 0H7.5V7.5" stroke="#321a6d" stroke-width="1.8"/></pattern>
      </defs>
      <circle cx="172" cy="103" r="92" fill="url(#mc-sun)"/>
      <path d="M-10 177Q77 131 128 69Q155 34 279 7" stroke="#ffe7af" stroke-width="1.6"/>
      <path d="M-10 169Q77 123 128 61Q155 26 279 -1 M-10 161Q77 115 128 53Q155 18 279 -9" stroke="#ffe7af" stroke-opacity=".52" stroke-width="1.4"/>
      <path d="M26 182C76 162 93 155 139 128C173 108 208 127 283 58L291 188Z" fill="#fe7926"/>
      <g transform="rotate(37 155 80)" stroke-linecap="round">
        <path d="M125 112Q151 147 151 171H164Q164 140 185 113" stroke="#39216c" stroke-width="9"/>
        <path d="M125 109Q149 141 149 169H162Q162 138 183 109" stroke="#fff4d7" stroke-width="6"/>
        <path d="M156 157V211" stroke="#36205e" stroke-width="16"/>
        <path d="M149 162L162 167M149 172L162 177M149 182L162 187M149 192L162 197" stroke="#8160ce" stroke-width="3"/>
        <ellipse cx="159" cy="70" rx="46" ry="61" fill="#5236a0" stroke="#39216c" stroke-width="5"/>
        <ellipse cx="155" cy="68" rx="46" ry="61" fill="#ffbb55" stroke="#fff2d9" stroke-width="8"/>
        <ellipse cx="155" cy="68" rx="41" ry="56" fill="url(#mc-grid)" stroke="#383073" stroke-width="3"/>
        <path d="M115 39Q125 9 153 7" stroke="#fff" stroke-width="4"/>
      </g>
      <g transform="rotate(-26 194 124)"><circle cx="197" cy="129" r="30" fill="#bf502b" opacity=".34"/>
        <circle cx="194" cy="124" r="30" fill="url(#mc-felt)"/>
        <path d="M168 109C182 111 184 136 167 137M208 98C192 115 194 139 213 147" stroke="#fffef1" stroke-width="3.5"/>
        <path d="M178 103Q188 96 198 99" stroke="#f5ffa8" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="rotate(-17 78 62)"><path d="M68 61L68 27L98 21L98 53M68 37L98 31" stroke="#fff8dc" stroke-width="5" stroke-linejoin="round"/>
        <ellipse cx="62" cy="62" rx="9" ry="6.8" fill="#fff8dc"/><ellipse cx="92" cy="55" rx="9" ry="6.8" fill="#fff8dc"/></g>
      <path d="M219 44Q220 57 232 58Q220 59 219 72Q218 59 206 58Q218 57 219 44M96 106Q97 116 106 117Q97 118 96 128Q95 118 86 117Q95 116 96 106" fill="#fff"/>
    </svg></div>`}function Mr(e){return[kt(e.date),xn(e).time].filter(Boolean).join(" ")}function lp(e,t){let{esc:n,role:a,data:s}=e,i=Ne(e),o=ct(t,i),l=ta(t),r=l>=t.capacity,c=!o&&!kn(t)&&a==="M001",d=Kn(t),f=d?"体验场":t.publisher?n(t.publisher)+" 发起":"负责人发起";return`<article class="mc-event" data-activity="${n(t.id)}">
    <button class="mc-open" ${si(t,n)} aria-label="查看活动 · ${n(t.name)}">
      <span class="mc-picture">${Mn(s,t)}${Ir(t,i)}</span>
      <span class="mc-info">
        <span class="mc-eyebrow"><span>${n(Ot(s,t))}</span><small class="${d?"":"mc-publisher"}">${f}</small></span>
        <strong title="${n(t.name)}">${n(t.name)}</strong>
        <span class="mc-date">${Za}${n(kt(t.date))}${t.startTime||t.slot?" "+n(t.startTime||t.slot.slice(0,5)):""}</span>
      </span>
    </button>
    <div class="mc-action">
      <div class="mc-tally"><span><b>${l}</b> / ${t.capacity} 人</span><progress value="${l}" max="${t.capacity}" aria-label="已报名人数"></progress></div>
      ${c?`<button data-do="signup" data-id="${n(t.id)}" class="mc-cta ${r?"wait":""}">${r?"加入候补":t.outsideClub?"报名体验":"立即报名"}</button>`:`<button ${si(t,n)} class="mc-cta secondary">${o?"我的报名":"查看详情"}</button>`}
    </div>
  </article>`}function vr(e){let t=new Map;for(let n of e){let a=n.series==null?"single:"+n.id:n.clubId+":"+n.series;t.has(a)||t.set(a,[]),t.get(a).push(n)}return t}function $r(e,t,n){return`<div class="mc-grid">${Array.from(t,([a,s])=>cp(e,s,a,n.trainingDates?.get(a))).join("")}</div>`}function cp({data:e,esc:t},n,a,s){let i=n.find(u=>u.id===s)||n[0],o=li(e,i),l=n.length>1,r="周"+"日一二三四五六"[new Date(i.date).getUTCDay()],c=i.recurring?`<span class="mc-cycle">周期训练 · ${i.frequency==="daily"?"每天":"每"+r}</span>`:"",d=n.some(u=>u.slot!==i.slot),f=l?`<label class="mc-pick"><span>${n.length} 场可选</span>
    <select name="trainingDate" data-series="${t(a)}" aria-label="选择${t(i.title)}的报名场次">
      ${n.map(u=>`<option value="${t(u.id)}"${u.id===i.id?" selected":""}>${t(kt(u.date))}${d?" "+t(u.slot):""}</option>`).join("")}
    </select></label>`:"";return`<article class="mc-event mc-lesson" data-session-id="${t(i.id)}">
    <button class="mc-open" ${Sr(i,t)} aria-label="查看训练 · ${t(i.title)}">
      <span class="mc-picture">${Mn(e,{...i,name:i.title})}${Qe(i.outsideClub?"跨队体验":"报名中")}</span>
      <span class="mc-info">
        <span class="mc-eyebrow"><span>${t(Ot(e,i))}</span><small>${t(i.hours)} 课时</small></span>
        <strong title="${t(i.title)}">${t(i.title)}</strong>
        ${c}
        <span class="mc-date">${Za}<span>${l?"":t(kt(i.date))+" "}<time>${t(xn(i).time)}</time></span></span>
        <span class="mc-date">${Er}<span>${t(i.location||"地点待定")} <span class="mc-instructor">${t(o)}</span></span></span>
      </span>
    </button>
    <div class="mc-action">${f}${Zn(i)}</div>
  </article>`}function jr(e){let t=e.date||e.start_date;if(e.isTeachingRecord)return[t||e.date_raw||e.year,e.end_date&&e.end_date!==t&&"至 "+e.end_date,e.time].filter(Boolean).join(" ");if(!t)return e.date_raw||(e.year?e.year+" 年":"日期待定");let n=t.slice(0,4)+"年";return e.date?n+Mr(e):n+kt(t)+(e.end_date&&e.end_date!==t?" 至 "+kt(e.end_date):"")}function dp(e,t,n){let a=n?`联合活动 · ${Ht(t).length} 家俱乐部参与`:Ot(e.data,t)||t.organizer||"年度活动";if(!qr(e,t))return[a];let s=[Te,Lr(t),Tr(t)&&"跨期汇总"].filter(Boolean).join(" · "),i=[t.serviceUnit!==t.name&&t.serviceUnit,t.lecturers].filter(Boolean).join(" · ");return[s,i,n&&a].filter(Boolean)}function Ar(e){let t=(e.publicity||[]).filter(n=>n.activity_id);return Map.groupBy(t.sort((n,a)=>Fa(a).localeCompare(Fa(n))),n=>n.activity_id)}function wn(e,t){let{data:n,esc:a}=e,s=Ar(n);return`<div class="mc-reviews">${t.map(i=>{if(i.isTeachingRecord&&e.role!=="M002")return"";let o=s.get(i.id),l=i.participant_count??i.participants,r=e.role==="M002"&&Ht(i).length>1,c=l==null?"":r?" · 全场 "+a(l)+" 人":"　·　"+a(l)+" 人参与";return`<button class="mc-recap" data-go="recap" data-id="${a(i.id)}">
      ${Mn(n,i)}
      <span><span class="mc-sub">${a(jr(i))}${c}</span>
      <strong>${a(i.name)}</strong>
      ${dp(e,i,r).map(d=>`<span class="mc-sub">${a(d)}</span>`).join("")}
      ${o?`<span class="mc-report-preview"><b>报道 ${o.length} 篇</b><span>${a(o[0].title)}</span></span>`:""}</span>
      ${za}
    </button>`}).join("")}</div>`}function oi(e,t,n,a=!1){let s=new Set(t.flatMap(Ht)),i=e.data.clubs.filter(o=>s.has(o.id)).map(o=>`<option value="${e.esc(o.id)}" ${n===o.id?"selected":""}>${e.esc(o.name)}</option>`).join("");return`<select name="${a?"filterTrainingClub":"filterClub"}" aria-label="${a?"筛选训练俱乐部":"筛选俱乐部"}"><option value="">全部俱乐部</option>${i}</select>`}function xn(e){let[t,n]=(e.slot||"").match(/\d\d:\d\d/g)||[],a=e.startTime||t||"",s=e.endTime||(!e.startTime||e.startTime===t?n:"")||"",i=e.endDate&&e.endDate!==e.date,o=i?[kt(e.endDate),s].filter(Boolean).join(" "):s,l=a||"时间待定";return{start:a,time:o?a||i?l+"–"+o:"开始时间待定，"+o+" 结束":l}}function Hr(e){return[...new Set([e.venueName,e.location].filter(Boolean))].join(" · ")}function up(e,t){return{...e,...xn(e),place:Hr(e),wait:ct(e,t)==="候补"}}function Sn(e){let{data:t}=e,n=Ne(e),a=e.role==="M002",s=ea(t).filter(o=>a?o.clubId===t.managedClubId:["已报名","候补"].includes(ct(o,n))).map(o=>up(o,n)),i=t.trainingHub.sessions.filter(o=>ci(o)&&(a?o.clubId===t.managedClubId:o.registered&&(o.roster.includes(n)||o.outsideClub))).map(o=>({...o,...xn(o),lesson:!0,name:o.title,place:o.location}));return[...s,...i].sort(Ua)}function di(e,t,{training:n=!1,inline:a=!1}={}){if(e.role!=="M001")return"";let s=n?t.registered?"已报名":"":ct(t,Ne(e));if(!s)return"";let i=n?t.member:t.checkedIn;if(a&&i)return"";let o=s==="候补",l=e.esc(t.id),r=i?"":n?Xs(t):`<button type="button" class="${a?"sr-button sr-cancel":"yl-btn soft"}" data-do="cancel" data-id="${l}">${o?"退出候补":"取消报名"}</button>`,c=n?`data-do="checkin" data-session="${l}"`:`data-do="signActivity" data-id="${l}"`;return r+(o?"":`<button type="button" class="${a?"mc-sign":"yl-btn"}" ${c}>${i?"已签到 · 查看记录":n?"训练签到":"活动签到"}</button>`)}function pp(e,t){let{data:n,esc:a}=e,s=new Date(t.date+"T00:00:00Z"),i=s.getTime()/864e5-Math.floor((Date.now()+8*36e5)/864e5),o=["今天","明天","后天"][i],l="周"+"日一二三四五六"[s.getUTCDay()],r=`<time class="mc-alert-date" datetime="${a(t.date)}">${a(kt(t.date))}
    <span>${o?`${o}<span class="mc-weekday"> · ${l}</span>`:l}</span></time>`,c=Ot(n,t),d=t.lesson&&li(n,t),f=t.outsideClub?'<span class="sr-badge">非本俱乐部会员</span>':"",u=t.lesson?`<span class="mc-alert-lesson">${a(d)} · ${a(t.hours)} 课时${t.signupCount>0?` · ${a(t.signupCount)} 人报名`:""}</span>`:"",m=`${Mn(n,t)}
    <span class="mc-alert-content">
      <strong>${a(t.name)}${za}${f}</strong>
      <span class="mc-alert-time">${Za}${r}<span>${a(t.time)}</span></span>
      <small class="mc-alert-place">${Er}<span>${a(t.place||"地点待定")}${c?`<span class="mc-alert-club"> · ${a(c)}</span>`:""}</span>${u}</small>
      ${t.lesson&&t.eventName?`<small>对应活动 · ${a(t.eventName)}</small>`:""}
    </span>`,g=(t.lesson?t.member:t.checkedIn)?Qe("已签到","attended"):t.wait?Qe("候补中","wait"):Qe("已报名","joined"),p=di(e,t,{training:t.lesson,inline:!0}),h=t.lesson?Sr(t,a):si(t,a);return`<article class="mc-alert mc-${t.lesson?"training":"activity"}-card" data-${t.lesson?"session":"event"}-id="${a(t.id)}">
    <button type="button" class="mc-alert-open" ${h}>${m}${g}</button>
    ${p?`<div class="mc-alert-actions">${p}</div>`:""}
  </article>`}function Nr(e,t){let n=t.map(s=>pp(e,s)),a=n.length>3?`<details class="mc-extra"><summary>另有 ${n.length-3} 场</summary>${n.slice(3).join("")}</details>`:"";return`<div class="mc-schedule">${n.slice(0,3).join("")}${a}</div>`}function Dr(e,t){return`<section id="mc-agenda" aria-labelledby="mc-agenda-title" tabindex="-1">
    <div class="mc-title"><h2 id="mc-agenda-title">我的活动提醒${nt(t.length)}</h2>${xr("全部活动")}</div>
    ${t.length?Nr(e,t):Pr("暂无活动安排","报名后，这里会显示活动时间、地点和候补状态。")}
    ${t.some(n=>n.wait)?'<p class="mc-wait-note">候补尚未确认名额，递补成功后会显示“已报名”。</p>':""}
  </section>`}function Br(e,t){return`<section id="mc-training" aria-labelledby="mc-training-title" tabindex="-1">
    <div class="mc-title"><h2 id="mc-training-title">我的训练提醒${nt(t.length)}</h2><button class="mc-more" data-module="sessions">全部训练 <span aria-hidden="true">→</span></button></div>
    ${t.length?Nr(e,t):Pr("暂无已报名的训练",'在「<a href="#mc-lesson-offers">近期训练</a>」或「全部训练」报名后，即可在这里签到。')}
  </section>`}function mp(){let e=new Date(Date.now()+288e5),t=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth()+3,0));t.setUTCDate(Math.min(e.getUTCDate(),t.getUTCDate()));let n=e.toISOString().slice(0,10),a=t.toISOString().slice(0,10),s=e.getUTCFullYear()===t.getUTCFullYear()?"":t.getUTCFullYear()+"年";return{within:i=>i.date>=n&&i.date<=a,range:`<small class="mc-range">未来 2 个月 · ${kt(n)}至${s}${kt(a)}（北京时间）</small>`}}function wr(e,t,n=!1){return`<button class="mc-more" data-do="${e}" aria-expanded="${n}" aria-controls="${t}"><span>${n?"收起":"更多"}</span>${za}</button>`}function _r(e,t){let{data:n}=e,a=Ne(e),{within:s,range:i}=mp(),o=ea(n).filter(m=>s(m)&&!ct(m,a)&&!kn(m)).sort(Ua),l=o.filter(m=>!m.outsideClub&&(!t.club||Ht(m).includes(t.club))),r=o.filter(m=>m.outsideClub),c=n.trainingHub.sessions.filter(m=>s(m)&&ci(m)&&!m.registered&&!m.member).sort(Ua),d=vr(c.filter(m=>m.roster.includes(a)&&(!t.trainingClub||m.clubId===t.trainingClub))),f=vr(c.filter(m=>m.outsideClub&&m.allowTrial)),u=n.memberships.filter(m=>m.person_id===a).map(m=>({clubId:m.club_id}));return`<section class="mc-own" aria-label="我所在俱乐部的近期活动">
    ${ze("我所在俱乐部的近期活动"+nt(l.length),oi(e,u,t.club))}
    ${i}
    ${l.length?ii(e,l):'<div class="mc-soft-empty">未来 2 个月暂无可报名的本队活动。已报名和候补场次请看「我的活动提醒」。</div>'}
  </section>
  <section class="mc-others" aria-label="其他俱乐部的活动">
    ${ze("其他俱乐部的活动"+nt(r.length),wr("moreClubs","mc-explore",t.moreClubs))}
    ${i}
    <div id="mc-explore">${r.length?ii(e,r):'<div class="mc-soft-empty">未来 2 个月暂无其他俱乐部开放体验的活动。</div>'}</div>
  </section>
  <section id="mc-lesson-offers" class="mc-own" aria-label="我所在俱乐部的近期训练">
    ${ze("我所在俱乐部的近期训练"+nt(d.size),oi(e,u,t.trainingClub,!0))}
    ${i}
    ${d.size?$r(e,d,t):'<div class="mc-soft-empty">未来 2 个月暂无可报名的训练。负责人发布后，您可以在这里选择场次。</div>'}
  </section>
  <section class="mc-others" aria-label="其他俱乐部的近期训练">
    ${ze("其他俱乐部的近期训练"+nt(f.size),wr("moreTrials","mc-trial-offers",t.moreTrials))}
    ${i}
    <div id="mc-trial-offers">${f.size?$r(e,f,t):'<div class="mc-soft-empty">未来 2 个月暂无其他俱乐部开放体验的训练。</div>'}</div>
  </section>`}function Wa({esc:e,role:t},n,a){let s=n.recipient_name||n.recipient_org,i=[n.date,n.level,s].filter(Boolean).join(" · ");return`<article class="mc-badge" data-honor="${e(n.id)}"><span>${ui}</span>
    <div><b>${e(n.name)}</b>
      <small>${e(i)}</small>
      ${n.issuer?`<small>授奖单位　${e(n.issuer)}</small>`:""}
      ${t==="M002"&&n.participant_ids?`<small>已确认 ${n.participant_ids.length} 名参与会员</small>`:""}
      <div class="mc-award-links">
        ${n.hasImage?`<button class="yl-link" data-do="viewHonor" data-id="${e(n.id)}" aria-haspopup="dialog">查看证书</button>`:""}
        ${a?`<button class="yl-link" data-go="recap" data-id="${e(a.id)}">${t==="M002"?"查看关联活动":e(a.name)} →</button>`:""}
      </div>
    </div></article>`}function Rr(e,t){let{data:n,esc:a}=e,s=Ne(e),i=n.merit,o=new Set(i.details.filter(h=>h.kind==="activity").map(h=>h.id)),l=ri(n);for(let h of l)Kn(h)&&h.checkedIn&&o.add(h.id);let r=new Map([...l,...ea(n)].map(h=>[h.id,h])),c=(n.honors||[]).filter(h=>h.participated&&!h.recipient_ids?.includes(s)).sort((h,v)=>v.date.localeCompare(h.date));for(let h of c){let v=r.get(h.activity_id);(v?.date||v?.start_date)?.startsWith(i.year+"-")&&o.add(v.id)}let d=[...r.values()].filter(h=>o.has(h.id)),f=h=>!Kn(h)&&ct(h,s)==="已报名",u=l.filter(h=>!o.has(h.id)&&f(h)),m=l.filter(h=>!o.has(h.id)&&!f(h)),b=m.filter(h=>!t.club||Ht(h).includes(t.club)),g=i.honors.slice();i.award&&g.unshift({name:i.year+" 年度优秀会员",date:i.award.at.slice(0,10),issuer:"永联文体俱乐部",level:"年度"});let p=g.map(h=>`<div class="mc-badge"><span>${ui}</span>
    <div><b>${a(h.name)}</b><small>${a([h.date,h.level,h.issuer].filter(Boolean).join(" · "))}</small></div></div>`).join("");return`<section class="mc-season"><div><small>我的年度记录</small><h2>${i.year} 年回顾</h2></div>
    <div><b>${d.length}</b> 场参与</div><div><b>${g.length}</b> 项个人荣誉</div></section>`+ze("年度参与与个人荣誉")+(p?`<div class="mc-badges">${p}</div>`:"")+(d.length?wn(e,d):"")+(!d.length&&!p?'<p class="mc-soft-empty">本年度暂无确认参与的活动或个人荣誉。</p>':"")+(u.length?'<p class="mc-waiting">已结束 · 等待负责人确认到场</p>'+wn(e,u):"")+(c.length?ze("参与活动的荣誉"+nt(c.length))+`<div class="mc-badges">${c.map(h=>Wa(e,h,r.get(h.activity_id))).join("")}</div>`:"")+ze("俱乐部活动回顾"+nt(b.length),oi(e,m,t.club))+(b.length?wn(e,b):'<p class="mc-soft-empty">暂无其他活动回顾。</p>')}function fp({data:e,esc:t},n){let{records:a,counts:s}=e.attendance||{records:[],counts:{activity:0,training:0}},i={activity:"活动",training:"训练",daily:"历史打卡"};return ze("我的签到记录")+`<details class="mc-mark-log">
    <summary>活动 ${s.activity} 场　训练 ${s.training} 场</summary>
    ${a.map(o=>`<article>
      <div class="mc-line"><b>${n(o)}</b>${Qe(o.valid?o.isSample?"体验场":i[o.kind]:o.cancelledAt?"训练已取消":"已撤销",o.valid?"joined":"ended")}</div>
      <small>${t(o.name)} · ${t(o.at)} · ${t(o.source)}</small>
      ${o.place?`<small>${t(o.place)}</small>`:""}
    </article>`).join("")||"<p>还没有签到记录。</p>"}
    <p>按本人实际签到的场次统计。体验场不计积分。${s.daily?"旧版打卡保留在记录中，不计入出勤。":""}</p>
  </details>`}function Or(e,t){let{data:n,esc:a}=e,s=n.merit,i=new Map([...n.trainingHub?.sessions||[],...n.trainingHub?.cancelled||[]].map(c=>[c.id,c.slot])),o=c=>a(c.title)+(c.kind==="training"&&i.has(c.id)?" · "+a(i.get(c.id)):""),l=Mt(e),r=[["activity","计分活动","场"],["training","训练签到","场"]];return s.daily&&r.push(["daily","历史打卡","天"]),`<section class="mc-account">
    <div class="mc-account-row"><span>${a(l.slice(0,1))}</span><h2>${a(l)}</h2><small>会员 · ${a(Ne(e))}</small></div>
    <div class="mc-score"><div><small>${s.year} 年度积分</small><strong>${s.points}<em>分</em></strong></div>
      ${s.award?`<span>${ui} 年度优秀会员</span>`:""}</div>
    <div class="mc-score-items">${r.map(([c,d,f])=>`<div><span>${d}</span><b>${s[c]} ${f}</b><small>每${f} +${s.rules[c]} 分</small></div>`).join("")}</div>
    <details class="mc-point-log"><summary>积分明细 · ${s.details.length} 条</summary>
      <p>正式活动签到后，在活动结束时计分，负责人可补记或撤销。候补、仅报名和体验场不计分。${s.daily?"旧版打卡积分已保留。":""}</p>
      ${s.details.map(c=>`<div><time>${a(c.date.slice(5))}</time><span>${o(c)}</span><b>+${c.points}</b></div>`).join("")}
    </details>
  </section>`+br(e)+Do(e)+pr(e)+fp(e,o)+ze("我的队伍"+nt(t.length))+`<div class="mc-teams">${t.map(c=>Bt(e,c)).join("")}</div>`}function Vr(e,t){let{data:n,esc:a}=e,s=Ne(e),i=ea(n),o=ri(n),{mode:l,club:r}=t,c=g=>!r||Ht(g).includes(r),d=i.filter(g=>c(g)&&(l==="all"||l==="open"&&!kn(g)&&!ct(g,s)&&ta(g)<g.capacity||l==="mine"&&ct(g,s))).sort(Ua),f=o.filter(g=>c(g)&&(l==="all"||l==="past"||l==="mine"&&ct(g,s))),u=new Set([...i,...o].flatMap(Ht)),m=n.clubs.filter(g=>u.has(g.id)).map(g=>`<option value="${a(g.id)}" ${g.id===r?"selected":""}>${a(g.name)}</option>`).join("");return ze("活动广场",`<select name="filterClub" aria-label="筛选俱乐部"><option value="">全部俱乐部</option>${m}</select>`)+`<div class="mc-modes">${Object.entries({all:"全部",open:"可报名",mine:"我的报名",past:"活动回顾"}).map(([g,p])=>`<button data-do="filter" data-mode="${g}" aria-pressed="${g===l}">${p}</button>`).join("")}</div>`+(d.length?ze("活动列表"+nt(d.length),'<button class="mc-more" data-do="refresh">刷新</button>')+ii(e,d):"")+(f.length?ze("活动回顾"+nt(f.length))+wn(e,f):"")+(!d.length&&!f.length?`<div class="mc-empty"><h3>${l==="mine"?"这里还没有你的报名":"暂时没有符合条件的活动"}</h3>${xr("查看全部活动")}</div>`:"")}function Qr(e,t){let{esc:n,data:a}=e;return ze("体验场详情")+'<section class="yl-card"><h3>'+n(t.name)+'</h3><p class="yl-note">'+n(Ot(a,t)+" · "+Mr(t))+'</p><p class="yl-note">'+n(lt(t))+' · 报名体验场，不计入年度预算。体验场签到不计会员积分。</p></section><section class="yl-card"><h3>已报名 '+ta(t)+" / "+t.capacity+" 人</h3>"+zn(n,t.signups,{checkin:!0})+"</section>"}function Ur(e,t,n){let{data:a,esc:s}=e,i=t.isTeachingRecord?"历史授课记录"+(Tr(t)?" · 跨期汇总":""):t.club_ids?t.数据来源==="演示数据"?"演示数据":"年度台账":Kn(t)?"体验场 · 演示":(t.publisher||"负责人")+" 发起 · 演示",o=n&&qr(e,t)?[[Ye.serviceUnit,t.serviceUnit],[Ye.lecturers,t.lecturers],[Ye.teachingHours,Lr(t)]]:[];return`<div class="mc-banner">${Mn(a,t)}</div>
    <section class="mc-sheet${o.length?" lr-outreach":""}"><div class="mc-line">${n?Qe("活动回顾","ended"):Ir(t,Ne(e))}<span>${s(i)}</span></div>
    <h2>${s(t.name)}</h2>
    ${Fr([["活动编号",n&&e.role==="M002"?t.id:null],["参与俱乐部",Ot(a,t)],["活动时间",jr(t)],["活动地点",Hr(t)],["主办组织",t.organizer],["开展单位",t.implementer],["活动级别",t.level],["活动类型",t.activityType||t.activity_type],...o,["报名截止",!n&&t.deadline?t.deadline.replace("T"," "):""]],s)}
    </section>`}function bp({url:e,title:t},n){if(!/^https?:\/\/\S+$/i.test(e))return"";let a;try{a=new URL(e)}catch{return""}return a.username||a.password?"":`<a href="${n(a.href)}" target="_blank" rel="noopener noreferrer" aria-label="阅读原文 · ${n(t)}">阅读原文 ↗</a>`}function hp(e,t){return e?`<section class="mc-sheet mc-reports"><h3>相关报道 ${nt(e.length)}</h3>
    ${e.map(n=>`<article>
      <div><b>${t(n.title)}</b>
        <small>${t([n.media,n.platform,n.level].filter(Boolean).join(" · "))}
          ${Fa(n)?`<time>${t(Fa(n))}</time>`:""}</small></div>
      ${bp(n,t)}
    </article>`).join("")}</section>`:""}function na(e,t,n=ri(e.data)){let{data:a,esc:s}=e,i=a.honors.filter(d=>d.activity_id===t),o=n.find(d=>d.id===t)||e.role==="M001"&&i.some(d=>d.participated)&&ea(a).find(d=>d.id===t);if(!o||o.isTeachingRecord&&e.role!=="M002")return Cr;let l=Ar(a).get(o.id),r=[["参与人数",o.participant_count??o.participants],["参演人数",o.performer_count??o.performers],["参与俱乐部",Ht(o).length]].filter(([,d])=>d!=null),c=r.length>1?`<div class="mc-numbers">${r.map(([d,f])=>`<div><b>${s(f)}</b><span>${d}</span></div>`).join("")}</div>`:"";return'<div class="mc-detail">'+Ur(e,o,!0)+c+Xn("活动复盘",o.review_note||o.recap,s)+Xn("活动介绍",o.purpose,s)+Xn("获奖情况",o.award,s)+(i.length?ze("活动荣誉")+`<div class="mc-badges">${i.map(d=>Wa(e,d)).join("")}</div>`:"")+hp(l,s)+(o.source_sheet?'<p class="mc-caption">来源 · '+s(o.source_sheet)+" · 第 "+s(o.source_row)+" 行</p>":"")+"</div>"}function Ga(e,t){let{data:n,esc:a}=e,s=n.trainingHub.sessions.find(c=>c.id===Number(t));if(!s||e.role!=="M001"||!s.notified)return`<section class="yl-card">${n.trainingHub.cancelled?.find(d=>d.id===Number(t))?"本场训练已取消，无需前往。":"训练安排已更新，请返回查看最新场次。"}</section>`;let i=s.completed?Qe("已结束","ended"):s.member?Qe("已签到","attended"):s.registered?Qe("已报名","joined"):Qe("报名中"),o=ci(s)?s.registered?di(e,s,{training:!0}):Zn(s):"",l=li(n,s),r=[["所属俱乐部",Ot(n,s)],["训练时间",s.date+" "+xn(s).time],["训练地点",s.location||"地点待定"],[s.teachingUnit?"授课单位":s.coachId?"教练":"训练方式",l],["训练内容",s.course!==s.title?s.course:""],["本场课时",s.hours+" 课时"],["对应活动",s.eventName],["报名情况",(s.signupCount||0)+" 人已报名"]];return`<div class="mc-detail" data-session-id="${a(s.id)}">
    <div class="mc-banner">${Mn(n,{...s,name:s.title})}</div>
    <section class="mc-sheet">
      <div class="mc-line">${i}<span>训练详情${s.outsideClub?" · 非本俱乐部会员":""}</span></div>
      <h2>${a(s.title)}</h2>${Fr(r,a)}
      ${s.outsideClub?'<p class="yl-note">本场为跨队体验，报名不会自动加入俱乐部。</p>':""}
    </section>
    ${o?`<div class="yl-bar">${o}</div>`:""}
  </div>`}function Zr(e,t){if(!t||!op(t))return Cr;if(t.status!=="报名中"||Yn(t))return na(e,t.id);let{role:n,esc:a}=e,s=ct(t,Ne(e)),i=ta(t),o=t.signups.length-i,l=i>=t.capacity,r=l?"加入候补":t.outsideClub?"报名体验":"立即报名",c=s?di(e,t):n==="M001"&&!t.checkedIn&&!kn(t)?`<button class="yl-btn" data-do="signup" data-id="${a(t.id)}">${r}</button>`:"",d=c?`<div class="yl-bar">${c}</div>`:"";return`<div class="mc-detail">${Ur(e,t,!1)}
    <section class="mc-prose"><div class="mc-line"><h3>报名情况</h3><strong>${i} / ${t.capacity} 人</strong></div>
    ${t.outsideClub?"<p>本场开放跨俱乐部体验。想长期参加训练，可在「我的 → 我的队伍」申请加入。</p>":""}
    <progress max="${t.capacity}" value="${i}"></progress>
    <p>${s?"我的报名 · "+s:kn(t)?"报名已截止":l?"名额已满，有人取消时按候补顺序递补。":"还可报名 "+(t.capacity-i)+" 人"}${o?"　·　候补 "+o+" 人":""}</p></section>
    ${Xn("活动介绍",t.purpose,a)}
    ${Xn("活动安排",t.plan,a)}
    ${!Kn(t)&&n==="M001"?'<button class="mc-poster-link" data-module="poster" data-id="'+a(t.id)+'">查看宣传海报 '+za+"</button>":""}
    ${d}</div>`}var Ne,op,rp,ea,ri,Ht,Ot,Kn,ta,ct,kn,kt,Qe,xr,ze,nt,Za,za,si,Sr,Mn,Cr,Ir,ii,qr,Tr,Lr,Fa,li,ci,yr,Ua,Er,Pr,ui,Fr,Xn,sn=W(()=>{Rn();_t();On();Hs();_a();Wn();ti();an();Ne=e=>e.role==="M001"&&e.personId||e.role;op=e=>!["待审批","已驳回"].includes(e.status),rp=(e,t)=>(t.publishedAt||"").localeCompare(e.publishedAt||""),ea=e=>[...e.events.toSorted(rp),...$n(e),...e.otherActivities||[]].filter(t=>t.status==="报名中"&&!Yn(t)),ri=e=>[...e.events,...$n(e)].filter(t=>Yn(t)).concat(e.archives.toSorted((t,n)=>(n.start_date||"").localeCompare(t.start_date||""))),Ht=e=>e.club_ids||[e.clubId||"C21"],Ot=(e,t)=>Ht(t).map(n=>e.clubs.find(a=>a.id===n)?.name).filter(Boolean).join("、"),Kn=e=>e.isSample||e.id==="TRY-12",ta=e=>(e.signups||[]).filter(t=>t.status==="已报名").length,ct=(e,t)=>e.signups?.find(n=>n.id===t)?.status,kn=e=>e.status!=="报名中"||e.deadline&&Date.now()>=Date.parse(e.deadline+":00+08:00")+6e4,kt=e=>e&&/^\d{4}-\d\d-\d\d$/.test(e)?Number(e.slice(5,7))+"月"+Number(e.slice(8,10))+"日":e;Qe=(e,t="")=>'<span class="mc-tag '+t+'">'+e+"</span>",xr=(e,t="all")=>`<button data-go="events" data-mode="${t}" class="mc-more">${e} <span aria-hidden="true">→</span></button>`,ze=(e,t="")=>`<div class="mc-title"><h2>${e}</h2>${t}</div>`,nt=e=>'<span class="mc-total">'+e+"</span>",Za='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 11h18"/></svg>',za='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',si=(e,t)=>`data-go="detail" data-id="${t(e.id)}"`,Sr=(e,t)=>`data-go="trainingDetail" data-id="${t(e.id)}"`,Mn=(e,t)=>'<span class="mc-art" aria-hidden="true">'+Dt(t,Ot(e,t))+"</span>",Cr='<section class="yl-card">活动记录已更新，请返回活动列表查看。</section>',Ir=(e,t)=>{let n=ct(e,t);return e.checkedIn&&n==="已报名"?Qe("已签到","attended"):n&&e.status==="报名中"?Qe(n,n==="候补"?"wait":"joined"):kn(e)?Qe(e.status==="报名中"?"已截止":"已结束","ended"):ta(e)>=e.capacity?Qe("可候补","wait"):Qe("报名中")};ii=(e,t)=>`<div class="mc-grid">${t.map(n=>lp(e,n)).join("")}</div>`;qr=(e,t)=>e.role==="M002"&&(t.activityType||t.activity_type)===Te,Tr=e=>e.isTeachingRecord&&!!Jn(e.date_raw)?.[3],Lr=e=>e.teachingHours==null?"":e.teachingHours+" 课时";Fa=e=>e.publishedAt||e.date||"";li=(e,t)=>t.teachingUnit||e.trainingHub.coaches?.find(n=>n.id===t.coachId)?.name||"自主训练",ci=e=>e.notified&&!e.completed&&!e.cancelledAt,yr=e=>e.start||e.startTime||xn(e).start||"24:00",Ua=(e,t)=>e.date.localeCompare(t.date)||yr(e).localeCompare(yr(t));Er='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';Pr=(e,t)=>`<div class="mc-no-reminders mc-soft-empty">${Za}<div><strong>${e}</strong><p>${t}</p></div></div>`;ui='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="9" r="6.6"/><path d="m7.8 14-1.4 7.2 5.6-3 5.6 3-1.4-7.2M10 9l1.4 1.5 3-3.2"/></svg>';Fr=(e,t)=>'<dl class="mc-facts">'+e.filter(([,n])=>n!=null&&n!=="").map(([n,a])=>"<div><dt>"+n+"</dt><dd>"+t(a)+"</dd></div>").join("")+"</dl>",Xn=(e,t,n)=>t?'<section class="mc-prose"><h3>'+e+"</h3><p>"+n(t)+"</p></section>":""});var Wr={};qe(Wr,{confirmEndAttendance:()=>Ya,openAttendance:()=>$p,targets:()=>pi});function Ya(e){let t=e.signups.filter(a=>a.status==="已报名"),n=t.filter(a=>a.attended).length;return window.confirm(`确认结束「${e.name}」的签到？
${e.date} · 报名 ${t.length} 人，其中 ${n} 人已签到。
确认后将关闭全场报名和签到，转交管理员结算。`)}function pi(e){let{data:t}=e,n=Ne(e),a=e.role==="M002";return Sn(e).filter(i=>a||!i.wait).map(i=>{let o=i.lesson?"training":"activity",l=t.attendance?.records.find(r=>r.kind===o&&r.id===i.id&&r.valid&&r.person===n);return{...i,kind:o,key:`${o}:${i.id}`,record:l,leading:a,signed:!!(l||!a&&(i.lesson?i.member:i.checkedIn)),club:t.clubs.find(r=>r.id===i.clubId)?.name}})}function zr(e,t){return e.length?[[e[0].leading?"本俱乐部活动":"已报名活动",a=>a.kind==="activity"&&!a.signed],[e[0].leading?"已发布训练":"已报名训练",a=>a.kind==="training"&&!a.signed],["已签到",a=>a.signed]].map(([a,s])=>{let i=e.filter(s),o=l=>`<option value="${t(l.key)}">${t(l.name)} · ${t(l.date.slice(5))} ${t(l.time)}</option>`;return i.length?`<optgroup label="${a}">${i.map(o).join("")}</optgroup>`:""}).join(""):'<option value="">暂无可签到的活动或训练</option>'}function $p(e,t,n){let a=e.role==="M002";if(!a&&e.role!=="M001")return e.toast("请使用会员或负责人身份签到");if(document.querySelector(".mc-attendance[open]"))return;let{esc:s}=e,i=pi(e),o=t?i.find(P=>P.kind===t&&String(P.id)===String(n)):i.find(P=>!P.signed)||i[0];if(t&&!o)return e.toast("当前场次不可签到，请刷新后核对报名或场次状态");let l=Mt(e),r=document.createElement("dialog");r.className="mc-attendance",r.setAttribute("aria-labelledby","ma-title"),r.innerHTML=`<form>
    <header>
      <span class="ma-mark">${Vt("sign",21)}</span><h2 id="ma-title">${a?"负责人签到":"会员签到"}</h2>
      <button type="button" data-attendance-close aria-label="关闭签到">${Vt("close",20)}</button>
    </header>
    <div class="ma-body">
      <div class="ma-identity">
        <label>${a?"负责人":"会员"}姓名<input name="attendancePerson" value="${s(l)}" readonly></label>
        <label>签到时间（北京时间）<input name="attendanceTime" readonly></label>
      </div>
      <label class="ma-select">所属活动或训练
        <span><select name="attendanceTarget" required aria-describedby="ma-tip">${zr(i,s)}</select>${Vt("chevron")}</span>
      </label>
      <section class="ma-event" aria-live="polite"></section>
      <section class="ma-position">
        <div class="ma-line"><h3>地图定位</h3>
          <button type="button" data-locate>${Vt("locate")}获取定位</button>
        </div>
        <p data-location-status role="status"></p>
        <div class="ma-map-actions" hidden>
          <button type="button" data-open-map title="打开 OpenStreetMap 并显示当前坐标">在地图中查看 ↗</button>
          <button type="button" data-clear-location>移除定位</button>
        </div>
      </section>
      <p id="ma-tip"></p>
    </div>
    <footer>
      <p role="alert" hidden></p>
      <button type="button" data-attendance-home hidden>返回首页查看安排</button>
      <div class="ma-submit">
        <button type="submit" data-attendance-submit></button>
        ${a?'<button type="button" data-attendance-end hidden>结束签到</button>':""}
      </div>
    </footer>
  </form>`;let c=P=>r.querySelector(P),d=c("select"),f=c("[data-attendance-close]"),u=c("[data-attendance-submit]"),m=c("[data-attendance-home]"),b=a?c("[data-attendance-end]"):null,g=c("[name=attendanceTime]"),p=c("[role=alert]"),h=c("[data-locate]"),v=c("[data-location-status]"),$=c(".ma-map-actions"),k=o,M=null,w=0,x=!1,y=!1,I=()=>{let P=k?.record?.at;g.value=k?.signed?P?.length===10?P+"（仅日期）":P||"时间未记录":gp()};function S(P=!1){let D=a&&k.kind==="activity";u.disabled=y||x||k.signed;let Z=D?k.signed?"本人已签到":"本人签到":k.signed?"已签到":"确认"+Ja[k.kind]+"签到";u.innerHTML=y&&!P?"正在签到…":Vt("check")+Z,b&&(b.hidden=!D,b.disabled=y||x||!D,b.textContent=P?"正在结束…":"结束签到"),d.disabled=f.disabled=h.disabled=y,c("[data-clear-location]").disabled=y,h.innerHTML=Vt("locate")+(x?"取消定位":M?"重新定位":"获取定位")}function N(P=""){w++,x=!1,M=null,$.hidden=!0,v.textContent=P+(k.place?"未定位时仅记录场次地点。":"未定位时会标记为“未定位”。"),S()}function T(){let P=k;I(),c(".ma-event").innerHTML=`
      <div class="ma-line"><span class="ma-badge">${Ja[P.kind]}${P.isSample?" · 体验场":""} · ${P.signed?"已签到":a?"待签到":"已报名"}</span>
        <strong>${s(P.club)}</strong></div>
      <p>${Vt("calendar")}<span>${s(P.date)}　${s(P.time)}</span></p>
      <p>${Vt("pin")}<span data-attendance-place>${s(P.place||"地点待定")}</span></p>`,c(".ma-position").hidden=!!P.signed&&!P.record,h.hidden=!!P.signed,c("[data-clear-location]").hidden=!!P.signed,c("#ma-tip").textContent=a&&!P.lesson?(P.signed?"你已签到。":"本人签到只记录你的出勤。")+"全场签到完成后，点「结束签到」交由管理员结算。":P.signed?"本场已签到，无需重复提交。":a&&P.lesson&&!P.coachId&&!P.teachingUnit?"本次记录你本人的出勤。结束训练无需等待签到。":a&&P.lesson?"本次记录你本人的出勤。教练照片请在本场「结束训练并提交凭证」时上传。":"确认后将记录本场"+Ja[P.kind]+"的出勤。",p.hidden=!0,N(),P.record&&(M=P.record.location,$.hidden=!M,v.textContent=M?j(M):P.record.source==="场次地点"?"本次按场次地点签到。":"本次签到未记录定位。")}function j({latitude:P,longitude:D,accuracy:Z}){return`纬度 ${P.toFixed(6)}　经度 ${D.toFixed(6)}`+(Z==null?"。":`　精度约 ${Math.ceil(Z)} 米。`)}d.value=o?.key||"",d.onchange=()=>{k=i.find(P=>P.key===d.value),T()},h.onclick=()=>{if(x)return N();if(!navigator.geolocation)return N("当前浏览器不支持定位。");let P=++w,D=()=>r.open&&r.isConnected&&P===w;x=!0,M=null,$.hidden=!0,v.textContent="正在获取设备位置，请允许浏览器使用定位。",S();function Z(J){D()&&N(J?.code===1?"未获得定位权限。":J?.code===3?"定位超时。":"暂时无法获取位置。")}function U({coords:J}){if(!D())return;let{latitude:_,longitude:q,accuracy:E}=J;if(![_,q,E].every(Number.isFinite))return Z();x=!1,M={latitude:_,longitude:q,accuracy:E},v.textContent=j(M)+"确认签到将保存坐标。",$.hidden=!1,S()}try{navigator.geolocation.getCurrentPosition(U,Z,{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})}catch{Z()}},c("[data-clear-location]").onclick=()=>N(),c("[data-open-map]").onclick=()=>{if(!M)return;let P=M.latitude.toFixed(6),D=M.longitude.toFixed(6);window.open(`https://www.openstreetmap.org/?mlat=${P}&mlon=${D}#map=17/${P}/${D}`,"_blank","noopener,noreferrer")};async function L(P){if(!(!k||y||x||d.value!==k.key)){if(P){if(!a||k.kind!=="activity"||!Ya(k))return}else if(k.signed)return;y=!0,p.hidden=!0,S(P);try{let D=P?await e.act("end",{id:k.id}):await e.act("attendance.sign",{kind:k.kind,id:k.id,location:M});r.close();try{await e.refresh(),e.toast(P?"签到已结束，待管理员结算":D.duplicate?"已签到，无需重复提交":`${Ja[k.kind]}签到成功`)}catch{e.toast(P?"签到已结束，请刷新查看结算状态":"签到已记录，请刷新查看结果")}}catch(D){y=!1,S(),p.textContent=D.message,p.hidden=!1}}}c("form").onsubmit=P=>(P.preventDefault(),L(!1)),b&&(b.onclick=()=>L(!0)),f.onclick=()=>r.close(),r.oncancel=P=>{y&&P.preventDefault()},o?T():(I(),d.disabled=!0,u.hidden=u.disabled=!0,c(".ma-position").hidden=c(".ma-event").hidden=!0,c("#ma-tip").textContent=a?"暂无可签到的场次。活动审批通过或训练发出通知后，可在这里签到。":"请先在首页报名活动或训练。候补场次会在递补成功后显示。",m.hidden=!1,m.onclick=()=>{r.close(),document.querySelector('.yl-nav [data-go="home"]')?.click(),document.querySelector(".mc-own .mc-title, .yl-staff-panels .yl-heading")?.scrollIntoView({block:"center"})}),document.body.append(r),r.showModal();let A=setInterval(I,1e3),H=e.data.revision;async function C({detail:P}){if(y||H===P||!k)return;let D=H;try{let Z=await e.fresh();if(!r.open||y||H!==D)return;H=Z.revision;let U=pi({...e,data:Z}),J=U.find(E=>E.key===k.key);if(!J){r.close();let E=k.lesson&&Z.trainingHub.cancelled.some(R=>R.id===k.id);e.toast(E?"本场训练已取消，无需签到。":"当前场次已不可签到，请核对报名或场次状态。");return}let _=k.signed!==J.signed,q=U.length===i.length&&U.every((E,R)=>E.key===i[R].key&&E.signed===i[R].signed);if(k=J,i=U,q)return;d.innerHTML=zr(i,s),d.value=k.key,_&&T()}catch{}}document.addEventListener("yl-revision",C),r.onclose=()=>{document.removeEventListener("yl-revision",C),clearInterval(A),w++,r.remove()}}var gp,Ja,vp,Vt,mi=W(()=>{sn();gp=()=>new Date(Date.now()+8*36e5).toISOString().slice(0,19).replace("T"," "),Ja={activity:"活动",training:"训练"},vp={sign:"M9 3h6v4H9zM9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M8.5 14l2.5 2.5 5-5",close:"M6 6l12 12M6 18 18 6",chevron:"m6 9 6 6 6-6",pin:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",calendar:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18",locate:"M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 1v4m0 14v4M1 12h4m14 0h4M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",check:"m4 12 5 5L20 6"},Vt=(e,t=17)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${vp[e]}"/></svg>`});function fi(e,{official:t=!1,club:n="",month:a=""}={}){return(t?e.history:e.history.concat(e.rows.filter(i=>i.month>6))).filter(i=>(!n||i.club_id===n)&&(!a||i.month===Number(a)))}function Qt(e){let t=n=>e.reduce((a,s)=>a+(s[n]??0),0);return{sessions:t("sessions"),hours:t("hours"),attendances:t("attendances"),people:e.some(n=>!n.memberIds)?null:new Set(e.flatMap(n=>n.memberIds)).size,cost:e.some(n=>n.cost!=null)?t("cost"):null,missing:e.filter(n=>n.cost==null).length}}var bi=W(()=>{});function aa(e,t=""){return e.completed?"补交教练"+t+"打卡照片":e.coachId||e.teachingUnit?"结束训练"+t+"并提交凭证":"结束训练"}async function Xa(e,t){if(e.role!=="M002")throw Error("请由负责人完成本场训练");if(!t||t.coachProof||t.cancelledAt)throw Error("场次已变更，请刷新后查看");let n=t.id;if(!t.coachId&&!t.teachingUnit){if(t.completed)throw Error("该训练已完成");return window.confirm(`确认结束「${t.title}」？
${t.date} ${t.slot}，已签到 ${t.attendances} 人。结束后将停止签到。`)?(await e.act("training.complete",{sessionId:n}),"自主训练已结束"):void 0}let a=t.coachId?t.coachName||e.data.trainingHub.coaches.find(i=>i.id===t.coachId)?.name:"";if(t.coachId&&!a)throw Error("未找到排课教练，请刷新后核对场次");if(await yp(e,{title:t.title,when:[`${t.date} ${t.time||t.slot} · ${t.hours} 课时`,t.teachingUnit].filter(Boolean).join(" · "),expectedName:a,submitLabel:aa(t),onSubmit:i=>e.act(t.completed?"training.attachProof":"training.complete",{sessionId:n,coachProof:i})}))return t.completed?"凭证已补交，已记录的课时保持不变":t.coachId?`训练已完成，计入教练授课 ${t.hours} 课时`:"训练已完成，已保存单位授课凭证"}function Ka(e){let t=e.notified?"会员将收到本场取消通知。":"本场尚未通知会员。",n=e.attendances?`
已有 ${e.attendances} 人签到。记录将保留，出勤和积分会撤销。`:"";return window.confirm(`确认取消「${e.title}」？
${e.date}  ${e.slot}  ${e.location}
仅释放本场的场地，其他时段和日期照常训练。${t}${n}`)}function Gr(e,t,n,a){let s=document.createElement("dialog");return s.className="cp-proof",s.setAttribute("aria-label",t),s.innerHTML=`<header><h2>${e.esc(t)}</h2><button type="button" data-close aria-label="关闭">×</button></header>
    <div class="cp-caption">${e.esc(n)}</div>${a}`,s.querySelector("[data-close]").onclick=()=>s.close(),s.onclose=()=>s.remove(),document.body.append(s),s.showModal(),s}function yp(e,{title:t,when:n,expectedName:a="",submitLabel:s,onSubmit:i}){let o=Gr(e,"教练签到凭证",[t,n].filter(Boolean).join(" · "),`<form>
    <label class="cp-name">教练姓名<input name="coachName" required maxlength="60" autocomplete="off"
      placeholder="填写到场教练的姓名" value="${e.esc(a)}" ${a?"readonly":""}></label>
    <label class="cp-upload">教练打卡照片
      <input type="file" accept="image/jpeg,image/png,image/webp" required>
      <span><img alt="打卡照片预览" hidden><b>＋ 上传打卡照片</b></span>
    </label>
    <p>请上传本场教练的现场打卡照片，支持 8 MB 以内的 JPG、PNG 或 WebP。仅负责人和管理员可查看。</p>
    <p role="alert" hidden></p>
    <footer><button type="button" data-cancel>取消</button><button type="submit" disabled>${e.esc(s)}</button></footer>
    </form>`),l=h=>o.querySelector(h),r=l("[type=file]"),c=l("[type=submit]"),d=l("img"),f=l("[name=coachName]"),u="",m=!1,b=0;function g(h=""){l("[role=alert]").textContent=h,l("[role=alert]").hidden=!h}function p(){c.disabled=m||!u||!f.value.trim()}return f.oninput=p,r.onchange=async()=>{let h=r.files[0];if(!h)return;let v=++b;u="",p(),g(),d.hidden=!0,l(".cp-upload b").textContent="正在处理照片…";try{let $=await At(h);if(v!==b)return;u=$,d.src=$,d.hidden=!1,l(".cp-upload b").textContent="更换照片"}catch($){if(v!==b)return;r.value="",l(".cp-upload b").textContent="＋ 重新上传打卡照片",g($.name==="InvalidStateError"?"照片无法读取，请重新选择":$.message)}p()},l("[data-cancel]").onclick=()=>o.close(),o.oncancel=h=>{m&&h.preventDefault()},l("form").onsubmit=async h=>{if(h.preventDefault(),c.disabled||m)return;m=!0,g();let v=o.querySelectorAll("input,button");v.forEach($=>$.disabled=!0),c.textContent="正在提交…";try{await i({name:f.value.trim(),image:u}),o.close("saved")}catch($){m=!1,v.forEach(k=>k.disabled=!1),c.textContent=s,g($.message),p()}},new Promise(h=>o.addEventListener("close",()=>h(o.returnValue==="saved"),{once:!0}))}async function Cn(e,{kind:t,id:n,title:a}){try{let{name:s,at:i,by:o,image:l,demoImage:r}=await e.act("coachProof.view",{kind:t,id:n}),c=e.roles[o]?.name||"负责人",d=Gr(e,"教练签到凭证",a,`<div class="cp-record">
      <strong>${e.esc(s)}</strong><p>${e.esc(c)} 提交于 ${e.esc(i)}</p>
      ${r===!0?'<p><strong class="yl-tag violet">AI 生成 · 演示图片</strong></p>':""}
      <img alt="教练打卡照片"></div>`);d.querySelector("img").src=l}catch(s){e.toast(s.message)}}var es=W(()=>{Rt()});var as={};qe(as,{openCoachProfile:()=>Bp,openTraining:()=>Dp,trainingMenu:()=>gl});function ts(e,t){let{data:n,role:a,personId:s=a,esc:i,money:o}=e,l=n.trainingHub,r=!!e.official,c=a===ia,d=c||a===Ke,f=a===Ke?n.clubs.filter(p=>p.id===n.managedClubId):a===In?n.clubs.filter(p=>n.memberships.some(h=>h.person_id===s&&h.club_id===p.id)||l.sessions.some(h=>h.outsideClub&&h.clubId===p.id)||l.cancelled?.some(h=>h.clubId===p.id)):n.clubs,u=!d||r?[]:l.requests.filter(p=>c||p.applicant===a),m=r?l.coaches.filter(p=>p.source==="台账导入").map(p=>({...p,active:!1,edited:!1,kind:"待确认",courses:[],rate:null})):l.coaches,b=r?[]:l.sessions.filter(p=>d?c||p.canViewRoster||p.notified&&p.requestId==null:p.notified&&(p.roster.includes(s)||p.outsideClub)),g=r?[]:l.cancelled||[];return{...l,ui:t,ctx:e,role:a,personId:s,staff:c,manager:d,official:r,coaches:m,clubs:f,sessions:b,cancelled:g,requests:u,esc:i,money:o,club:p=>i(wp({clubs:f},p)),person:p=>i(m.find(h=>h.id===p)?.name||p)}}function nl(e){let{ui:t,year:n,clubs:a,esc:s}=e;return`<div class="tr-filters">
    <span>${n} 年</span>
    <select data-filter-month aria-label="统计月份">${ut("","全年",t.month)}
      ${Array.from({length:12},(i,o)=>ut(o+1,`${o+1} 月`,t.month)).join("")}</select>
    <select data-filter-club aria-label="筛选俱乐部">${a.length>1?ut("","全部俱乐部",t.club):""}
      ${a.map(i=>ut(i.id,s(i.name),t.club)).join("")}</select>
  </div>`}function al(e,t){return el([["完成场次",t.sessions],["授课课时",t.hours],["课时费参考合计（元）",e.money(t.fee)]])+Ft("参考金额按已完成场次的签到课时和当时费率计算。已列入活动预算的课时费，请在「结算处理」中随活动结算。")}function xp(e){let{ui:t,esc:n,official:a,money:s}=e,i=oa(e,t.person);if(!i)return on("未找到教练档案，请刷新后重试");let o=$e("editing","编辑资料",`data-person="${i.id}"`)+(i.active?$e("use","选用排课",`data-person="${i.id}"`,"tr-main"):"");return xt(n(i.name),a?"":`<div class="tr-actions">${o}</div>`)+Ft(`${at(i.source)} ${i.edited&&i.source!=="演示数据"?at("演示数据"):""}　${i.kind}　${n(i.courses.join("、")||"可教课程未确认")}${i.active?`　¥${s(i.rate)} / 课时`:""}`)+(i.active?al(e,i):"")}function Sp(e,t){if(t?.id===gi)return Ft("已绑定会员 M003 · 陈老师");let{data:n,roles:a=n.roles}=e.ctx,s=new Set(n.memberships.map(l=>l.person_id)),i=n.people.filter(l=>s.has(l.id)&&l.id!==gi&&(l.id===In||!Object.hasOwn(a,l.id))),o=`<input name="memberId" list="tr-members" value="${e.esc(t?.memberId||"")}" placeholder="按姓名或编号搜索，留空不绑定" maxlength="30" autocomplete="off">
    <datalist id="tr-members">${i.map(l=>`<option value="${e.esc(l.id)}">${e.esc(l.name)}</option>`).join("")}</datalist>`;return Xe("绑定会员编号（选填）",o+"<small>绑定的会员可查看此教练带队的训练报名名单，包括历史场次。清空并保存可解除绑定。</small>",!0)}function Cp(e){let{esc:t,ui:n}=e,a=oa(e,n.person);return n.person&&!a?on("未找到教练档案，请刷新后重试"):`<form class="tr-form" data-form="profile">
      ${Xe("姓名",`<input name="name" value="${t(a?.name||"")}" placeholder="例如 李教练" required maxlength="24" ${a?"readonly":""}>`)}
      ${Xe("预估报价（元/课时）",`<input name="rate" type="number" min="0" step="0.01" required placeholder="公益授课填 0" value="${a?.rate!=null?a.rate/100:""}">`)}
      <details class="tr-full tr-coach-settings">
        <summary>排课与会员绑定</summary>
        ${Xe("教练类型",`<select name="kind">${ut("内部培养","内部培养",a?.kind)}${ut("外聘","外聘",a?.kind)}</select>`)}
        ${Xe("可教课程（用顿号隔开）",`<input name="courses" required value="${t(a?.courses.join("、")||"教练指导")}" placeholder="例如 合唱排练、声乐基础">`)}
        ${Sp(e,a)}
      </details>
      ${a?.active?`<details class="tr-full tr-coach-settings"><summary>授课统计</summary>${al(e,a)}</details>`:""}
      <p class="tr-full tr-sub">课时费按签到当天的报价计算。修改报价不影响历史签到。</p>
      <div class="tr-full tr-actions">${vi("保存教练档案")}</div>
    </form>`}function sl(e={}){return`<div class="tr-full tr-costs">${Object.entries(sa).map(([t,n])=>Xe(n+"（元）",`<input type="number" name="${t}" step="0.01" min="0" placeholder="未填" value="${e[t]==null?"":e[t]/100}">`)).join("")}</div>`}function il(e,t,n){let a=(e.availableCoaches??e.coaches).find(i=>i.id===t)?.courses||[],s=n&&!a.includes(n)?"":n||a[0]||"";return wt("course","可教课程",a,s)}function ol({data:e}){return e.events.filter(t=>t.clubId===e.managedClubId&&t.status==="报名中")}function rl(e,t,n={}){return t==="coach"?ll(e,n):t==="unit"?Xe("授课单位名称",`<input name="teachingUnit" required maxlength="80" placeholder="填写授课单位全称" value="${e.esc(n.teachingUnit||"")}">`):""}function Ip(e,t){let n=String(t.eventId||""),a=ol(e.ctx).map(o=>({id:o.id,name:`${o.name} · ${o.date}`})),s=t.teachingMode||(t.coachId?"coach":t.teachingUnit?"unit":"none"),i=[{id:"none",name:"自主训练"},{id:"coach",name:"指定教练"},{id:"unit",name:"授课单位"}];return wt("eventId","对应活动",[{id:"",name:"日常活动"},...a],n)+`<div data-teaching>${wt("teachingMode","训练方式",i,s)}
      <div data-instructor aria-live="polite">${rl(e,s,t)}</div></div>`}function $i(e,t){let n=e.esc(t.eventName||"日常活动"),a=t.coachId?`教练 ${e.esc(t.coachName||oa(e,t.coachId)?.name||t.coachId)}${t.course?" · "+e.esc(t.course):""}`:t.teachingUnit?`授课单位 ${e.esc(t.teachingUnit)}`:"自主训练";return`${n} · ${a}`}function ll(e,t){let n=e.availableCoaches??e.coaches.filter(o=>o.active),a=t.coachId||e.ui.person||gi,s=n.some(o=>o.id===a)?a:t.coachId?"":n[0]?.id||"",i=n.map(o=>({id:o.id,name:e.staff?`${o.name} · ${o.kind}${o.linked?"":"（未绑会员）"}`:o.name}));return wt("coachId","授课教练",i,s)+(n.length?"":Ft("暂无可用教练，请联系管理员完善教练档案。"))+il(e,s,t.course)}function jp(e,t){let n=new Date(Date.now()+288e5).toISOString().slice(0,10),a=e.date??(n<"2026-07-01"?"2026-07-01":n>"2026-12-31"?"2026-12-31":n),s=e.endDate??e.days?.at(-1)??a,i=e.frequency??(e.weeks>1?"weekly":"daily");return`<div class="tr-line tr-when">
      <h3>训练安排</h3>
      <select name="frequency" aria-label="重复方式" hidden>
        ${ut("daily","每天",i)}${ut("weekly","每周",i)}
      </select>
      <span class="tr-chip" data-count aria-live="polite"></span>
    </div>
    <div class="tr-dates">
      ${Xe("开始日期",`<input required type="date" name="date" min="2026-07-01" max="2026-12-31" value="${t(a)}">`)}
      ${Xe("结束日期",`<input required type="date" name="endDate" min="2026-07-01" max="2026-12-31" value="${t(s)}">`)}
      ${Xe("每场课时",`<input name="hours" type="number" min="0.5" max="24" step="0.5" value="${t(e.hours??2)}" required>`)}
    </div>
    <div class="tr-times">训练时间 <output data-times aria-label="已选训练时段"></output></div>`}function qp(e,t){return`<fieldset class="tr-suggestion">
    <legend>建议培训教练 <small>选填</small></legend>
    <div>
      ${Xe("教练姓名",`<input name="suggestedCoachName" maxlength="60" placeholder="填写姓名" value="${t(e.suggestedCoachName??"")}">`)}
      ${Xe("所在单位",`<input name="suggestedCoachUnit" maxlength="80" placeholder="填写单位名称" value="${t(e.suggestedCoachUnit??"")}">`)}
    </div>
    <small>仅供管理员审批时参考，不会自动指定授课教练。</small>
  </fieldset>`}function Yr(e){let{esc:t,clubs:n,ui:a,staff:s,draft:i}=e,o=e.requests.find(c=>c.id===a.requestId),l=i||o||{},r=s?"新增训练排期":o?`修改申请 · #${o.id}`:"申请训练场次";return(o?Ft(`上次退回原因　${t(o.note)}`):"")+`<form class="tr-form tr-plan" data-form="${s?"schedule":"apply"}">
      <section class="tr-block tr-basics">
        ${xt(r,at("演示数据"))}
        ${Xe("训练名称",`<input name="title" maxlength="60" required placeholder="例如 周二常规排练" value="${t(l.title??"")}">`)}
        ${e.staff?wt("clubId","俱乐部",n,l.clubId||a.club||"C21"):`<input type="hidden" name="clubId" value="${t(e.ctx.data.managedClubId)}"><p>申请俱乐部　<strong>${e.club(e.ctx.data.managedClubId)}</strong></p>`}
        ${s?ll(e,l):Ip(e,l)}
        <label class="tr-check tr-trial"><input type="checkbox" name="allowTrial" ${l.allowTrial===!1?"":"checked"}>允许其他俱乐部会员报名体验</label>
        ${s?"":qp(l,t)}
      </section>
      <section class="tr-block tr-time">
        ${jp(l,t)}
        <div class="tr-full" data-booking></div>
      </section>
      ${s?`<section class="tr-block tr-fees">
        <h3>每场费用</h3>
        ${sl(o)}
        <p class="tr-sub">三项填齐后计入训练成本。没有费用的项目请填 0。</p>
      </section>`:""}
      <div class="tr-full tr-actions">
        ${s?`<label class="tr-check"><input type="checkbox" name="notify" ${!i||i.notify?"checked":""}> 同时发送每场的模拟站内通知</label>`:'<p class="tr-sub">审批通过后自动排课并通知本队会员。</p>'}
        ${vi(s?"保存排期":o?"重新提交训练申请":"提交训练申请")}
      </div>
    </form>`}function Tp(e){let{requests:t,staff:n,esc:a,money:s,club:i,ui:o}=e,l=t.filter(u=>u.status==="待审批").length,r=t.filter(u=>!o.club||u.clubId===o.club).sort((u,m)=>+(m.status==="待审批")-+(u.status==="待审批")),c=`<select data-filter-club aria-label="筛选俱乐部">${ut("","全部俱乐部",o.club)}${e.clubs.map(u=>ut(u.id,a(u.name),o.club)).join("")}</select>`,d=n?`待审批 ${l} 单`:`我的申请 · ${t.length} 单`,f=u=>{let m=Object.entries(sa).map(([I,S])=>S+" "+(u[I]==null?"未填":`¥${s(u[I])}`)),b=e.cancelled.filter(I=>I.requestId===u.id).map(I=>I.date+" "+I.slot).sort(),g=cl(u),p=u.days.length*g.length,h=u.endDate||u.days.at(-1),v=u.date===h?u.date:u.date+" 至 "+h,$=u.frequency==="daily"?"每天":"每周"+"日一二三四五六"[new Date(u.date).getUTCDay()],k=u.status!=="已通过"?at(u.status):b.length===p?at("已通过 · 全部取消"):ns(b.length?`已通过 · 保留 ${p-b.length} 场`:"已通过 · 已发布"),M=e.ctx.roles[u.applicant]?.name||u.applicant,w=[u.suggestedCoachName,u.suggestedCoachUnit&&`所在单位 ${u.suggestedCoachUnit}`].filter(Boolean).join(" · "),x=u.note?`<p class="tr-opinion">${u.status==="已退回"?"退回原因":"审批意见"}　${a(u.note)}</p>`:"",y=n&&u.status==="待审批"?`<div class="tr-decision">
      <input name="note" maxlength="500" aria-label="审批意见" placeholder="审批意见，退回时必填">
      <div class="tr-actions">${$e("reject","退回")}${$e("approve","通过并发布","","tr-main")}</div>
    </div>`:u.status==="已退回"&&!n?`<div class="tr-actions">${$e("resubmit","修改并重新提交","","tr-accent")}</div>`:"";return`<article class="tr-box tr-request" data-request="${u.id}" data-version="${u.version}">
      ${xt(a(u.title),k)}
      <p>${i(u.clubId)} · ${$i(e,u)}</p>
      ${w?`<p class="tr-suggestion-info"><b>建议培训教练</b> ${a(w)}</p>`:""}
      <p class="tr-date">${a(v)}　${a(g.join("、"))}　${a(u.location)}</p>
      <p>${p} 场 · 每场 ${u.hours} 课时${u.date!==h?" · "+$:""}${h!==u.days.at(-1)?" · 末场 "+a(u.days.at(-1)):""}</p>
      <p>申请时的报名范围 · ${u.allowTrial===!1?"仅本队会员":"本队会员及其他俱乐部体验会员"}</p>
      ${b.length?`<p class="tr-cancelled-info">已取消 · ${a(b.join("、"))}</p>`:""}
      ${n&&Object.keys(sa).some(I=>u[I]!=null)?`<p class="tr-request-fees">${m.join("　")}</p>`:""}
      <small>#${u.id}　${a(M)} 申请于 ${a(u.submittedAt)}</small>
      ${x}${y}
    </article>`};return xt(d,n?c:"")+(r.length?`<div class="tr-requests">${r.map(f).join("")}</div>`:on(o.club?"此俱乐部暂无训练申请":"暂未提交训练申请"))}function dl(e,t){return t.completed?"":e.manager&&!t.notified?$e("notify","发送通知",`data-id="${t.id}"`,"tr-main"):e.staff?"":t.signs.some(n=>n.type==="member"&&n.person===e.personId)?ns("已签到"):!e.manager&&!t.registered?"":$e("checkin","训练签到",`data-id="${t.id}"`,"tr-main")}function ul(e,t){if(t.coachProof)return Mp(t.id);if(e.staff||t.completed&&!t.teacher)return"";let n=aa(t,e.ui.tab==="list"?"<wbr>":"");return $e(t.completed?"attachProof":"complete",n,`data-id="${t.id}"`,t.completed?"tr-accent":"tr-main")}function pl(e,t){let n=t.coachProof,{esc:a,staff:s}=e,i=ul(e,t);if(n){let l=e.ctx.data.people.find(r=>r.id===n.by)?.name;return`<div class="tr-proof tr-proof-saved">
      <div><b>教练签到凭证 · ${a(n.name)}</b>
        <p>负责人${l?" "+a(l):""} 提交于 ${a(n.at)}</p></div>
      ${i}
    </div>`}if(!t.coachId&&!t.teachingUnit)return t.completed||s?"":`<div class="tr-proof"><div><b>自主训练</b><p>结束后将停止签到，无需上传教练凭证。</p></div>
      ${i}</div>`;let o=t.teachingUnit?"请填写实际到场的教练姓名并上传打卡照片。":"由负责人核对教练姓名并上传打卡照片。";return t.completed?o="本场尚未上传打卡照片，补传不改变已记录的课时。":s&&(o="等待负责人提交教练姓名和打卡照片。"),`<div class="tr-proof"><div><b>教练签到凭证</b><p>${o}</p></div>${i}</div>`}function fl(e,t){return ml(e.role,t)?$e("cancel",e.ui.tab==="list"?"取消<wbr>本场训练":"取消本场训练",`data-id="${t.id}"`,"tr-cancel"):""}function bl(e,t){let n=e.manager?t.notified?"已发送取消通知":"原场次未通知会员":"本场训练已取消，无需前往。";return`<section class="tr-box tr-cancelled" data-cancelled-id="${t.id}">
    ${xt(e.esc(t.title),at("已取消"))}
    <p>${e.ui.tab==="detail"?e.esc(t.date)+"　":""}${e.esc(t.slot)} · ${e.esc(t.location)} · ${e.club(t.clubId)}</p>
    <p class="tr-cancelled-info">${n}　${e.esc(t.cancelledAt)}</p>
  </section>`}function Lp(e,t){if(t.cancelledAt)return bl(e,t);let{esc:n,club:a,manager:s,money:i,staff:o}=e,l=e.role===Ke,r=$e("detail",o?"签到与成本":"场次详情",`data-id="${t.id}"`,o?"":"tr-link");return`<section class="tr-box tr-session${l?" tr-overview":""}" data-session-id="${t.id}">
    <div class="tr-session-info">
      ${xt(n(t.title),t.completed?ns("已完成"):t.outsideClub?at("跨队体验"):t.notified?at("已通知"):at("待通知"))}
      <p class="tr-date">${n(t.slot)} · ${t.hours} 课时 · ${n(t.location)}</p>
      <p>${a(t.clubId)} · ${$i(e,t)}</p>
      ${s?`<p>${l?"已报名 "+t.signupCount+" 人　":""}到场签到 ${t.attendances} 人${o?"　成本 "+(t.cost==null?"未填":"¥"+i(t.cost)):r}</p>`:""}
    </div>
    ${o?pl(e,t):""}
    <div class="tr-actions${l?" tr-quick":""}">
      ${en(t,"training",l)}${o?r:l?"":Zn(t)+r}
      ${dl(e,t)}${l?fl(e,t)+ul(e,t):""}
    </div>
  </section>`}function Ap(e){return`<div class="tr-filters">
    ${$e("allDays","全部日期",`aria-pressed="${!e.ui.day}"`,e.ui.day?"":"tr-active")}
    <input type="date" data-filter-day min="${e.year}-01-01" max="${e.year}-12-31" aria-label="按日期筛选训练场次" value="${e.esc(e.ui.day)}">
  </div>`}function Hp(e){let{ui:t,role:n}=e,a=[...e.sessions,...e.cancelled].filter(r=>n===Ke?!t.day||r.date===t.day:(!t.month||Number(r.date.slice(5,7))===Number(t.month))&&(!t.club||r.clubId===t.club)).sort((r,c)=>r.date.localeCompare(c.date)||r.slot.localeCompare(c.slot)||r.id-c.id),s=new Map;for(let r of a)s.has(r.date)||s.set(r.date,[]),s.get(r.date).push(r);let i=a.filter(r=>!r.cancelledAt).length,o=xt(`训练场次 · ${i} 场`,n===Ke?Ap(e):nl(e)),l=([r,c])=>{let d="日一二三四五六"[new Date(r).getUTCDay()],f=c.filter(u=>!u.cancelledAt).length;return`<section class="tr-day" data-day="${r}">
      <div class="tr-day-title"><time datetime="${r}">${r}　周${d}</time>
        <small>${f} 场${f===c.length?"":` · 已取消 ${c.length-f} 场`}</small></div>
      <div class="tr-sessions">${c.map(u=>Lp(e,u)).join("")}</div>
    </section>`};return o+(s.size?[...s].map(l).join(""):on(t.day?"当天暂无训练场次":"此范围暂无训练场次"))}function Ep(e){let{sessions:t,ui:n,esc:a,staff:s,person:i,money:o,club:l}=e;if(e.role===In)return`<div class="yl tr-member-view">${Ga(e.ctx,n.id)}</div>`;let r=t.find(p=>p.id===n.id);if(!r){let p=e.cancelled.find(h=>h.id===n.id);return p?bl(e,p):on("此场次已不存在，请刷新")}let c=new Map(e.ctx.data.people.map(p=>[p.id,p.name])),d=p=>a(c.get(p)||p),f=new Set(r.signs.filter(p=>p.type==="member").map(p=>p.person)),u=r.roster.filter(p=>!f.has(p)&&(r.id!==1||p===In)),m=en(r,"training"),b=s&&oa(e,r.coachId)?$e("person","教练档案",`data-person="${a(r.coachId)}"`):"",g=[["到场签到",r.attendances]];return e.role===Ke&&g.unshift(["已报名",r.signupCount]),r.coachId&&g.push(["教练签到课时",r.teacher?r.hours:"未签到"]),s&&g.push(["成本（元）",o(r.cost)]),xt(a(r.title),`<div class="tr-actions">${b}${m}${r.completed?ns("已完成"):dl(e,r)+fl(e,r)}</div>`)+Ft(`${r.date} ${a(r.slot)} · ${a(r.location)} · ${l(r.clubId)} · ${$i(e,r)}　${r.notified?"已发送模拟站内通知":r.completed?"未发送通知":"待通知"}`)+el(g)+pl(e,r)+xt("签到明细")+tl(["身份","人员","签到时间","来源"],r.signs.map(p=>[p.type==="teacher"?"教练":p.byRole===Ke?"负责人":"会员",p.type==="teacher"?i(p.person):d(p.person),a(p.signedAt||"历史演示"),kp(p.byRole,p.type==="teacher")]))+(s&&r.notified&&!r.completed&&u.length?`<div class="tr-box">
      <b>管理员模拟补录会员</b>
      <p>用于其他演示名单，记录补录来源。本人已签到时不重复计算。</p>
      <div class="tr-actions">
        <select data-roster aria-label="选择补录会员">${u.map(p=>ut(a(p),d(p))).join("")}</select>
        ${$e("record","补录会员签到",`data-id="${r.id}"`)}
      </div>
    </div>`:"")+(s?xt("本场成本")+Ft("三项填齐后计入训练成本，无费用请填 0。指导费仅供统计，活动预算内的课时费随活动结算。")+`<form class="tr-form" data-form="cost">
      ${sl(r)}
      <div class="tr-full tr-actions">
        ${r.instructionEstimate!=null?$e("estimate",`按教练签到填入指导费 ¥${o(r.instructionEstimate)}`,`data-fee="${r.instructionEstimate}"`):""}
        ${vi("保存成本")}
      </div>
    </form>`:"")}function Pp(e){let{ui:t,official:n,club:a,money:s,esc:i,clubs:o,sessions:l}=e,r=fi(e,{official:n,month:t.month}),c=t.club?fi(e,{official:n,month:t.month,club:t.club}):r,d=Qt(c),f=w=>w.cost==null?"未填":s(w.cost)+(w.missing?"（部分）":""),u=t.club?a(t.club):"全部俱乐部",m=t.month?t.month+" 月":"全年",b=[["训练次数",dt(d.sessions)],["课时",dt(d.hours)],["参训人次",dt(d.attendances)],["去重人数",dt(d.people)],["已填成本（元）",f(d)]],g=(w,x,y)=>{let I=Qt(y);return`<button type="button" data-tr="statsClub" data-club="${i(w)}" aria-pressed="${t.club===w}">
      <span>${w?`<small>${i(w)}</small>`:""}${i(x)}</span><span>${dt(I.sessions)}</span><span>${dt(I.hours)}</span><span>${dt(I.attendances)}</span>
    </button>`},p=g("","全部俱乐部",r)+o.map(w=>g(w.id,w.name,r.filter(x=>x.club_id===w.id))).join(""),h=new Map(l.map(w=>[w.id,w])),v=w=>{if(w.source_row!=null)return`<span class="ts-source">台账 · 第 ${i(w.source_row)} 行</span>`;let x=h.get(w.sessionId);return x?`<div class="ts-session">${at("演示数据")}<strong>${i(x.title)}</strong>
      <small>${i(x.date)} · ${i(x.slot)}</small>${$e("detail","场次详情 ›",`data-id="${x.id}"`,"tr-link")}</div>`:at("演示数据")},$=new Map;for(let w of c){let x=`${w.month}-${w.club_id}`;$.has(x)||$.set(x,[]),$.get(x).push(w)}let k=[...$.values()].sort(([w],[x])=>w.month-x.month||w.club_id.localeCompare(x.club_id)).map(w=>{let x=Qt(w),y=w[0];return[$e("statsMonth",y.month+" 月",`data-month="${y.month}"`,"tr-link"),`<div class="ts-record"><b>${a(y.club_id)}</b>${w.map(v).join("")}</div>`,dt(x.sessions),dt(x.hours),dt(x.attendances),dt(x.people),f(x)]}),M=n?"仅展示 1–6 月台账。":"1–6 月取自台账，7–12 月仅统计已完成场次。";return`<div class="ts-heading">
      <div><h3>${u} · ${m}</h3>${at(n?"仅台账":"含演示数据")}</div>
      <div>${nl(e)}${$e("resetStats","重置")}</div>
    </div>
    <dl class="ts-metrics" data-stats-summary>${b.map(([w,x])=>`<div><dt>${w}</dt><dd>${x}</dd></div>`).join("")}</dl>
    <p class="ts-note">${M}${d.people==null?"缺少签到名单，无法统计去重人数。":""}${d.missing?`${d.missing} 条明细未填成本，不按 0 元计算。`:""}</p>
    <div class="ts-columns">
      <section class="ts-clubs">
        <h3>全部俱乐部 <small>${o.length} 家 · ${m}</small></h3>
        <div class="ts-team-list">
          <div class="ts-labels"><span>俱乐部</span><span>次数</span><span>课时</span><span>人次</span></div>
          ${p}
        </div>
      </section>
      <section class="ts-detail">
        <h3>${u} <small>${m} · 训练明细</small></h3>
        ${k.length?tl(["月份","俱乐部与来源","次数","课时","参训人次","去重人数","成本（元）"],k):on(`${u} · ${m} 暂无训练数据`)}
      </section>
    </div>`}function hl(e){if(e==null||e==="")return null;if(!/^\d+(?:\.\d{1,2})?$/.test(e))throw Error("请填写非负金额，最多保留两位小数");let[t,n=""]=e.split(".");return Number(t)*100+Number(n.padEnd(2,"0"))}function Xr(e){return Object.fromEntries(Object.keys(sa).map(t=>[t,hl(e[t])]))}function Kr(e){let t=new FormData(e),n=Object.fromEntries(t);return e.matches(".tr-plan")&&(n.slots=t.getAll("slots")),e.elements.allowTrial&&(n.allowTrial=e.elements.allowTrial.checked),n}function gl({role:e,official:t},n){if(!Object.hasOwn(Jr,n))return null;if(e===Ke)return n==="sessions"?{title:"训练排期",initial:"list",choices:[]}:{title:"训练申请",initial:"apply",choices:["apply","requests"]};if(e!==ia)return{title:"我的训练",initial:"list",choices:["list"]};let a=t?["stats"]:["list","stats","requests","schedule"];return{title:Jr[n],initial:n==="trainingReview"&&!t?"requests":a[0],choices:a}}function Dp(e,t,n){let a=gl(e,t);a&&vl(e,{section:t,...a},n)}function Bp(e,t){if(e.role!==ia)throw Error("仅管理员可维护教练档案");if(e.official&&!t)throw Error("请切回「含演示数据」后新增教练");if(t&&!oa(ts(e,{}),t))throw Error("未找到教练档案，请刷新后重试");vl(e,{title:t?"教练档案":"新增教练",initial:e.official?"person":"editing",choices:[],person:t})}function vl(e,{section:t,choices:n,initial:a,title:s,person:i=null},{session:o,request:l,statsClub:r,statsMonth:c,statsUrl:d}={}){let f=Number(o),u=Number(l),m=e.role===ia,b=m||e.role===Ke,g=e.official,p=e.role===Ke&&t==="sessions",h=t==="trainingApply"&&Number.isSafeInteger(u)&&n.includes("requests"),v=m&&t==="sessions"&&(c!==void 0||r!==void 0),$=Number(c),k={tab:h?"requests":v?"stats":a,person:i,month:v&&Number.isInteger($)&&$>=1&&$<=12?String($):"",day:"",club:v&&e.data.clubs.some(_=>_.id===r)?r:"",id:null,requestId:null},M=document.createElement("dialog");M.className=t?"tr-panel":"tr-panel tr-coach-profile",document.body.append(M),Ra(M,{...e,refresh:async()=>{e.data=await e.fresh(),T(),await e.refresh()}});let w=_=>M.querySelector(_),x=!1,y=!!t,I=[];function S(_=!1){if(d){_&&d.searchParams.delete("panel");for(let q of["month","club"])_||!k[q]?d.searchParams.delete(q):d.searchParams.set(q,k[q]);history.replaceState(history.state,"",d)}}function N(_){Object.assign(k,_,{scroll:0}),T()}function T(_="",q=null){let E=ts(e,k);E.draft=q;let R=t==="trainingReview"||t==="trainingApply"||t==="sessions"&&b||k.tab==="apply"||k.tab==="schedule";M.classList.toggle("tr-application",R),M.classList.toggle("tr-statistics",k.tab==="stats");let B=w(".ts-team-list")?.scrollTop,O=de=>de==="requests"?m?"训练审批":"我的申请":hi[de],G=I.length&&!p?$e("back","‹ 返回")+`<b>${hi[k.tab]}</b>`:n.map(de=>$e("tab",O(de),`data-tab="${de}"`,de===k.tab?"tr-active":"")).join(""),se=p&&k.tab==="detail",re=se?hi.detail:s,ue=se?$e("back","‹ 返回排期","","tr-return"):$e("close",m?"‹ 返回年度看板":"‹ 返回工作台","","tr-return");if(M.setAttribute("aria-label",re),M.innerHTML=`<div class="tr-head">${R?ue:""}<div><small>2026 年 · ${g?"仅台账":"本机演示"}</small><h2>${re}</h2></div>
      <div>${k.tab==="editing"?"":$e("refresh","刷新")}${R?"":$e("close","×",'aria-label="关闭"',"tr-x")}</div></div>
      ${G?`<nav>${G}</nav>`:""}
      <div class="tr-result" role="status" ${_?"":"hidden"}>${e.esc(_)}</div>
      <div class="tr-body">${Np[k.tab](E)}
        ${g&&k.tab!=="stats"?Ft("仅台账模式下只显示导入记录。管理演示数据请切回「含演示数据」。"):""}
      </div>`,j(E),k.tab==="stats"){S();let de=w(".ts-team-list"),Se=w(".ts-team-list [aria-pressed=true]");if(de&&Se){de.scrollTop=B||0;let bn=Se.offsetTop-de.firstElementChild.offsetHeight;(bn<de.scrollTop||Se.offsetTop+Se.offsetHeight>de.scrollTop+de.clientHeight)&&(de.scrollTop=bn)}}k.scroll&&(w(".tr-body").scrollTop=k.scroll)}function j(_){let q=w(".tr-plan");if(!q)return;let E=_.draft||_.requests.find(R=>R.id===k.requestId)||{};if(_.staff||q.addEventListener("input",({target:R})=>{R.name==="teachingMode"&&(w("[data-instructor]").innerHTML=rl(_,R.value))}),_.draft&&_.staff)for(let R of Object.keys(sa))q.elements.namedItem(R).value=E[R];er(q,e,{venueId:E.venueId,slots:cl(E)})}async function L(){let _=w(".tr-plan"),q=k.requestId&&e.data.trainingHub.requests.find(E=>E.id===k.requestId)?.version;if(await P(),_){if(k.requestId&&e.data.trainingHub.requests.find(E=>E.id===k.requestId)?.version!==q){I.length=0,Object.assign(k,{tab:"requests",requestId:null,club:"",scroll:0}),T("申请状态已更新，请查看最新记录。");return}k.scroll=w(".tr-body").scrollTop,T("场次已刷新，已保留填写内容",Kr(_));return}!p&&!n.includes(k.tab)&&(I.length=0,Object.assign(k,{tab:a,requestId:null,scroll:0})),T("已刷新")}function A(_,q={},E=!0){E?I.push({...k,scroll:w(".tr-body").scrollTop}):I.length=0,Object.assign(k,{tab:_,person:null,requestId:null,scroll:0},q),T()}function H(_,q=!0){let E=w(".tr-result");E.textContent=_,E.hidden=!1,E.classList.toggle("tr-error",q)}async function C(_){if(!x){x=!0,M.setAttribute("aria-busy","true");try{await _()}catch(q){H(q.message)}finally{x=!1,M.removeAttribute("aria-busy")}}}async function P(){e={...e,data:await e.fresh()}}async function D(_,q,E,R){let B=await e.act(_,q);await P(),R?R(B):k.scroll=w(".tr-body").scrollTop,T(typeof E=="function"?E(B):E)}async function Z(_,q){let R=ts(e,k).sessions.find(O=>O.id===q);if(!R||!b)throw Error("未找到本场训练，请刷新");if(_==="viewProof")return Cn(e,{kind:"training",id:R.id,title:R.title});let B=await Xa(e,R);if(B){try{await P()}catch{H("提交成功。暂时无法获取最新记录，请刷新查看。");return}k.scroll=w(".tr-body").scrollTop,T(B)}}async function U(_){let q=e.data.trainingHub.sessions.find(R=>R.id===_);if(!ml(e.role,q))throw Error("该场次不能取消，请刷新后重试");if(!Ka(q))return;let E=await e.act("training.cancel",{sessionId:_});k.tab==="detail"?Object.assign(k,I.pop()):k.scroll=w(".tr-body").scrollTop,await P(),T(`${q.date} ${q.slot} 已取消，本场场地已释放。${E.noticeCount?`已通知 ${E.noticeCount} 名会员。`:""}`)}async function J({detail:_}){if(x||!M.open||_===e.data.revision)return;let q=e.data;try{let E=await e.fresh();if(!M.open||x||q!==e.data)return;let R=new Set(q.trainingHub.cancelled?.map(O=>O.id)),B=E.trainingHub.cancelled?.find(O=>!R.has(O.id));e.data=E,k.scroll=w(".tr-body").scrollTop,T(B?`训练取消通知 · ${B.date} ${B.slot}「${B.title}」已取消，无需前往。`:"")}catch{}}if(e.role===In&&document.addEventListener("yl-revision",J),M.addEventListener("cancel",_=>{x&&_.preventDefault()}),M.addEventListener("close",()=>{S(!0),document.removeEventListener("yl-revision",J),M.remove(),y&&e.refresh().catch(_=>e.toast(_.message))}),M.addEventListener("input",_=>{_.target.name&&_.target.closest(".tr-plan")&&(w(".tr-result").hidden=!0)}),M.addEventListener("change",_=>{let q=_.target;if(q.matches("[data-filter-month],[data-filter-club],[data-filter-day]")){let E=q.hasAttribute("data-filter-day")?"day":q.hasAttribute("data-filter-month")?"month":"club";k[E]=q.value,k.scroll=0,T(),w(`[data-filter-${E}]`)?.focus({preventScroll:!0})}q.name==="coachId"&&(w("[data-choice=course]").outerHTML=il(ts(e,k),q.value))}),M.addEventListener("click",async _=>{if(x)return;if(_.target===M){let G=M.getBoundingClientRect();(_.clientX<G.left||_.clientX>G.right||_.clientY<G.top||_.clientY>G.bottom)&&M.close();return}let q=_.target.closest("[data-tr]")||_.target.closest('[data-do="checkin"]');if(!q)return;let{tr:E=q.dataset.do,person:R,tab:B}=q.dataset,O=Number(q.dataset.id??q.dataset.session);switch(E){case"close":M.close();break;case"refresh":C(L);break;case"resetStats":N({club:"",month:""});break;case"statsClub":N({club:q.dataset.club});break;case"statsMonth":N({month:q.dataset.month});break;case"allDays":k.day="",k.scroll=0,T();break;case"cancel":C(()=>U(O));break;case"back":Object.assign(k,I.pop()),T();break;case"tab":(B!==k.tab||!w(".tr-plan"))&&A(B,{},!1);break;case"editing":case"person":A(E,{person:R});break;case"detail":A("detail",{id:O});break;case"use":A("schedule",{person:R});break;case"estimate":w("[name=instructionFee]").value=Number(q.dataset.fee)/100;break;case"approve":case"reject":case"resubmit":{let G=q.closest("[data-request]"),se=Number(G.dataset.request),re=Number(G.dataset.version);if(E==="resubmit"){A("apply",{requestId:se});break}let ue=G.querySelector("[name=note]"),de=ue.value.trim(),Se=E==="approve";if(!Se&&!de){H("请填写退回原因"),ue.focus();break}C(()=>D("training.review",{requestId:se,version:re,approve:Se,note:de},Se?"审批通过，已发布训练并发送站内通知":"已退回负责人修改"));break}case"complete":case"attachProof":case"viewProof":C(()=>Z(E,O));break;case"checkin":if(e.role!==In&&e.role!==Ke)break;if(p){C(()=>e.openAttendance("training",O,{...e,refresh:async()=>{k.scroll=w(".tr-body").scrollTop,await P(),T()},toast:G=>H(G,!1)}));break}y=!1,M.close();try{await e.openAttendance("training",O)}catch(G){e.toast(G.message)}break;case"notify":C(()=>D("training.notify",{sessionId:O},"已发送本机模拟站内通知"));break;case"record":C(()=>D("training.record",{sessionId:O,type:"member",person:w("[data-roster]").value},"已登记管理员模拟补录"));break}}),M.addEventListener("submit",_=>{_.preventDefault();let q=_.target,E=Kr(q);if(q.matches(".tr-plan")){if(!m&&E.eventId&&!ol(e).some(O=>String(O.id)===E.eventId)){H("请重新选择对应活动或日常活动。"),w("[data-choice=eventId]").scrollIntoView({block:"center"});return}if((m||E.teachingMode==="coach")&&(!E.clubId||!E.coachId||!E.course)){H("请选择俱乐部、教练和可教课程。"),w(".tr-basics").scrollIntoView({block:"center"});return}let B=q.querySelector("[data-booking]");if(B.dataset.ready!=="true"){H(B.dataset.message||"请选择可预约的场馆和训练时段。"),B.scrollIntoView({block:"center"});return}}let R=B=>B==null||B===""?null:Number(B);C(async()=>{switch(q.dataset.form){case"profile":{if(!m||g)return;let B={...E,id:k.person,rate:hl(E.rate),courses:E.courses.split(/[、，,]/).map(O=>O.trim()).filter(Boolean)};t?await D("training.profile",B,"教练档案已保存",()=>Object.assign(k,I.pop())):(await e.act("training.profile",B),y=!0,M.close());break}case"cost":await D("training.cost",{sessionId:k.id,...Xr(E)},"本场费用已保存");break;case"apply":{let B=e.data.trainingHub.requests.find(Ls=>Ls.id===k.requestId),{title:O,clubId:G,eventId:se,venueId:re,slots:ue,date:de,endDate:Se,frequency:bn,coachId:Ca,course:Pt,teachingUnit:Nt}=E;await D("training.apply",{title:O,clubId:G,eventId:se,coachId:Ca,course:Pt,teachingUnit:Nt,suggestedCoachName:E.suggestedCoachName,suggestedCoachUnit:E.suggestedCoachUnit,venueId:re,slots:ue,date:de,endDate:Se,frequency:bn,hours:R(E.hours),allowTrial:E.allowTrial,requestId:k.requestId,version:B?.version},"训练申请已提交，等待管理员审批",()=>{I.length=0,Object.assign(k,{tab:"requests",club:"",month:"",requestId:null,scroll:0})});break}case"schedule":await D("training.schedule",{...E,...Xr(E),hours:R(E.hours),notify:!!E.notify},({ids:B})=>`已保存 ${B.length} 场训练${E.notify?"，并发送模拟站内通知":""}`,()=>{I.length=0,Object.assign(k,{tab:"list",club:E.clubId,month:"",scroll:0})});break}})}),T(),M.showModal(),p&&Number.isSafeInteger(f)&&A("detail",{id:f}),h||!b&&Number.isSafeInteger(f)){let _=w(h?`.tr-request[data-request="${u}"]`:`[data-session-id="${f}"]`);_&&(_.tabIndex=-1,_.focus({preventScroll:!0}),_.scrollIntoView({block:"center"}))}}var ia,Ke,In,gi,Jr,hi,at,on,Ft,ns,$e,Xe,ut,vi,dt,el,xt,tl,wp,oa,kp,Mp,sa,cl,ml,Np,ss=W(()=>{Wn();sn();bi();Pa();es();ia="M004",Ke="M002",In="M001",gi="M003",Jr={sessions:"训练管理",trainingApply:"训练申请",trainingReview:"训练审批"},hi={apply:"发起申请",requests:"训练申请",list:"训练场次",stats:"训练统计",schedule:"新增排期",person:"教练档案",detail:"场次详情",editing:"编辑档案"},at=e=>`<span class="tr-chip ${e==="演示数据"?"tr-demo":""}">${e}</span>`,on=e=>`<p class="tr-empty">${e}</p>`,Ft=e=>`<p class="tr-note">${e}</p>`,ns=e=>`<span class="tr-chip tr-good">${e}</span>`,$e=(e,t,n="",a="")=>`<button type="button" data-tr="${e}" class="tr-btn ${a}" ${n}>${t}</button>`,Xe=(e,t,n=!1)=>`<label class="${n?"tr-full":""}">${e}${t}</label>`,ut=(e,t,n)=>`<option value="${e}" ${String(e)===String(n)?"selected":""}>${t}</option>`,vi=e=>`<button class="tr-btn tr-main" type="submit">${e}</button>`,dt=e=>e==null?"未填":e.toLocaleString("zh-CN"),el=e=>`<div class="tr-stats">${e.map(([t,n])=>`<div><small>${t}</small><strong>${n}</strong></div>`).join("")}</div>`,xt=(e,t="")=>`<div class="tr-line"><h3>${e}</h3>${t}</div>`,tl=(e,t)=>t.length?`<div class="tr-grid"><table><thead><tr>${e.map(n=>`<th>${n}</th>`).join("")}</tr></thead>
  <tbody>${t.map(n=>`<tr>${n.map((a,s)=>`<td data-label="${e[s]}">${a}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:on("此范围暂无记录"),wp=(e,t)=>e.clubs.find(n=>n.id===t)?.name||"未关联",oa=(e,t)=>e.coaches.find(n=>n.id===t),kp=(e,t)=>e===ia?"管理员模拟补录":t?e===Ke?"负责人代签":"原教练签到":"本人签到",Mp=e=>$e("viewProof","查看打卡照片",`data-id="${e}"`,"tr-link");sa={venueFee:"场地费",instructionFee:"指导费",otherCost:"其他费用"};cl=e=>e.slots??(e.slot?[e.slot]:[]);ml=(e,t)=>e===Ke&&t&&!t.completed&&!t.teacher&&!t.coachProof;Np={list:Hp,stats:Pp,schedule:Yr,apply:Yr,requests:Tp,person:xp,detail:Ep,editing:Cp}});var $l={};qe($l,{joinEntry:()=>yi,openClubJoin:()=>wi});function yi(e){if(e.role!=="M001")return"";let t=e.data.clubJoin?.requests||[],n=t.filter(i=>i.status==="待审核").length,a=t.some(i=>i.status==="已驳回"&&e.data.clubJoin.eligible.includes(i.clubId)),s=n?`${n} 份申请待审核`:a?"查看驳回原因或重新申请":t.length?"查看申请记录":"";return`<button class="cj-entry" type="button" data-module="clubJoin">${ra("add")}<span>申请加入新俱乐部${s?`<small>${s}</small>`:""}</span>${ra("next")}</button>`}function wi(e,t,n={}){let{esc:a,role:s}=e;if(!["M001","M002"].includes(s)||document.querySelector(".cj-page[open]"))return;let i=s==="M002";if(i&&!t)return;let o=i?t:document.createElement("dialog");o.className=i?"cj-page cj-inbox":"cj-page",o.setAttribute("aria-labelledby","cj-title");let l=j=>o.querySelector(j),r=e.data,c=!1,d=0,f=j=>r.clubs.find(L=>L.id===j)?.name||j,u=j=>r.people.find(L=>L.id===j)?.name||j,m=j=>`<option value="${a(j.id)}">${a(j.name)}</option>`,b=`<button data-join-refresh aria-label="刷新申请">${ra("refresh")}<span>刷新</span></button>`;o.innerHTML=`${i?`<div class="yl-heading"><h2 id="cj-title">入会审核</h2>${b}</div>`:`<header>
    <button data-join-back>${ra("back")}返回</button>
    <h1 id="cj-title" tabindex="-1" autofocus>申请加入新俱乐部</h1>
    ${b}
  </header>`}
  <div class="cj-body">
    <p role="status" hidden></p>
    ${i?`<div class="cj-filters">
      <select name="reviewClub" aria-label="按俱乐部筛选"><option value="">全部俱乐部</option></select>
      <select name="reviewStatus" aria-label="审核状态"><option>待审核</option><option>已通过</option><option>已驳回</option><option value="">全部状态</option></select>
    </div>`:`<form class="cj-apply">
      <h2>${ra("add")}${a(u(e.personId))}<small>申请人</small></h2>
      <label>想加入的俱乐部<select required name="joinClub"></select></label>
      <div class="cj-preview" aria-live="polite"></div>
      <label>申请说明（选填）<textarea name="joinReason" rows="3" maxlength="200" placeholder="说说你的兴趣或想参加的活动"></textarea></label>
      <p>由所选俱乐部负责人审核。通过后，首页会显示该俱乐部的活动和训练。</p>
      <button type="submit" class="cj-primary" data-join-submit>提交申请</button>
    </form>`}
    <section>
      <h2>${i?"入会申请":"我的申请"}<span class="cj-count"></span></h2>
      <div class="cj-list"></div>
    </section>
    <dialog class="cj-review" aria-labelledby="cj-action">
      <h2 id="cj-action"></h2><p class="cj-person"></p>
      <label>审核意见（选填）<textarea name="joinNote" rows="3" maxlength="200" placeholder="填写给申请人的说明"></textarea></label>
      <p role="alert"></p>
      <footer><button data-join-cancel>取消</button><button class="cj-primary" data-join-confirm></button></footer>
    </dialog>
  </div>`;let g=l("[name=joinClub]"),p=l("[name=joinReason]"),h=l("[data-join-submit]"),v=l(".cj-review"),$=l("[role=status]"),k=l(".cj-list"),M=l("[data-join-confirm]"),w=(j,L=!1)=>{$.textContent=j,$.hidden=!j,$.classList.toggle("cj-error",L),j&&(o.scrollTop=0)};function x(){let j=r.clubs.find(L=>L.id===g.value);l(".cj-preview").innerHTML=j?Bt(e,j,{joined:!1}):""}function y(){let{eligible:j,requests:L}=r.clubJoin;if(i){let D=l("[name=reviewClub]"),Z=n.club||"";l("[name=reviewStatus]").value=n.status??"待审核";let U=new Map;for(let _ of L)_.status==="待审核"&&U.set(_.clubId,(U.get(_.clubId)||0)+1);let J=r.clubs.slice().sort((_,q)=>(U.get(q.id)||0)-(U.get(_.id)||0));D.innerHTML='<option value="">全部俱乐部</option>'+J.map(_=>m({id:_.id,name:_.name+(U.has(_.id)?" · "+U.get(_.id)+" 待审":"")})).join(""),D.value=Z}else{let D=g.value,Z=r.clubs.filter(J=>j.includes(J.id)),U=Z.length?"请选择俱乐部":"暂无可申请的俱乐部";g.innerHTML=`<option value="">${U}</option>`+Z.map(m).join(""),j.includes(D)&&(g.value=D),g.disabled=p.disabled=h.disabled=!Z.length,x()}let A=l("[name=reviewClub]")?.value,H=l("[name=reviewStatus]")?.value,C=L.filter(D=>(!A||D.clubId===A)&&(!H||D.status===H));l(".cj-count").textContent=C.length+" 份";let P=new Set;k.innerHTML=C.map(D=>{let Z=D.status==="待审核",U=!i&&D.status==="已驳回"&&j.includes(D.clubId)&&!P.has(D.clubId);return P.add(D.clubId),`<article data-join-id="${a(D.id)}">
        <div class="cj-line"><h3>${a(f(D.clubId))}</h3><span data-status="${a(D.status)}">${a(D.status)}</span></div>
        ${i?`<strong>${a(u(D.personId))} <small>${a(D.personId)}</small></strong>`:""}
        <small>${a(D.at)} 提交${D.reviewedAt?" · "+a(D.reviewedAt)+" 审核":""}</small>
        ${D.reason?`<p>${a(D.reason)}</p>`:""}
        ${D.note?`<p class="cj-note">${D.status==="已驳回"?"驳回原因":"审核意见"}　${a(D.note)}</p>`:""}
        ${Z&&i?'<footer><button data-reject-join>驳回</button><button class="cj-primary" data-approve-join>通过</button></footer>':""}
        ${U?"<footer><button data-retry-join>重新申请</button></footer>":""}
      </article>`}).join("")||`<p class="cj-empty">${i?"暂无符合条件的申请":"还没有提交过入会申请"}</p>`}async function I(){let j=++d,L=await e.fresh();if(j!==d||!o.open||c)return;let A=new Set(r.clubJoin?.requests.filter(C=>C.status==="待审核").map(C=>C.id)),H=L.clubJoin.requests.find(C=>A.has(C.id)&&C.status!=="待审核");r=L,y(),!i&&H&&($.textContent=H.status==="已通过"?`已加入${f(H.clubId)}，返回首页即可查看近期活动。`:`${f(H.clubId)}的入会申请已驳回，请查看审核记录。`,$.hidden=!1,$.classList.toggle("cj-error",H.status==="已驳回"))}async function S(j,L,A){if(c)return;c=!0,d++;let H=v.open?v:l(".cj-apply"),C=v.open?M:h;H.inert=!0,C.disabled=!0,i||(l("[data-join-back]").disabled=!0),l("[data-join-refresh]").disabled=!0;try{await e.act(j,L),v.open?v.close():(p.value="",g.value=""),w(A)}catch(P){v.open?l("[role=alert]").textContent=P.message:w(P.message,!0);return}finally{c=!1,H.inert=!1,C.disabled=!1,i||(l("[data-join-back]").disabled=!1),l("[data-join-refresh]").disabled=!1}try{i?(await e.refresh(),e.toast(A)):await Promise.all([I(),e.refresh()])}catch{w(A+"，请刷新查看最新记录。")}}if(i?l("[name=reviewStatus]").onchange=l("[name=reviewClub]").onchange=()=>{n.club=l("[name=reviewClub]").value,n.status=l("[name=reviewStatus]").value,y()}:(g.onchange=x,l("form").onsubmit=j=>{j.preventDefault();let L=g.value;L&&S("clubJoin.apply",{clubId:L,reason:p.value.trim()},`申请已提交至${f(L)}负责人。`)}),k.onclick=j=>{let L=j.target.closest("button");if(!L||c)return;let A=r.clubJoin.requests.find(U=>String(U.id)===L.closest("article").dataset.joinId);if(!A)return;let{id:H,clubId:C,personId:P}=A;if(!i){g.value=C,x(),p.value||(p.value=A.reason||""),w(""),o.scrollTop=0,p.focus();return}let D=L.hasAttribute("data-approve-join"),Z=D?"通过":"驳回";l("#cj-action").textContent=Z+"入会申请？",l(".cj-person").textContent=`${u(P)}（${P}）申请加入${f(C)}`,l("[name=joinNote]").value="",l("[role=alert]").textContent="",M.textContent="确认"+Z,M.onclick=()=>S("clubJoin.review",{id:H,clubId:C,approve:D,note:l("[name=joinNote]").value.trim()},D?`${u(P)} 已加入${f(C)}。`:`已驳回${u(P)}的入会申请。`),v.showModal()},l("[data-join-cancel]").onclick=()=>v.close(),v.oncancel=j=>{c&&j.preventDefault()},i){l("[data-join-refresh]").onclick=()=>e.refresh().catch(j=>e.toast(j.message)),y();return}l("[data-join-back]").onclick=()=>o.close(),l("[data-join-refresh]").onclick=()=>{w(""),I().catch(j=>w(j.message,!0))},o.oncancel=v.oncancel;let N=typeof BroadcastChannel=="function"?new BroadcastChannel("yl-demo"):null,T=j=>{!o.open||c||v.open||document.hidden||j.type==="yl-revision"&&r.revision===j.detail||I().catch(()=>{})};N?.addEventListener("message",T),window.addEventListener("focus",T),document.addEventListener("visibilitychange",T),document.addEventListener("yl-revision",T),o.onclose=()=>{N?.close(),window.removeEventListener("focus",T),document.removeEventListener("visibilitychange",T),document.removeEventListener("yl-revision",T),o.remove()},document.body.append(o),o.showModal(),r.clubJoin&&y(),I().catch(j=>w(j.message,!0))}var _p,ra,ki=W(()=>{On();_p={back:"M15 6l-6 6 6 6",next:"M9 6l6 6-6 6",add:"M14 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 10h6m-3-3v6",refresh:"M20 11a8 8 0 1 0-1 5M20 4v7h-7"},ra=e=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${_p[e]}"/></svg>`});var wl={};qe(wl,{openAttendanceLog:()=>Vp});function Op(e){let t={activity:0,training:0,daily:0,samples:0},n=new Map;for(let a of e){if(!a.valid)continue;n.has(a.person)||n.set(a.person,{person:a.person,name:a.name,clubs:new Set,activity:0,training:0,daily:0,samples:0});let s=n.get(a.person);a.clubId&&s.clubs.add(a.clubId),s[a.kind]++,t[a.kind]++,a.isSample&&(s.samples++,t.samples++)}return{...t,people:[...n.values()]}}function Vp(e,t){if(e.role!=="M002")return e.toast("请使用俱乐部负责人身份查看");if(document.querySelector(".mc-attendance-log[open]"))return;let{esc:n}=e,a=/^\d{4}$/.test(t)?t:"",s=T=>!a||T.date?.startsWith(a+"-"),i=document.createElement("dialog");i.className="mc-attendance-log",i.setAttribute("aria-labelledby","al-title");let o=(T,j)=>`<option value="${n(T)}">${n(j)}</option>`,l=[["details","签到明细"],["members","按人员汇总"]];i.innerHTML=`<header>
      <button data-log-back>${jn("back")}返回</button>
      <h2 id="al-title" tabindex="-1" autofocus>${a?a+" 年":""}签到统计</h2>
      <span class="al-badge al-daily">演示数据</span>
      <button data-log-refresh aria-label="刷新签到统计">${jn("reload")}刷新</button>
    </header>
    <main>
      <div class="al-panel al-filters">
        <label>俱乐部<select name="logClub"></select></label>
        <label>所属活动或训练<select name="logTarget"></select></label>
        <label>签到人<span class="al-search">${jn("search",16)}<input name="logSearch" type="search" placeholder="搜索姓名或人员编号" autocomplete="off"></span></label>
        <button data-log-reset>清空筛选</button>
      </div>
      <p role="alert" hidden></p>
      <section class="al-metrics" aria-label="签到概览"></section>
      <section class="al-panel al-results">
        <div class="al-actions">
          <div>${l.map(([T,j])=>`<button data-log-view="${T}">${j}</button>`).join("")}</div>
          <button data-log-clear-person hidden></button>
          <small role="status"></small>
        </div>
        <div class="al-table"></div>
        <p class="al-note"></p>
      </section>
    </main>`;let r=T=>i.querySelector(T);r("[data-log-back]").onclick=()=>i.close(),i.onclose=()=>i.remove(),document.body.append(i),i.showModal();let c=r("[name=logClub]"),d=r("[name=logTarget]"),f=r("[name=logSearch]"),u=r("[data-log-clear-person]"),m=r("[data-log-refresh]"),b="details",g="",p=[],h,v,$=T=>h.get(T)||T||"—",k=T=>`<strong>${n(T.name)}</strong><small>${n(T.person)}${T.person==="M002"?" · 负责人":""}</small>`;function M(){let T=d.value,j=["activity","training"].map(L=>{let A=[...v.values()].filter(H=>H.kind===L&&(!c.value||H.clubId===c.value));return A.length?`<optgroup label="${yl[L]}">${A.map(H=>o(la(H),`${H.title} · ${H.date}${H.time?" "+H.time:""} · ${$(H.clubId)}${H.isSample?"（体验场）":""}`)).join("")}</optgroup>`:""});d.innerHTML=o("","全部类型和场次")+o("activity","全部活动")+o("training","全部训练")+(c.value?"":o("daily","历史打卡"))+j.join(""),[...d.options].some(L=>L.value===T)&&(d.value=T)}function w(T){let j=c.value;p=T.attendance.records.filter(s);let L=T.clubs.filter(A=>!T.managedClubId||A.id===T.managedClubId);h=new Map(L.map(A=>[A.id,A.name])),c.innerHTML=(T.managedClubId?"":o("","全部俱乐部"))+L.map(A=>o(A.id,`${A.id}　${A.name}`)).join(""),h.has(j)&&(c.value=j),v=new Map;for(let A of[...T.events,...T.showcase])s(A)&&!["待审批","已驳回"].includes(A.status)&&v.set("activity:"+A.id,{kind:"activity",id:A.id,clubId:A.clubId,title:A.name,date:A.date,time:A.startTime||A.slot,isSample:A.isSample});for(let A of T.trainingHub.sessions)s(A)&&(A.notified||A.completed)&&v.set("training:"+A.id,{kind:"training",id:A.id,clubId:A.clubId,title:A.title,date:A.date,time:A.slot});for(let A of p)A.kind!=="daily"&&!v.has(la(A))&&v.set(la(A),A);M(),N()}let x=(T,j,L,A,H)=>`<div class="al-${T}"><i>${jn(T,22)}</i>
    <div><span>${j}</span><strong>${Mi(L)} <small>${A}</small></strong><small>${H}</small></div></div>`;function y(T,j){return`<table class="al-${b}"><thead><tr>${T.map(L=>`<th scope="col">${L}</th>`).join("")}</tr></thead><tbody>${j.map(L=>`<tr>${L.map((A,H)=>`<td data-label="${T[H]}">${A}</td>`).join("")}</tr>`).join("")}</tbody></table>`}function I(T){return y(["签到人","所属俱乐部","活动或训练","签到时间（北京）","场次地点","定位来源","状态"],T.map(j=>[k(j),n($(j.clubId)),j.kind==="daily"?'<span class="al-badge al-daily">历史打卡</span>':`<strong>${n(j.title)}</strong><small><span class="al-badge al-${j.kind}">${j.isSample?"活动 · 体验场":yl[j.kind]}</span> ${n(j.date)} ${n(v.get(la(j))?.time)}</small>`,n(j.at||"未记录"),n(j.place||"—"),n(j.source),`<span class="al-badge ${j.valid?"al-training":"al-revoked"}">${j.valid?"有效":j.cancelledAt?"训练已取消":"已撤销"}</span>`]))}function S(T){return y(["签到人","参与俱乐部","活动次数","训练次数","历史打卡","操作"],T.map(j=>[k(j),n([...j.clubs].map($).join("、")||"—"),`<b>${j.activity}</b>${j.samples?`<small>含体验场 ${j.samples} 次</small>`:""}`,`<b>${j.training}</b>`,`<b>${j.daily}</b>`,`<button data-log-person="${n(j.person)}">查看明细${jn("arrow",14)}</button>`]))}function N(){let T=f.value.trim().toLowerCase(),j=p.filter(C=>(!c.value||C.clubId===c.value)&&(!d.value||C.kind===d.value||la(C)===d.value)&&(!g||g===C.person)&&`${C.person} ${C.name}`.toLowerCase().includes(T)),L=Op(j);r(".al-metrics").innerHTML=x("people","签到人数",L.people.length,"人","跨会按编号去重")+x("activity","活动签到",L.activity,"人次",`含体验场 ${Mi(L.samples)} 人次`)+x("training","训练签到",L.training,"人次","含负责人本人签到")+x("daily","历史打卡",L.daily,"人次","仅保留旧版记录");let A=b==="details";u.hidden=!g,u.textContent=g?`${p.find(C=>C.person===g)?.name||g} ×`:"";for(let C of i.querySelectorAll("[data-log-view]"))C.setAttribute("aria-pressed",b===C.dataset.logView);let H=A?j.length:L.people.length;r("[role=status]").textContent=`共 ${Mi(H)} ${A?"条记录":"人"}`,r(".al-table").innerHTML=H?A?I(j):S(L.people):`<div class="al-empty">${jn("activity",30)}<h3>${p.length?"当前筛选下暂无"+(A?"签到记录":"有效签到"):"暂无签到记录"}</h3><p>${p.length?"调整筛选条件后重试。":"会员或负责人首次签到后，可在这里查看出勤。"}</p></div>`,r(".al-table").scrollTop=0,r(".al-note").textContent="每人每场计一次，体验场单独标记，已撤销记录不计入统计。地图定位仅展示来源，场次地点为计划地点。"}c.onchange=()=>{g="",M(),N()},d.onchange=f.oninput=u.onclick=()=>{g="",N()},r("[data-log-reset]").onclick=()=>{g=d.value=f.value="",c.selectedIndex=0,M(),N()},r(".al-results").onclick=T=>{let j=T.target.closest("button");if(j){if(j.dataset.logView)g="",b=j.dataset.logView;else if(j.dataset.logPerson)g=j.dataset.logPerson,b="details";else return;N(),r(".al-actions").scrollIntoView({block:"nearest"})}},m.onclick=async()=>{m.disabled=!0;let T=r("[role=alert]");T.hidden=!0;try{let j=await e.fresh();i.open&&w(j)}catch(j){T.textContent=j.message,T.hidden=!1}finally{m.disabled=!1}},w(e.data)}var yl,la,Mi,Rp,jn,kl=W(()=>{yl={activity:"活动",training:"训练",daily:"历史打卡"},la=e=>`${e.kind}:${e.id}`,Mi=e=>e.toLocaleString("zh-CN"),Rp={back:"M21 12H3m7-7-7 7 7 7",reload:"M20 11a8 8 0 1 0-1 5M20 4v7h-7",search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6",people:"M4 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 4q5 3 0 6M18 14q3 1 3 6",activity:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18M8 16h5",training:"M2 12h4l3-8 5 16 3-8h5",daily:"M21 12a9 9 0 1 1-9-9q2 0 4 1M8 11l4 4L21 5",arrow:"m9 5 7 7-7 7"},jn=(e,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${Rp[e]}"/></svg>`});var xl={};qe(xl,{openExcellence:()=>Up});async function Up(e){if(e.role!=="M004")throw Error("仅管理员可进行年度评优");let{act:t,esc:n}=e,a=new Map(e.data.clubs.map(S=>[S.id,S.name])),s=S=>S.clubIds.map(N=>a.get(N)||N).join("、")||"暂无所属俱乐部",i=await t("merit.board"),o=i.rows.some(qn)?"pending":"all",l="",r=!0,c=!1,d=!1,f=document.createElement("dialog");f.className="yxm",f.setAttribute("aria-labelledby","yxm-title"),f.innerHTML=`<header>
    <span class="yxm-trophy">${Qp}</span>
    <div><h2 id="yxm-title">${n(i.year)} 年度优秀会员评选</h2><p>俱乐部提报 · 管理员直接审核</p></div>
    <button data-merit="reload">刷新</button>
    <button data-merit="close" aria-label="关闭评选窗口">×</button>
  </header>
  <div class="yxm-rules"></div>
  <div class="yxm-main">
    <section class="yxm-roster" aria-label="会员积分排名">
      <div class="yxm-tools">
        <div class="yxm-tabs"></div>
        <div class="yxm-controls">
          <select aria-label="所属俱乐部" name="meritClub"><option value="">全部俱乐部</option>${[...a].map(([S,N])=>'<option value="'+n(S)+'">'+n(N)+"</option>").join("")}</select>
          <input type="search" name="meritSearch" maxlength="80" autocomplete="off" placeholder="搜索姓名或编号" aria-label="搜索姓名或编号">
        </div>
      </div>
      <div class="yxm-grid yxm-head">
        <span>序号</span><span class="yxm-left">会员 / 所属俱乐部</span>
        <span class="yxm-count">活动到场</span><span class="yxm-count">训练签到</span><span class="yxm-count">关联荣誉</span>
        <button data-merit="sort" title="切换积分排序"></button><span>评选状态</span>
      </div>
      <div class="yxm-list"></div>
      <p class="yxm-foot"></p>
    </section>
    <section class="yxm-detail" aria-label="会员明细"></section>
  </div>
  <div class="yxm-message" role="status" aria-live="polite"></div>`;let u=S=>f.querySelector(S),m=u("select"),b=u("input"),g=u(".yxm-list"),p=u(".yxm-detail"),h=u(".yxm-message"),v=()=>i.rows.find(S=>S.id===l),$={pending:["待审核",qn],awarded:["已通过",S=>!!S.award],returned:["已退回",S=>Ml(S)==="已退回"],all:["全部会员",()=>!0],positive:["有积分",S=>S.points>0]},k=S=>a.get(S)||S,M=S=>S.nomination?k(S.nomination.clubId)+" 提报":s(S);function w(S,N,T){let j=T.filter(L=>L.registered).length;return`<h4 id="yxm-${S}" tabindex="-1">${N}<small>报名 ${j} 场 · 参与 ${ca(T)} 场</small></h4>
      ${T.map(L=>`<div class="yxm-entry">
        <div><b>${n(L.title)}</b><p>${n(L.date)} ${n(L.slot)} · ${n(L.clubIds.map(k).join("、"))}</p></div>
        <span class="${L.attended?"yxm-badge":""}">${L.attended?"已参与":"已报名"}</span>
      </div>`).join("")||"<p>暂无个人场次明细</p>"}`}function x(){let S=v();if(!S){p.innerHTML='<p class="yxm-none">暂无符合条件的会员</p>',f.classList.remove("yxm-show");return}let N=S.details.slice().sort((H,C)=>C.date.localeCompare(H.date)),T=S.nomination,{activities:j,trainings:L,honors:A}=S.profile;p.innerHTML=`<button class="yxm-back" data-merit="back">‹ 返回会员名单</button>
      <div class="yxm-identity">
        <div><h3>${n(S.name)} <small>${n(S.id)}</small></h3><p>${n(s(S))}</p></div>
        <div class="yxm-total"><strong>${Et(S.points)}</strong> 分</div>
      </div>
      <div class="yxm-parts">
        <button data-jump="activities"><span>活动到场 ›</span><strong>${ca(j)}</strong> 场</button>
        <button data-jump="trainings"><span>训练签到 ›</span><strong>${ca(L)}</strong> 场</button>
        <button data-jump="honors"><span>关联荣誉 ›</span><strong>${A.length}</strong> 项</button>
      </div>
      <div class="yxm-records">
        ${T?`<section class="yxm-reason"><b>${n(M(S))}</b><p>${n(T.submittedAt)} · ${n(T.status)}</p>
          ${T.reason?`<div>推荐理由　${n(T.reason)}</div>`:""}
          ${T.reviewedAt?`<p>${n(T.reviewedAt)} · ${n(T.status==="已撤销"?"撤销评优":"完成审核")}</p>`:""}
          ${T.note?`<div>审核意见　${n(T.note)}</div>`:""}</section>`:""}
        ${w("activities","活动场次",j)}
        ${w("trainings","训练场次",L)}
        <h4 id="yxm-honors" tabindex="-1">关联荣誉 <small>${A.length} 项</small></h4>
        ${A.map(H=>`<div class="yxm-entry"><div><b>${n(H.name)}</b>
          <p>${H.personal?"个人获奖":"参与活动的集体荣誉"} · ${n(H.activityName||H.activityId||"未关联活动")}</p>
          <p>${n([H.date,H.level,H.issuer].filter(Boolean).join(" · "))}</p></div></div>`).join("")||"<p>暂无关联荣誉</p>"}
        <details><summary>积分明细 · ${N.length} 条</summary>
          ${N.map(H=>`<div class="yxm-entry"><div><b>${n(H.title)}</b><p>${n(H.date)} · ${Fp[H.kind]||"积分"}</p></div><strong>+${Et(H.points)}</strong></div>`).join("")||"<p>暂无计分记录</p>"}
        </details>
      </div>
      <div class="yxm-decision">
        ${S.award?`<b>已评为年度优秀会员</b><p>${n(S.award.at)} · ${n(S.award.by)} · 评选时 ${Et(S.award.points)} 分</p>
          <button data-merit="revoke">撤销评优</button>`:qn(S)?`<textarea name="meritNote" aria-label="审核意见" maxlength="300" rows="2" placeholder="审核意见（选填，负责人可见）"></textarea>
          <div class="yxm-actions"><button data-merit="return">退回</button>
          <button data-merit="approve">通过并评为优秀会员</button></div>`:`<p>${T?"本次提报"+n(T.status)+"，负责人可重新提报。":"等待俱乐部负责人提报。"}</p>`}
      </div>`}function y(S=!1){let{rows:N,rules:T}=i;u(".yxm-rules").innerHTML=`<b>积分规则</b>
      <span>正式活动结束并到场 <strong>+${Et(T.activity)}</strong> / 场</span>
      <span>训练签到 <strong>+${Et(T.training)}</strong> / 场</span>
      <span>旧版打卡积分保留</span>
      <small>每队按会员数的 10% 向下取整，有会员至少 1 名。积分供参考。</small>`;let j=xi(b.value),L=N.filter(C=>!j||xi(C.name).includes(j)||xi(C.id).includes(j)),A=(C,P)=>!m.value||(["all","positive"].includes(P)||!C.nomination?C.clubIds.includes(m.value):C.nomination.clubId===m.value);u(".yxm-tabs").innerHTML=Object.entries($).map(([C,[P,D]])=>`<button data-group="${C}" aria-pressed="${C===o}">${P} <b>${Et(L.filter(Z=>D(Z)&&A(Z,C)).length)}</b></button>`).join("");let H=L.filter(C=>$[o][1](C)&&A(C,o)).sort((C,P)=>(r?P.points-C.points:C.points-P.points)||C.id.localeCompare(P.id,"zh-CN",{numeric:!0}));H.some(C=>C.id===l)||(l=H[0]?.id||""),u("[data-merit=sort]").textContent="积分 "+(r?"↓":"↑"),g.innerHTML=H.map((C,P)=>`<button class="yxm-grid" data-person="${n(C.id)}" aria-pressed="${C.id===l}">
        <span>${P+1}</span>
        <span class="yxm-left"><b>${n(C.name)}</b> <small>${n(C.id)}</small><span title="${n(s(C))}">${n(M(C))}</span></span>
        <span class="yxm-count">${ca(C.profile.activities)}</span><span class="yxm-count">${ca(C.profile.trainings)}</span>
        <span class="yxm-count">${Et(C.profile.honors.length)}</span><b class="${C.points?"yxm-score":""}">${Et(C.points)}</b>
        <span><span class="${C.award?"yxm-badge":qn(C)?"yxm-wait":""}">${n(Ml(C))}</span></span>
      </button>`).join("")||`<p class="yxm-none">${o==="pending"?"暂无待审核提报。负责人可在「我的」中提报优秀会员。":"没有匹配的会员，请调整筛选条件。"}</p>`,S&&(g.scrollTop=0),u(".yxm-foot").textContent="共 "+Et(H.length)+" 人 · "+(["all","positive"].includes(o)?"按所属俱乐部筛选":"按提报俱乐部筛选")+"，场次和积分按会员全年汇总。",x()}function I(){l="",h.textContent="",y(!0)}b.oninput=I,m.onchange=I,f.oncancel=S=>{c&&S.preventDefault()},f.onclick=async S=>{let N=S.target.closest("button");if(!N||N.disabled||c)return;let{person:T,group:j,merit:L,jump:A}=N.dataset;if(L==="close")return f.close();if(A){let C=u("#yxm-"+A);C.focus({preventScroll:!0}),C.scrollIntoView({block:"start"});return}if(h.textContent="",L==="back"){f.classList.remove("yxm-show");return}if(T){l=T,g.querySelector("[aria-pressed=true]")?.setAttribute("aria-pressed","false"),N.setAttribute("aria-pressed","true"),x(),f.classList.add("yxm-show");return}if(j)return o=j,I();if(L==="sort")return r=!r,I();let H=v();if(!(L!=="reload"&&(!H||S.detail>1||!(L==="revoke"&&H.award||["approve","return"].includes(L)&&qn(H))))){c=!0,f.inert=!0,h.textContent=L==="reload"?"正在读取积分…":"正在保存评选结果…";try{if(L==="reload")i=await t("merit.board"),h.textContent="提报和评选结果已刷新。";else if(L==="revoke"&&H.award)i=await t("merit.recognize",{person:H.id,selected:!1,expected:H.points}),d=!0,h.textContent=H.name+" 的评优已撤销。",o==="awarded"&&f.classList.remove("yxm-show");else{let C=L==="approve";i=await t("merit.review",{id:H.nomination.id,approve:C,note:u("[name=meritNote]").value.trim()}),d=!0,h.textContent=H.name+(C?" 已评为年度优秀会员。":" 的提报已退回，名额已释放。"),o==="pending"&&(i.rows.some(qn)?f.classList.remove("yxm-show"):o=C?"awarded":"returned")}y()}catch(C){h.textContent=C.message}finally{c=!1,f.inert=!1}}},f.onclose=()=>{f.remove(),d&&e.refresh().catch(S=>e.toast(S.message))},y(),document.body.append(f),f.showModal()}var Qp,Fp,xi,Et,ca,qn,Ml,Sl=W(()=>{Qp=`<svg viewBox="0 0 36 36" aria-hidden="true" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
  <path d="M11 8H4q0 9 9 10m12-10h7q0 9-9 10M18 23v6m-7 2h14" stroke-linecap="round"/>
  <path d="M9 5h18v6q0 9-9 12-9-3-9-12z" fill="#fff3cf"/>
  <path fill="currentColor" stroke="none" d="m18 8 1.6 3.3 3.6.5-2.6 2.6.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.6-2.6 3.6-.5z"/>
</svg>`,Fp={activity:"活动到场",training:"训练签到",daily:"历史打卡"},xi=e=>String(e).normalize("NFKC").trim().toLowerCase(),Et=e=>e.toLocaleString("zh-CN"),ca=e=>e.filter(t=>t.attended).length,qn=e=>e.nomination?.status==="待审核",Ml=e=>e.award?"已通过":e.nomination?.status||"未提报"});function pt(e,t="Excel 文件不完整，请用模板另存为 .xlsx"){if(!e)throw Error(t)}async function Zp(e){pt(e.size>22&&e.size<=5*1024*1024,"请选择不超过 5 MB 的 .xlsx 文件");let t=await e.arrayBuffer(),n=new DataView(t),a=r=>n.getUint16(r,!0),s=r=>n.getUint32(r,!0),i=t.byteLength-22;for(;i>=0&&s(i)!==101010256;)i--;pt(i>=0&&a(i+10)<500);let o=s(i+16),l={};for(let r=0;r<a(i+10);r++){pt(s(o)===33639248);let c=a(o+10),d=s(o+20),f=a(o+28),u=s(o+42),m=Cl.decode(t.slice(o+46,o+46+f));if(o+=46+f+a(o+30)+a(o+32),!["xl/worksheets/sheet1.xml","xl/sharedStrings.xml","xl/workbook.xml"].includes(m))continue;pt([0,8].includes(c)&&s(u)===67324752);let b=u+30+a(u+26)+a(u+28),g=new Blob([t.slice(b,b+d)]),h=(c===8?g.stream().pipeThrough(new DecompressionStream("deflate-raw")):g.stream()).getReader(),v=0,$=[];for(;;){let{value:w,done:x}=await h.read();if(x)break;if(v+=w.length,v>6*1024*1024)throw await h.cancel(),Error("工作表过大，请按模板分批导入");$.push(w)}let k=Cl.decode(await new Blob($).arrayBuffer());pt(!/<!DOCTYPE|<!ENTITY/i.test(k));let M=new DOMParser().parseFromString(k,"application/xml");pt(!M.querySelector("parsererror")),l[m]=M}return pt(l["xl/worksheets/sheet1.xml"]),l}async function jl(e){let t=await Zp(e),n=rn(t["xl/sharedStrings.xml"],"si").map(Il),a=rn(t["xl/workbook.xml"],"workbookPr")[0],s=["1","true"].includes(a?.getAttribute("date1904"))?24107:25569,i=[];for(let l of rn(t["xl/worksheets/sheet1.xml"],"row")){let r=["","","","",""];for(let c of rn(l,"c")){let d=c.getAttribute("r")?.match(/^([A-E])\d+$/)?.[1];if(!d)continue;let f="ABCDE".indexOf(d);pt(!rn(c,"f").length,"请将前五列的公式转换为值再导入");let u=rn(c,"v")[0]?.textContent||"",m=c.getAttribute("t"),b=m==="s"?n[+u]||"":m==="inlineStr"?Il(c):u;f>=3&&/^\d{1,5}(?:\.\d+)?$/.test(b)&&(b=new Date((Math.trunc(+b)-s)*864e5).toISOString().slice(0,10)),f>=3&&(b=b.replace(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:T.*)?$/,(g,p,h,v)=>p+"-"+h.padStart(2,"0")+"-"+v.padStart(2,"0"))),r[f]=b.trim()}r.some(Boolean)&&i.push({row:+l.getAttribute("r"),values:r})}let o=i.shift()?.values;return pt(o&&["人员编号","姓名","俱乐部名称","入会日期","退会日期"].every((l,r)=>o[r].startsWith(l)),"未识别模板的前五列，请先下载会员模板"),pt(i.length>0&&i.length<=500,"请填写 1 至 500 条会员记录"),pt(!i.some(l=>l.values.some(r=>/\d{11}/.test(r))),"检测到疑似手机号或证件号，文件未上传。请仅使用脱敏的测试名单。"),i}var Cl,rn,Il,ql=W(()=>{Cl=new TextDecoder("utf-8",{fatal:!0});rn=(e,t)=>e?[...e.getElementsByTagNameNS("*",t)]:[],Il=e=>rn(e,"t").map(t=>t.textContent).join("")});var Tl={};qe(Tl,{poster:()=>zp});async function zp(e,{content:t,$:n,val:a,say:s},i){let{data:o,act:l,esc:r,role:c}=e,d=o.events.find(v=>v.id===i)||o.otherActivities?.find(v=>v.id===i);if(!d)throw Error("请先打开一张活动单");let f=o.clubs.find(v=>v.id===d.clubId)?.name||"永联文体俱乐部",u=(v,$,k,M)=>`<label>${$}<input name="${v}" maxlength="${M}" value="${r(k)}"></label>`;t.innerHTML=`<div class="yx-poster"><canvas width="1080" height="1440" aria-label="宣传海报预览"></canvas>
  <div><p class="yx-tip" id="poster-status">本地排版预览 · 尚未调用模型</p>
  <label>海报主题<select name="theme"><option value="music">舞台 · 暖橙</option><option value="sport">运动 · 湖蓝</option></select></label>
  ${u("title","活动名称",d.name,52)}
  ${u("line","宣传语","一起出发，让热爱登场",32)}
  ${u("time","活动时间",[d.date,d.slot||d.startTime].filter(Boolean).join("  "),40)}
  ${u("place","活动地点",d.venueName||d.location||"地点待确认",45)}
  <div class="yx-actions"><button data-key="copy">AI 起草宣传语</button>${c!=="M001"?'<button data-key="art">生成 AI 背景</button>':""}</div>
  <div class="yx-actions"><button class="primary" data-key="download">下载 PNG 海报</button><button data-key="reset">恢复本地背景</button></div>
  <small>模型需由管理员配置。图片模型只接收所选主题，文字服务仅接收脱敏名称与目的。生成可能产生费用。仅保存到本机。</small></div></div>`;let m=n("canvas"),b=m.getContext("2d"),g=(v,$=700)=>{b.font=$+" "+v+'px "Microsoft YaHei",sans-serif'},p=null;function h(){let v=a("theme")==="sport",$=v?"#063c57":"#401167",k=v?"#4eedcd":"#ff6c28",M=v?"#b2ff71":"#ffde74";function w(j,L,A,H){b.beginPath(),b.arc(j,L,A,0,2*Math.PI),b.fillStyle=H,b.fill()}function x(j,L,A){b.beginPath(),b.moveTo(-40,j),b.bezierCurveTo(420,j-600,550,j+340,1130,j-370),b.lineWidth=A,b.strokeStyle=L,b.stroke()}if(b.fillStyle=$,b.fillRect(0,0,1080,1440),p){let j=Math.max(1080/p.width,1440/p.height);b.drawImage(p,(1080-p.width*j)/2,(1440-p.height*j)/2,p.width*j,p.height*j);let L=b.createLinearGradient(0,0,0,1100);L.addColorStop(0,"#070d20ed"),L.addColorStop(.45,"#070d20ad"),L.addColorStop(1,"#070d2010"),b.fillStyle=L,b.fillRect(0,0,1080,1440)}else{let j=b.createLinearGradient(0,0,1050,1150);j.addColorStop(0,$),j.addColorStop(.8,v?"#10869a":"#8745bf"),j.addColorStop(1,k),b.fillStyle=j,b.fillRect(0,0,1080,1440),w(1015,856,344,k),w(1015,856,265,M);for(let L=0;L<8;L++)x(810+L*31,"#ffffff78",3);x(1110,k,182);for(let L=0;L<4;L++)x(1066+L*35,"#ffffff8f",3);if(b.save(),v)b.lineCap="round",b.lineJoin="round",b.beginPath(),b.moveTo(311,963),b.lineTo(480,893),b.lineTo(620,755),b.lineTo(744,814),b.lineTo(884,700),b.strokeStyle=$,b.lineWidth=58,b.stroke(),b.beginPath(),b.moveTo(532,832),b.lineTo(719,922),b.lineTo(613,1072),b.moveTo(593,776),b.lineTo(469,687),b.lineTo(360,768),b.stroke(),w(708,658,62,$);else{b.translate(625,838),b.rotate(.24),w(0,0,194,"#201737");for(let L=0;L<9;L++)b.beginPath(),b.arc(0,0,82+L*12,0,Math.PI*2),b.strokeStyle="#534473",b.lineWidth=3,b.stroke();w(0,0,74,k),w(0,0,15,M),b.fillStyle=M,b.fillRect(-212,-48,28,140),b.fillRect(184,-48,28,140),b.beginPath(),b.arc(0,0,209,Math.PI,Math.PI*2),b.lineWidth=18,b.strokeStyle="#fff1d0",b.stroke()}b.restore();for(let[L,A,H]of[[224,707,36],[895,524,23],[106,1020,18],[320,585,15]]){b.save(),b.translate(L,A),b.rotate(.25),b.fillStyle=M;for(let C=0;C<2;C++)b.fillRect(-3,-H,6,2*H),b.rotate(Math.PI/2);b.restore()}}b.fillStyle="#fff",g(34),b.fillText("永联文体   /   "+f,66,96,802),b.strokeStyle="#ffffff77",b.lineWidth=2,b.beginPath(),b.moveTo(66,136),b.lineTo(1014,136),b.stroke(),b.fillStyle=M,g(27),b.fillText("演示",940,92);let y=Array.from(a("title")||"活动名称"),I=y.length<=16?114:y.length<=27?94:y.length<=36?74:60,S=Math.floor(940/I),N=[];for(;y.length;)N.push(y.splice(0,S).join(""));let T=N.length*I*1.14;b.fillStyle="#fff",g(I,900),N.forEach((j,L)=>b.fillText(j,64,186+(342-T)*.5+I+L*I*1.14,952)),g(39),b.fillStyle=M,b.fillText(a("line"),70,553,930),b.fillStyle="#fff9ec",b.fillRect(0,1150,1080,290);for(let[j,L,A]of[["时间",a("time"),1255],["地点",a("place"),1352]])g(31),b.fillStyle=$,b.fillText(j,65,A),g(42),b.fillText(L||"待确认",205,A,800)}return t.oninput=v=>{v.target.name==="theme"&&(p=null,n("#poster-status").textContent="本地排版预览"),h()},h(),async v=>{if(v==="download"){let k=document.createElement("a");k.href=m.toDataURL("image/png"),k.download=d.id+"-宣传海报.png",k.click();return}if(v==="reset"){p=null,n("#poster-status").textContent="本地排版预览",h();return}s("正在准备海报…");let $=await l("poster",{id:i,art:v==="art",theme:a("theme")});if(v==="art"){let k=new Image;k.src=$.image,await k.decode(),p=k,n("#poster-status").textContent="模型生成背景 · 本机排版"}else n("[name=line]").value=$.slogan,n("#poster-status").textContent=$.label;s(""),h()}}var Ll=W(()=>{});var Al={};qe(Al,{identity:()=>Wp});async function Wp(e,{content:t,d:n,say:a}){let{act:s,role:i,personId:o=i,roles:l,data:r,esc:c}=e,d="demo-login-"+i+(o===i?"":":"+o),f=sessionStorage.getItem(d),u=null;if(f)try{u=await s("local.status",{session:f})}catch{sessionStorage.removeItem(d)}let m=[];for(let p of r.trainingHub.sessions){if(!p.notified||i!=="M001"||!p.roster.includes(o)&&!p.registered)continue;let h=p.signs.some(v=>v.person===o&&v.type==="member");m.push(p.date+" · "+p.title+" · "+p.time+" · "+(p.completed?"已完成":h?"已签到":"已通知"))}let b=[...r.events,...r.showcase||[]];if(i==="M004")for(let p of r.archives)p.settlementStatus==="待结算"&&m.push(p.name+" · 待结算");for(let p of b)i==="M001"&&p.status==="报名中"&&m.push(p.name+" · "+(p.checkedIn?"已签到":p.signups.find(h=>h.id===o)?.status||"开放报名")),i==="M002"&&m.push(p.name+" · "+lt(p)),i==="M004"&&(p.status==="待审批"||yn(p))&&m.push(p.name+" · "+(yn(p)?"待结算":"待审批"));function g(){t.innerHTML=`<p class="yx-tip">仅本机联调 · 不请求飞书或微信，不读取真实账号，不向外发送消息。演示角色可自由切换。</p>
      <section><h3>${Ee(e,o)} · ${c(l[i].label)} · ${c(o)}</h3>
      ${u?`<b class="yx-good">${c(u.provider)}模拟会话有效</b><div class="yx-actions"><button data-key="logout">退出模拟登录</button></div>`:'<p>选择一种方式，使用当前演示身份在本机完成一次授权码交换。</p><div class="yx-actions"><button class="primary" data-key="飞书">模拟飞书登录</button><button data-key="微信">模拟微信登录</button></div>'}</section>
      <section><h3>站内消息 · ${m.length}</h3>${m.map(p=>"<p>"+c(p)+"</p>").join("")||"暂无通知"}</section>`}return g(),async p=>{if(p==="logout"){await s("local.logout",{session:f}),sessionStorage.removeItem(d),u=null,g(),a("已注销本机模拟会话");return}let{code:h}=await s("local.code",{provider:p});u=await s("local.exchange",{code:h}),f=u.session,sessionStorage.setItem(d,f),g()}}var Hl=W(()=>{Xt();an()});var El={};qe(El,{openTool:()=>Jp});async function Jp(e,t,n){if(!is[t])return e.toast("该入口暂未接入");let a=document.createElement("dialog"),s=t==="importMembers";a.className=s?"yx-window yx-import":"yx-window",a.setAttribute("aria-label",is[t]);let i=s?`
    <button class="yx-close" type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>返回会员看板</button>
    <h2>${is[t]}</h2><span>2026 年 · 本机试导入</span>`:`<h2>${is[t]}</h2><button class="yx-close" aria-label="关闭">×</button>`;a.innerHTML=`<header>${i}</header><div class="yx-body"><div class="yx-msg" role="status" hidden></div><div class="yx-inside"></div></div>`,document.body.append(a);let o=!1,l=!1;if(a.querySelector(".yx-close").onclick=()=>{(!s||!l)&&a.close()},s&&(a.oncancel=u=>{l&&u.preventDefault()},!history.state?.memberImport)){let u=new URL(location.href);u.searchParams.set("panel","importMembers"),history.pushState({memberImport:!0},"",u)}a.onclose=()=>{a.remove(),s?history.state?.memberImport&&history.back():o&&e.refresh().catch(u=>e.toast(u.message))},a.showModal();let r=a.querySelector(".yx-inside"),c=a.querySelector(".yx-msg"),d=u=>r.querySelector(u),f={d:a,content:r,$:d,val:u=>d('[name="'+u+'"]').value.trim(),dirty:()=>o=!0,say(u,m=!1){c.textContent=u,c.hidden=!u,c.classList.toggle("yx-bad",m)}};try{let u={suppliers:Xp,importMembers:Yp,model:Kp,identity:em,poster:async(...b)=>(await Promise.resolve().then(()=>(Ll(),Tl))).poster(...b)}[t],m=await u(e,f,n);a.addEventListener("click",async b=>{let g=b.target.closest("[data-key]");if(!(!g||l)){l=g.disabled=!0,f.say("");try{await m(g.dataset.key)}catch(p){f.say(p.message,!0)}finally{l=g.disabled=!1}}})}catch(u){f.say(u.message,!0)}}function Yp({act:e,esc:t,official:n},{d:a,content:s,$:i,say:o,dirty:l}){s.innerHTML=`<section class="yx-upload">
    <div class="yx-import-head">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" fill="none">
        <rect width="40" height="40" rx="12" fill="#e4f6ee"/>
        <path d="M13 9h10l6 6v16H13zM23 9v6h6M13 20h16M13 25h16M21 20v11" stroke="#10855c" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
      <div><h3>选择会员名单</h3><p class="yx-muted">仅支持 .xlsx，首张表最多 500 条，文件不超过 5 MB。</p></div>
      
    </div>
    <input type="file" aria-label="选择名单" accept=".xlsx" aria-describedby="yx-import-scope">
    <p class="yx-muted" id="yx-import-scope">请使用脱敏名单，勿填手机号和证件号。试导入会籍仅保存在本机，${n?"返回后切换至「含演示数据」查看。":"不计入正式台账。"}</p>
    </section>
    <section class="yx-guide"><h3>模板填写说明</h3>
      <p>每行填写一条会籍。同一人加入多家俱乐部时，请分行填写并沿用相同编号和姓名。</p>
      <div class="yx-columns">${[["人员编号","字母、数字、下划线或短横线"],["姓名","同一编号的姓名须一致"],["俱乐部名称","填写看板中的名称或编号"],["入会日期","例如 2026-01-01"],["退会日期（选填）","在会会员留空"]].map(([m,b],g)=>`<div><b>${"ABCDE"[g]}　${m}</b><span>${b}</span></div>`).join("")}</div>
      <p class="yx-muted">仅读取前五列，日期可用 Excel 日期或 YYYY-MM-DD。选好文件后先预览，确认后才写入。</p>
    </section>
    <div id="yx-preview" aria-live="polite"></div>`;let r,c=0,d=i("input"),f=i("#yx-preview"),u=i(".yx-guide");return d.onchange=async()=>{let m=++c;if(r=null,f.innerHTML="",o(""),u.hidden=!!d.files[0],!!d.files[0]){f.textContent="正在核对会员和俱乐部…";try{let b=await jl(d.files[0]);if(m!==c||!a.open)return;let g=await e("importMembers",{rows:b,commit:!1});if(m!==c||!a.open)return;r=b;let p=b.length-g.count;f.innerHTML=`<div class="yx-import-head">
        <div><h3>可导入 ${g.count} 条 · 跳过 ${p} 条</h3>
        <p class="yx-muted">${g.count?"确认后仅写入检查通过的会籍。":"没有可新增的会籍，请核对检查结果后重新选择文件。"}</p></div>
        ${p&&g.count?'<button data-key="issues" aria-pressed="false">只看跳过项</button>':""}
        ${g.count?De("confirm","确认导入有效会籍",!0):""}</div>`+Gp(["行号","人员编号","姓名","俱乐部","入会日期","退会日期","检查结果"],g.results.map(h=>[t(h.row),t(h.code),t(h.name),t(h.clubName),t(h.joined),t(h.left||"—"),h.error?'<span class="yx-bad">'+t(h.error)+"</span>":'<span class="yx-good">可导入</span>']))}catch(b){if(m!==c||!a.open)return;d.value="",f.innerHTML="",u.hidden=!1,o(b.message,!0)}}},async m=>{if(m==="roster")return a.close();if(m==="issues"){let b=i("[data-key=issues]"),g=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(g)),b.textContent=g?"查看全部":"只看跳过项";for(let p of f.querySelectorAll("tbody tr"))p.hidden=g&&!p.querySelector(".yx-bad");i(".yx-table").scrollTop=0;return}if(!(m!=="confirm"||!r)){d.disabled=!0;try{let b=await e("importMembers",{rows:r,commit:!0}),g=r.length-b.count;d.value="",r=null,l(),f.innerHTML=`<div class="yx-import-done"><strong>导入完成</strong>
        <p>${n?"返回会员看板后，请切换到「含演示数据」查看。":"返回会员看板查看最新名单，或继续选择下一份文件。"}</p>
        ${De("roster","返回会员看板",!0)}</div>`,o("已导入 "+b.count+" 条会籍，跳过 "+g+" 条。"),a.scrollTop=0}finally{d.disabled=!1}}}}function Xp(e,{d:t,content:n,$:a,val:s,dirty:i,say:o}){let{esc:l,money:r,official:c}=e,d=e.data,f,u=!1;n.innerHTML=`<div class="yx-supplier-browser">
    <div class="yx-supplier-tools">
      <input type="search" aria-label="搜索供应商" placeholder="搜索名称或服务项目">
      <div class="yx-supplier-tabs" role="group" aria-label="供应商筛选">${De("all","全部")}${De("guidance","指导")}</div>
      ${c?"":De("coach","＋ 新增教练")+De("supplier.new","＋ 新增供应商",!0)}
    </div>
    <div class="yx-supplier-list"></div><div class="yx-pending"></div>
    </div><section class="yx-supplier-editor" hidden></section>`;let m=a("[type=search]"),b=a(".yx-supplier-browser"),g=a(".yx-supplier-editor");function p(){let k=m.value.trim().toLowerCase();a("[data-key=all]").setAttribute("aria-pressed",!u),a("[data-key=guidance]").setAttribute("aria-pressed",u);let M=I=>I.join(" ").toLowerCase().includes(k),x=d.suppliers.filter(I=>(!u||I.guidance)&&M([I.name,I.service,...I.projects])).map(I=>{let S=d.prices.filter(L=>L.supplierId===I.id&&(!u||L.guidance)),N=S.filter(L=>L.price!=null),T=N.map(L=>`<div>${N.length>1?`<small>${l(L.project)}</small> `:""}¥${r(L.price)}${L.unit?" / "+l(L.unit):""}</div>`).join(""),j=I.coachId?S.filter(L=>L.coachId).map(L=>De("coach."+L.coachId,"编辑")).join("")+De("toggle."+I.id,I.active?"停用":"启用"):De("supplier.edit."+I.id,"编辑");return`<div class="yx-supplier">
        <div class="yx-supplier-name"><b>${l(I.name)}</b>${I.guidance?'<span class="yx-guide-tag">指导</span>':""}${I.active?"":"<span>已停用</span>"}</div>
        <div class="yx-supplier-price">${T||"<small>待询价</small>"}</div>
        <div class="yx-supplier-actions">${c?"":j}</div>
      </div>`}).join("");a(".yx-supplier-list").innerHTML=`<div class="yx-supplier yx-supplier-heading"><span>名称</span><span>预估报价</span></div>
      ${x||'<p class="yx-muted">没有匹配的供应商</p>'}`;let y=d.trainingHub.coaches.filter(I=>!I.active&&M([I.name,I.id]));a(".yx-pending").innerHTML=y.length&&!c&&!u?`<details ${k?"open":""}>
      <summary>待确认人员（${y.length}）</summary>
      <p class="yx-muted">确认教练资料和报价后，负责人可在「教练指导」中选择。</p>
      <div>${y.map(I=>De("coach."+I.id,l(I.name))).join("")}</div>
    </details>`:""}function h(k){f=k,b.hidden=!0,g.hidden=!1;let M=k?.guidance??u;g.innerHTML=`<h3>${k?"编辑供应商":"新增供应商"}</h3>
      ${Tn("supplierName","名称","填写人员或单位名称",`maxlength="80" value="${l(k?.name)}" ${k?.count?"readonly":""}`)}
      <div class="yx-split">
        ${Tn("estimate","预估报价（元）","留空表示待询价",`inputmode="decimal" maxlength="11" value="${k?.estimate==null?"":k.estimate/100}"`)}
        ${Tn("unit","计价单位","如 课时、场、次",`maxlength="12" value="${l(k?.unit||(M?"课时":"项"))}"`)}
      </div>
      <label class="yx-supplier-active"><input name="guidance" type="checkbox" ${M?"checked":""}>指导</label>
      <small>勾选后，负责人可在活动预算的「教练指导」中选择该人员或单位。</small>
      <div class="yx-service">${Tn("service","报价项目（选填）","如 交通费、活动物资",`maxlength="200" value="${l(k?.service)}"`)}</div>
      <label class="yx-supplier-active"><input name="active" type="checkbox" ${k&&!k.active?"":"checked"}>启用供应商</label>
      ${Si(De("supplier.save","保存供应商",!0),De("supplier.cancel","取消"))}`,a(".yx-service").hidden=M,a("[name=guidance]").onchange=w=>{let x=w.target.checked;a(".yx-service").hidden=x,["项","课时",""].includes(s("unit"))&&(a("[name=unit]").value=x?"课时":"项")},t.scrollTop=0,a(k?.count?"[name=estimate]":"[name=supplierName]").focus()}function v(){g.hidden=!0,g.innerHTML="",b.hidden=!1,t.scrollTop=0}async function $(k){i(),d=await e.fresh(),v(),m.value="",p(),o(k)}return m.oninput=p,p(),async k=>{if(k==="guidance"||k==="all")return u=k==="guidance",p();if(!c){if(k==="coach"||k.startsWith("coach.")){let{openCoachProfile:M}=await Promise.resolve().then(()=>(ss(),as));return M({...e,data:d,refresh:()=>$("教练资料和预估报价已更新。")},k.split(".")[1])}if(k.startsWith("toggle.")){let M=d.suppliers.find(w=>w.id===Number(k.split(".")[1]));return await e.act("supplier.save",{id:M.id,name:M.name,active:!M.active}),$(M.active?"已停用，已提交的预算和训练排期不变。":"已启用。")}if(k==="supplier.new")return h();if(k.startsWith("supplier.edit."))return h(d.suppliers.find(M=>M.id===Number(k.split(".")[2])));if(k==="supplier.cancel")return v();if(k==="supplier.save"){let M=s("supplierName"),w=s("estimate"),x=a("[name=active]").checked,y=a("[name=guidance]").checked;if(!M)throw Error("请填写人员或单位名称");if(w&&!/^\d{1,8}(\.\d{1,2})?$/.test(w))throw Error("预估报价应为非负数，最多两位小数");return await e.act("supplier.save",{id:f?.id,name:M,active:x,guidance:y,service:s("service"),estimate:w?Math.round(Number(w)*100):null,unit:s("unit")||(y?"课时":"项")}),y||(u=!1),$(x?"供应商已保存。":"供应商已停用。")}}}}async function Kp({act:e,esc:t},{content:n,$:a,val:s,say:i}){let o=await e("model.status"),l="text",r=()=>{let c=o[l],d=l==="image";n.innerHTML=`<p class="yx-tip">只有手动配置后才会调用所选服务。密钥只在本次服务进程中使用，重启后清除。请勿录入未经授权的地址或数据。</p>
      ${Si(...["text","image"].map((f,u)=>De(f,(u?"图片模型":"文字模型")+" · "+(o[f].name?"已配置":"未配置"),l===f)))}
      <section><h3>${d?"宣传海报背景图":"AI教练、活动策划、宣传语与年度总结"}</h3>
      ${d?"":'<p class="yx-muted">会员同意后，AI教练才会发送身高、体重、年龄、性别、问题、最近对话及可选场次，用于生成个人计划。请使用获准处理这些资料的服务。</p>'}
      <p class="yx-muted">${d?"兼容 Images Generations，返回 b64_json 格式。仅在点选生成背景时调用。":"兼容 Chat Completions，需支持 JSON 文本输出。测试使用固定短句，不发送会员或台账数据。"}</p>
      <label>完整接口地址<input name="url" type="url" autocomplete="off" value="${t(c.url)}" placeholder="https://服务地址/v1/${d?"images/generations":"chat/completions"}"></label>
      <br><div class="yx-split">${Tn("name","模型名称","填写服务商的模型 ID",'value="'+t(c.name)+'"')}
      ${Tn("key","API Key",c.hasKey?"已配置，修改时重新填写":"本机免密服务可留空",'type="password" autocomplete="new-password"')}</div>
      ${Si(De("save","应用到本次服务",!0),!d&&c.name?De("test","测试当前文字接口"):"",c.name?De("clear","停用此模型"):"")}
      <small>${c.name?(c.env?"当前来自环境变量。":"当前使用本机临时配置。")+"更新配置时请重新填写密钥。":"当前使用本地模板，无对外请求。"} 测试与生成可能产生服务商费用。</small></section>`};return r(),async c=>{if(c==="text"||c==="image"){l=c,r();return}if(c==="test"){i("验证中…"),await e("model.test",{type:l}),i("文字接口已返回有效 JSON。建议再各生成一次方案和总结核对内容。");return}if(c==="save"&&o[l].hasKey&&!s("key"))throw Error("请重新输入密钥。如需切换到免密模型，请先停用当前接口。");o=await e(c==="save"?"model.configure":"model.clear",{type:l,...c==="save"?{url:s("url"),name:s("name"),key:s("key")}:{}}),r(),i(c==="save"?"已应用，尚未发起模型请求。":"已停用，恢复本地模板。")}}function em(e,t){return Promise.resolve().then(()=>(Hl(),Al)).then(n=>n.identity(e,t))}var is,Gp,Tn,De,Si,Pl=W(()=>{ql();is={suppliers:"供应商库",importMembers:"会员导入",model:"模型配置",poster:"活动宣传海报",identity:"本地登录联调"},Gp=(e,t)=>'<div class="yx-table"><table><thead><tr>'+e.map(n=>"<th>"+n+"</th>").join("")+"</tr></thead><tbody>"+t.map(n=>"<tr>"+n.map(a=>"<td>"+a+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>",Tn=(e,t,n="",a="")=>`<label>${t}<input name="${e}" placeholder="${n}" ${a}></label>`,De=(e,t,n=!1)=>`<button type="button" data-key="${e}" class="${n?"primary":""}">${t}</button>`,Si=(...e)=>'<div class="yx-actions">'+e.join("")+"</div>"});function tm(e){let t=e.activityVisits+e.trainingVisits;return e.activityVisits&&e.trainingVisits||t>=3||e.honors.length||e.teachingCount?"核心骨干":t?"常态活跃":e.activitySignups||e.trainingSignups||e.dailyCount||e.communityActive?"轻度参与":"沉睡待激活"}function nm(e){let t=[],n=e.roles.some(a=>a==="内部教练"||a==="外聘教练");return e.excellent&&t.push(e.meritStatus==="已提名"?"年度优秀提名":"年度优秀会员"),e.certificateCount&&t.push(n?"持证教练":"持证储备"),e.honors.length&&t.push(e.honors.some(a=>a.personal)?"荣誉主力":"集体荣誉"),e.trialCount&&t.push("跨队体验"),e.risk?t.push("待跟进履约"):e.activitySignups+e.trainingSignups>0&&[...e.activities,...e.trainings].every(a=>!a.registered||a.attended)&&t.push("高履约"),e.interest==="文体双栖"&&t.push("文体双栖"),e.teachingCount&&t.push("授课贡献"),e.communityActive&&t.push("社区活跃"),e.tier==="沉睡待激活"&&t.push("待激活"),e.crossClub?t.push("跨会会员"):e.clubCount===1&&t.push("单会会员"),e.trainingVisits&&t.push("参与训练"),e.activityVisits&&t.push("参与活动"),e.dailyCount&&t.push("日常签到"),e.activitySignups+e.trainingSignups&&!e.activityVisits&&!e.trainingVisits&&t.push("已报名"),t.length<2&&t.push(...e.roles,e.tier),Ci(t).slice(0,4)}function Dl(e={},t=""){let n=C=>(C||[]).filter(P=>!t||P.clubIds?.includes(t)),a=n(e.activities),s=n(e.trainings),i=n(e.honors),o=n(e.certificates),l=n(e.teaching),r=n(e.community),c=Ci(n(e.roleLinks).map(C=>C.name));c.length||c.push("普通会员");let d=e.affiliations||[],f=Ci(d.map(C=>C.organization)),u=f.includes("体协"),m=f.includes("文联"),b=u&&m?"文体双栖":f.length?f.length===1&&(u||m)?"仅"+f[0]:"其他":"未标注",g=d.filter(C=>!t||C.id===t).map(C=>C.joinedAt).filter(Boolean).sort()[0]||null,p=os(a,"registered"),h=os(a,"attended"),v=os(s,"registered"),$=os(s,"attended"),k=Nl(h,p),M=Nl($,v),w=[...a,...s],x=(C,P)=>P!=null&&P<.5&&C.some(D=>D.registered&&D.ended&&!D.attended),y=e.merit||{},I=!t||y.clubId===t,S=I&&y.awarded?"年度优秀会员":I&&y.status==="待审核"?"已提名":I&&y.status||"未提名",N=t?w.reduce((C,P)=>C+(P.points||0),0):y.points??0,T=t?null:y.daily??0,j=r.filter(C=>C.kind==="post").length,A=[...w.flatMap(C=>[C.registeredAt,C.attendedAt]),...i.map(C=>C.date),...l.map(C=>C.date),...r.map(C=>C.date),t?null:y.lastDaily].filter(C=>C&&C<=e.asOf&&/^\d{4}-\d\d-\d\d$/.test(C)).sort().at(-1)||null,H={activities:a,trainings:s,honors:i,certificates:o,teaching:l,community:r,joinedAt:g,organizations:f,interest:b,clubCount:d.length,crossClub:d.length>1,roles:c,isCoach:c.some(C=>C.includes("教练")),certificateCount:o.length,teachingCount:l.length,teachingHours:l.reduce((C,P)=>C+P.hours,0),points:N,dailyCount:T,postCount:j,interactionCount:r.length-j,communityActive:!!r.length,lastActiveAt:A,meritStatus:S,excellent:["已提名","年度优秀会员"].includes(S),trialCount:w.filter(C=>C.trial&&C.attended).length,activitySignups:p,activityVisits:h,trainingSignups:v,trainingVisits:$,activityRate:k,trainingRate:M,risk:x(a,k)||x(s,M)};return H.hasRecords=!!(w.length||i.length||o.length||l.length||T||r.length||H.excellent||H.isCoach),H.tier=tm(H),H.tags=nm(H),H}var Nl,os,Ci,Bl=W(()=>{Nl=(e,t)=>t?e/t:null,os=(e,t)=>e.filter(n=>n[t]).length,Ci=e=>[...new Set(e.filter(Boolean))]});function am(e,{tier:t,talent:n,tag:a,recorded:s}={}){return e.filter(i=>(!t||i.tier===t)&&(!n||qi[n][1](i))&&(!a||i.tags.includes(a))&&(!s||i.hasRecords))}function sm(e,{count:t,icon:n,filters:a={}}){let s=Ii.map(r=>({label:r,n:e.filter(c=>c.tier===r).length})),i=s.find(r=>r.label===a.tier),o=0,l=s.map(({label:r,n:c})=>{if(!c)return"";let d=100*c/e.length,f=`<circle cx="60" cy="60" r="50" pathLength="100" fill="none" stroke="currentColor"
      stroke-dasharray="${d} ${100-d}" stroke-dashoffset="${-o}" data-portrait-slice="${r}"
      data-tier="${r}" class="${i?.label===r?"yr-highlight":""}">
      <title>${r} · ${t(c)} 人 · ${Ln(c,e.length)}</title>
    </circle>`;return o+=d,f}).join("");return`<section class="yr-group-tiers">
    <h4>${n("training",18)}活跃度梯队<small>${t(e.filter(ji).length)} 人实际参与</small></h4>
    <div class="yr-tier-distribution">
      <div class="yr-tier-ring" aria-hidden="true">
        <svg viewBox="0 0 120 120" stroke-width="15">${l}</svg>
        <span><b>${t(i?.n??e.length)}</b>${i?.label||"会员总数"}</span>
      </div>
      <div class="yr-tier-legend">
        ${s.map(({label:r,n:c})=>`<button data-portrait-tier="${r}" data-tier="${r}" aria-pressed="${a.tier===r}" title="${a.tier===r?"取消筛选":"筛选“"+r+"”会员"}">
          <span>${r}</span><i aria-hidden="true"><i style="width:${Ln(c,e.length)}"></i></i>
          <b>${t(c)} 人</b><small>${Ln(c,e.length)}</small>
        </button>`).join("")}
      </div>
    </div>
  </section>`}function im(e,{club:t,trialPeople:n,names:a,esc:s,count:i,icon:o}){let l=n??e.filter(m=>m.trialCount>0).length,r=new Map;if(t)for(let m of e)for(let b of m.clubs?.keys()||[])b!==t&&r.set(b,(r.get(b)||0)+1);let c=[...r].sort(([m,b],[g,p])=>p-b||m.localeCompare(g)).slice(0,3);function d(m,b){return`<div class="yr-group-split" aria-label="${b}">
      <div aria-hidden="true">${m.map(([g,p])=>`<i style="flex:${p}" title="${g} · ${i(p)} 人 · ${Ln(p,e.length)}"></i>`).join("")}</div>
      <div>${m.map(([g,p])=>`<span>${g} <b>${i(p)}</b> 人${t?" · "+Ln(p,e.length):""}</span>`).join("")}</div>
    </div>`}function f(){let m=["仅体协","仅文联","文体双栖","其他","未标注"].map(g=>[g,e.filter(p=>p.interest===g).length]).filter(([,g],p)=>p<3||g),b=["1 家","2 家","3 家及以上"].map((g,p)=>[g,e.filter(h=>Math.min(3,h.clubCount)===p+1).length]);return d(m,"组织归属")+d(b,"加入俱乐部数量")}function u(){let m=e.filter(b=>b.clubCount>1).length;return d([["本会专一",e.length-m],["跨会会员",m]],"本会会员构成")+`<div class="yr-group-related"><strong>关联俱乐部 · 按共同会员数取前 3 家</strong>
        ${c.map(([b,g],p)=>`<span><i>${p+1}</i>${s(a.get(b)||b)} <b>${i(g)} 人</b></span>`).join("")||"暂无跨会记录"}
      </div>`}return`<section class="yr-group-interests">
    <h4>${o("clubs",17)}兴趣与跨会结构<small>${t?"到本会体验":"跨队体验"} ${i(l)} 人</small></h4>
    ${t?u():f()}
  </section>`}function om(e,{count:t,icon:n}){let a=["activitySignups","activityVisits","trainingSignups","trainingVisits"].map(c=>e.reduce((d,f)=>d+f[c],0)),s=Math.max(1,...a),i=e.filter(c=>c.risk).length,o=e.reduce((c,d)=>c+[...d.activities,...d.trainings].filter(f=>f.registered&&!f.ended&&!f.attended).length,0),l=a[1]>a[0]||a[3]>a[2];function r(c,d,f){return`<div class="yr-group-metric">
      <span>${c}<b>${Ln(f,d)}</b></span>
      ${[d,f].map((u,m)=>`<div>${m?"实到":"报名"}<span aria-hidden="true"><i style="width:${100*u/s}%"></i></span><b>${t(u)}</b></div>`).join("")}
    </div>`}return`<section class="yr-group-attendance">
    <h4>${n("calendar",17)}参与与履约<small>实名人次${o?` · 待参加 ${t(o)} 人次`:""}</small></h4>
    ${r("活动履约率",a[0],a[1])}
    ${r("训练到场率",a[2],a[3])}
    ${l?"<p>实到含无线上报名记录的参与人次，可能高于报名人次。无报名时显示“—”。</p>":""}
    ${i?`<p>${t(i)} 人有未到场记录且履约率低于 50%，可提醒或核实签到。</p>`:""}
  </section>`}function rm(e,{count:t,icon:n,filters:a={}}){let s={honors:"honor",certificates:"review",coaches:"users",excellent:"summary",community:"camera"};return`<section class="yr-group-talents">
    <h4>${n("honor",18)}骨干与人才储备<small>点击筛选会员</small></h4>
    <div>${Object.entries(qi).map(([i,[o,l]])=>`<button data-portrait-talent="${i}" aria-pressed="${a.talent===i}"${i==="honors"?' title="个人获奖或参与活动获集体荣誉的会员，每人只计一次"':""}>
        <span>${n(s[i],15)}${o}</span><span><b>${t(e.filter(l).length)}</b> 人 ${n("right",13)}</span>
      </button>`).join("")}
    </div>
  </section>`}function lm(e,{esc:t,icon:n,count:a,filters:s={}}){let{tag:i,tier:o,talent:l,recorded:r}=s,c=am(e,s);c.sort((m,b)=>Ii.indexOf(m.tier)-Ii.indexOf(b.tier)||ji(b)-ji(m)||b.points-m.points||m.id.localeCompare(b.id));let d=[...new Set(e.flatMap(m=>m.tags))],f=[o,qi[l]?.[0]].filter(Boolean);function u(m){return`<button data-portrait-pick="${t(m.id)}">
      <span class="yr-group-who">
        <span><strong>${t(m.name)}</strong> <small>${t(m.id)}</small> ${n("right",14)}</span>
        <span>${t(m.roles.join("、"))}${m.tags.slice(0,2).map(b=>`<span>${t(b)}</span>`).join("")}</span>
      </span>
      <span>${t(m.organizations.join("、")||"未标注")} <small>${a(m.clubCount)} 家</small></span>
      <span data-label="活动报/到">${a(m.activitySignups)} / <b>${a(m.activityVisits)}</b></span>
      <span data-label="训练报/到">${a(m.trainingSignups)} / <b>${a(m.trainingVisits)}</b></span>
      <span data-label="年度积分">${a(m.points)}</span>
      <span data-label="荣誉 / 持证">${a(m.honors.length)} / ${a(m.certificates.length)}</span>
    </button>`}return`<section class="yr-group-detail" aria-label="会员明细">
    <div class="yr-group-filters">
      <h4>会员明细 <span class="yr-badge" role="status">${a(c.length)} 人</span></h4>
      <div class="yr-group-switch">
        <button data-portrait-recorded="all" aria-pressed="${!r}">全部</button>
        <button data-portrait-recorded="recorded" aria-pressed="${!!r}">仅看有记录</button>
      </div>
      <select data-portrait-tag aria-label="人物标签"><option value="">全部标签</option>
        ${d.map(m=>`<option value="${t(m)}"${i===m?" selected":""}>${t(m)}</option>`).join("")}
      </select>
    </div>
    ${f.length||i||r?`<div class="yr-group-current">${f.map(t).join(" · ")} <button data-portrait-clear>清除筛选</button></div>`:""}
    ${l==="honors"?"<p>个人获奖和参与活动获集体荣誉的会员合并统计，每人只计一次。</p>":""}
    <div class="yr-group-list">
      <div><span>会员</span><span>所属组织 / 家数</span><span>活动（报/到）</span><span>训练（报/到）</span><span>年度积分</span><span>荣誉 / 持证</span></div>
      ${c.map(u).join("")||'<p class="yr-empty">没有符合筛选条件的会员</p>'}
    </div>
  </section>`}function _l(e,t){return`<div class="yr-group">
    <div class="yr-group-cards">
      ${sm(e,t)}
      ${im(e,t)}
      ${om(e,t)}
      ${rm(e,t)}
    </div>
    ${lm(e,t)}
  </div>`}var Ii,qi,Ln,ji,Rl=W(()=>{Ii=["核心骨干","常态活跃","轻度参与","沉睡待激活"],qi={honors:["获奖会员",e=>e.honors.length>0],certificates:["持证会员",e=>e.certificates.length>0],coaches:["教练与候选",e=>e.isCoach],excellent:["年度优秀会员（含提名）",e=>e.excellent],community:["社区活跃",e=>e.communityActive]},Ln=(e,t)=>t?Math.round(e/t*1e3)/10+"%":"—",ji=e=>e.activityVisits+e.trainingVisits});function cm(e,t){let n=Array.from({length:12},()=>[0,0]),a=0;for(let i of[...e.activities,...e.trainings]){let o=/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.exec(i.date)?.[1];if(!o){a++;continue}i.registered&&n[o-1][0]++,i.attended&&n[o-1][1]++}let s=Math.max(...n.flat());return s?`<section class="yr-person-chart">
    <h4>月度参与<small>按活动与训练场次日期</small>
      <span class="yr-person-legend"><span>报名</span><span>实到</span></span>
    </h4>
    <div class="yr-person-months">
      ${n.map(([i,o],l)=>{let r=`${l+1} 月 · 报名 ${t(i)} 场 · 实到 ${t(o)} 场`;return`<div role="img" aria-label="${r}" title="${r}">
          <div>${[i,o].map(c=>`<span style="height:${100*c/s}%">${c?`<b>${t(c)}</b>`:""}</span>`).join("")}</div>
          <small>${l+1}<span>月</span></small>
        </div>`}).join("")}
    </div>
    ${a?`<p>另有 ${t(a)} 场缺少确切日期，仅计入年度数据。</p>`:""}
  </section>`:""}function Ol(e,{esc:t,count:n,icon:a,names:s,club:i}){let o=h=>Number.isFinite(h)?n(h):"—",l=h=>h.filter(Boolean).map(t).join(" · "),r=h=>(h.clubIds||[]).map(v=>s.get(v)||v).join("、"),c=[...e.clubs?.values()||[]],d=e.isCoach||e.teachingCount>0,f=`授课 ${o(e.teachingCount)} 场 · ${o(e.teachingHours)} 课时`,u=(h,v,$,k)=>`<div>
    <dt>${a(h,16)}${v}</dt><dd>${$}</dd><dd>${k}</dd>
  </div>`;function m(h,v,$,k,M){let w=$&&Number.isFinite(M),x=w?Math.round(M*1e3)/10+"%":"—",y=w?`<span aria-hidden="true" class="yr-person-rate"><i style="width:${Math.min(100,M*100)}%"></i></span>`:"";return u(h,v,`<strong>${o($)}</strong> 报名 <strong>${o(k)}</strong> 实到`,`履约率 <b>${x}</b>${y}`)}function b(){let h=e.honors.map($=>`<article><strong>${t($.name)}</strong>
      <p>${l([$.personal?"个人荣誉":"所参与活动的集体荣誉",$.activityName,r($)])}</p>
      <p>${l([$.date,$.level,$.issuer])}</p></article>`).join(""),v=e.certificates.map($=>`<article><strong>${t($.name)}</strong>
      <p>${l([$.issued,$.issuer,r($)])}</p></article>`).join("");return`<section><h4>荣誉与专业资质</h4>
      <div class="yr-person-pair">
        <div><h5>关联荣誉 · ${o(e.honors.length)} 项</h5>${h||"<p>暂无关联荣誉</p>"}</div>
        <div><h5>持有证书 · ${o(e.certificates.length)} 张</h5>${v||"<p>暂无持证记录</p>"}
          ${d?`<p class="yr-person-teaching">本年度${f}</p>`:""}</div>
      </div></section>`}function g(h,v){return`<div class="yr-person-log"><h5>${h} · ${o(v.length)} 场</h5>
      ${v.map($=>`<article data-attended="${!!$.attended}"><strong>${t($.title)}</strong>
        <p>${l([$.date,$.slot,r($)])}</p>
        <div class="yr-person-tags">
          ${$.registered?"<span>已报名</span>":""}
          ${$.attended?'<span class="yr-person-visited">已参与</span>':$.ended?'<span class="yr-person-muted">未签到</span>':'<span class="yr-person-upcoming">待参加</span>'}
          ${$.trial?'<span class="yr-person-trial">跨队体验</span>':""}
        </div></article>`).join("")||"<p>暂无报名或参与记录</p>"}
    </div>`}let p=(h,v)=>`<div><dt>${h}</dt><dd>${v}</dd></div>`;return`<div class="yr-person">
    <header>
      <span class="yr-person-avatar" aria-hidden="true">${t(Array.from(e.name||e.id)[0])}</span>
      <div class="yr-person-head">
        <div class="yr-person-identity">
          <h3>${t(e.name)}</h3><small>${t(e.id)}</small>
          ${e.roles.map(h=>`<b>${t(h)}</b>`).join("")}
        </div>
        <button type="button" data-portrait-pick="">${a("back",15)}查看全部会员画像</button>
      </div>
      <div class="yr-person-tags">
        <b data-tier="${t(e.tier)}">${t(e.tier)}</b>
        ${e.tags.map(h=>`<span>${t(h)}</span>`).join("")}
      </div>
      <p class="yr-person-meta">
        <span>最早入会 ${t(e.joinedAt||"—")}</span>
        <span>加入 ${o(e.clubCount)} 家俱乐部</span>
        <span>跨队体验 ${o(e.trialCount)} 场</span>
      </p>
      <div class="yr-person-clubs">${c.map(h=>`<span class="${h.id===i?"yr-person-selected":""}">
        ${h.organization?`<b>${t(h.organization)}</b>`:""}${t(h.name)}</span>`).join("")}</div>
    </header>
    <dl class="yr-person-kpis">
      ${m("calendar","活动",e.activitySignups,e.activityVisits,e.activityRate)}
      ${m("training","训练",e.trainingSignups,e.trainingVisits,e.trainingRate)}
      ${u("summary","年度积分",`<strong>${o(e.points)}</strong> 分`,t(e.meritStatus))}
      ${u("honor","荣誉与持证",`<strong>${o(e.honors.length)}</strong> 荣誉 <strong>${o(e.certificates.length)}</strong> 持证`,d?f:`个人奖 ${o(e.honors.filter(h=>h.personal).length)} 项`)}
    </dl>
    ${cm(e,o)}
    ${b()}
    <section><h4>活动与训练足迹</h4>
      <div class="yr-person-pair">${g("活动场次",e.activities)}${g("训练场次",e.trainings)}</div>
    </section>
    <section><h4>日常互动概况</h4>
      <dl class="yr-person-community">
        ${p("每日签到",e.dailyCount==null?"—":o(e.dailyCount)+" 次")}
        ${p("文体圈动态",o(e.postCount)+" 篇")}
        ${p("文体圈互动",o(e.interactionCount)+" 次")}
        ${p("最近活跃",t(e.lastActiveAt||"—"))}
      </dl>
      ${i?"<p>每日签到没有俱乐部归属，仅在全部俱乐部范围展示。年度积分只统计本会活动和训练。</p>":""}
    </section>
  </div>`}var Vl=W(()=>{});function Ql(e,t,n=""){let a=new Map;for(let{id:s,name:i,clubs:o=new Map}of e){if(a.has(s))continue;let l=t?.[s]||{},r=l.affiliations||[...o.values()];if(n&&r.length&&!r.some(d=>d.id===n))continue;let c=Dl({...l,affiliations:r},n);a.set(s,{id:s,name:i,clubs:new Map(r.map(d=>[d.id,d])),...c})}return[...a.values()]}function Fl(e,t){if(t)return Object.values(e||{}).filter(n=>[...n.activities||[],...n.trainings||[]].some(a=>a.trial&&a.attended&&a.clubIds.includes(t))).length}function Ul(e,t,n){return t==="clear"?{}:t==="recorded"?{...e,recorded:n==="recorded"}:t==="tag"?{...e,tag:n}:{...e,[t]:e[t]===n?"":n}}function Zl(e,t,n){let{esc:a,names:s,club:i}=n;return e.length?`<div class="yr-portrait-scope">
    <div><strong>${t?"单人画像":"群体画像"}</strong>${a(s.get(i)||"全部俱乐部")} · 2026 年</div>
    <p>以下个人行为基于线上实名报名、签到及已确认归档活动统计，不含上半年未到个人的月度汇总台账。</p>
    <details><summary>统计规则</summary>
      <p>顶部参训总人次含上半年汇总和下半年已完成场次。画像逐人去重，按有效报名、实际签到及负责人确认的归档活动分别计数。跨队体验仅计实际参与，单队时单列到本会体验的人数。</p>
      <p>活动与训练均有实到、累计实到至少 3 次、有个人或参与活动的集体荣誉、参与授课，满足任一项即为核心骨干。其余实到 1–2 次为常态活跃。仅有报名、每日签到或社区发帖互动为轻度参与，其余为沉睡待激活。</p>
      <p>履约率按实到除以报名计算，无报名显示“—”。所有报名均已实到标记为高履约。活动或训练履约率低于 50% 且有已结束场次未到时提示跟进。最近活跃仅取有日期的本人行为，未记录时间的点赞不推算日期。</p>
      <p>单队按本会会员筛选，只计对应俱乐部的记录。跨会结构保留其他会籍。组织按名册原始归属统计，拔协、摄协等单列在其他类别。教练、证书只按明确的人员绑定关联。</p>
    </details>
  </div>${t?Ol(t,n):_l(e,n)}`:'<p class="yr-empty">当前俱乐部暂无会员</p>'}var zl=W(()=>{Bl();Rl();Vl()});function dm({ctx:{data:e},clubs:t,official:n}){if(n)return[];let a=new Map(t.map(i=>[i.id,i])),s=new Map(e.people.map(i=>[i.id,{id:i.id,name:i.name,clubs:new Map}]));for(let i of e.memberships){let o=s.get(i.person_id);if(!o)continue;let l=i.club_id,r=a.get(l),c=o.clubs.get(l)||{id:l,name:r?.name||l,organization:r?.profile?.organization,terms:0,imports:0};i.join_date&&(!c.joinedAt||i.join_date<c.joinedAt)&&(c.joinedAt=i.join_date),c.terms++,i.source==="本地导入"&&c.imports++,o.clubs.set(l,c)}return[...s.values()].filter(i=>i.clubs.size).map(i=>({...i,search:[i.name,i.id,...Array.from(i.clubs.values(),o=>`${o.id} ${o.name}`)].join(" ").toLowerCase()}))}function um(e,t){let n=e.filter(a=>!t||a.clubs.has(t)).map(a=>{let s=t?[a.clubs.get(t)]:[...a.clubs.values()];return{...a,terms:s.reduce((i,o)=>i+o.terms,0),imports:s.reduce((i,o)=>i+o.imports,0)}});return{rows:n,terms:n.reduce((a,s)=>a+s.terms,0),multi:n.filter(a=>a.clubs.size>1).length}}function Wl(e,{official:t,club:n,personId:a}={}){let s=(e||[]).filter(i=>!n||i.clubIds.includes(n));return t?a?[]:s.filter(i=>i.source==="台账导入").map(i=>({...i,personId:null,personName:"匿名档案 "+i.profileId})):a?s.filter(i=>i.personId===a):s}function Gl(e,t,n,{icon:a,segments:s,count:i,back:o,switchSource:l,onPortrait:r}){let{clubs:c,official:d,stats:f,ctx:{data:u,esc:m}}=t,b=dm(t),g=new Map(c.map(q=>[q.id,q.name])),p=new Map,h=20,v=q=>e.querySelector(q),$=c.map(q=>`<option value="${m(q.id)}">${m(q.id)}　${m(q.name)}${d?"":`　${i(q.members)} 人`}</option>`),k=(q,E,R)=>`<label class="yr-search">${a("search",17)}
    <input type="search" name="${q}" aria-label="${E}" placeholder="${E}" value="${m(R)}" autocomplete="off"></label>`;e.className="yd-admin yr-board",e.innerHTML=`<header class="yr-header">
    <button class="yd-return" data-roster-back>${a("back",18)}${n.nested?"返回上一级":"返回年度看板"}</button>
    <h1>俱乐部与会员</h1><span class="yr-year">2026 年</span>
    ${s([["all","含演示数据"],["official","仅台账"]],"source",d?"official":"all")}
    <button class="yd-primary" data-module="importMembers">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg>从 Excel 导入会籍</button>
  </header>
  <main class="yr-main">
    <div class="yr-filter">
      <label for="yr-club">选择俱乐部</label>
      <div class="yr-select"><select name="rosterClub" id="yr-club"><option value="">全部俱乐部（${c.length} 家）</option>${$.join("")}</select>${a("down",18)}</div>
      <button type="button" class="yr-reset" data-pick-club="" hidden>查看全部</button>
      <button type="button" class="yr-edit-profile" data-module="clubProfile">编辑俱乐部资料</button>
      <span>${d?"仅统计年度台账，未收录正式会员名单。":`按人员编号去重，同一会员只显示一行。<b>本机导入 ${i(u.imported)} 条会籍</b>`}</span>
    </div>
    <section class="yr-metrics" aria-label="年度概览"></section>
    <div class="yr-columns">
      <section class="yr-panel yr-directory" aria-label="俱乐部概览">
        <div class="yr-tools"><h2>俱乐部概览</h2><span class="yr-badge" id="yr-club-total"></span>
          <button class="yr-expand" aria-expanded="false" aria-controls="yr-clubs">展开 ${a("down",16)}</button>
          ${k("clubSearch","搜索俱乐部名称或编号",n.clubQuery)}
        </div>
        <div id="yr-clubs">
          <div class="yr-scroll yr-club-scroll">
            <div class="yr-line yr-labels"><span>俱乐部</span><span>会员人数</span><span>训练次数</span><span>参训人次</span></div>
            ${c.map(q=>`<button class="yr-line" data-pick-club="${m(q.id)}" aria-pressed="false">
              <span><small>${m(q.id)}</small>${m(q.name)}</span>
              <strong>${i(q.members)}</strong><span>${i(q.sessions||null)}</span><span>${i(q.sessions?q.attendances:null)}</span>
            </button>`).join("")}
            <p class="yr-empty" hidden>没有找到这家俱乐部</p>
          </div>
          <footer>共 ${i(f.clubs)} 家，名册已录入 ${c.length} 家。缺少训练数据时显示“未填”。</footer>
        </div>
      </section>
      <section class="yr-panel yr-members" aria-label="会员名单">
        <div class="yr-tools"><h2>会员名单</h2><span class="yr-badge" id="yr-total" role="status"></span>
          ${d?"":`<button class="yr-library" data-portrait-open>${a("dashboard",16)}会员画像${a("right",14)}</button>`}
          <button class="yr-library" data-cert-library>${a("note",16)}证书库 <span></span>${a("right",14)}</button>
          ${d?"":s([["all","全部"],["multi","跨会会员"],["import","Excel 导入"]],"scope",n.scope)+k("memberSearch","搜索姓名、编号或俱乐部",n.query)}
        </div>
        <div class="yr-scroll yr-table">
          <table><thead><tr><th>会员姓名</th><th>人员编号</th><th>所属俱乐部</th><th>加入家数</th><th>来源</th><th>持证情况</th></tr></thead><tbody></tbody></table>
          <div class="yr-empty" hidden></div>
        </div>
        <footer class="yr-pager"></footer>
      </section>
      ${d?"":`<section class="yr-panel yr-portrait" aria-label="会员画像" hidden>
        <div class="yr-tools">
          <button class="yd-return" data-portrait-back>${a("back",16)}会员名单</button>
          <h2>会员画像</h2>
          <div class="yr-select"><select name="portraitPerson" aria-label="选择会员"></select>${a("down",18)}</div>
        </div>
        <div class="yr-scroll yr-portrait-content"></div>
      </section>`}
      <section class="yr-panel yr-certificates" aria-label="证书库" hidden>
        <div class="yr-tools">
          <button class="yd-return" data-cert-back>${a("back",16)}会员名单</button>
          <h2>证书库</h2><span class="yr-badge" id="yr-cert-total" role="status"></span>
          ${d?"":'<button class="yd-primary" data-cert-add aria-haspopup="dialog">＋ 登记证书</button>'}
        </div>
        <div class="yr-cert-filters">
          <button data-cert-all hidden></button>
          <label class="yr-search">${a("search",17)}
            <input type="search" data-cert-search aria-label="搜索证书、人员、俱乐部或发证单位" placeholder="搜索证书、人员、俱乐部或发证单位" value="${m(n.certQuery||"")}" autocomplete="off">
          </label>
        </div>
        <div class="yr-scroll yr-cert-list"></div>
        <footer>${d?"仅台账 · 只读。":""}未关联会员的档案不计入个人持证数。</footer>
      </section>
    </div>
  </main>`;let M=[...e.querySelectorAll(".yr-line[data-pick-club]")];function w(){let q=n.clubQuery.trim().toLowerCase(),E=0;M.forEach((R,B)=>{R.hidden=!`${c[B].id} ${c[B].name}`.toLowerCase().includes(q),R.hidden||E++}),v("#yr-club-total").textContent=E+" 家",v(".yr-club-scroll p").hidden=!!E}function x(q,E,R,B,O){return`<article><i>${a(q,22)}</i><div>${E}<strong>${i(R)}${R==null?"":`<small>${B}</small>`}</strong></div><span>${O}</span></article>`}function y(){let q=v(".yr-club-scroll"),E=v(".yr-line[aria-pressed=true]");if(!E){q.scrollTop=0;return}let R=E.offsetTop,B=v(".yr-labels").offsetHeight;(R<q.scrollTop+B||R+E.offsetHeight>q.scrollTop+q.clientHeight)&&(q.scrollTop=R-(q.clientHeight-B-E.offsetHeight)/2-B)}let I=[];function S(){let q=c.find(re=>re.id===n.club);n.club=q?.id||"",v("[name=rosterClub]").value=n.club,v(".yr-reset").hidden=!q,v(".yr-edit-profile").dataset.id=n.club;for(let re of M){let ue=re.dataset.pickClub===n.club;re.setAttribute("aria-pressed",ue)}let E=q||f,R=um(b,n.club),{terms:B,multi:O}=R;I=R.rows;let G=Wl(u.certificates,{official:d,club:n.club});p.clear();for(let{personId:re}of G)re&&p.set(re,(p.get(re)||0)+1);v("[data-cert-library] span").textContent=i(G.length);let se=!q||q.sessions>0;v(".yr-metrics").innerHTML=x("users",q?"本会会员":"去重会员",d?null:I.length,"人",d?"会籍未填":`${i(B)} 条会籍`)+x("clubs","跨会会员",d?null:O,"人",d?"会籍未填":`占比 ${I.length?Math.round(1e3*O/I.length)/10:0}%`)+x("calendar","训练次数",se?E.sessions:null,"次",se?`${i(E.hours)} 课时`:"暂无记录")+x("training","参训总人次",se?E.attendances:null,"人次",d?"历史台账":"含汇总台账"),T(),D(),y()}function N(q){let E=p.get(q.id),R=[...q.clubs.values()].sort((O,G)=>+(G.id===n.club)-+(O.id===n.club)),B=R.map(O=>`<button data-affiliation="${m(O.id)}" aria-pressed="${n.club===O.id}" title="查看${m(O.name)}的会员">${m(O.name)}</button>`).join("");return`<tr data-member="${m(q.id)}">
      <td><button class="yr-name" data-portrait-person="${m(q.id)}" aria-label="查看${m(q.name)}的会员画像"><i aria-hidden="true">${m(Array.from(q.name)[0])}</i><strong>${m(q.name)}</strong>${a("right",14)}</button></td>
      <td>${m(q.id)}</td><td><div class="yr-tags">${B}</div></td>
      <td>${R.length} 家</td><td>${q.imports?`<span class="yr-import">${q.imports===q.terms?"Excel 导入":"演示＋导入"}</span>`:"演示"}</td>
      <td><button class="yr-cert-count${E?" yr-certified":""}" data-cert-person="${m(q.id)}"
        aria-label="查看${m(q.name)}的持证情况，${E?i(E)+" 张":"未登记"}">${E?i(E)+" 张":"未登记"}${a("right",14)}</button></td>
    </tr>`}function T(){let q=n.query.trim().toLowerCase(),E=I.filter(re=>re.search.includes(q)&&(n.scope==="all"||(n.scope==="multi"?re.clubs.size>1:re.imports>0))),R=E.length,B=Math.max(1,Math.ceil(R/h));n.page=Math.min(B,Math.max(1,n.page));let O=(n.page-1)*h;v("#yr-total").textContent=d?"未填":`${i(R)} 人`;for(let re of e.querySelectorAll("[data-scope]"))re.setAttribute("aria-pressed",re.dataset.scope===n.scope);v("tbody").innerHTML=E.slice(O,O+h).map(N).join(""),v(".yr-table").scrollTop=0;let G=v(".yr-table .yr-empty");G.hidden=!!R,R||(G.innerHTML=d?"台账尚未收录正式会籍。本机导入的记录仅在“含演示数据”中可见。<button data-show-demo>查看含演示数据的名单</button>":`当前条件下没有${n.scope==="import"?"从 Excel 导入的":""}会员记录<button data-clear>清除筛选</button>`);let se=v(".yr-pager");se.hidden=d,se.innerHTML=`<span>共 ${i(R)} 人${R?` · 第 ${O+1}–${Math.min(O+h,R)} 人`:""}</span>
      <button data-step="-1" ${n.page<=1?"disabled":""} aria-label="上一页">${a("back",16)}</button>
      ${n.page} / ${B}
      <button data-step="1" ${n.page>=B?"disabled":""} aria-label="下一页">${a("right",16)}</button>`}let j,L=[],A;function H(q,E=!1){let R=L.find(O=>O.id===q);n.portraitPerson=R?.id||"",r?.(n.portraitPerson||"all"),v("[name=portraitPerson]").value=n.portraitPerson;let B=v(".yr-portrait-content");if(B.innerHTML=Zl(L,R,{esc:m,icon:a,count:i,names:g,club:n.club,trialPeople:A,filters:n.portraitFilters}),B.scrollTop=0,E){let O=B.querySelector(".yr-group-list");if(!O)return;if(B.scrollHeight>B.clientHeight){let G=O.getBoundingClientRect().top-B.getBoundingClientRect().top;B.scrollTop=Math.max(0,G+150-B.clientHeight)}else B.querySelector(".yr-group-detail").scrollIntoView({block:"start"})}}function C(q,E){n.portraitFilters=Ul(n.portraitFilters||{},q,E),H("",q!=="clear")}function P(){L=Ql(I,u.memberProfiles,n.club),A=Fl(u.memberProfiles,n.club);let q=v("[name=portraitPerson]");q.innerHTML=`<option value="">全部会员（${i(I.length)} 人）</option>`+I.map(E=>`<option value="${m(E.id)}">${m(E.name)} · ${m(E.id)}</option>`).join(""),H(n.portraitPerson)}function D(){let q=!d&&!!n.portraitView;if(v(".yr-members").hidden=!!n.certView||q,d||(v(".yr-portrait").hidden=!q),v(".yr-certificates").hidden=!n.certView,q)return P();if(r?.(null),!n.certView)return;let E=I.find(B=>B.id===n.certPerson);E||(n.certPerson="");let R=v("[data-cert-all]");R.hidden=!E,R.innerHTML=E?`${m(E.name)} · ${m(E.id)} ${a("close",14)}`:"",R.title="清除持证人筛选",Z()}function Z(){let q=n.certQuery?.trim().toLowerCase(),R=Wl(u.certificates,{official:d,club:n.club,personId:n.certPerson}).filter(O=>!q||[O.name,O.personName,O.personId,O.profileId,O.issuer,O.issued,O.source,O.row,...O.clubIds,...O.clubIds.map(G=>g.get(G))].join(" ").toLowerCase().includes(q));v("#yr-cert-total").textContent=i(R.length)+" 张";let B=v(".yr-cert-list");B.innerHTML=R.map(O=>{let G=m(O.id),se=O.personId||O.profileId,re=m(O.personName?.includes(se)?O.personName:[O.personName,se].filter(Boolean).join(" · ")),ue=O.clubIds.map(Se=>m(g.get(Se)||Se)).join("、")||"未关联俱乐部",de=m(O.source)+(O.row?` · 持证情况 第 ${m(O.row)} 行`:"");return`<article data-cert-record="${G}">
        <div><h3>${m(O.name)}</h3><p>${re}　${ue}</p>
          <p>发证单位　${m(O.issuer||"未填")}　·　发证日期　${m(O.issued||"未填")}</p></div>
        <div class="yr-cert-actions"><small>${de}</small>
          ${O.hasImage?`<button data-cert-photo="${G}" aria-haspopup="dialog">查看照片</button>`:""}
          ${U(O)?`<button data-cert-edit="${G}" aria-haspopup="dialog">编辑</button><button data-cert-delete="${G}">删除</button>`:""}
        </div>
      </article>`}).join("")||`<p class="yr-empty">${q?"没有符合条件的证书<button data-cert-clear>清除搜索</button>":"暂无证书登记"}</p>`,B.scrollTop=0}function U(q){return!d&&q.source==="管理员登记"&&q.id.startsWith("member-")}async function J(q){let{certPhoto:E,certEdit:R,certDelete:B,certAdd:O}=q.dataset;q.disabled=!0;try{let{editCertificate:G,viewCertificate:se,deleteCertificate:re}=await Promise.resolve().then(()=>(Gs(),Ws));if(O!=null&&!d){await G(t.ctx,{personId:n.certPerson,clubId:n.club});return}let ue=u.certificates.find(de=>de.id===(E||R||B));if(!ue)return;E?await se(t.ctx,ue):U(ue)&&(R?await G(t.ctx,{record:ue}):await re(t.ctx,ue))}catch(G){t.ctx.toast(G.message)}finally{q.disabled=!1}}e.addEventListener("click",q=>{let E=q.target.closest("[data-portrait-slice]");if(!d&&E)return C("tier",E.dataset.portraitSlice);let R=q.target.closest("button");if(!R)return;let B=R.dataset;if("rosterBack"in B)return o();if("showDemo"in B)return l("all");if(B.source)return l(B.source);if(!d&&"portraitTier"in B)return C("tier",B.portraitTier);if(!d&&"portraitTalent"in B)return C("talent",B.portraitTalent);if(!d&&"portraitRecorded"in B)return C("recorded",B.portraitRecorded);if(!d&&"portraitClear"in B)return C("clear");if(!d&&"portraitPick"in B){H(B.portraitPick),v("[name=portraitPerson]").focus();return}if(!d&&("portraitOpen"in B||"portraitPerson"in B||"portraitBack"in B)){n.portraitFilters={},n.portraitView=!("portraitBack"in B),n.portraitView&&(j=R),n.portraitPerson=B.portraitPerson||"",D();let O=j?.isConnected?j:v("[data-portrait-open]");n.portraitView?v("[name=portraitPerson]").focus():O.focus();return}if("certClear"in B){let O=v("[data-cert-search]");n.certQuery=O.value="",Z(),O.focus();return}if("certLibrary"in B||B.certPerson||"certAll"in B||"certBack"in B){n.portraitView=!1;let O=n.certPerson;n.certView=!("certBack"in B),n.certPerson=B.certPerson||"",n.certQuery=v("[data-cert-search]").value="",D();let G=O&&v(`[data-cert-person="${CSS.escape(O)}"]`);(n.certView?v("[data-cert-back]"):G||v("[data-cert-library]")).focus();return}if("certAdd"in B||B.certPhoto||B.certEdit||B.certDelete)return J(R);if(R.matches(".yr-expand")){let O=v(".yr-directory").classList.toggle("yr-open");O&&y(),R.setAttribute("aria-expanded",O),R.innerHTML=`${O?"收起":"展开"} ${a("down",16)}`}"step"in B&&(n.page+=Number(B.step),T()),B.scope&&(n.scope=B.scope,n.page=1,T()),("clear"in B||"affiliation"in B||"pickClub"in B)&&(("clear"in B||"affiliation"in B)&&(n.scope="all",n.query=v("[name=memberSearch]").value=""),_(B.affiliation||B.pickClub||""))});function _(q){n.club!==q&&(n.portraitPerson="",n.portraitFilters={}),n.club=q,n.page=1,n.clubQuery&&(n.clubQuery=v("[name=clubSearch]").value="",w());let E=new URL(location.href);q?E.searchParams.set("club",q):E.searchParams.delete("club"),history.replaceState(history.state,"",E),S(),v(".yr-directory").classList.contains("yr-open")&&v(".yr-expand").click()}v("[name=rosterClub]").onchange=q=>_(q.target.value),d||(v("[name=portraitPerson]").onchange=q=>H(q.target.value)),d||(v(".yr-portrait-content").onchange=q=>{q.target.matches("[data-portrait-tag]")&&C("tag",q.target.value)}),v("[name=clubSearch]").oninput=q=>{n.clubQuery=q.target.value,w()},v("[data-cert-search]").oninput=q=>{n.certQuery=q.target.value,Z()},d||(v("[name=memberSearch]").oninput=q=>{n.query=q.target.value,n.page=1,T()}),w(),S()}var Jl=W(()=>{zl()});function ls(e,t){if(!Object.hasOwn(Yl,t)){let i=[...t].reduce((o,l)=>(31*o+l.codePointAt(0))%360,0);return`<svg class="cc-avatar" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="hsl(${i} 78% 93%)"/>
      <text x="24" y="24" text-anchor="middle" dominant-baseline="central" fill="hsl(${i} 60% 32%)" font-size="21" font-weight="700">${Ee(e,t,!0)}</text>
    </svg>`}let[n,a,s]=Yl[t];return`<svg class="cc-avatar" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="24" fill="${n}"/>
    ${t==="M002"||t==="M004"?`<path fill="${s}" d="M10 34V21C10-1 38 0 38 21V34Z"/>`:""}
    <path d="M5 48Q6 33 24 33T43 48" fill="${a}"/><path fill="#ffc190" d="M20 29h8v7q-4 5-8 0Z"/>
    <path fill="#ffcd9e" d="M13 19Q10 20 11 23T14 26C17 37 31 37 34 26Q37 26 37 23T35 19Q34 7 24 7T13 19"/>
    <path d="M12 23C7 9 20 3 27 7Q40 6 36 23L31 15Q25 20 20 17L22 14Q18 18 14 18Z" fill="${s}"/>
    <path d="M20 22v1m8-1v1m-6 5q2 2 4 0" fill="none" stroke="#4b2a27" stroke-width="1.6" stroke-linecap="round"/>
    ${t==="M003"||t==="M004"?'<path d="M15 21h7v4h-7zM26 21h7v4h-7zm-4 1h4" stroke="#4b2a27" fill="none"/>':""}
  </svg>`}function Xl(e,t){return e.data.managedClubId||e.data.memberships?.find(n=>n.person_id===t)?.club_id||e.data.clubs[0]?.id||""}function Hi(e){let t=e.personId??e.role;if(!Ti.has(t)){let n=Xl(e,t);Ti.set(t,{filter:"",scope:"all",club:n,text:"",image:"",reply:0,comments:new Map,busy:!1})}return Ti.get(t)}function Ei(e,t){let{esc:n}=e;return t.hasImage?`<button class="cc-photo" data-photo="${t.id}" aria-label="查看动态大图">正在载入图片…</button>`:t.sample?`<div class="cc-art" role="img" aria-label="${n(ln(e,t.clubId))}示意图">${Dt({},ln(e,t.clubId))}</div>`:""}function mm(e,t,n){let{esc:a,personId:s=e.role}=e,i=t.likedBy.includes(s),o=t.id===n.reply,l=ln(e,t.clubId);return`<article class="cc-post" data-post="${t.id}">
    <header>${ls(e,t.author)}
      <div><strong>${Ee(e,t.author)}</strong><small>${a(t.at.slice(5,16))}${t.sample?" · 示例":""}</small></div>
      <button type="button" data-tag="${a(t.clubId)}"># ${a(l)}</button>
    </header>
    ${t.text?`<p>${a(t.text)}</p>`:""}${Ei(e,t)}
    <div class="cc-actions">
      <button type="button" data-like="${t.id}" aria-pressed="${i}">${mt("heart")}${i?"已赞":"点赞"}${t.likedBy.length?" "+t.likedBy.length:""}</button>
      <button type="button" data-reply="${t.id}" aria-expanded="${o}">${mt("comment")}评论${t.comments.length?" "+t.comments.length:""}</button>
    </div>
    ${t.likedBy.length||t.comments.length?`<div class="cc-thread">
      ${t.likedBy.length?`<div class="cc-likes">${mt("heart")} ${t.likedBy.map(r=>Ee(e,r)).join("、")}</div>`:""}
      ${t.comments.map(r=>`<div><strong>${Ee(e,r.author)}</strong>　${a(r.text)}</div>`).join("")}
    </div>`:""}
    <div class="cc-reply" ${o?"":"hidden"}>
      <input type="text" aria-label="评论内容" data-comment="${t.id}" maxlength="200" value="${a(n.comments.get(t.id)||"")}" placeholder="写下评论…" autocomplete="off">
      <button type="button" data-send="${t.id}">发送</button>
    </div>
  </article>`}function fm(e){let t=e.personId??e.role,n=e.data.leisure.posts.filter(l=>l.author===t),a=n.reduce((l,r)=>l+(r.views||0),0),s=n.reduce((l,r)=>l+r.likedBy.length,0),i=n.filter(l=>l.sample).length,o=(l,r,c,d,f)=>`<div data-metric="${l}">
    <dt><span>${mt(f)}</span>${r}</dt>
    <dd><b>${c.toLocaleString("zh-CN")}</b>${d}</dd>
  </div>`;return`<section class="cc-stats" aria-label="我的文体圈">
    <header><h3>我的文体圈</h3>${i?`<small>含 ${i} 条示例</small>`:""}</header>
    <dl>
      ${o("posts","累计发布",n.length,"条","camera")}
      ${o("views","浏览量",a,"次","eye")}
      ${o("likes","获得点赞",s,"个","heart")}
    </dl>
  </section>`}function Pi(e){let{data:t,personId:n=e.role}=e,a=Hi(e),s=t.leisure.posts.filter(i=>(!a.filter||i.clubId===a.filter)&&(a.scope==="all"||i.author===n));return`<section class="cc-page" aria-label="文体圈">
    <aside>
      <div class="cc-filter-card">
      <div class="cc-title"><h2>文体圈</h2>
        <button type="button" data-compose>${mt("camera")}${a.text||a.image?"继续编辑":"发动态"}</button>
      </div>
      <div class="cc-controls">
        <button type="button" data-scope="all" aria-pressed="${a.scope==="all"}">全部动态</button>
        <button type="button" data-scope="mine" aria-pressed="${a.scope==="mine"}">我的动态</button>
        <select data-filter aria-label="筛选俱乐部"><option value="">全部俱乐部</option>${rs(e,a.filter)}</select>
      </div>
      <div class="cc-scope" role="status">
        <span>${a.filter?"已按俱乐部筛选":"所有俱乐部成员可见"} · ${s.length} 条</span>
        ${a.filter?'<button type="button" data-clear-filter>清除筛选</button>':""}
      </div>
      </div>
      ${fm(e)}
    </aside>
    <div class="cc-feed">${s.map(i=>mm(e,i,a)).join("")||`<div class="cc-empty">${mt("photo")}${a.filter?"这个俱乐部还没有符合条件的动态":"还没有动态，分享你的第一张照片吧"}</div>`}</div>
  </section>`}function bm(e){let t=Hi(e),n=e.personId??e.role;!t.text&&!t.image&&(t.club=t.filter||Xl(e,n));let a=document.createElement("dialog");a.className="cc-editor",a.setAttribute("aria-label","发布文体圈动态"),a.innerHTML=`<header><h2>发动态</h2><button type="button" data-close aria-label="关闭并保留草稿">${mt("close")}</button></header>
    <div class="cc-author">${ls(e,n)}<strong>${Ee(e,n)}</strong>
      <select aria-label="俱乐部标签" data-club>${rs(e,t.club)}</select></div>
    <small class="cc-audience">所有俱乐部成员都能看到这条动态。标签仅用于分类。</small>
    <textarea autofocus aria-label="动态内容" maxlength="500" rows="4" placeholder="分享训练趣事、活动照片，或约伙伴一起练习…">${e.esc(t.text)}</textarea>
    <div class="cc-attach">
      <input type="file" hidden data-file accept="image/jpeg,image/png,image/webp">
      <button type="button" data-pick>${mt("photo")}<span>添加图片</span></button>
      <small data-count></small>
    </div>
    <figure hidden><img alt="待发布的动态图片"><button type="button" data-remove aria-label="移除图片">${mt("close")}</button></figure>
    <p role="status"></p>
    <footer><small>演示内容仅保存在本机</small><button type="button" data-publish>发布</button></footer>`,document.body.append(a);let s=d=>a.querySelector(d),i=s("[role=status]"),o=s("[data-file]"),l=!1;function r(){s("[data-count]").textContent=t.text.length+" / 500",s("[data-publish]").disabled=l||!t.text.trim()&&!t.image,s("[data-pick]").disabled=l,s("[data-remove]").disabled=l,s("[data-close]").disabled=l,s("[data-club]").disabled=l,s("textarea").readOnly=l}function c(){s("figure").hidden=!t.image,t.image?s("img").src=t.image:s("img").removeAttribute("src"),s("[data-pick] span").textContent=t.image?"更换图片":"添加图片",r()}s("textarea").oninput=d=>{t.text=d.target.value,r()},s("[data-club]").onchange=d=>t.club=d.target.value,s("[data-close]").onclick=()=>a.close(),s("[data-pick]").onclick=()=>o.click(),s("[data-remove]").onclick=()=>{t.image="",i.textContent="",c()},o.onchange=async()=>{if(!(!o.files[0]||l)){l=!0,r(),i.textContent="正在处理图片…";try{t.image=await Ha(o.files[0]),i.textContent=""}catch(d){i.textContent=d.message}finally{l=!1,o.value="",c()}}},s("[data-publish]").onclick=async()=>{if(!l){l=!0,r(),i.textContent="正在发布…";try{await e.act("leisure.post",{text:t.text,image:t.image,clubId:t.club})}catch(d){l=!1,r(),i.textContent=d.message;return}t.text=t.image="",t.reply=0,t.filter&&(t.filter=t.club),a.close();try{await e.refresh(),window.scrollTo(0,0),e.toast("动态已发布")}catch{e.toast("已发布，页面更新失败，请刷新查看")}}},a.oncancel=d=>{l&&d.preventDefault()},a.onclose=()=>{a.remove();let d=document.querySelector(".cc-page [data-compose]");d&&(d.innerHTML=mt("camera")+(t.text||t.image?"继续编辑":"发动态"))},c(),a.showModal()}function hm(e){let t=document.createElement("dialog");t.className="cc-zoom",t.setAttribute("aria-label","动态大图"),t.innerHTML=`<button aria-label="关闭大图">${mt("close")}</button><img alt="文体圈配图">`,t.querySelector("img").src=e,t.onclick=()=>t.close(),t.onclose=()=>t.remove(),document.body.append(t),t.showModal()}async function Kl(e,t){let n=Number(t.dataset.photo);try{let a=Ut.get(n);a||(a=e.act("leisure.image",{id:n}),Ut.set(n,a),Ut.size>12&&Ut.delete(Ut.keys().next().value));let{image:s}=await a;if(!t.isConnected)return;let i=new Image;i.alt="文体圈配图",i.src=s,t.replaceChildren(i)}catch{Ut.delete(n),t.textContent="图片未载入，点击重试"}}function Ni(e,t){let n=new Set(t.data.leisure.posts.filter(a=>a.hasImage).map(a=>a.id));for(let a of Ut.keys())n.has(a)||Ut.delete(a);Li?.disconnect(),Li=new IntersectionObserver((a,s)=>{for(let i of a)i.isIntersecting&&(s.unobserve(i.target),Kl(t,i.target))},{rootMargin:"200px"});for(let a of e.querySelectorAll("[data-photo]"))Li.observe(a)}function Di(e,t){let n=t.querySelector("img");return n?hm(n.src):Kl(e,t)}function Bi(){Ai?.(),Ai=void 0}function _i(e,t){Bi();let n=e.querySelector(".cc-page");if(!n)return;let a=Hi(t);Ni(n,t),Ai=Aa(n,t);function s(){n.outerHTML=Pi(t),_i(e,t),window.scrollTo(0,0)}n.querySelector("[data-filter]").onchange=i=>{a.filter=i.target.value,s()},n.oninput=i=>{i.target.dataset.comment&&a.comments.set(Number(i.target.dataset.comment),i.target.value)},n.onkeydown=i=>{i.key==="Enter"&&!i.isComposing&&i.target.dataset.comment&&(i.preventDefault(),i.target.nextElementSibling.click())},n.onclick=async i=>{let o=i.target.closest("button");if(!o||a.busy)return;let l=o.dataset;if("compose"in l)return bm(t);if(l.scope)return a.scope=l.scope,a.filter="",s();if("clearFilter"in l)return a.filter="",s();if(l.tag)return a.scope="all",a.filter=l.tag,s();if(l.photo)return Di(t,o);if(l.reply){a.reply=a.reply===Number(l.reply)?0:Number(l.reply);for(let d of n.querySelectorAll("[data-reply]")){let f=Number(d.dataset.reply)===a.reply;d.setAttribute("aria-expanded",String(f));let u=d.closest("article").querySelector(".cc-reply");u.hidden=!f,f&&(u.querySelector("input").focus({preventScroll:!0}),u.scrollIntoView({block:"nearest"}))}return}if(!l.like&&!l.send)return;let r=Number(l.like||l.send),c=o.closest("article").querySelector("[data-comment]");if(l.send&&!c.value.trim())return c.focus(),t.toast("先写下你的评论");a.busy=!0,o.disabled=!0,l.send&&(c.readOnly=!0);try{l.like?await t.act("leisure.like",{id:r,liked:o.getAttribute("aria-pressed")!=="true"}):(await t.act("leisure.comment",{id:r,text:c.value}),a.comments.delete(r),a.reply=0,c.value="");try{await t.refresh()}catch{t.toast("已保存，页面更新失败，请刷新查看")}}catch(d){t.toast(d.message)}finally{a.busy=!1,o.disabled=!1,c.readOnly=!1}}}var pm,mt,ln,rs,Yl,Ti,Ut,Li,Ai,Ri=W(()=>{Rn();Bs();Xt();pm={eye:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",camera:"M3 8a2 2 0 0 1 2-2h3l2-3h4l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",heart:"M12 21 3.7 12.4A5.7 5.7 0 0 1 12 4.7a5.7 5.7 0 0 1 8.3 7.7Z",comment:"M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M8 11h.1 M12 11h.1 M16 11h.1",photo:"M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4 M15 8h.1",close:"m6 6 12 12M18 6 6 18"},mt=e=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pm[e]}"/></svg>`,ln=(e,t)=>e.data.clubs.find(n=>n.id===t)?.name||t,rs=(e,t)=>e.data.clubs.map(n=>`<option value="${e.esc(n.id)}" ${t===n.id?"selected":""}>${e.esc(n.name)}</option>`).join(""),Yl={M001:["#ffe3be","#fb6740","#433549"],M002:["#e5ddff","#7663dc","#30284c"],M003:["#dff2ea","#249879","#4e392e"],M004:["#dfeeff","#4481df","#253657"]};Ti=new Map;Ut=new Map});function gm(e,t,n){let a=new Map,s=0,i=0;for(let l of t){let r=l.clubId;a.has(r)||a.set(r,{id:r,count:0,likes:0,comments:0});let c=a.get(r);c.count++,c.likes+=l.likedBy.length,c.comments+=l.comments.length,s+=l.likedBy.length,i+=l.comments.length}let o=[...a.values()].sort((l,r)=>r.count-l.count||l.id.localeCompare(r.id));return`<table aria-label="按发布时的俱乐部标签汇总">
    <thead><tr><th scope="col">${n?'<button type="button" data-circle-club="">‹ 全部俱乐部</button>':"俱乐部标签"}</th>
      <th scope="col">发布篇数</th><th scope="col">点赞数</th><th scope="col">评论数</th></tr></thead>
    <tbody>${o.map(l=>`<tr>
      <th scope="row">${n?e.esc(ln(e,l.id)):`<button type="button" data-circle-club="${e.esc(l.id)}">${e.esc(ln(e,l.id))} ›</button>`}</th>
      <td>${l.count}</td><td>${l.likes}</td><td>${l.comments}</td>
    </tr>`).join("")}</tbody>
    ${o.length===1?"":`<tfoot><tr><th scope="row">合计</th>
      <td>${t.length}</td><td>${s}</td><td>${i}</td></tr></tfoot>`}
  </table>`}function ec(e,t,n,{icon:a,back:s}){if(t.role!=="M004")return;let{esc:i,data:o}=t,l=new Map(o.leisure.posts.map(M=>[M.id,M])),r=M=>e.querySelector(M);e.className="yd-admin ca-board",e.innerHTML=`<header class="ca-header">
    <button class="yd-return" data-circle-back>${a("back",18)}返回年度看板</button>
    <h1>文体圈管理</h1>
    <button class="yd-secondary" data-circle-refresh aria-label="刷新动态">${a("refresh",17)}<span>刷新</span></button>
  </header>
  <main>
    <section class="ca-tools" aria-label="动态筛选">
      <h2>已发布动态 <span class="yr-badge" role="status"></span></h2>
      <select aria-label="筛选俱乐部"><option value="">全部俱乐部</option>${rs(t,n.club)}</select>
      <label class="yr-search">${a("search",17)}
        <input type="search" aria-label="搜索发布人或动态内容" placeholder="搜索发布人或动态内容" value="${i(n.query)}" autocomplete="off">
      </label>
    </section>
    <div class="ca-summary"></div>
    <div class="ca-list"></div>
  </main>
  <dialog class="ca-confirm" aria-labelledby="ca-title" aria-describedby="ca-warning">
    <h2 id="ca-title">删除这条动态？</h2>
    <div class="ca-preview"></div>
    <p id="ca-warning">配图、点赞和评论将一并删除，删除后无法撤销。</p>
    <p role="alert"></p>
    <footer><button class="yd-secondary" data-cancel autofocus>取消</button>
      <button class="yd-negative" data-confirm-delete>确认删除</button></footer>
  </dialog>`;let c=r("select"),d=r("input"),f=r(".ca-list"),u=r("dialog"),m=r(".ca-summary"),b=r("[data-confirm-delete]"),g=r("[data-cancel]"),p=r("[data-circle-refresh]"),h=M=>`<div class="ca-meta">${ls(t,M.author)}<div>
    <strong>${Ee(t,M.author)}</strong><span>${i(ln(t,M.clubId))}</span>
    <small>${i(M.at)}${M.sample?" · 示例":""}</small></div></div>`;function v(M){return`<article data-post="${M.id}">
      <div class="ca-body">${h(M)}
        ${M.text?`<p>${i(M.text)}</p>`:""}
        <small>${M.likedBy.length} 次点赞　${M.comments.length} 条评论</small>
      </div>
      ${Ei(t,M)}
      <button class="yd-negative" data-delete-post="${M.id}">${a("trash",16)}删除动态</button>
    </article>`}function $(){n.query=d.value,n.club=c.value;let M=d.value.trim().toLowerCase(),w=[...l.values()].filter(x=>(!c.value||x.clubId===c.value)&&(!M||`${Ee(t,x.author)} ${x.author} ${x.text}`.toLowerCase().includes(M)));r("[role=status]").textContent=w.length+" 条",m.innerHTML=gm(t,w,c.value),f.innerHTML=w.map(v).join("")||`<div class="ca-empty">${a("camera",32)}${l.size?"没有符合条件的动态":"文体圈暂无动态"}</div>`,Ni(f,t)}m.onclick=M=>{let w=M.target.closest("[data-circle-club]");w&&(c.value=w.dataset.circleClub,$(),c.focus())};let k;f.onclick=M=>{let w=M.target.closest("button");if(!w)return;if(w.dataset.photo)return Di(t,w);let x=l.get(Number(w.dataset.deletePost));x&&(k=x.id,r(".ca-preview").innerHTML=`${h(x)}<p>${i(x.text||"图片动态")}</p>`,r("[role=alert]").textContent="",u.showModal())},g.onclick=()=>u.close(),u.oncancel=M=>{b.disabled&&M.preventDefault()},b.onclick=async()=>{if(b.disabled||!u.open)return;let M=k;b.disabled=g.disabled=!0;let w="动态已删除";try{await t.act("leisure.deletePost",{id:M,confirm:!0})}catch(x){if(x.status!==404){r("[role=alert]").textContent=x.message;return}w="这条动态已被删除"}finally{b.disabled=g.disabled=!1}u.close(),l.delete(M),$();try{await t.refresh(),t.toast(w)}catch{t.toast(w+"，请稍后刷新列表")}},r("[data-circle-back]").onclick=s,p.onclick=async()=>{p.disabled=!0;try{await t.refresh(),t.toast("动态已刷新")}catch(M){t.toast(M.message)}finally{p.disabled=!1}},d.oninput=c.onchange=$,$()}var tc=W(()=>{Ri();Xt()});function vm(e){let t=new TextEncoder,n=[],a=[],s=0;for(let[c,d]of Object.entries(e)){let f=t.encode(c),u=t.encode(d),m=-1;for(let v of u){m^=v;for(let $=0;$<8;$++)m=m>>>1^(m&1?3988292384:0)}let b=new Uint8Array(30+f.length),g=new Uint8Array(46+f.length),p=new DataView(b.buffer),h=new DataView(g.buffer);p.setUint32(0,67324752,!0),p.setUint16(4,20,!0),p.setUint16(12,33,!0),p.setUint32(14,~m,!0),p.setUint32(18,u.length,!0),p.setUint32(22,u.length,!0),p.setUint16(26,f.length,!0),b.set(f,30),h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),g.set(b.subarray(4,30),6),h.setUint32(42,s,!0),g.set(f,46),n.push(b,u),a.push(g),s+=b.length+u.length}let i=a.reduce((c,d)=>c+d.length,0),o=new Uint8Array(s+i+22),l=new DataView(o.buffer,s+i),r=0;for(let c of[...n,...a])o.set(c,r),r+=c.length;return l.setUint32(0,101010256,!0),l.setUint16(8,a.length,!0),l.setUint16(10,a.length,!0),l.setUint32(12,i,!0),l.setUint32(16,s,!0),o}function nc(e){let t="";for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t;return t}function ds(e,{sheetName:t="活动台账",totalRow:n=!1}={}){let[a]=e,s=a.map(()=>12),i=a.map(c=>c==="执行率"?[3,6]:/金额|费用|预算|实付|（元）/.test(c)?[2,5]:[0,4]),o=e.map((c,d)=>{let f=n&&d===e.length-1,u=c.map((m,b)=>{if(m==null)return"";let g=nc(b+1)+(d+1),p=String(m),h=p.replace(/[^\x00-\x7f]/gu,"XX").length+(d?2:6);if(s[b]=Math.max(s[b],Math.min(52,h)),Number.isFinite(m)){let v=i[b][f?1:0];return`<c r="${g}" s="${v}"><v>${m}</v></c>`}return`<c r="${g}" s="${f?4:d?0:1}" t="inlineStr"><is><t xml:space="preserve">${ac(p)}</t></is></c>`}).join("");return`<row r="${d+1}"${d?"":' ht="24" customHeight="1"'}>${u}</row>`}).join(""),l=s.map((c,d)=>`<col min="${d+1}" max="${d+1}" width="${c}" customWidth="1"/>`).join(""),r="A1:"+nc(a.length);return vm({"[Content_Types].xml":`<Types xmlns="${da}/package/2006/content-types">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/xl/workbook.xml" ContentType="${Oi}sheet.main+xml"/>
      <Override PartName="/xl/styles.xml" ContentType="${Oi}styles+xml"/>
      <Override PartName="/xl/worksheets/sheet1.xml" ContentType="${Oi}worksheet+xml"/>
    </Types>`,"_rels/.rels":`<Relationships xmlns="${da}/package/2006/relationships">
      <Relationship Id="rId1" Type="${cs}/officeDocument" Target="xl/workbook.xml"/>
    </Relationships>`,"xl/workbook.xml":`<workbook xmlns="${Vi}" xmlns:r="${cs}">
      <sheets><sheet name="${ac(t).replaceAll('"',"&quot;")}" sheetId="1" r:id="rId1"/></sheets>
    </workbook>`,"xl/_rels/workbook.xml.rels":`<Relationships xmlns="${da}/package/2006/relationships">
      <Relationship Id="rId1" Type="${cs}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${cs}/styles" Target="styles.xml"/>
    </Relationships>`,"xl/styles.xml":$m,"xl/worksheets/sheet1.xml":`<worksheet xmlns="${Vi}">
      <dimension ref="${r}${e.length}"/>
      <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
      <cols>${l}</cols><sheetData>${o}</sheetData><autoFilter ref="${r}${e.length-(n?1:0)}"/>
    </worksheet>`})}var da,Vi,cs,Oi,$m,ac,Qi=W(()=>{da="http://schemas.openxmlformats.org",Vi=da+"/spreadsheetml/2006/main",cs=da+"/officeDocument/2006/relationships",Oi="application/vnd.openxmlformats-officedocument.spreadsheetml.",$m=`<styleSheet xmlns="${Vi}">
  <fonts count="3"><font><sz val="11"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/></font>
    <font><b/><sz val="11"/><color rgb="FF933509"/></font></fonts>
  <fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFC64614"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFEFE6"/></patternFill></fill></fills>
  <borders count="1"><border/></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="7">
    <xf xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf xfId="0" fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf xfId="0" numFmtId="4" applyNumberFormat="1"/>
    <xf xfId="0" numFmtId="10" applyNumberFormat="1"/>
    ${[0,4,10].map(e=>`<xf xfId="0" fontId="2" fillId="3" numFmtId="${e}" applyFont="1" applyFill="1" applyNumberFormat="1"/>`).join("")}
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;ac=e=>e.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,"").replace(/_x([0-9a-f]{4})_/gi,"_x005F_x$1_").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")});function wm({clubs:e,stats:t}){let n=s=>s==null?null:s/100,a=s=>[n(s.limit),n(s.reserved),n(s.spent),n(s.available),us(s)==null?null:s.spent/s.limit];return[["俱乐部编号","俱乐部名称","年度额度（元）","当前预占（元）","已结算金额（元）","可用余额（元）","执行率"],...e.map(s=>[s.id,s.name,...a(s)]),["合计",e.length+" 家俱乐部",...a(t)]]}function oc(e){if(e.official)return;let t=ds(wm(e),{sheetName:"年度预算",totalRow:!0}),n=URL.createObjectURL(new Blob([t],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),a=document.createElement("a");a.href=n,a.download="2026年俱乐部年度预算-含演示数据.xlsx",document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}function km({esc:e,money:t},n){let a=n.status==="已结算",s=n.status==="已驳回",i=a?"已结算金额 ¥"+t(n.actual):s?"已释放预占":"预占 ¥"+t(n.budget);return`<button type="button" class="yd-order yb-ticket" data-open="event" data-id="${e(n.id)}">
    <span><b>${e(n.name)}</b>
      <span class="yd-tag ${a?"yd-ok":s?"yd-muted":"yd-hot"}">${e(n.status)}</span>
    </span>
    <small>${e(n.id)}　${e(n.date)}</small>
    <span><span>申请 ¥${t(n.budget)}　${i}</span><strong>查看原单 ${An("next",15)}</strong></span>
  </button>`}function Mm({club:e,clubs:t,events:n,ctx:a}){let{esc:s,money:i}=a,o=t.map(r=>`<option value="${s(r.id)}" ${e.id===r.id?"selected":""}>${s(r.id)}　${s(r.name)}</option>`),l=n.filter(r=>r.clubId===e.id);return`<section class="yb-sheet yb-detail" aria-label="单个俱乐部预算">
    <label class="yb-toolbar">
      <b>俱乐部明细</b>
      <select data-wallet-club aria-label="选择预算俱乐部">${o.join("")}</select>
    </label>
    <div class="yb-account">
      <div><span>可用余额（元）</span><span>执行率 ${sc(e)}</span></div>
      <strong>${i(e.available)}</strong>
      ${ic(e)}
      <dl>${[["年度额度",e.limit],["当前预占",e.reserved],["已结算金额",e.spent]].map(([r,c])=>`<div><dt>${r}</dt><dd>${i(c)}</dd></div>`).join("")}</dl>
    </div>
    <header><h3>关联活动单</h3><small>${l.length} 单</small></header>
    ${l.length?l.map(r=>km(a,r)).join(""):`<p class="yb-blank">${An("spent",28)}${s(e.name)}暂无申请单</p>`}
  </section>`}function xm({ctx:{esc:e,money:t},club:n,clubs:a}){return`<section class="yb-sheet yb-overview" aria-label="全部俱乐部预算表">
    <header class="yb-toolbar">
      <h3>全部俱乐部 <small>${a.length} 家 · 金额单位（元）</small></h3>
      <label class="yd-search">${An("search",18)}
        <input type="search" aria-label="搜索俱乐部名称或编号" placeholder="搜索俱乐部名称或编号" autocomplete="off" maxlength="100">
      </label>
    </header>
    <table>
      <thead><tr>${["俱乐部","年度额度","当前预占","已结算金额","可用余额","执行率"].map(s=>`<th scope="col">${s}</th>`).join("")}</tr></thead>
      <tbody>${a.map(s=>`<tr ${n.id===s.id?'class="yb-selected"':""}>
        <td><button type="button" data-focus="${e(s.id)}" aria-pressed="${n.id===s.id}">
          <small>${e(s.id)}</small><b>${e(s.name)}</b>
        </button></td>
        <td data-label="年度额度">${t(s.limit)}</td>
        <td data-label="当前预占">${t(s.reserved)}</td>
        <td data-label="已结算金额">${t(s.spent)}</td>
        <td data-label="可用余额"><b>${t(s.available)}</b></td>
        <td data-label="执行率"><span class="yb-rate">${ic(s)}${sc(s)}</span></td>
      </tr>`).join("")}</tbody>
    </table>
    <p class="yd-no-match" hidden>没有匹配的俱乐部，请修改名称或编号。</p>
  </section>`}function rc(e,t){if(e.official)return`<section class="yb-sheet yb-official">${An("total",36)}
    <h3>台账未填年度额度及结算金额</h3><p>切换到「含演示数据」可查看演示预算。</p></section>`;let{stats:n,ctx:{money:a}}=e,s=[["total","年度额度",n.limit],["reserved","当前预占",n.reserved],["spent","已结算金额",n.spent],["available","可用余额",n.available]];return`<div class="yb-budget">
    <section aria-label="全部俱乐部预算汇总">
      <header class="yb-heading"><h2>年度预算总览</h2><span class="yd-tag yd-demo">演示数据</span>
        <small><span>可用余额 = 年度额度 − 当前预占 − 已结算金额</span><span>执行率 = 已结算金额 ÷ 年度额度</span></small>
        <button type="button" class="yd-primary" data-export-budget title="导出全部 ${e.clubs.length} 家俱乐部预算及实际花销">${An("download",17)}导出 Excel</button>
      </header>
      <dl class="yb-metrics">${s.map(([i,o,l])=>`<div class="yb-${i}">
        <dt>${An(i)}${o}（元）</dt><dd>${a(l)}</dd>
      </div>`).join("")}</dl>
    </section>
    <div class="yb-split">${xm(e)}${Mm(e)}</div>
  </div>`}var ym,An,us,sc,ic,lc=W(()=>{Qi();ym={total:"M4 5a2 2 0 0 1 2-2h12v5M4 5v14a2 2 0 0 0 2 2h15V8H6a2 2 0 0 1-2-3M21 12h-6v5h6",reserved:"M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5ZM12 14v3",spent:"M5 3h14v18l-4-2-3 2-3-2-4 2ZM9 8h6M9 12h3",available:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 8l3 4 3-4M9 12h6M9 15h6M12 12v5",next:"M5 12h14m-5-5 5 5-5 5",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6"},An=(e,t=20)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${ym[e]}"/></svg>`,us=e=>e.limit>0&&e.spent!=null?100*e.spent/e.limit:null,sc=e=>us(e)==null?"未填":us(e).toFixed(2)+"%",ic=e=>`<span class="yb-track" aria-hidden="true"><i style="width:${Math.min(us(e),100)}%"></i></span>`});function pc(e,t){let n=e.data.trainingHub.sessions.find(a=>a.id===Number(t));if(n?.coachProof)return Cn(e,{kind:"training",id:n.id,title:n.title})}function mc(e,t){return`<select data-fee-month aria-label="课时费月份"><option value="">全部月份</option>${[...new Set(e.statements.map(a=>a.period))].sort().reverse().map(a=>`<option value="${a}" ${a===t?"selected":""}>${a}</option>`).join("")}</select>`}function fc(e,{club:t,period:n},{table:a,nothing:s}){let{esc:i,money:o,data:{trainingHub:l}}=e.ctx,r=new Map(l.sessions.map(m=>[m.id,m])),c=m=>m==null?"未填":"¥"+o(m);function d(m){let b=m.eventId&&e.events.find(p=>p.id===m.eventId&&p.clubId===m.clubId);if(!b)return i(m.eventName||"未关联活动");let g=b.status==="待结算";return`${i(b.name)}<br><button class="yd-textbtn" data-open="${g?"settle":"event"}" data-id="${i(b.id)}">${g?"办理结算":i(b.status)+" · 查看活动"} ›</button>`}function f(m,b){if(m.confirmedAt)return"核对时间　"+i(m.confirmedAt);if(b.length!==m.lines.length)return"该教练本月还在其他俱乐部授课。请选择全部俱乐部后核对整月课时。";let g=l.sessions.filter(p=>p.coachId===m.person&&p.date.startsWith(m.period)&&!p.completed);return g.length?`当月还有 ${g.length} 场未结课，请先核对 ${i(g[0].date)} ${i(g[0].title)}。`:m.amount==null?"缺少签到时费率，暂不能确认。":`<button class="yd-secondary" data-confirm-hours="${i(m.person)}" data-period="${m.period}">确认本月课时</button>`}return'<p class="yd-muted-box">课时费按已结课场次的签到课时和当时费率计算。确认课时会锁定该教练当月排期。实付金额随关联活动结算，只扣一次预算。</p>'+(l.statements.map(m=>{if(n&&m.period!==n)return"";let b=m.lines.filter(h=>!t||h.clubId===t);if(!b.length)return"";let g=b.reduce((h,v)=>h+v.hours,0),p=b.map(h=>{let v=r.get(h.sessionId),$=h.byRole==="M004"?"管理员补录":h.byRole==="M002"?"负责人代签":"教练签到";return[i(h.title)+`<small>${h.date}　${i(v?.slot||"")}</small>`,i(e.clubs.find(k=>k.id===h.clubId)?.name||h.clubId),d(h),$+"<br>"+uc(v),h.hours,c(h.rate),`<b>${c(h.fee)}</b>`]});return`<section class="ys-bill">
      <div class="ys-tools"><h3>${i(dc(l,m.person))}　${m.period} <span class="yd-tag ${m.confirmedAt?"yd-ok":"yd-hot"}">${m.confirmedAt?"已核对":"待核对"}</span></h3>
        <div>${b.length} 场 · ${g} 课时　<strong>${c(cc(b))}</strong></div></div>
      ${a(["训练场次","俱乐部","关联活动","签到与凭证","课时","费率（元/课时）","课时费（元）"],p)}
      <footer>${f(m,b)}</footer>
    </section>`}).join("")||s("当前范围暂无已结课的教练签到。"))}function bc(e,t){let{esc:n,money:a,data:s}=e,i=s?.trainingHub;if(!i||!t.id)return"";let o=h=>h.eventId===t.id&&h.clubId===t.clubId,l=i.sessions.filter(o),r=i.statements.flatMap(h=>h.lines.filter(o).map(v=>({...v,person:h.person}))),c=t.lines.filter(Sm);if(!r.length&&!c.length)return"";if(!r.length)return'<p class="yd-muted-box">本活动暂无已结课的教练签到，请按批复科目核实课时费。</p>';let d=cc(r),f=r.map(h=>{let v=l.find(k=>k.id===h.sessionId),$=h.fee==null?"费率未填":`¥${a(h.rate)} = ¥${a(h.fee)}`;return`<li>${h.date} · ${n(h.title)} · ${n(dc(i,h.person))}　${h.hours} 课时 × ${$}　${uc(v)}</li>`}).join(""),u=l.some(h=>h.teachingUnit||h.coachId&&(!h.completed||!h.teacher)),m=c[0]?.quote,b=!m?.guidance||m.coachId&&r.every(h=>h.person===m.coachId),p=c.length===1&&!c[0].covered&&d!=null&&!u&&b?`<button type="button" class="yd-secondary" data-fill-fee="${t.lines.indexOf(c[0])}" data-cents="${d}">填入「${n(c[0].category)}」实付金额</button>`:`<small>${u?"另有单位授课或未完成签到、结课的场次。":""}请按批复科目逐项核实实付金额。</small>`;return`<div class="ys-fees"><div class="ys-tools"><b>本活动课时费 · ${r.length} 场　${d==null?"待核实":"¥"+a(d)}</b>${p}</div>
    <details><summary>核对签到明细</summary><ul>${f}</ul></details></div>`}var Sm,cc,dc,uc,Fi=W(()=>{es();Sm=e=>/^(?:(?:教练|教师|老师|培训)?(?:课时费|授课费|讲课费|指导费)|教练费|教练指导)$/.test(e.category.replace(/\s/g,"")),cc=e=>e.some(t=>t.fee==null)?null:e.reduce((t,n)=>t+n.fee,0),dc=(e,t)=>e.coaches.find(n=>n.id===t)?.name||t,uc=e=>e?.coachProof?`<button type="button" class="yd-textbtn" data-fee-proof="${e.id}">查看打卡照片</button>`:"历史未上传"});function vc(e,t,n){let{filter:a,club:s="",message:i,period:o}=t,{segments:l,facts:r,nothing:c,icon:d}=n,{official:f,settlement:u,clubs:m,stats:b,ctx:{money:g,esc:p}}=e,h=m.find(A=>A.id===s)||b,v=A=>!s||zi(A).includes(s),$=u.filter(v),k=e.settled.filter(v),M=a==="1",w=`<div class="ys-tools">
    ${l([["0","待结算 "+$.length],["1","已结算 "+k.length],["fees","课时费结算"]],"filter",a)}
    <div class="ys-filters">
    ${a==="fees"&&!f?mc(e.ctx.data.trainingHub,o):""}
    <select data-settlement-club aria-label="结算俱乐部"><option value="">全部俱乐部</option>
      ${m.map(A=>`<option value="${p(A.id)}" ${s===A.id?"selected":""}>${p(A.name)}</option>`).join("")}
    </select></div>
  </div>`,x=w+(i?`<p class="ys-success" role="status">${p(i)}</p>`:"");if(f&&a==="fees")return w+c("仅台账模式下无法办理结算。请切换到「含演示数据」。");if(a==="fees")return x+fc(e,t,n);let y=[["年度额度",h.limit],["当前预占",h.reserved],["预算内已结算金额",h.spent],["可用余额",h.available]],I=f?'<p class="yd-muted-box">仅台账模式可查看明细。办理结算请切换到「含演示数据」。</p>':r(y.map(([A,H])=>[A,H==null?"未填":"¥"+g(H)])),S=M||f,N=(M?k:$).map(A=>`<button class="yd-order ys-entry" data-open="${S?"event":"settle"}" data-id="${p(A.id)}">
    <div><b>${p(A.name)}</b><span class="yd-tag ${M?"yd-ok":"yd-hot"}">${M?"已结算":"待结算"}</span></div>
    <p>${p(hc(e,A))} · ${p(gc(A))} · ${p(A.id)}</p>
    <div><span>${A.isSample?"体验场 · 零费用":A.status==="已归档"?A.budget==null?"预算未填":"原预算 ¥"+g(A.budget):"批复 ¥"+g(A.budget)}</span>
      ${M?`<span>已结算 ¥${g(A.actual)}</span>`:Wi(A)?"<span>无预算预占</span>":`<span>${A.lines.length} 项费用</span>`}
      <strong>${S?"查看明细":"办理结算"} ${d("right",16)}</strong></div>
  </button>`).join(""),T=M?"暂无已结算活动。":"暂无待结算活动。负责人结束签到或活动到达结束时间后自动列入。",j=k.filter(A=>A.status==="已归档"),L=M&&j.length?`<p class="yd-muted-box">已登记台账实付 ¥${g(j.reduce((A,H)=>A+H.actual,0))}，不扣减年度预算。联合活动按整场统计。</p>`:"";return x+I+L+(N||c(T))}function Ui(e){if(!/^\d{1,8}(?:\.\d{1,2})?$/.test(e.trim()))return null;let[t,n=""]=e.trim().split(".");return Number(t)*100+Number(n.padEnd(2,"0"))}function $c(e,t,{nothing:n}){let{esc:a,money:s}=e.ctx,i=e.settlement.find(f=>f.id===t.id);if(!i||e.official)return n("该活动当前无法结算，请返回列表刷新。");if(Wi(i)){let f=zi(i).length>1;return`<div class="yd-intro">${a(hc(e,i))} · ${a(gc(i))} · ${a(i.id)}<h2>${a(i.name)}</h2></div>
      <form class="ys-form ys-archive"><div>
        <h3>${i.isSample?"体验场结算":"登记活动实付"}</h3>
        <p class="yd-muted-box">${i.isSample?"体验场无预算支出，请确认零费用结算。":(i.budget==null?"原预算未填。":"原预算 ¥"+s(i.budget)+"。")+"本活动没有预占单，登记实付不扣减年度预算。"+(f?"联合活动只登记一次，请填写整场实付总额。":"")}</p>
        <label>实付总额（元）<input name="actual" inputmode="decimal" maxlength="11" required
          ${i.isSample?'readonly value="0"':'placeholder="请输入实付总额，无费用填 0"'}></label>
        <label>结算说明<textarea name="note" rows="3" maxlength="1000" placeholder="可填写费用构成及核对依据"></textarea></label>
        <div role="alert" class="yd-danger"></div>
        <button type="submit" class="yd-primary" data-do="settle">确认结算</button>
      </div></form>`}let o=e.clubs.find(f=>f.id===i.clubId),l=t.bill={id:i.id,attachments:[...i.attachments||[]],award:i.award||"",recap:i.recap||"",participants:i.participants??"",performers:i.performers??""},r=(f,u,m,b)=>`<label>${u}<input name="${f}" value="${a(m)}" ${b}></label>`,c=(f,u,m,b,g,p)=>`<label>${u}<textarea name="${f}" rows="${b}" maxlength="${g}" placeholder="${p}">${a(m)}</textarea></label>`,d=i.lines.map((f,u)=>{let m=f.covered?0:f.actual??(i.lines.length===1?i.actual:null),b=f.supplier||f.quote?.supplier;return`<div class="ys-line">
      <div><b>${a(f.category)}</b>${b?`<small>${a(b)}</small>`:""}</div>
      <span>${f.covered?"外部承担":"¥"+s(f.amount)}</span>
      <input data-actual="${u}" aria-label="${a(f.category)}实付金额（元）" inputmode="decimal" maxlength="11"
        value="${Zi(m)}" ${f.covered?"readonly":""} placeholder="请输入金额">
    </div>`}).join("");return`<div class="yd-intro">${a(i.clubName)} · ${a(i.date)} · ${a(i.id)}<h2>${a(i.name)}</h2></div>
    <div class="ys-form">
      <div>
        <div class="ys-tools"><h3>按科目录入实付金额</h3><button class="yd-secondary" data-fill-budget>按批复金额填入空项</button></div>
        <div class="ys-lines">
          <div class="ys-line"><span>费用科目</span><span>批复金额</span><span>实付金额（元）</span></div>
          ${d}
        </div>
        ${bc(e.ctx,i)}
        ${c("note","结算说明",i.note||"",2,1e3,"实付超过批复金额时，请填写超支原因")}
        ${ir(l,r,c)}
      </div>
      <section class="ys-total">
        <h3>${a(i.clubName)} · 结算预览</h3>
        <dl>
          <div><dt>当前可用余额</dt><dd>¥${s(o.available)}</dd></div>
          <div><dt>本单释放预占</dt><dd>¥${s(i.budget)}</dd></div>
          <div><dt>实付合计</dt><dd data-actual-total></dd></div>
          <div><dt>结算后可用余额</dt><dd data-available></dd></div>
        </dl>
        <p data-delta aria-live="polite"></p>
        <p>确认后直接计入该俱乐部的已结算金额。</p>
        <div role="alert" class="yd-danger"></div>
        <button class="yd-primary" data-do="settle">确认结算</button>
      </section>
    </div>`}function yc(e,t,n,a){let s=e.querySelector(".ys-form");if(!s)return;let{money:i}=t.ctx,o=t.settlement.find(g=>g.id===n.id);if(!o||t.official)return;let l=t.clubs.find(g=>g.id===o.clubId),{bill:r}=n,c=g=>s.querySelector(g),d=[...s.querySelectorAll("[data-actual]")],f=c("[role=alert]"),u=(g,p)=>{f.textContent=g,p?(p.setCustomValidity(g),p.reportValidity(),p.setCustomValidity("")):f.scrollIntoView({block:"nearest"})};if(Wi(o)){s.onsubmit=async g=>{g.preventDefault();let p=c("[name=actual]"),h=Ui(p.value);if(h==null)return u("请填写非负金额，最多保留两位小数。",p);await a({id:o.id,actual:h,note:c("[name=note]").value.trim()},u)};return}function m(){let g=d.map($=>Ui($.value)),p=g.includes(null)?null:g.reduce(($,k)=>$+k,0),h=p!=null&&p<=9999999999,v=h?o.budget-p:null;return c("[data-actual-total]").textContent=h?"¥"+i(p):"—",c("[data-available]").textContent=h?"¥"+i(l.available+v):"—",c("[data-delta]").classList.toggle("yd-danger",v<0),c("[data-delta]").textContent=h?v<0?"超出批复 ¥"+i(-v)+"，请填写超支说明。":v>0?"余额将回补 ¥"+i(v)+"。":"实付与批复一致，余额不变。":"请逐项填写实际支付金额，无费用填 0。",{actuals:g,actual:p}}s.oninput=()=>{f.textContent="",m()};let b=c("[data-fill-fee]");b&&(b.onclick=()=>{let g=d[Number(b.dataset.fillFee)];if(g.readOnly)return;let p=Number(b.dataset.cents);g.value.trim()&&Ui(g.value)!==p&&!window.confirm("用本活动的签到金额替换已填写的实付金额？")||(g.value=Zi(p),f.textContent="",m(),g.focus())}),c("[data-fill-budget]").onclick=()=>{d.forEach((g,p)=>{!g.readOnly&&!g.value.trim()&&(g.value=Zi(o.lines[p].amount))}),f.textContent="",m()},or(s,{...t.ctx,toast:u},r),c("[data-do=settle]").onclick=async()=>{if(r.loading)return;let{actuals:g,actual:p}=m(),h=c("[name=note]").value.trim();if(p==null)return u("请逐项填写非负金额，最多保留两位小数。",d[g.indexOf(null)]);if(p>9999999999)return u("实付合计超过支持范围。");if(p>o.budget&&!h)return u("请填写超支说明。",c("[name=note]"));for(let v of["participants","performers","award","recap"]){let $=c("[name="+v+"]");if(!$.validity.valid)return $.closest("details").open=!0,u("请填写有效的参与人数和演员人数。",$);r[v]=$.value}await a({id:o.id,actuals:g,actual:p,note:h,...sr(r)},u)},m()}var zi,hc,gc,Wi,Zi,wc=W(()=>{Rt();Fi();zi=e=>e.club_ids||[e.clubId],hc=(e,t)=>zi(t).map(n=>e.clubs.find(a=>a.id===n)?.name||n).join("、"),gc=e=>e.date||(e.start_date&&e.end_date&&e.start_date!==e.end_date?e.start_date+" 至 "+e.end_date:e.date_raw||e.start_date),Wi=e=>e.isSample||e.status==="已归档";Zi=e=>e==null?"":String(e/100)});function vs(e){let t=e.date||e.start_date,n=e.endDate||e.end_date,a=t||e.date_raw||String(e.year||"");return e.isTeachingRecord?[a,n&&n!==t?"至 "+n:"",e.time].filter(Boolean).join(" "):t?t+(e.startTime?" "+e.startTime:"")+(n&&n!==t?" 至 "+n+(e.endTime?" "+e.endTime:""):e.endTime?(e.startTime?"–":" 至 ")+e.endTime:""):a}function Sc(e,t=!1,n=Date.now()){let a=[...e.archives,...e.priorArchives||[]].filter(r=>!t||r.数据来源!=="演示数据"),s=t?{past:[]}:Oa(e,n),i=Map.groupBy([...e.honors||[],...e.otherYearHonors||[]].filter(r=>r.activity_id&&(!t||r.数据来源!=="演示数据")),r=>r.activity_id),o=nn({archives:a,outreach:e.outreach},{events:s}).map(r=>{let c=(i.get(r.id)||[]).map(d=>{let f=(d.club_ids||[]).map(b=>Ji(e.clubs,b)).join("、"),u=d.recipient_name||d.recipient_org||d.recipient_ids?.join("、")||f,m=ps(r)&&f&&u!==f?f+" · "+u:u;return{...d,recipient:m}});return{...r,honors:c}}),l=o.filter(r=>tn(r)===Hn&&!r.isTeachingRecord);return{ledger:o,annual:l,nextChange:s.nextChange}}function bs(e){let t=e.award?.trim();return t&&!(e.honors||[]).some(n=>n.name===t||n.shortName===t)?t:""}function Cc(e){return[...(e.honors||[]).map(n=>[n.name,n.recipient,En(n),n.date,n.issuer].filter(Boolean).join(" · ")),bs(e)].filter(Boolean).join("；")}function Cm(e,t,n){let a=bs(e);if(!e.honors?.length&&!a)return"";let i=[...Map.groupBy(e.honors||[],o=>JSON.stringify([o.recipient,En(o)])).values()].map(o=>`<span class="ya-award-group">
    <span class="ya-honor-level">${t(En(o[0]))}</span>
    ${o[0].recipient?`<span class="ya-recipient">${t(o[0].recipient)}</span>`:""}
    <span>${o.map(l=>t(l.shortName||l.name)).join("、")}</span></span>`);return a&&i.push(`<span>${t(a)}</span>`),`<span class="ya-awards">
    <span class="ya-award-label">${n("honor",16)}${e.honors?.length?"活动荣誉 "+e.honors.length+" 项":"获奖情况"}</span>
    <span class="ya-award-list">${i.join("")}</span>
  </span>`}function Im(e,t,n){if(!t&&!n)return!0;let a=e.date||e.start_date,s=e.endDate||e.end_date||a;if(a)return(!t||s>=t)&&(!n||a<=n);let i=Jn(e.date_raw);if(!i)return!1;let o=l=>i[1]+"-"+l.padStart(2,"0");return(!t||o(i[3]||i[2])>=t.slice(0,7))&&(!n||o(i[2])<=n.slice(0,7))}function Gi({ledger:e,clubs:t},n={}){let{period:a=Hn,club:s,activityType:i,level:o,honorLevel:l,status:r,from:c,to:d,scope:f}=n;if(c&&d&&c>d)return[];let u=ms(n.query),m=ms(n.teachingHours),b=Object.keys(Yi),g=b.map(h=>[h,ms(n[h])]).filter(([,h])=>h);return(l?e.flatMap(h=>{let v=(h.honors||[]).filter($=>En($)===l&&(!s||!$.club_ids?.length||$.club_ids.includes(s)));return v.length?[{...h,honors:v,award:null}]:[]}):e).filter(h=>(a==="all"||tn(h)===a)&&(!s||ua(h).includes(s))&&(!i||cn(h)===i)&&(!o||h.level===o)&&(!r||ft(h)===r)&&(!m||h.teachingHours===Number(m))&&(!f||Ic(h)===f)&&Im(h,c,d)&&g.every(([v,$])=>Mc(kc(h,v),$))&&(!u||[h.id,h.name,gs(t,h),...ua(h),cn(h),h.level,vs(h),ft(h),...b.map(v=>kc(h,v)),h.plan,Cc(h),h.review_note,h.recap,h.teachingHours,...(h.lines||[]).map(v=>v.category)].some(v=>Mc(v,u))))}function jm(e,t){let n=a=>a==null?null:a/100;return[["活动编号","活动名称","活动日期","参与俱乐部","活动类型","活动级别","主办组织","活动地点","参与人数","参演人数","申请预算（元）","已结算金额（元）","状态","活动复盘","服务单位","授课或交流人员","授课课时","开展单位","经办人","参加人员","报名名额","报名截止（北京时间）","报名范围","计划参与人数","计划演员人数","活动目的","活动方案","荣誉级别","获奖情况","原表行号"],...t.map(a=>[a.id,a.name,vs(a),gs(e,a),cn(a),a.level,a.organizer,Xi(a),fs(a),xc(a),a.isSample?null:n(a.budget),n(pa(a)),ft(a),a.review_note||a.recap,a.serviceUnit,a.lecturers,a.teachingHours,a.implementer,a.handler,a.attendees,a.capacity,a.deadline?.replace("T"," "),Ic(a),a.plannedParticipants,a.plannedPerformers,a.purpose,a.plan,[...new Set((a.honors||[]).map(En))].join("、")||null,Cc(a)||null,a.source_row])]}function qm(e,t,n){let a=ds(jm(e.clubs,n)),s=URL.createObjectURL(new Blob([a],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})),i=document.createElement("a");i.href=s;let o=t.club?Ji(e.clubs,t.club):"全部俱乐部",l=t.activityType?"-"+t.activityType.replace(/[\\/:*?"<>|]/g,"_"):"";i.download=`活动台账-${t.period==="all"?"全部年份":(t.period||Hn)+"年"}-${o}${l}.xlsx`,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(s),3e4)}function jc({clubs:e,ctx:{esc:t}},n){return e.map(a=>hs(t,a.id,a.name,n)).join("")}function qc(e,t,{facts:n,icon:a,nothing:s,stateTag:i}){let{ctx:{esc:o,money:l},clubs:r}=e,c=t.filter(m=>cn(m)===Te),d=c.filter(m=>m.teachingHours!=null),f=d.reduce((m,b)=>m+b.teachingHours,0);return n([["台账记录",t.length+" 条"],["已结束活动",t.filter(m=>!m.isTeachingRecord).length+" 场"],["参与俱乐部",new Set(t.flatMap(ua)).size+" 家"],["联合活动",t.filter(ps).length+" 场"],[Te,c.length+" 条"],["已填授课课时",d.length?f.toLocaleString("zh-CN",{maximumFractionDigits:6})+" 课时":"—"]])+(t.map(m=>{let b=[cn(m),m.level,m.serviceUnit&&m.serviceUnit!==m.name&&m.serviceUnit,m.teachingHours!=null&&m.teachingHours+" 课时",m.lecturers,m.location,fs(m)!=null&&(ps(m)?"全场 ":"")+fs(m)+" 人参与",pa(m)!=null&&"已结算 ¥"+l(pa(m))].filter(Boolean);return`<button class="yd-order" data-open="event" data-id="${o(m.id)}">
      <div><b>${o(m.name)}</b>${m.photoReport?'<span class="yd-tag yd-photo">照片报备</span>':""}${i(ft(m))}</div>
      <p>${o(vs(m))}${m.isTeachingRecord&&!m.start_date?" · 跨月汇总":""}　${ps(m)?'<span class="ya-joint">联合活动</span> ':""}${o(gs(r,m))}</p>
      <div><span>${o([m.id,...b].join(" · "))}</span><strong>查看详情 ${a("right",16)}</strong></div>
      ${Cm(m,o,a)}
    </button>`}).join("")||s("没有符合条件的记录，请调整筛选条件。"))}function Lc(e,t,n){let{ctx:{esc:a},ledger:s}=e,{icon:i}=n,o=[...new Set([Hn,...s.map(tn).filter(Boolean)])].sort().reverse(),l=Gi(e,t),r=(c,d,f,u)=>`<select name="${c}" data-ledger-${d} aria-label="筛选${f}">
    <option value="">全部${f}</option>${[...new Set(u.filter(Boolean))].map(m=>hs(a,m,m,t[c])).join("")}</select>`;return`<div class="ya-toolbar">
    <div class="ya-top">
      <label class="yd-search">${i("search",18)}<input name="query" type="search" maxlength="100" value="${a(t.query)}"
        aria-label="搜索活动台账" placeholder="搜索活动、编号、俱乐部、荣誉或获奖对象"></label>
      <button class="yd-primary" data-open="ledgerAdd">${i("plus",17)}新增台账</button>
      <button class="yd-secondary" data-export-ledger title="导出当前筛选结果" ${l.length?"":"disabled"}>${i("download",17)}导出 Excel</button>
    </div>
    <div class="ya-basic">
      <select name="period" data-ledger-year aria-label="台账年份"><option value="all">全部年份</option>
        ${o.map(c=>hs(a,c,c+" 年",t.period||Hn)).join("")}</select>
      <select name="club" data-ledger-club aria-label="筛选俱乐部"><option value="">全部俱乐部</option>${jc(e,t.club)}</select>
      ${r("honorLevel","honor-level","荣誉级别",[...gn,"未分级",...s.flatMap(c=>(c.honors||[]).map(En))])}
      ${r("activityType","type","活动类型",[...Vn,...s.map(cn)])}
      ${r("level","level","活动级别",[...Qn,...s.map(c=>c.level)])}
      ${r("status","status","状态",s.map(ft))}
      <button class="yd-secondary" data-ledger-more aria-expanded="${!!t.more}" aria-controls="ya-more"><span>${Tc(t)}</span>${i("down",15)}</button>
      <button class="yd-textbtn" data-ledger-reset>重置</button>
    </div>
    <div id="ya-more" class="ya-advanced" ${t.more?"":"hidden"}>
      <label>起始日期<input name="from" type="date" value="${a(t.from)}"></label>
      <label>截止日期<input name="to" type="date" value="${a(t.to)}"></label>
      ${Object.entries(Yi).map(([c,d])=>`<label>${d}<input name="${c}" type="search" maxlength="160" placeholder="输入关键词" value="${a(t[c])}"></label>`).join("")}
      <label>报名范围${r("scope","scope","范围",["允许跨会体验","限本俱乐部"])}</label>
      <label>授课课时<input name="teachingHours" type="number" min="0" step="any" inputmode="decimal" placeholder="按课时数筛选" value="${a(t.teachingHours)}"></label>
    </div>
    <p role="alert" class="yd-danger" ${t.from&&t.to&&t.from>t.to?"":"hidden"}>截止日期不能早于起始日期。</p>
  </div>
  ${t.message?`<p class="ya-success" role="status">${a(t.message)}</p>`:""}
  <p class="ya-note">活动结束后自动归档，联合活动只算一场。历史授课单独按条统计，课时不计入训练或课时费结算。</p>
  <div class="ya-results">${qc(e,l,n)}</div>`}function Ac(e,t,n,a){let s=e.querySelector(".ya-toolbar"),i=d=>s.querySelector(d),o=i("[data-export-ledger]"),l=s.querySelectorAll("[name]"),r=i("[data-ledger-more]"),c=()=>{for(let f of l)n[f.name]=f.value;n.message="",e.querySelector(".ya-success")?.remove(),r.querySelector("span").textContent=Tc(n),i("[role=alert]").hidden=!(n.from&&n.to&&n.from>n.to);let d=Gi(t,n);o.disabled=!d.length,e.querySelector(".ya-results").innerHTML=qc(t,d,a)};s.oninput=c,r.onclick=()=>{n.more=!n.more,r.setAttribute("aria-expanded",String(n.more)),i("#ya-more").hidden=!n.more},i("[data-ledger-reset]").onclick=()=>{for(let d of l)d.value=d.name==="period"?Hn:"";c()},o.onclick=()=>qm(t,n,Gi(t,n))}function Hc(e,t,{block:n,facts:a,stateTag:s,linkedRecords:i}){let{esc:o,money:l}=e.ctx,r=[["活动时间",vs(t)],["活动类型",cn(t)],["活动级别",t.level],["主办组织",t.organizer],["开展单位",t.implementer],["经办人",t.handler],["活动地点",Xi(t)],["参与人数",fs(t)],["参演人数",xc(t)],["服务单位",t.serviceUnit],["授课或交流人员",t.lecturers],["授课课时",t.teachingHours],["授课记录原表",t.isTeachingRecord?"第 "+t.source_row+" 行"+(t.start_date?"":" · 跨月汇总"):null],["申请预算（元）",!t.isSample&&t.budget!=null?l(t.budget):null],["实付（元）",pa(t)!=null?l(pa(t)):null]],c=t.review_note||t.recap;return`<div class="yd-intro">${s(ft(t))}　${o(t.id)}<h2>${o(t.name)}</h2>${o(gs(e.clubs,t))}</div>
    <div class="ya-detail">${a(r.filter(([,d])=>d!=null&&d!=="").map(([d,f])=>[d,o(f)]))}</div>
    ${t.settledAt?n("结算记录",`<p>${o(t.settledAt)}　${o(t.settlementNote||"")}</p>`):""}
    ${!e.official&&e.settlement?.some(d=>d.id===t.id)?`<button class="yd-textbtn" data-open="settle" data-id="${o(t.id)}">办理结算 ›</button>`:""}
    ${t.purpose?n("活动介绍",o(t.purpose)):""}
    ${c?n("活动复盘",`<p class="yd-pre">${o(c)}</p>`):""}
    ${bs(t)?n("获奖情况",`<p>${o(bs(t))}</p>${t.awardSource?`<p class="ya-note">${o(t.awardSource)}</p>`:""}`):""}
    ${i(e,t.id)}`}function Ec(e,t,{icon:n}){let{esc:a}=e.ctx,s=r=>r.map(c=>hs(a,c,c)).join(""),o=`type="date" min="1900-01-01" max="${new Date(Date.now()+8*36e5).toISOString().slice(0,10)}"`,l='type="number" min="0" max="1000000" step="1" placeholder="未统计可留空"';return`<form class="ya-form">
    <h2>补录已结束的活动</h2>
    <p class="ya-note">保存后同步到所选俱乐部的活动回顾。本年度活动可登记实付金额，不占用年度预算。</p>
    <label>活动名称 <em>*</em><input name="name" maxlength="100" required placeholder="填写活动全称"></label>
    <div class="ya-clubs">
      <div>参与俱乐部 <em>*</em><button type="button" class="yd-textbtn" data-more-club>${n("plus",15)}添加联合俱乐部</button></div>
      <div class="ya-picker"><select name="clubIds" aria-label="参与俱乐部" required>
        <option value="">选择俱乐部</option>${jc(e,t.club)}</select></div>
    </div>
    <div class="ya-fields">
      <label>开始日期 <em>*</em><input name="date" ${o} required></label>
      <label>结束日期 <small>单日可留空</small><input name="endDate" ${o}></label>
      <label>活动类型<select name="activityType"><option value="">请选择活动类型</option>${s(Vn)}</select></label>
      <label>活动级别<select name="level"><option value="">请选择活动级别</option>${s(Qn)}</select></label>
    </div>
    <fieldset class="ya-outreach" hidden disabled>
      <legend>对外服务信息（选填）</legend>
      <div class="ya-fields">
        <label>服务单位<input name="serviceUnit" maxlength="160"></label>
        <label>授课课时<input name="teachingHours" type="number" step="any" min="0" max="1000000" placeholder="仅交流可留空"></label>
      </div>
      <label>授课或交流人员<textarea name="lecturers" rows="2" maxlength="1200" placeholder="多人可用顿号分隔"></textarea></label>
    </fieldset>
    <div class="ya-fields">
      <label>主办组织<input name="organizer" maxlength="160"></label>
      <label>活动地点<input name="location" maxlength="160"></label>
      <label>开展单位<input name="implementer" maxlength="160"></label>
      <label>经办人<input name="handler" maxlength="40"></label>
      <label>参与人数<input name="participants" ${l}></label>
      <label>参演人数<input name="performers" ${l}></label>
    </div>
    <label>活动复盘<textarea name="recap" rows="3" maxlength="1000" placeholder="记录活动内容、成果或需要改进的地方"></textarea></label>
    <p role="alert" class="yd-danger"></p>
    <footer><button type="button" class="yd-secondary" data-back>取消</button><button type="submit" class="yd-primary">保存台账</button></footer>
  </form>`}function Pc(e,t){let n=e.querySelector(".ya-form"),a=n.querySelector("[data-more-club]"),s=n.querySelector(".ya-clubs"),i=s.querySelector("select"),o=()=>{let c=new Set(new FormData(n).getAll("clubIds"));for(let d of s.querySelectorAll("select"))for(let f of d.options)f.disabled=!!f.value&&f.value!==d.value&&c.has(f.value);a.disabled=s.querySelectorAll("select").length>=i.options.length-1};s.onchange=o,a.onclick=()=>{let c=i.parentElement.cloneNode(!0),d=c.querySelector("select");d.value="",d.setAttribute("aria-label","联合俱乐部");let f=document.createElement("button");f.type="button",f.textContent="移除",f.className="yd-textbtn",f.onclick=()=>{c.remove(),o()},c.append(f),s.append(c),o(),d.focus()};let l=n.elements,r=n.querySelector(".ya-outreach");l.activityType.onchange=()=>{r.hidden=r.disabled=l.activityType.value!==Te},l.date.onchange=()=>{l.endDate.min=l.date.value||"1900-01-01"},n.oninput=()=>{n.querySelector("[role=alert]").textContent=""},n.onsubmit=c=>{c.preventDefault();let d=new FormData(n),f={...Object.fromEntries(d),clubIds:d.getAll("clubIds")};for(let u of["participants","performers"])f[u]=f[u]===""?null:Number(f[u]);d.has("teachingHours")&&(f.teachingHours=f.teachingHours===""?null:Number(f.teachingHours)),t(f,n)}}var Hn,ua,fs,xc,pa,Ji,gs,cn,ps,ft,En,Yi,Ic,Xi,kc,Mc,ms,hs,Tm,Tc,Nc=W(()=>{an();Qi();_t();Hn="2026",ua=e=>e.club_ids||[e.clubId],fs=e=>e.participant_count??e.participants,xc=e=>e.performer_count??e.performers,pa=e=>e.status==="已结算"||e.status==="已归档"?e.actual:null,Ji=(e,t)=>e.find(n=>n.id===t)?.name||t,gs=(e,t)=>ua(t).map(n=>Ji(e,n)).join("、"),cn=e=>e.isSample?"体验场":e.activityType||e.activity_type,ps=e=>ua(e).length>1,ft=e=>e.settlementStatus||(["报名中","待结算","结算待审","结算退回"].includes(e.status)?"待结算":e.status==="已结算"?"已结算":"已结束");En=e=>e.level?.trim()||"未分级";Yi={organizer:"主办组织",implementer:"开展单位",handler:"经办人",location:"活动地点",serviceUnit:"服务单位",lecturers:"授课或交流人员",attendees:"参加人员",purpose:"活动目的"},Ic=e=>e.allowTrial==null?"":e.allowTrial?"允许跨会体验":"限本俱乐部",Xi=e=>[e.venueName,e.location].filter(Boolean).join(" · "),kc=(e,t)=>t==="location"?Xi(e):e[t],Mc=(e,t)=>String(e??"").toLowerCase().includes(t),ms=e=>String(e??"").trim().toLowerCase();hs=(e,t,n,a)=>`<option value="${e(t)}"${t===a?" selected":""}>${e(n)}</option>`;Tm=["from","to","scope","teachingHours",...Object.keys(Yi)],Tc=e=>{let t=Tm.filter(n=>ms(e[n])).length;return"更多筛选"+(t?" · "+t:"")}});function Ki(e,t,n){if(!e.url)return t(n);try{let a=new URL(e.url);if(["https:","http:"].includes(a.protocol)&&!a.username&&!a.password)return`<a href="${t(a.href)}" target="_blank" rel="noopener noreferrer" class="yp-link">${t(n)} ↗</a>`}catch{}return t(n)}function Dc({ctx:{esc:e},reports:t},n){let a=t.find(s=>s.id===n.id);return`<div class="yp-import">
    <form class="yp-source">
      <label for="yp-url">报道链接</label>
      <div class="yp-address">
        <input id="yp-url" name="url" type="url" required maxlength="2048" autocomplete="off"
          placeholder="粘贴公众号或新闻网页的完整链接" value="${e(a?.url)}">
        <button type="submit" class="yd-primary">解析链接</button>
      </div>
      <p class="yp-note">仅访问公开网页。确认导入后，相关俱乐部的负责人和会员可在活动回顾中查看原文。</p>
      <details><summary>粘贴报道正文</summary>
        <textarea name="text" rows="5" maxlength="80000" aria-label="报道正文"
          placeholder="网页需要登录或验证时，可将标题、发布单位、发布时间和正文一起粘贴到这里，再点「解析正文」。"></textarea>
        <small>正文仅用于本次识别和匹配。</small>
      </details>
      <p role="alert" hidden class="yd-danger"></p>
    </form>
    <div role="status" class="yp-progress" hidden></div>
    <div data-preview></div>
  </div>`}function Lm(e){return[e.date||e.dateRaw,e.name,e.id].filter(Boolean).join(" · ")}function Am({events:e,matches:t,recommended:n,sourceId:a,hasContent:s,warning:i},o){let l=new Map(e.map(f=>[f.id,f])),r=new Set(t.map(f=>f.id)),c=f=>`<option value="${o(f.id)}" ${f.id===n?"selected":""}>${o(Lm(f))}</option>`,d=i||(s?"":"未读取到正文。可粘贴正文重新解析，或手动核对报道信息和关联活动。");return`${d?`<p class="yp-warning">${o(d)}</p>`:""}
    ${a?`<p class="yp-success">宣传台账已收录此链接（${o(a)}），确认后将更新原记录，篇数不重复计算。</p>`:""}
    <form class="yp-confirm">
      <div class="yp-columns">
        <section>
          <h3>报道信息</h3>
          <label>报道标题<input required name="title" maxlength="200" placeholder="请核对原文标题"></label>
          <div class="yp-pair">
            <label>发布日期<input name="date" type="date" min="1900-01-01" max="2099-12-31" required></label>
            <label>发布时间 <small>北京时间，选填</small><input name="time" type="time"></label>
          </div>
          <div class="yp-pair">
            <label>发布单位<input name="media" maxlength="100" required placeholder="媒体或公众号名称"></label>
            <label>发布平台 <small>选填</small><input name="platform" maxlength="32" placeholder="如公众号、网站"></label>
          </div>
        </section>
        <section>
          <h3>关联活动</h3>
          <p class="yp-note">${n?"已推荐一场活动，请核对后导入。":t.length?"请核对推荐活动，也可以从台账中另选。":e.length?"未找到明确匹配，请从已结束活动中选择。":"台账暂无已结束活动，可先补录活动。"}</p>
          <label>已结束活动<select name="id" required>
            <option value="">请选择关联活动</option>
            ${t.length?`<optgroup label="根据报道推荐">${t.map(f=>c(l.get(f.id))).join("")}</optgroup>`:""}
            ${e.length>t.length?`<optgroup label="${t.length?"其他已结束活动":"已结束活动"}">${e.filter(f=>!r.has(f.id)).map(c).join("")}</optgroup>`:""}
          </select></label>
          <div data-event-preview aria-live="polite"></div>
        </section>
      </div>
      <p role="alert" class="yd-danger" hidden></p>
      <footer>
        <button type="button" class="yd-secondary" data-back>取消</button>
        <button type="submit" class="yd-primary">确认导入</button>
      </footer>
    </form>`}function Bc(e,t,n){let{ctx:{esc:a,act:s}}=t,i=e.querySelector(".yp-source"),{url:o,text:l}=i.elements,r=i.querySelector("[type=submit]"),c=i.querySelector("[role=alert]"),d=e.querySelector(".yp-progress"),f=e.querySelector("[data-preview]");function u(m){r.disabled=o.readOnly=l.readOnly=m,r.textContent=m?"解析中…":l.value.trim()?"解析正文":"解析链接",d.hidden=!m,d.textContent=m?"正在提取报道信息，匹配已结束活动…":""}i.oninput=m=>{m.target===o&&l.value.trim()&&(i.querySelector("details").open=!0),f.replaceChildren(),c.hidden=!0,u(!1)},i.onsubmit=async m=>{if(m.preventDefault(),r.disabled)return;let b=o.value.trim();c.hidden=!0,f.replaceChildren(),u(!0);try{let M=function(){let w=g.events.find(y=>y.id===h.id.value),x=g.matches.find(y=>y.id===h.id.value);v.disabled=!w,k.innerHTML=w?`<div class="yp-chosen">
          <div><b>${a(w.name)}</b><span>${a(w.level||"未分级")}</span></div>
          <p>${a(w.date||w.dateRaw)} · ${a(w.clubs.join("、"))}</p>
          ${x?`<p>匹配依据　${a(x.reason)}</p>`:""}
          <p>报道级别取自活动台账</p></div>`:g.matches.slice(0,2).map(y=>{let I=g.events.find(S=>S.id===y.id);return`<button class="yp-candidate" type="button" data-candidate="${a(y.id)}">
            <b>${a(I.name)}</b>
            <small>${a(I.date||I.dateRaw)} · ${a(y.reason)}</small>
            <span>选择此活动 ›</span>
          </button>`}).join("")},g=await s("publicity.preview",{url:b,text:l.value.trim(),official:t.official});if(!i.isConnected)return;f.innerHTML=Am(g,a),i.querySelector("details").open=!!g.warning&&!g.sourceId;let p=f.querySelector("form"),h=p.elements,v=p.querySelector("[type=submit]"),$=p.querySelector("[role=alert]"),k=p.querySelector("[data-event-preview]");for(let w of["title","date","media","platform"])h[w].value=g.article[w]||"";h.time.value=g.article.publishedAt?.slice(11,16)||"",k.onclick=w=>{let x=w.target.closest("[data-candidate]");x&&(h.id.value=x.dataset.candidate,M(),h.id.focus({preventScroll:!0}))},h.id.onchange=M,M(),p.oninput=()=>{$.hidden=!0},p.onsubmit=async w=>{if(w.preventDefault(),v.disabled)return;let x={url:b,...Object.fromEntries(new FormData(p))};for(let y of[...i.elements,...h])y.disabled=!0;try{await n(x)}catch(y){for(let I of[...i.elements,...h])I.disabled=!1;$.hidden=!1,$.textContent=y.message,M()}}}catch(g){c.hidden=!1,c.textContent=g.message}finally{u(!1)}},o.value&&i.requestSubmit()}var _c=W(()=>{});var zc={};qe(zc,{renderAdmin:()=>Uc});function ae(e,t=19){return`<svg class="yd-ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Hm[e]}"/></svg>`}function ma(e,t){let n=new Map;for(let a of e){let s=a[t]||"未分级";n.set(s,(n.get(s)||0)+1)}return[...n].sort(_m)}function dn(e,t,n="当前范围暂无记录"){return t.length?`<div class="yd-scroll"><table><thead><tr>${e.map(a=>`<th>${a}</th>`).join("")}</tr></thead>
    <tbody>${t.map(a=>`<tr>${a.map((s,i)=>`<td data-label="${e[i]}">${s}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:un(n)}function Fe(e,t){return`<section class="yd-block"><h3>${e}</h3>${t}</section>`}function ao(e,t="",n=""){return e==="training"?`data-module="sessions" data-stats-month="${t}" data-stats-club="${n}"`:`data-open="${e}"`}function ks(e,t,n="明细"){return`<header class="yd-panel-title"><h2>${e}</h2><button class="yd-link" ${ao(t)}>${n}${ae("right",15)}</button></header>`}function fa(e){return`<dl class="yd-facts">${e.map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join("")}</dl>`}function ws(e,t,n){return`<div class="yd-segment">${e.map(([a,s])=>`<button data-${t}="${a}" aria-pressed="${a===n}">${s}</button>`).join("")}</div>`}function Rm(e){return`<label class="yd-search">${ae("search",18)}<input type="search" placeholder="${e}" aria-label="${e}" autocomplete="off" maxlength="100"></label>`}function Om(e,t){let n=e.monthly.filter(c=>c[t]!=null&&c.source!=="未填");if(!n.length)return un("暂无训练数据");let a=Math.max(...n.map(c=>c[t]),1),s=10**Math.floor(Math.log10(a/4)),i=Math.ceil(a/(4*s))*s,o=n.map((c,d)=>({...c,x:n.length===1?50:d*100/(n.length-1),y:100-100*c[t]/(4*i)})),l=[];for(let c of o){let d=l.at(-1)?.at(-1);(!d||+d.month+1!=+c.month)&&l.push([]),l.at(-1).push(c)}let r=l.map(c=>{let d=`M ${c[0].x} ${c[0].y}`;return c.slice(1).forEach((f,u)=>{let m=(c[u].x+f.x)/2;d+=` C ${m} ${c[u].y}, ${m} ${f.y}, ${f.x} ${f.y}`}),`<path d="${d} L ${c.at(-1).x} 100 H ${c[0].x} Z" fill="url(#yd-area)"/>
      <path d="${d}" fill="none" stroke="#ff6a33" vector-effect="non-scaling-stroke" stroke-width="3"/>`}).join("");return`<div class="yd-chart">
    ${[0,1,2,3,4].map(c=>`<div class="yd-gridline" style="bottom:${c*25}%"><span>${We(i*c)}</span></div>`).join("")}
    <svg preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><defs>
      <linearGradient id="yd-area" x2="0" y2="1"><stop stop-color="#ff934f" stop-opacity=".4"/><stop offset="1" stop-color="#ffb35f" stop-opacity=".04"/></linearGradient>
    </defs>${r}</svg>
    ${o.map(c=>`<button ${ao("training",c.month)} style="left:${c.x}%;--yd-height:${c.y}%"
      aria-label="${c.month}月${eo[t][0]} ${c[t]} ${eo[t][1]}，${c.source}">
      <i class="${c.source==="演示数据"?"is-demo":""}"><b>${We(c[t])}</b></i><span>${c.month}月</span>
    </button>`).join("")}
  </div>`}function Qc(e,t){return`${ks("月度训练","training","训练明细")}
    <div class="yd-values">${Object.entries(eo).map(([n,[a]])=>`<button data-chart="${n}" aria-pressed="${t===n}">
      <span>${a}</span><strong>${We(e[n])}</strong>
    </button>`).join("")}<span class="yd-caption">${e.monthly.some(n=>n.source==="演示数据")?"<i></i> 台账导入　<i></i> 演示数据":"仅展示已填月份"}</span></div>
    ${Om(e,t)}`}function Vm({ctx:{esc:e},honors:t,stats:n}){let a=ma(t,"level");if(a.length>4){let o=a.filter(d=>d[0]==="未分级"),l=a.filter(d=>d[0]!=="未分级"),r=3-o.length,c=l.slice(r).reduce((d,f)=>d+f[1],0);a=[...l.slice(0,r),...o,["其他级别",c]]}let s=0,i=a.map(([,o],l)=>{let r=s,c=o/n.honors*100;return s+=c,`<circle cx="60" cy="60" r="50" fill="none" stroke="var(--yd-series${l%5})" stroke-width="16" pathLength="100" stroke-dasharray="${Math.max(c-.8,.1)} 100" stroke-dashoffset="${-r}"/>`}).join("");return`${ks("荣誉分布","honor")}
    <button class="yd-donut" data-open="honor">
      <div class="yd-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">${i}</svg>
        <strong>${We(n.honors)}</strong><span>获奖总数</span>
      </div>
      <div class="yd-keys">${a.map(([o,l],r)=>`<div><i style="background:var(--yd-series${r%5})"></i><span title="${e(o)}">${e(o)}</span><b>${l}</b></div>`).join("")}</div>
    </button>`}function Qm({ctx:{esc:e},publicity:t,stats:n}){let a=ma(t,"media"),s=a.slice(0,4);return a.length>4&&s.push(["其他媒体",a.slice(4).reduce((i,o)=>i+o[1],0)]),`${ks(`宣传报道 <small>${We(n.publicity)} 篇</small>`,"media")}
    <div class="yd-bars">${s.map(([i,o])=>`<button data-open="media">
      <span title="${e(i)}">${e(i)}</span>
      <i><i style="width:${o/a[0][1]*100}%"></i></i><b>${o}</b>
    </button>`).join("")}</div>`}function Fc(e){let{club:t,clubs:n,ctx:{money:a,esc:s}}=e;return`<header class="yd-panel-title"><h2>俱乐部预算</h2>
    <label class="yd-select"><select aria-label="预算所属俱乐部" data-club>
      ${n.map(i=>`<option value="${s(i.id)}" ${i.id===t.id?"selected":""}>${s(i.name)}</option>`).join("")}
    </select>${ae("down",15)}</label>
  </header>
  <button data-open="wallet" class="yd-balance">
    ${Pm}
    <span>可用余额（元）<small>${e.official?"仅台账":"演示数据"}</small></span>
    <strong>${a(t.available)}</strong>
    <span class="yd-balance-link">预算明细 ${ae("arrow",16)}</span>
  </button>
  <button class="yd-amounts" data-open="wallet">
    ${[["年度额度",t.limit],["当前预占",t.reserved],["已结算金额",t.spent]].map(([i,o])=>`<span>${i}<strong>${a(o)}</strong></span>`).join("")}
  </button>`}function Rc(e,t){let{official:n,focus:a,chart:s}=t,{data:i}=e,o=n?i.official:i.stats,l=n?[]:i.events,r=n?i.clubs.map(p=>({...p,...p.historical,limit:null,available:null,reserved:null,spent:null,members:null})):i.clubs,c=r.find(p=>p.id===a)||r[0],d=Sc(i,n),f=l.filter(p=>p.status==="待审批"),u=d.annual.filter(p=>ft(p)==="待结算"),m=d.annual.filter(p=>ft(p)==="已结算"),b=p=>n?p.filter(h=>h.数据来源!=="演示数据"):p,g=b([...i.publicity,...i.otherYearPublicity||[],...n?i.originalReports||[]:[]]);return{ctx:e,official:n,chart:s,stats:o,events:l,clubs:r,club:c,...d,pending:f,settlement:u,settled:m,honors:b(i.honors),reports:g,publicity:g.filter(p=>p.date?.startsWith("2026-"))}}function Fm(e){let{ctx:t,official:n,stats:a,chart:s,annual:i,nextChange:o,pending:l,settlement:r}=e,c=i.filter($=>$.isSample).length,d=e.ledger.filter($=>$.isTeachingRecord&&$.year===2026).length,{data:f,esc:u,money:m}=t,b=n?[]:f.trainingHub.requests?.filter($=>$.status==="待审批")||[],g={review:l.length,settlement:r.length},p=$=>$.map(k=>`<button data-open="${k}" ${k==="dashboard"?'aria-current="page"':""}>
    ${ae(k==="settlement"?"money":k,20)}${Vc[k]}${g[k]?`<b>${g[k]}</b>`:""}</button>`).join(""),h=($,k,M,w,x,y)=>`<button data-open="${$}" style="--yd-accent:${y}">
    <span>${ae($,18)}${k}</span><strong>${M}${M==="未填"?"":`<em>${w}</em>`}</strong><small>${x}</small></button>`,v=($,k,M,w)=>`<button class="${k.length?"has-task":""}" data-open="${$}" data-filter="0">
    <span>${ae(w,19)}${M}</span><strong>${k.length}${ae("right",19)}</strong><small>${k.length?"立即处理":n?"仅台账":"暂无待办"}</small></button>`;return`<aside class="yd-nav">
    <div class="yd-logo">${Em}<div>永联文体<span>俱乐部管理</span></div></div>
    <nav aria-label="后台管理">
      <h3>运营管理</h3>${p(["dashboard","review","settlement","calendar","wallet"])}
      <button data-module="trainingReview">${ae("review",20)}训练审批${b.length?`<b>${b.length}</b>`:""}</button>
      <button data-module="sessions">${ae("calendar",20)}训练管理</button>
      <h3>组织与成果</h3>${p(["users","media"])}
      <button data-open="circleAdmin">${ae("camera",20)}文体圈管理</button>
      <button data-module="excellence">${ae("honor",20)}年度优秀会员${!n&&f.pendingNominations?`<b>${f.pendingNominations}</b>`:""}</button>
      <button data-module="suppliers">${ae("note",20)}供应商库</button>
      <button data-module="venues">${ae("clubs",20)}场馆与可约场次</button>
      <button data-module="model">${ae("summary",20)}模型配置</button>
    </nav>
    <button class="yd-meta" data-open="info">${ae("info",17)}数据说明</button>
  </aside>
  <main class="yd-main"${Number.isFinite(o)?` data-schedule-change="${o}"`:""}>
    <header class="yd-head">
      <h1>年度看板</h1><span class="yd-year">${ae("calendar",16)} 2026 年</span>
      ${ws([["all","含演示数据"],["official","仅台账"]],"source",n?"official":"all")}
      <button class="yd-iconbtn" data-refresh title="刷新看板" aria-label="刷新看板">${ae("refresh")}</button>
      <button class="yd-primary" data-open="summary">${ae("summary",18)}AI 年度总结</button>
      ${t.roleButton()}
    </header>
    <div class="yd-board">
      <section class="yd-panel yd-metrics" aria-label="年度概览">
        ${h("clubs","俱乐部",We(a.clubs),"家","查看俱乐部名册","#f26325")}
        ${h("users","去重会员",We(a.members),"人",a.memberships==null?"会籍未填":`${We(a.memberships)} 条${f.imported?"本机会籍":"演示会籍"}`,"#6765cd")}
        ${h("calendar","年度已结束活动",We(i.length),"场",c?`正式活动 ${a.events} · 体验场 ${c}`:d?`另有授课记录 ${d} 条`:"查看活动台账","#129489")}
        ${h("wallet","年度预算",m(a.limit),"元",n?"结算金额未填":`已结算 ¥${m(a.spent)}`,"#cb821a")}
      </section>
      <section class="yd-panel yd-metrics yd-tasks" aria-label="管理待办">
        ${v("review",l,"活动审批","review")}
        <button class="${b.length?"has-task":""}" data-module="trainingReview">
          <span>${ae("training",19)}训练审批</span><strong>${b.length}${ae("right",19)}</strong>
          <small>${b.length?"立即处理":n?"仅台账":"暂无待办"}</small>
        </button>
        ${v("settlement",r,"待结算","money")}
      </section>
      <section class="yd-panel yd-trend">${Qc(a,s)}</section>
      <section class="yd-panel yd-budget">${Fc(e)}</section>
      <section class="yd-panel yd-events">
        ${ks("已结束活动","calendar","活动台账")}
        <div class="yd-lines">${i.slice(0,4).map($=>`<button data-open="event" data-id="${u($.id)}">
          <i></i><span title="${u($.name)}">${u($.name)}</span>
          ${to($,ft($))}
        </button>`).join("")||un("暂无活动")}</div>
      </section>
      <section class="yd-panel yd-honors">${Vm(e)}</section>
      <section class="yd-panel yd-press">${Qm(e)}</section>
    </div>
  </main>
  <dialog class="yd-drawer yd-full" aria-labelledby="yd-title"></dialog>`}function Um(e,t){let{events:n,pending:a,official:s,ctx:{esc:i,money:o}}=e,l=[a,n.filter(d=>!d.photoReport&&!$s(d))],r=Nm.map((d,f)=>[String(f),`${d} ${l[f].length}`]),c=l[t.filter].map(d=>`<button class="yd-order" data-open="event" data-id="${i(d.id)}">
    <div><b>${i(d.name)}</b>${Bm(d)?'<span class="yd-tag yd-ok">已通过</span>':to(d)}</div>
    <p>${i(d.id)}　${i(d.clubName)} · ${i(d.date)}</p>
    <div>${no(!0)}<span>申请预算 ¥${o(d.budget)}</span>
      <strong>${$s(d)?"去审核":"查看原单"} ${ae("right",16)}</strong></div>
  </button>`);return ws(r,"filter",t.filter)+(c.join("")||un(s?"仅台账模式下无演示申请":"当前没有相关申请"))}function Zm({esc:e,money:t},n){let a=n.status==="已结算",s=l=>l.actual??(n.lines.length===1?n.actual:null);if(n.lines.every(l=>l.quantity==null&&l.unitPrice==null&&!l.covered&&!l.supplier&&!l.remark&&!l.quote))return dn(["预算科目","申请金额（元）",...a?["实付（元）"]:[]],n.lines.map(l=>[e(l.category),t(l.amount),...a?[t(s(l))]:[]]));let i=["费用名称","数量","单位","单价","小计",...a?["实付"]:[],"供应商","备注"],o=n.lines.map(l=>{let r=l.unit||l.quote?.unit,c=l.quantityExpression||l.quantity,d=l.unitPrice??(l.quote?.price!=null&&l.quote.price*l.quantity===l.amount?l.quote.price:null);return`<tr>${[e(l.category),e(c??"—"),e(r||"—"),l.covered||d==null?"—":t(d),l.covered?'<span class="yd-tag yd-muted">外部承担</span>':t(l.amount),...a?[l.covered?"—":t(s(l))]:[],e(l.supplier||l.quote?.supplier||"—"),e(l.remark||"—")].map((u,m)=>`<td data-label="${i[m]}">${u}</td>`).join("")}</tr>`});return`<div class="yd-expenses"><table aria-label="本队预算明细，金额单位为元">
    <thead><tr>${i.map(l=>`<th scope="col">${l}</th>`).join("")}</tr></thead>
    <tbody>${o.join("")}</tbody>
    <tfoot><tr><th colspan="4" scope="row">本队合计</th><td data-label="预算">¥${t(n.budget)}</td>
    ${a?`<td data-label="实付">¥${t(n.actual)}</td>`:""}<td colspan="2"></td></tr></tfoot>
  </table></div>`}function zm(e,t){let{esc:n,money:a}=e.ctx,s=e.events.find($=>$.id===t.id),i=e.ledger.find($=>$.id===t.id);if(!s&&!i)return un("找不到这张活动单，请刷新看板");if(!s)return Hc(e,i,{block:Fe,facts:fa,stateTag:ys,linkedRecords:Oc});let o=$s(s),l=s.actual==null?0:s.budget-s.actual,r=l<0?`超支 ¥${a(-l)}`:l>0?`回补 ¥${a(l)}`:"实付与批复一致",c=s.status==="已结算",d=e.clubs.find($=>$.id===s.clubId)?.available,{signups:f,logs:u}=s,m=o?`<section class="yd-decision">
    <h3>活动审批</h3>
    <p>通过后开放报名，活动在举办前 2 个月内显示在会员首页。余额保持 ¥${a(d)}。驳回将释放 ¥${a(s.budget)}。</p>
    <label>审核意见<textarea name="note" rows="3" maxlength="1000" placeholder="驳回时请填写原因"></textarea></label>
    <div role="alert" class="yd-danger"></div>
    <div class="yd-actions">
      <button class="yd-negative" data-approve="false">驳回申请</button>
      <button class="yd-primary" data-approve="true">通过并发布</button>
    </div>
  </section>`:"",b=c?Fe("结算对照",`
    <div class="yd-compare${l<0?" yd-over":""}">
      ${fa([["批复金额",`¥${a(s.budget)}`],["已结算金额",`¥${a(s.actual)}`],["预算调整",r]])}
      ${s.note?`<p>${l<0?"超支说明":"结算说明"}　${n(s.note)}</p>`:""}
    </div>`):"",g=Fe("办理记录",`<ol class="yd-history">${u.map($=>`<li><div><b>${n($.action)}</b>　${n($.actor)}<time>${n($.at)}</time></div>
    ${$.note?`<p>${n($.note)}</p>`:""}</li>`).join("")}</ol>`),p=fa([["申请预算",`¥${a(s.budget)}`],["可用余额",`¥${a(d)}`],["报名名额",`${s.capacity} 人`]]),h=s.lines.filter($=>$.quote),v=h.length?Fe("申请时参考报价",dn(["科目 / 供应商","预估单价 × 数量"],h.map(({category:$,quote:k,quantity:M,unitPrice:w,unit:x})=>[n($)+"<br>"+n(k.supplier||"供应商未填"),(k.price??w)==null?"待询价":"¥"+a(k.price??w)+" × "+n(M)+n(k.unit||x||"")]))):"";return`<div class="yd-intro">${no(!0)}　${n(s.id)}　${to(s,i?ft(s):s.status)}<h2>${n(s.name)}</h2>
    ${n(s.clubName)} · ${n(s.date)}${s.reference?`　参考 ${n(s.reference)}`:""}</div>
    <div class="yd-event-grid${o?" yd-to-review":""}"><div>
      ${s.photoReport?"":p+b}
      ${e.settlement.some($=>$.id===s.id)?`<button class="yd-textbtn" data-open="settle" data-id="${n(s.id)}">办理结算 ›</button>`:""}
      ${s.photoReport?"":Fe("预算明细（元）",Zm(e.ctx,s))}
      ${v}${Na(e.ctx,s,!0)}
      <button class="yd-textbtn" data-module="poster" data-id="${n(s.id)}">设计宣传海报 ${ae("right",14)}</button>
      ${s.purpose?Fe("活动目的",`<p class="yd-pre">${n(s.purpose)}</p>`):""}
      ${s.plan?Fe("活动方案",`<p class="yd-pre">${n(s.plan)}</p>`):""}
      ${g}
      ${Oc(e,s.id)}
      ${f.length?Fe("报名名单",dn(["人员编号","姓名","联系电话","报名状态"],f.map($=>[n($.id),n($.name)+Ks($),ei($.phone),ys($.status)]))):""}
    </div>${m}</div>`}function Uc(e,t){let n=Rc(t,be),a=document.createElement("div"),s=()=>Uc(e,t),i=new URL(location.href),o=i.searchParams.get("panel");function l(){if(history.state?.fromDashboard){history.back();return}let y=new URL(location.href);y.searchParams.delete("panel"),y.searchParams.delete("club"),y.searchParams.delete("portrait"),history.replaceState(null,"",y),s()}if(o==="circleAdmin"){be.circle??={club:"",query:""},e.replaceChildren(a),ec(a,t,be.circle,{icon:ae,back:l});return}if(be.circle=null,["users","clubs","importMembers"].includes(o)){o==="importMembers"&&!history.state?.memberImport&&(i.searchParams.set("panel","users"),history.replaceState(history.state,"",i));let y=i.searchParams.get("portrait");be.directory??={club:i.searchParams.get("club")||"",query:"",clubQuery:"",scope:"all",page:1,nested:!!be.previous,portraitView:!!y,portraitPerson:y==="all"?"":y},e.replaceChildren(a),Gl(a,n,be.directory,{icon:ae,segments:ws,count:We,back:l,onPortrait(I){let S=new URL(location.href);S.searchParams.get("portrait")!==I&&(I?S.searchParams.set("portrait",I):S.searchParams.delete("portrait"),history.replaceState(history.state,"",S))},switchSource(I){be.official=I==="official",s()}}),o==="importMembers"&&!document.querySelector(".yx-import[open]")&&a.querySelector("[data-module=importMembers]").click();return}be.directory=null,a.className="yd-admin",a.innerHTML=Fm(n),e.replaceChildren(a);let r=a.querySelector(".yd-drawer"),c=null,d=[],f=!1;function u(y){c=y;let I={review:Um,event:zm,calendar:Lc,ledgerAdd:Ec,settlement:vc,settle:$c,wallet:rc,honor:Jm,media:Ym,mediaImport:Dc,info:Xm,summary:Km}[y.page],S={segments:ws,facts:fa,nothing:un,icon:ae,stateTag:ys,table:dn},N=!["calendar","ledgerAdd","event","mediaImport"].includes(y.page);if(r.dataset.page=y.page,r.innerHTML=`<header class="yd-drawer-head">
      <button class="yd-return" ${d.length?"data-back":"data-close"}>${ae("back",18)}${d.length?"返回上一级":"返回年度看板"}</button>
      <h2 id="yd-title">${Vc[y.page]}</h2><span>${N?(y.reportYear||"2026")+" 年 · ":""}${n.official?"仅台账":"含演示数据"}</span>
      ${d.length?'<button class="yd-jump" data-close>返回年度看板</button>':""}
    </header>
    <div class="yd-content">${I(n,y,S)}</div>`,Ba(r,t),y.page==="calendar"&&Ac(r,n,y,S),y.page==="ledgerAdd"&&Pc(r,h),y.page==="mediaImport"&&Bc(r,n,v),y.page==="settle"&&yc(r,n,y,k),r.open||r.showModal(),r.scrollTop=0,r.querySelector("[data-back],[data-close]").focus({preventScroll:!0}),y.query&&y.page!=="calendar"){let j=r.querySelector("input[type=search]");j&&(j.value=y.query,m(j))}y.scroll&&(r.scrollTop=y.scroll);let T=r.querySelector(".yb-detail");T&&y.detailScroll&&(T.scrollTop=y.detailScroll)}function m(y){c.query=y.value;let I=y.value.trim().toLowerCase(),S=r.querySelectorAll(c.page==="media"?".yd-list-row":"tbody tr,.yd-list-row"),N=0;for(let j of S)j.hidden=!j.textContent.toLowerCase().includes(I),j.hidden||N++;let T=r.querySelector(".yd-no-match");T&&(T.hidden=N>0)}function b(){be.previous=c?{active:{...c,scroll:r.scrollTop},stack:[...d],official:n.official}:null}t.preserveLedger=()=>!["calendar","settlement","media"].includes(c?.page)||f||!r.open?!1:(b(),!0);function g({open:y,id:I,filter:S,club:N}){if(y==="clubs"||y==="users"||y==="circleAdmin"){b();let T=new URL(location.href);T.searchParams.set("panel",y==="circleAdmin"?"circleAdmin":"users"),history.pushState({fromDashboard:!0},"",T),s();return}c&&(c.scroll=r.scrollTop,c.page==="wallet"&&(c.detailScroll=r.querySelector(".yb-detail")?.scrollTop||0),d.push(c)),y==="review"&&S==null&&(S=n.pending.length||!n.events.length?"0":"1"),y==="ledgerAdd"&&(N=c?.club),y==="settlement"&&S==null&&(S=n.settlement.length||!n.settled.length?"0":"1"),u({page:y,id:I,filter:S,club:N}),y==="summary"&&M()}async function p(y){let I=n.events.find(L=>L.id===c.id),S=r.querySelector("textarea"),N=r.querySelector("[role=alert]"),T=S.value.trim();if(!y&&!T){N.textContent="请填写驳回原因",S.focus();return}f=!0,r.querySelectorAll("button").forEach(L=>L.disabled=!0),S.readOnly=!0;try{await t.act("review",{id:I.id,approve:y,note:T})}catch(L){f=!1,r.querySelectorAll("button").forEach(A=>A.disabled=!1),S.readOnly=!1,N.textContent=L.message;return}r.close();let j=y?"审批已通过，活动已发布":"申请已驳回，预占已释放";try{await t.refresh(),t.toast(j)}catch{f=!1,t.toast(j+"。请刷新查看最新余额")}}async function h(y,I){if(f)return;f=!0;let S=I.querySelector("[type=submit]");S.disabled=!0;let N;try{N=await t.act("ledger.add",y)}catch(H){f=!1,S.disabled=!1;let C=I.querySelector("[role=alert]");C.textContent=H.message,C.scrollIntoView({block:"nearest"});return}let T=d.at(-1),j=y.clubIds.includes(T?.club)?T.club:"",L=T?.period==="all"?"all":y.date.slice(0,4),A=`已新增「${y.name.trim()}」（${N.id}），已同步至 ${y.clubIds.length} 家俱乐部的活动回顾。`;be.previous={active:{page:"calendar",club:j,period:L,message:A},stack:d.slice(0,-1),official:n.official};try{await t.refresh()}catch{f=!1,r.close(),t.toast("台账已保存，请刷新查看。")}}async function v(y){f=!0;try{let{record:I}=await t.act("publicity.import",{...y,official:n.official}),S=`「${I.title}」已同步至 ${I.club_ids.length} 家俱乐部的活动回顾。`;be.previous={active:{page:"media",reportYear:I.date.slice(0,4),message:S},stack:d.slice(0,-1),official:n.official};try{await t.refresh()}catch{r.close(),t.toast("报道已保存，请刷新查看。")}}finally{f=!1}}async function $(y){if(n.official||c?.page!=="settlement"||c.filter!=="fees")return;let{confirmHours:I,period:S}=y.dataset,N=t.data.trainingHub.statements.find(T=>T.period===S&&T.person===I);if(!(!N||N.confirmedAt||c.club&&N.lines.some(T=>T.clubId!==c.club))&&window.confirm(`确认 ${S} 的 ${N.hours} 课时（¥${t.money(N.amount)}）？确认后将锁定该教练当月排期，实付仍随活动结算。`)){f=y.disabled=!0;try{await t.act("training.confirm",{person:I,period:S,lineIds:N.lineIds})}catch(T){f=y.disabled=!1,t.toast(T.message);return}c.message=`${S} 课时已核对，未额外扣减活动预算。`,b();try{await t.refresh()}catch{f=!1,r.close(),t.toast("课时已确认，请刷新查看。")}}}async function k(y,I){if(f)return;f=!0;let S=n.settlement.find(A=>A.id===y.id),N=r.querySelectorAll("button,input,textarea");N.forEach(A=>A.disabled=!0);try{await t.act("settle",y)}catch(A){f=!1,N.forEach(H=>H.disabled=!1),I(A.message);return}let T=S.isSample||S.status==="已归档";T||(be.focus=S.clubId);let j=T?d.findLast(A=>A.page==="settlement")?.club:S.clubId,L=`${S.name} 已结算 ¥${t.money(y.actual)}，${T?"未扣减年度预算":S.clubName+"的预算已更新"}。`;be.previous={active:{page:"settlement",filter:"1",club:j,message:L},stack:[],official:!1};try{await t.refresh()}catch{f=!1,r.close(),t.toast("结算已保存，请刷新查看最新余额。")}}async function M(){let y=c;try{y.result=await t.act("summary",{official:n.official})}catch(I){y.error=I.message}c===y&&r.open&&u(y)}r.addEventListener("cancel",y=>{(f||d.length)&&y.preventDefault(),!f&&d.length&&u(d.pop())}),r.addEventListener("close",()=>{if(c=null,d=[],["wallet","settlement","review","calendar","media"].includes(new URL(location.href).searchParams.get("panel"))){let y=new URL(location.href);y.searchParams.get("panel")==="settlement"&&y.searchParams.delete("tab"),y.searchParams.delete("panel"),history.replaceState(null,"",y)}});function w(y){be.focus=y,Object.assign(n,Rc(t,be)),a.querySelector(".yd-budget").innerHTML=Fc(n)}function x(y){w(y),u({...c,detailScroll:0,scroll:window.innerWidth>1050?r.scrollTop:0}),r.querySelector("[data-wallet-club]")?.focus({preventScroll:!0})}if(a.addEventListener("change",y=>{f||(y.target.matches("[data-report-year]")&&u({page:"media",reportYear:y.target.value}),y.target.matches("[data-fee-month]")&&(u({...c,period:y.target.value,message:"",scroll:0}),r.querySelector("[data-fee-month]").focus({preventScroll:!0})),y.target.matches("[data-settlement-club]")&&(u({...c,club:y.target.value,message:"",scroll:0}),r.querySelector("[data-settlement-club]").focus({preventScroll:!0})),y.target.matches("[data-wallet-club]")&&x(y.target.value),y.target.matches("[data-club]")&&w(y.target.value))}),a.addEventListener("input",y=>{y.target.closest(".yd-decision")&&(r.querySelector(".yd-decision [role=alert]").textContent=""),c?.page!=="calendar"&&y.target.matches("input[type=search]")&&m(y.target),y.target.matches("textarea[name=draft]")&&(c.draft=y.target.value)}),a.addEventListener("click",async y=>{if(f||y.target===r)return;let I=y.target.closest("button");if(!I)return;let S=I.dataset;if("feeProof"in S)return pc(t,S.feeProof);if("confirmHours"in S)return $(I);if("exportBudget"in S)return oc(n);if(c?.page==="summary"&&S.module==="sessions")return b();if("close"in S){r.close();return}if("back"in S){u(d.pop());return}if("approve"in S){await p(S.approve==="true");return}if(S.open==="summary"){be.openSummary=!0,f=I.disabled=!0;try{await t.refresh()}catch(N){be.openSummary=!1,t.toast(N.message)}finally{f=I.disabled=!1}return}if("open"in S&&S.open!=="dashboard"){g(S);return}if("focus"in S){x(S.focus);return}if("filter"in S){u({...c,filter:S.filter,message:"",scroll:0});return}if("source"in S){be.official=S.source==="official",s();return}if("chart"in S){be.chart=S.chart,a.querySelector(".yd-trend").innerHTML=Qc(n.stats,S.chart);return}if("refresh"in S||S.open==="dashboard"){I.disabled=!0;try{await t.refresh(),t.toast("看板已刷新")}catch(N){I.disabled=!1,t.toast(N.message)}}"retry"in S&&(c.error="",u(c),M()),"copy"in S&&await nf(r,I)}),be.previous){let y=be.previous;if(be.previous=null,y.official!==n.official)return be.official=y.official,be.previous=y,s();d=y.stack,u(y.active)}else be.openSummary&&(be.openSummary=!1,g({open:"summary"}))}function Wm(e,t=[]){return t.map(n=>e.clubs.find(a=>a.id===n)?.name||n).join("、")||"未关联"}function Gm(){return'<p class="yd-no-match" hidden>没有找到匹配的记录</p>'}function Jm(e){return Zc(e,!1)}function Ym(e,t){let n=t.reportYear||"2026";return Zc(e,!0,e.reports.filter(a=>a.date?.startsWith(n+"-")),t)}function Xm(){return Fe("统计年度","2026 年。台账来自本机导入的年度样本，演示申请、会籍、年度额度和现场签到单独标记。")+Fe("如何统计","会员按人员编号跨会去重。活动结束后自动进入台账，联合活动按编号只计一场。体验场可在台账中查阅，年度总结单独统计正式活动。提交申请时预占预算，管理员结算后释放该笔预占，按实付金额入账。")+Fe("训练与宣传","训练以月度台账及已完成的现场场次为准，教练签到与日常打卡不增加会员参训人次。未关联活动的历史宣传只计入全局。")+Fe("演示范围","角色切换用于本机演示，未接入正式鉴权、外部通知及支付系统。")}function Km(e,t){return t.error?`<p class="yd-danger">${e.ctx.esc(t.error)}</p><button class="yd-secondary" data-retry>重新生成</button>`:t.result?tf(e,t):un("正在整理年度数据…")}function Oc(e,t){let{esc:n}=e.ctx,a=e.ledger.find(o=>o.id===t)?.honors??e.honors.filter(o=>o.activity_id===t),s=e.reports.filter(o=>o.activity_id===t);return(a.length?Fe("活动荣誉",dn(["获奖日期","奖项名称","获奖对象","级别","授奖单位"],a.map(o=>[n(o.date),n(o.name),n(o.recipient||o.recipient_name||o.recipient_org||"未填"),n(o.level||"未分级"),n(o.issuer||"未填")]))):"")+(s.length?Fe("关联宣传",dn(["发布时间","报道标题","发布单位","级别"],s.map(o=>[n(o.publishedAt||o.date),Ki(o,n,o.title),n(o.media),n(o.level||"未分级")]))):"")}function Zc(e,t,n=e.honors,a={}){let{esc:s}=e.ctx,i=n.filter(u=>u.activity_id),o=ma(n,"level").map(([u,m])=>`${s(u)} ${m}`).join("　"),l=t?[["宣传篇数",`${n.length} 篇`],["去重媒体",`${ma(n,"media").length} 家`],["已关联活动",`${i.length} 篇`]]:[["获奖总数",`${e.stats.honors} 项`],["已关联活动",`${i.length} 项`]],r=(u,m)=>u.some(b=>b[m]!=null)?We(u.reduce((b,g)=>b+(g[m]??0),0)):"未填",c=t?[...new Set(["2026",...e.reports.map(u=>u.date.slice(0,4))])].sort().reverse():[],d=t?`<span class="yp-tools">
    ${c.length>1?`<select data-report-year aria-label="报道发布年份">${c.map(u=>`<option value="${s(u)}" ${u===(a.reportYear||"2026")?"selected":""}>${s(u)} 年</option>`).join("")}</select>`:""}
    <button class="yd-primary" data-open="mediaImport">${ae("plus",17)}导入报道链接</button>
  </span>`:"",f=t?Fe(`<span class="yp-heading">各平台反响${d}</span>`,dn(["平台","篇数","阅读","点赞","转发"],ma(n,"platform").map(([u,m])=>{let b=n.filter(g=>(g.platform||"未分级")===u);return[s(u==="未分级"?"未标平台":u),m,r(b,"reads"),r(b,"likes"),r(b,"shares")]}))+'<p class="yp-note">阅读、点赞和转发只汇总已登记的互动量。</p>'):"";return(a.message?`<p role="status" class="yp-success">${s(a.message)}</p>`:"")+fa(l)+f+`<div class="yd-muted-box">${o}
    ${t?"<p>关联活动后，报道会同步到对应俱乐部负责人和会员的「俱乐部活动回顾」。</p>":""}</div>`+Rm(t?"搜索标题、发布单位、活动、俱乐部或级别":"搜索奖项、获奖对象或级别")+n.map(u=>{let m=u.数据来源==="演示数据",b=Wm(e,u.club_ids||[]),g=e.ledger.find(p=>p.id===u.activity_id)||e.events.find(p=>p.id===u.activity_id);return`<article class="yd-list-row yd-order">
        <div><b>${s(t?u.title:u.name)}</b>${u.linkImport&&!m?'<span class="yd-tag yd-ok">链接导入</span>':no(m)}</div>
        <p>${s(u.publishedAt||u.date||"日期未填")} · ${s(t?u.media:u.recipient_name||u.recipient_org||u.recipient_ids?.join("、")||b)} · ${s(u.level||"未分级")}</p>
        ${t?`<p>${s(u.platform||"未标平台")}　阅读 ${We(u.reads)}　点赞 ${We(u.likes)}　转发 ${We(u.shares)}</p>${u.evaluation?`<p>反响　${s(u.evaluation)}</p>`:""}`:""}
        ${!t&&u.issuer?`<p>授奖单位　${s(u.issuer)}</p>`:""}
        ${t&&u.url?`<p class="yd-url">${Ki(u,s,u.url)}</p>`:""}
        <div class="yp-relation">${m||u.linkImport&&!u.source_row?"":`<span>${s(Dm(u))}</span>`}
          ${g?`<button class="yd-textbtn" data-open="event" data-id="${s(g.id)}">关联活动 ${s(g.id)}${t?" · "+s(g.name):""} ${ae("right",15)}</button>${t?s(b):""}`:t?"未关联活动":s(b)}
          ${t&&!u.activity_id&&u.url?`<button class="yd-textbtn" data-open="mediaImport" data-id="${s(u.id)}">匹配活动 ${ae("right",15)}</button>`:""}</div>
      </article>`}).join("")+Gm()}function tf(e,t){let{esc:n}=e.ctx,{text:a,label:s,sources:i}=t.result;return`<div class="yd-report-head">
    <b>${ae("summary",17)} ${n(s)}</b><span role="status">请复核后使用</span>
    <button class="yd-primary" data-copy>${ae("copy",16)}复制草稿</button>
  </div>
  <div class="yd-report">
    <div><h3>年度工作汇报草稿</h3>
      <textarea name="draft" aria-label="年度工作汇报草稿">${n(t.draft??a)}</textarea></div>
    <div><h3>数据出处</h3><div class="yd-citations">
      ${i.map(o=>`<button ${ao(ef[o.title]||"info","",["合唱训练","合唱人次"].includes(o.title)?n(e.stats.choir.id):"")}>
        <span>〔${n(o.title)}〕<b>${n(o.value)}</b>${ae("right",14)}</span><small>${n(o.source)}</small>
      </button>`).join("")}
    </div></div>
  </div>`}async function nf(e,t){let n=e.querySelector("[name=draft]"),a=e.querySelector("[role=status]");if(!n.value.trim()){a.textContent="请先填写草稿",n.focus();return}t.disabled=!0;try{await navigator.clipboard.writeText(n.value),a.textContent="草稿已复制"}catch{n.focus(),n.select(),a.textContent="已选中草稿，请按 Ctrl+C 复制"}finally{t.disabled=!1}}var Hm,Em,Pm,Vc,Nm,eo,We,Dm,Bm,$s,ys,to,no,un,_m,be,ef,Wc=W(()=>{Jl();Wn();tc();lc();wc();Fi();Nc();Rt();_c();Hm={plus:"M12 5v14M5 12h14",download:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",dashboard:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",camera:"M3 8a2 2 0 0 1 2-2h3l2-3h4l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",review:"M9 5H6a2 2 0 0 0-2 2v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6",calendar:"M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3M8 3v4m8-4v4M3 10h18M8 15h3",wallet:"M20 8H5.5A2.5 2.5 0 1 1 5 3h12v5M3 5v13a2 2 0 0 0 2 2h15V8M21 12h-5a2 2 0 1 0 0 4h5z",training:"M3 12h4l3-8 4 16 3-8h4",clubs:"M2 21h20M4 21V5l10-2v18m0-13 6 2v11M8 8h2m-2 4h2m-2 4h2",users:"M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M13.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4a4 4 0 0 1 0 7m1 4a4 4 0 0 1 3 4v2",honor:"M6 4h12v5a6 6 0 0 1-12 0zM6 6H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v5m-4 1h8",media:"M4 7h6l9-4v16l-9-4H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M7 15l2 6h4l-2-6M21 9v4M10 7v8",summary:"M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Z",refresh:"M20 10a8 8 0 1 0 0 5m0-11v6h-6",right:"M9 6l6 6-6 6",back:"M15 6l-6 6 6 6",down:"M6 9l6 6 6-6",close:"M6 6l12 12M6 18 18 6",check:"M4 12l5 5L20 6",arrow:"M4 12h16m-6-6 6 6-6 6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 12v4m0-8v.4",copy:"M8 8h13v13H8zM4 16H3V3h13v1",money:"M7 4l5 7 5-7M6 11h12M6 16h12M12 11v10",note:"M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4"};Em=`<svg aria-hidden="true" width="40" height="40" viewBox="0 0 44 44">
  <defs><linearGradient id="yd-flame" x1="0" x2="0.7" y1="0" y2="1"><stop stop-color="#ff9940"/><stop offset="1" stop-color="#ff5122"/></linearGradient></defs>
  <path fill="url(#yd-flame)" d="M3 11Q15 11 22 25Q27 12 42 7L26 39H16Q14 25 3 11Z"/>
  <circle cx="21" cy="9" r="6.8" fill="#ff7629"/>
  <path fill="#ffb343" d="M2 21Q10 25 13 39H6Q7 32 2 21Z"/>
</svg>`,Pm=`<svg class="yd-track" aria-hidden="true" viewBox="0 0 240 128" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="yd-sun" x2="0" y2="1"><stop stop-color="#ffe0a1"/><stop offset="1" stop-color="#ff9847"/></linearGradient></defs>
  <circle cx="185" cy="48" r="30" fill="url(#yd-sun)"/>
  <path d="M0 129Q78 50 155 63T258 27V150H0" fill="#ff712d"/>
  <path d="M255 57Q123 43 104 111T43 144" fill="none" stroke="#fa5022" stroke-width="44"/>
  ${[0,1,2,3,4,5].map(e=>`<path d="M265 ${42+e*8}Q${138+e*11} ${28+e*6} ${85+e*10} 103T-20 ${173+e*12}" stroke="#ffe2ba" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`).join("")}
  <g stroke="#fff8dc" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="146" cy="33" r="5" fill="#fff8dc"/>
    <path d="M120 44l10-6 10 6-12 18-13 2-13-9m37-10 7 9 13-7m-29 13 14 6-8 18" stroke-width="5" fill="none"/>
    <path d="M138 40Q132 40 124 60L131 65 144 48Q145 43 138 40Z" fill="#fff8dc"/>
  </g>
</svg>`,Vc={dashboard:"年度看板",review:"审核中心",settlement:"结算处理",settle:"办理结算",calendar:"活动台账",wallet:"年度预算",clubs:"俱乐部",users:"俱乐部与会员",honor:"年度荣誉明细",media:"宣传报道",mediaImport:"导入报道链接",summary:"AI 年度总结",event:"活动详情",info:"数据说明",ledgerAdd:"新增台账"},Nm=["待审批","已审批"],eo={sessions:["训练次数","次"],hours:["训练课时","课时"],attendances:["参训人次","人次"]},We=e=>e==null?"未填":e.toLocaleString("zh-CN"),Dm=e=>e.source_sheet?`${e.source_sheet}${e.source_row?` · 第 ${e.source_row} 行`:""}`:"台账导入",Bm=e=>!["待审批","已驳回"].includes(e.status),$s=e=>e.status==="待审批",ys=e=>`<span class="yd-tag yd-${$s({status:e})||e==="待结算"?"hot":["报名中","已结算","已报名"].includes(e)?"ok":e==="已驳回"?"bad":"muted"}">${e}</span>`,to=(e,t=e.status)=>e.photoReport?'<span class="yd-tag yd-photo">照片报备</span>':ys(t),no=e=>`<span class="yd-tag ${e?"yd-demo":"yd-muted"}">${e?"演示数据":"台账导入"}</span>`,un=e=>`<div class="yd-empty">${ae("note",27)}${e}</div>`,_m=(e,t)=>t[1]-e[1]||e[0].localeCompare(t[0],"zh-CN");be={official:!1,chart:"attendances",focus:"C21",openSummary:!1};ef={年度:"info",俱乐部:"clubs",会籍:"users",会员:"users",活动:"calendar",训练场次:"training",训练课时:"training",参训人次:"training",训练成本:"training",合唱训练:"training",合唱人次:"training",荣誉:"honor",宣传:"media",年度额度:"wallet",预占:"wallet",实付:"wallet",余额:"wallet"}});function ha(e,t=[]){return e?.length?e.map(n=>{let a=n.quote||t.find(l=>l.id===n.priceId);if(n.covered)return{...ba(n.category,n.unit||""),quantity:String(n.quantityExpression||n.quantity||""),covered:!0,remark:n.remark||""};let s=n.quantity||1,i=n.unitPrice??n.price??(n.amount%s===0?n.amount/s:n.amount),o=n.amount!=null&&n.unitPrice==null&&n.price==null&&n.amount%s!==0;return{...ba(n.category,o?"项":n.unit||a?.unit||(et(n.category)?"课时":"项")),quantity:o?"1":String(n.quantityExpression||s),supplier:n.supplier||a?.supplier||"",supplierId:n.supplierId??a?.supplierId,priceId:a?.id,remark:n.remark||"",freeGuidance:a?.guidance===!0&&a.price===0,value:i==null?"":String(i/100)}}):[ba()]}function sf(e){let t=e.trim().replace(/\s/g,"").replace(/[xX*×＊]/g,"×").replace(/(人|天|次|件|间|晚|趟|课时)(?=×|$)/g,"");if(!/^\d+(?:\.\d{1,3})?(?:×\d+(?:\.\d{1,3})?)*$/.test(t))return null;let n=t.split("×").reduce((s,i)=>s*Number(i),1),a=Math.round(n*1e3);return a<=0||a>1e9||Math.abs(n*1e3-a)>1e-6?null:{quantity:a/1e3,quantityExpression:t.includes("×")?t:void 0}}function oo(e,t){let n=sf(e.quantity),a=e.covered?0:t(e.value),s=et(e.category)&&e.freeGuidance&&e.priceId&&a===0&&e.value.trim()!=="";if(!n&&(!e.covered||e.quantity.trim()))return{error:"数量须为正数，最多三位小数，支持 2×4 这样的写法",field:"quantity"};if(!e.covered&&!e.unit.trim())return{error:"请填写计价单位",field:"unit"};if(!e.covered&&!s&&!a)return{error:"请填写单价，金额须为正数且最多两位小数",field:"value"};let i=e.covered?0:Math.round(a*Math.round(n.quantity*1e3)/1e3);return!e.covered&&!s&&(!i||i>9999999999)?{error:"请核对数量和单价，小计应在 0.01 至 99,999,999.99 元之间",field:"value"}:{...n,unitPrice:a,amount:i}}function Gc(e,t){let n=[];for(let[a,s]of e.entries()){if(io(s))continue;let i=oo(s,t);if(!s.category.trim())return{i:a,error:"请填写费用名称",field:"category"};if(i.error)return{i:a,...i};if(s.covered&&!s.remark.trim())return{i:a,error:"请在备注中填写承担费用的单位",field:"remark"};n.push({...i,category:et(s.category)?"教练指导":s.category.trim(),unit:s.unit.trim(),remark:s.remark.trim(),supplier:s.covered?"":s.supplier.trim(),supplierId:s.covered?void 0:s.supplierId,priceId:s.covered?void 0:s.priceId,covered:s.covered})}return n.length?{rows:n}:{error:"请先选择预算科目，或添加一项自定义费用"}}function ro(e,t,n,a){let s=e.filter(c=>!io(c)).map(c=>oo(c,t)),i=s.reduce((c,d)=>c+(d.amount||0),0),o=a-i,l=s.filter(c=>c.error).length,r=s.length?o<0?"超出 ¥"+n(-o):l?`${l} 项待补全，暂未计入`:"提交后可用 ¥"+n(o):"请选择预算科目";return`<div>${l?"已填小计":"预算合计"} <b>¥${n(i)}</b></div><small class="${o<0?"yl-over":""}">${r}</small>`}function Jc(e,t,n){let a=ke(t);if(!a)return[];if(et(a))return e.filter(co);let s=Ms(a);return e.map(i=>{let o=ke(i.project);if(!o||!lo(i))return null;let l=o===a,r=Math.min(o.length,a.length)>=2&&(o.includes(a)||a.includes(o)),c=s>=0&&s===Ms(o)&&(a==="课时费"||[a,a+"费"].includes(so[s][0]));if(!l&&!r&&!c)return null;let d=(l?6:r?4:2)+(i.unit===n?3:0)-(i.tag==="样表参考"?1:0);return{p:i,score:d}}).filter(Boolean).sort((i,o)=>o.score-i.score).map(i=>i.p)}function of(e,t){return[e.supplier,"¥"+t(e.price)+"/"+ga(e),e.tag==="样表参考"&&e.tag].filter(Boolean).join(" · ")}function Yc(e,{data:t,esc:n,money:a}){if(!ke(e.category))return"<span>按费用名称匹配报价</span>";let s=nd(t,e,""),i=s.find(d=>d.id===e.priceId);if(e.supplierId&&!t.suppliers?.some(d=>d.id===e.supplierId&&d.active!==!1&&d.name===e.supplier&&(!et(e.category)||d.guidance)))return`<button type="button" data-pb-lookup class="pb-stale">${n(e.supplier)} · 档案已变更，请重新选择</button>`;if(e.priceId&&!i)return'<button type="button" data-pb-lookup class="pb-stale">原报价不再适用，请重新选择</button>';if(e.supplier&&!i)return`<span>已填 · ${n(e.supplier)}</span>`;if(et(e.category)){if(!i)return s.length?'<button type="button" data-pb-lookup>从供应商库选择指导人员</button>':"<span>暂无指导人员，可手填预估单价</span>";if(i.price==null)return`<span>已选 · ${n(i.supplier)}${e.value?"":" · 请填写预估单价"}</span>`}let o=i||s[0];if(!o)return"<span>暂无匹配报价，可手填</span>";let l=of(o,a);if(!i&&(e.unit&&o.unit&&o.unit!==e.unit||o.tag==="样表参考"&&o.project!==e.category))return`<button type="button" data-pb-lookup>查看推荐 · ${n(o.project)} · ${n(l)}${s.length>1?" 等 "+s.length+" 项":""}</button>`;let r=i&&e.value.trim()&&o.price===Math.round(Number(e.value)*100)&&ga(o)===e.unit,c=r?"已选":i?"恢复":"推荐";return`<button type="button" data-pb-offer="${n(o.id)}" title="${n([o.project,o.detail].filter(Boolean).join(" · "))}"${r?" disabled":""}>${c} · ${n(l)}</button>`}function Xc(e,t,n){if(e.covered)return"不计入";let a=oo(e,n);return a.error?"—":"¥"+t.money(a.amount)+(a.quantityExpression?`<small>共 ${a.quantity} ${t.esc(e.unit)}</small>`:"")}function Kc(e,t){let n=et(e.category);return`<button type="button" data-pb-lookup ${e.covered?"disabled":""} aria-haspopup="dialog" aria-label="${n?"选择教练":"选择供应商报价"} ${t+1}">${n?"选教练":"选报价"}</button>`}function ed(e,t,n,a){let{esc:s}=n,i=(o,l,r,c,d="")=>`<input name="${o}" value="${s(o==="value"&&e.covered?"":e[o])}" aria-label="${l} ${t+1}" placeholder="${r}" maxlength="${c}" autocomplete="off" ${d}>`;return`<div class="pb-row" data-line="${t}">
    <div class="pb-item"><span class="pb-label">费用名称</span>
      ${i("category","费用名称","填写费用名称",60)}
      <label class="pb-covered"><input type="checkbox" name="covered" ${e.covered?"checked":""}>外部承担</label></div>
    <div class="pb-qty"><span class="pb-label">数量</span>${i("quantity","数量","如 2×4",48)}</div>
    <div class="pb-unit"><span class="pb-label">单位</span>${i("unit","单位","人/天",12)}</div>
    <div class="pb-price"><span class="pb-label">单价（元）</span>
      <div class="pb-in">${i("value","单价",e.covered?"—":"待询价",11,`inputmode="decimal" ${e.covered?"disabled":""}`)}
      ${Kc(e,t)}</div>
      <div class="pb-offer" ${e.covered?"hidden":""}>${Yc(e,n)}</div>
    </div>
    <div class="pb-amount"><span class="pb-label">小计（元）</span><output>${Xc(e,n,a)}</output></div>
    <div class="pb-remark"><span class="pb-label">备注</span>
      <textarea rows="2" name="remark" maxlength="500" aria-label="备注 ${t+1}" placeholder="${e.covered?"填写承担单位":"用途、规格等"}">${s(e.remark)}</textarea></div>
    <button type="button" data-pb-remove aria-label="移除费用 ${t+1}">×</button>
  </div>`}function td(e,t,n,a){let{money:s}=e;return`<section id="yl-budget" class="yl-card">
    <div class="pb-head"><h2>预算明细</h2><span>本队可用余额 <b>¥${s(a)}</b></span></div>
    <div class="pb-presets">${so.map(([i],o)=>`<button type="button" data-pb-add="${o}"><span>＋</span>${i}</button>`).join("")}
      <button type="button" data-pb-add="custom"><span>＋</span>自定义费用</button></div>
    <p class="yl-note">点击科目添加明细，同一科目可以添加多次。数量可填 2×4，表示 2 人共 4 天。</p>
    <div class="pb-headings" aria-hidden="true"><span>费用名称</span><span>数量</span><span>单位</span><span>单价（元）</span><span>小计（元）</span><span>备注</span></div>
    <div data-pb-lines>${t.lines.map((i,o)=>ed(i,o,e,n)).join("")}</div>
    <div class="pb-footer"><span class="yl-note">外部承担的费用不计入本队预算</span></div>
    <p class="yl-error" role="alert" hidden></p>
  </section>`}function rf(e,t){if(et(ke(e.category)||t?.project)){if(!co(t))return!1}else if(!lo(t)||t.id&&ke(e.category)&&!Jc([t],e.category,e.unit).length)return!1;return t.project&&(!ke(e.category)||e.category==="活动物资"&&Ms(t.project)===Ms(e.category))&&(e.category=t.project),Object.assign(e,{supplier:t.supplier,supplierId:t.supplierId,priceId:t.id,freeGuidance:t.guidance===!0&&t.price===0,unit:ga(t),value:t.price==null?"":String(t.price/100)}),!0}function nd(e,t,n){let a=ke(t.category)?Jc(e.prices,t.category,t.unit):e.prices.filter(i=>lo(i)&&ke(i.project)&&(!et(i.project)||co(i)));if(et(t.category)){let i=new Set((e.suppliers||[]).filter(o=>o.guidance===!0&&o.active!==!1).map(o=>o.id));a=a.filter(o=>i.has(o.supplierId))}let s=ke(n);return s?a.filter(i=>[i.supplier,i.project,i.detail].some(o=>ke(o).includes(s))):a}async function lf(e,t,n,a){let{esc:s,money:i,data:o}=e,l=et(t.category),r=document.createElement("dialog");r.className="pb-dialog",r.setAttribute("aria-labelledby","pb-dialog-title"),r.innerHTML=`<header><h2 id="pb-dialog-title">${s(t.category.trim()||"自定义费用")} · ${l?"选择教练":"选择供应商报价"}</h2>
    <button type="button" aria-label="关闭" data-close>×</button></header>
    <div class="pb-tools"><input type="search" placeholder="${l?"搜索教练或指导项目":"搜索供应商或服务项目"}" aria-label="${l?"搜索教练":"搜索供应商报价"}">
      ${l?"<p>仅列出带「指导」标签的供应商。待询价时，选好教练后请填写预估单价。</p>":""}
      <p role="status"></p></div>
    <div class="pb-options"><p>正在加载报价…</p></div>
    ${l?"":`<details class="pb-manual"><summary>手填供应商和单价</summary>
      <form>
        ${ke(t.category)?"":'<label class="pb-manual-project">费用名称<input name="project" maxlength="60" required></label>'}
        <label>供应商<input name="supplier" required maxlength="80" placeholder="供应商名称" value="${s(t.priceId?"":t.supplier)}"></label>
        <label>单价（元）<input name="price" required inputmode="decimal" maxlength="11" placeholder="0.00" value="${s(t.priceId?"":t.value)}"></label>
        <label>单位<input name="unit" required maxlength="12" placeholder="如 人" value="${s(t.unit)}"></label>
        <button type="submit">采用手填报价</button>
        <p role="alert" hidden></p>
      </form>
    </details>`}`;let c=r.querySelector(".pb-options"),d=r.querySelector("[type=search]"),f=r.querySelector("form");function u(g){let p=ga(g),h=g.id===t.priceId&&(g.price==null||p===t.unit&&t.value.trim()&&g.price===a(t.value)),v=[g.project!==t.category&&g.project,g.detail,g.tag==="样表参考"&&g.tag].filter(Boolean).join(" · "),$=g.price==null?"待询价":`预估 ¥${i(g.price)} / ${s(p)}`;return`<article><div><b>${s(g.supplier)}</b>${l?'<span class="pb-guidance">指导</span>':""}
      ${v?`<p>${s(v)}</p>`:""}
      <strong>${$}</strong>
      ${t.unit&&p!==t.unit?`<small>将单位改为${s(p)}，请核对数量</small>`:""}</div>
      <button type="button" data-price-id="${s(g.id)}" ${h?"disabled":""}>${h?"已采用":l?"选择教练":"采用报价"}</button></article>`}let m=[];function b(){m=nd(o,t,d.value),c.innerHTML=m.map(u).join("")||(ke(d.value)?"<p>本科目下没有符合搜索条件的供应商。</p>":l?"<p>暂无指导人员，可返回预算手填预估单价。</p>":"<p>暂无可用报价。可手填供应商、单价和单位。</p>"),c.scrollTop=0}r.querySelector("[data-close]").onclick=()=>r.close(),f&&(f.onsubmit=g=>{g.preventDefault();let p=(f.elements.project?.value||t.category).trim(),h=f.elements.supplier.value.trim(),v=f.elements.unit.value.trim(),$=a(f.elements.price.value);if(!p||!h||!v||!$||et(p)){let M=f.querySelector("[role=alert]");M.textContent=et(p)?"请在预算明细中添加「教练指导」并选择教练。":p?"请填写供应商、单位和大于 0 的单价，单价最多两位小数。":"请填写费用名称。",M.hidden=!1;return}let k=o.suppliers?.find(M=>ke(M.name)===ke(h));r.close(),n({project:p,supplier:k?.name||h,supplierId:k?.id,price:$,unit:v})}),document.body.append(r),r.onclose=()=>r.remove(),r.showModal();try{let g=await e.fresh();if(!r.open)return;o.prices=g.prices,o.suppliers=g.suppliers}catch{if(!r.open)return;r.querySelector("[role=status]").textContent="报价刷新失败，当前显示打开申请时的记录。"}d.oninput=b,c.onclick=g=>{let p=g.target.closest("[data-price-id]");if(!p||p.disabled)return;let h=m.find(v=>v.id===p.dataset.priceId);h&&(r.close(),n(h))},b(),f&&!m.length&&!ke(d.value)&&(r.querySelector(".pb-manual").open=!0)}function ad(e,t,n,a,s){let i=e.querySelector("#yl-budget"),o=n.lines,l=i.querySelector("[data-pb-lines]");function r(){e.querySelector(".yl-totals").innerHTML=ro(o,a,t.money,s)}function c(d,f){if(l.innerHTML=o.map((u,m)=>ed(u,m,t,a)).join(""),r(),f){let u=l.querySelector(`[data-line="${d}"] [name="${f}"]`);u.focus({preventScroll:!0}),u.select(),(u.getBoundingClientRect().bottom>innerHeight-100||u.getBoundingClientRect().top<80)&&u.scrollIntoView({block:"center"})}}i.oninput=d=>{let f=d.target.closest("[data-line]");if(!f)return;let u=Number(f.dataset.line),m=o[u],{name:b,value:g,checked:p}=d.target;if(b==="category"&&ke(m.category)&&ke(m.category)!==ke(g)&&(m.priceId||m.supplier)){let h=t.data.prices.find(v=>v.id===m.priceId);h&&h.price===a(m.value)&&(m.value="",f.querySelector("[name=value]").value=""),m.priceId=void 0,m.supplierId=void 0,m.supplier="",m.freeGuidance=!1}if(m[b]=b==="covered"?p:g,b==="covered")return c(u,p?"remark":"value");b==="category"&&(f.querySelector(".pb-in button").outerHTML=Kc(m,u)),["category","unit","value"].includes(b)&&(f.querySelector(".pb-offer").innerHTML=Yc(m,t)),f.querySelector("output").innerHTML=Xc(m,t,a),r()},i.onclick=d=>{let f=d.target.closest("button");if(!f)return;let u=e.querySelector(".yl-error");if(u&&(u.hidden=!0),f.hasAttribute("data-pb-add")){let h=so[f.dataset.pbAdd],v=o.findIndex(io);if(v<0&&o.length>=30)return t.toast("最多添加 30 项费用");let $=v<0?o.length:v;return o[$]=ba(...h||[]),c($,h?"quantity":"category")}let m=f.closest("[data-line]");if(!m)return;let b=Number(m.dataset.line),g=o[b];if(f.hasAttribute("data-pb-remove"))return o.splice(b,1),o.length||o.push(ba()),c();function p(h){if(!h||!i.isConnected)return;let v=g.unit;if(!rf(g,h))return t.toast("报价缺少供应商、单价或单位，请重新选择");v&&g.unit!==v&&t.toast("报价单位已改为"+g.unit+"，请核对数量"),c(b,h.price==null?"value":g.category?"quantity":"category")}f.hasAttribute("data-pb-lookup")?lf(t,g,p,a):f.dataset.pbOffer&&p(t.data.prices.find(h=>h.id===f.dataset.pbOffer))}}function sd(e,{esc:t,money:n},a){let s=e.covered?"外部承担":e.unitPrice!=null?`${e.quantityExpression||e.quantity} ${e.unit} × ¥${n(e.unitPrice)}`:"",i=e.supplier||e.quote?.supplier,o=e.quote?[e.quote.project!==e.category&&e.quote.project,e.quote.tag==="样表参考"&&e.quote.tag,e.quote.price==null?"":`预估 ¥${n(e.quote.price)} / ${ga(e.quote)||"次"}`].filter(Boolean).join(" · "):"";return`<div class="pb-detail"><div class="yl-row"><b>${t(e.category)}</b>
    <span>${e.covered?"不计入":"¥"+n(e.amount)+(e.actual!=null&&!a?" · 实付 ¥"+n(e.actual):"")}</span></div>
    ${[s,[i,o].filter(Boolean).join(" · "),e.remark].filter(Boolean).map(l=>`<p class="yl-note">${t(l)}</p>`).join("")}</div>`}var so,af,ke,et,Ms,ba,io,lo,co,ga,uo=W(()=>{so=[["报名费","人"],["保险费","人"],["补给费","批"],["交通费","趟"],["住宿费","间夜"],["餐饮费","人次"],["体检费","人"],["活动物资","批"],["安保费","人/天"],["保洁费","次"],["人员补贴","人/天"],["不可预估","项"],["教练指导","课时"]],af=[/报名|参赛费/,/保险|投保|意外险/,/补给|补给品|饮用水|矿泉水|能量棒/,/交通|包车|用车|客运|高铁|大巴|车票/,/住宿|酒店|宾馆|客房/,/餐饮|午餐|晚餐|用餐|餐费|盒饭|工作餐/,/体检|健康检查/,/物资|器材|装备|队服|服装|拔河服|拔河鞋|运动服|演出服|球衣|球鞋|奖品|奖牌/,/安保|保安|秩序维护/,/保洁|清洁|清扫/,/补贴|劳务费|人员补助|志愿者补助/,/不可预估|预备费/,/教练指导|课时费|授课费|讲课费|教练费|指导费/],ke=e=>String(e||"").normalize("NFKC").replace(/\s+/g,"").toLowerCase(),et=e=>ke(e)==="教练指导",Ms=e=>af.findIndex(t=>t.test(e)),ba=(e="",t="")=>({category:e,unit:t,quantity:"1",value:"",remark:"",supplier:"",covered:!1}),io=e=>!e.category&&!e.unit&&!e.value&&!e.supplier&&!e.remark&&!e.covered&&e.quantity==="1";lo=e=>ke(e?.supplier)&&ke(e.unit)&&Number.isSafeInteger(e.price)&&e.price>0,co=e=>e?.guidance===!0&&e.active!==!1&&e.id&&e.supplierId&&ke(e.supplier)&&(e.price==null||Number.isSafeInteger(e.price)&&e.price>=0),ga=e=>e.unit||(e.guidance?"课时":"")});function id({esc:e},t){return`<section class="nt-panel">
    <div class="nt-icon">${cf}</div>
    <div><h3>${t.imported?"已填入识别结果":"导入红头文件或活动方案"}</h3>
    <p>${t.imported?e(t.imported):"支持图片、PDF、DOCX、TXT。本机解析，每次最多 6 个文件，共 15 MB。"}</p></div>
    <div class="nt-controls">
      <input type="file" data-nt-files hidden multiple aria-label="选择活动通知" accept=".jpg,.jpeg,.png,.webp,.pdf,.docx,.txt">
      <button type="button" data-nt-paste>粘贴正文</button>
      <button type="button" data-nt-upload class="nt-primary">${t.imported?"重新导入":"上传文件解析"}</button>
    </div></section>`}function df(e){return new Promise((t,n)=>{let a=new FileReader;a.onload=()=>t({name:e.name,base64:a.result.split(",")[1]}),a.onerror=()=>n(Error("文件读取失败，请重新选择。")),a.readAsDataURL(e)})}function od(e,t,n,a,s){let i=e.querySelector("[data-nt-files]");e.querySelector("[data-nt-upload]").onclick=()=>i.click(),e.querySelector("[data-nt-paste]").onclick=()=>o([]),i.onchange=()=>{let l=[...i.files];i.value="",l.length&&o(l)};function o(l){let{esc:r,money:c}=t,d=document.createElement("dialog");d.className="nt-dialog",d.setAttribute("aria-labelledby","nt-title"),d.innerHTML=`<header><div><h2 id="nt-title">核对活动方案</h2>
      <p>${r(a.name)} · ${l.length?r(l.map(w=>w.name).join("、")):"粘贴通知或方案正文"}</p></div>
      <button type="button" data-close aria-label="关闭">×</button></header>
      <div class="nt-body">
        <div role="status" data-busy hidden>正在本机识别文件，请稍候…</div>
        <p role="alert" hidden></p>
        <section data-preview></section>
        <details><summary>查看或修正原文</summary>
          <textarea aria-label="通知原文" rows="9" maxlength="80000" placeholder="粘贴通知正文，可包含活动名称、时间、地点、团队及预算明细"></textarea>
          <button type="button" data-parse>解析正文</button>
        </details>
      </div>
      <footer><span>仅填入勾选的内容，提交前可继续修改。</span>
        <button type="button" data-close>取消</button><button type="button" data-apply disabled class="nt-primary">填入申请</button></footer>`,document.body.append(d);let f=w=>d.querySelector(w),u=f("textarea"),m=f("details"),b=f("[data-preview]"),g=f("[data-apply]"),p=f("[data-parse]"),h=f("[role=alert]"),v=null;function $(){let w=b.querySelector('input[value="activityType"]')?.checked?v.fields.activityType:n.activityType;for(let x of Object.keys(Ye)){let y=b.querySelector(`input[value="${x}"]`);y&&(y.disabled=w!==Te)}g.disabled=!v||!b.querySelector("input:enabled:checked")}function k({fields:w,total:x,lines:y,warnings:I},S){let N=(H,C,P,D)=>`<label class="nt-row">
        <input type="checkbox" value="${H}" ${D?"":"checked"}>
        <span>${C}${D?"<small>将替换原值</small>":""}</span><strong>${r(P)}</strong></label>`,T=Object.entries(po).filter(([H])=>w[H]!=null&&w[H]!=="").map(([H,C])=>N(H,H==="handler"&&S?"经办人（当前负责人）":C,w[H],n[H]!==""&&n[H]!=null&&String(n[H])!==String(w[H]))).join(""),j=y.reduce((H,C)=>H+C.amount,0),L=y.map(H=>[H.category,H.covered?"外部承担":(H.unitPrice!=null?(H.quantityExpression||H.quantity)+H.unit+" × ¥"+c(H.unitPrice)+" = ":"")+"¥"+c(H.amount),H.supplier,H.remark].filter(Boolean).join("　")).join(`
`),A=y.length?N("lines","本队预算",L,n.lines.some(H=>H.category||H.value)):"";b.innerHTML=`<div class="nt-summary"><span>全案合计 · 仅供核对<b>${x==null?"未识别":"¥"+c(x)}</b></span>
        <span>${r(a.name)}预算<b>${y.length?"¥"+c(j):"待核对"}</b></span></div>
        ${I.length?`<ul>${I.map(H=>`<li>${r(H)}</li>`).join("")}</ul>`:""}
        ${T||A?T+A:"<p>未识别到可填项，请核对原文后重新解析。</p>"}`,m.open=!(T||A),p.textContent="重新解析正文",f(".nt-body").scrollTop=0,$()}async function M(w){v=null,b.replaceChildren(),$(),p.disabled=!0,u.readOnly=!0,m.hidden=w,f("[data-busy]").hidden=!1,h.hidden=!0;try{if(w&&(l.length>6||l.reduce((N,T)=>N+T.size,0)>15*1024*1024))throw Error("每次最多 6 个文件，合计不超过 15 MB。");let x=w?{files:await Promise.all(l.map(df))}:{text:u.value};if(!d.open||(v=await t.act("notice.parse",x),!d.open))return;let y=v.fields,I=t.data.people?.find(N=>N.id===t.role)?.name,S=!!(I&&!n.handler&&!y.handler&&Object.keys(y).length);S&&(y.handler=I),!y.capacity&&y.plannedParticipants>0&&y.plannedParticipants<=1e4&&(y.capacity=y.plannedParticipants,v.warnings.push("原文未单列报名名额，已按计划参与人数建议 "+y.capacity+" 人，可取消勾选或填入后修改。")),u.value=v.text,k(v,S)}catch(x){h.textContent=x.message,h.hidden=!1,m.open=!0}finally{m.hidden=!1,u.readOnly=!1,p.disabled=!1,f("[data-busy]").hidden=!0}}u.oninput=()=>{v=null,b.replaceChildren(),$()},b.onchange=$,p.onclick=()=>M(!1),g.onclick=()=>{if(!v||!e.isConnected)return d.close();let w=[...b.querySelectorAll("input:enabled:checked")].map(y=>y.value);for(let y of w)y==="lines"?n.lines=ha(v.lines,t.data.prices):Object.hasOwn(po,y)&&(n[y]=String(v.fields[y]));let x=["date","startTime","location","capacity","plannedParticipants","plannedPerformers"].filter(y=>!n[y]).map(y=>po[y]);n.lines.some(y=>y.category&&(y.value||y.covered))||x.push("本队预算"),n.imported=`共 ${w.length} 项。${x.length?"导入时待核实的内容包括"+x.join("、")+"。":"请核对时间、参加人数和本队预算。"}`,n.applied="",n.preview=n.missing=null,d.close(),s()},d.querySelectorAll("[data-close]").forEach(w=>w.onclick=()=>d.close()),d.onclose=()=>d.remove(),d.showModal(),l.length?M(!0):(m.open=!0,u.focus())}}var po,cf,rd=W(()=>{uo();_t();po={name:"活动名称",activityType:"活动类型",...Ye,level:"活动级别",date:"活动日期",startTime:"开始时间",endDate:"结束日期",endTime:"结束时间",location:"活动地点",organizer:"主办组织",implementer:"开展单位",handler:"经办人",purpose:"活动目的",attendees:"参加人员",plannedParticipants:"计划参与人数",plannedPerformers:"计划演员人数",capacity:"报名名额",deadline:"报名截止",plan:"活动方案"},cf=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z M14 2v6h6M8 12h8M8 16h6"/></svg>`});function ld(e){return e.date||e.start_date||String(e.year||e.date_raw||"")}function pf({money:e,esc:t},n,a){let s='<div class="mc-title"><h2 id="lr-training-title">训练统计</h2></div>';if(!n.length)return s+'<p class="mc-soft-empty">所选年份暂无训练台账或已完成的训练。</p>';let i=Qt(n),o=Qt(n.filter(b=>b.sessionId==null)).sessions,l=a.filter(b=>!b.completed).length,r=[`历史台账 ${o} 场`,`已结课 ${i.sessions-o} 场`,l&&`${l} 场待结课未计入`].filter(Boolean).join(" · "),c=b=>b.cost==null?"未填":`¥${e(b.cost)}${b.missing?"（部分）":""}`,d=["训练场次","训练课时","参训人次","去重人数"],f=b=>[b.sessions,b.hours,b.attendances,b.people].map(g=>g==null?"—":g.toLocaleString("zh-CN")),u=new Map;for(let b of n){let g=b.year*100+b.month;u.has(g)||u.set(g,[]),u.get(g).push(b)}let m=[...u.keys()].sort((b,g)=>g-b).map(b=>{let g=u.get(b),p=g[0],h=Qt(g),v=p.source_row?`台账第 ${t(p.source_row)} 行`:"已完成训练";return`<tr><th scope="row">${t(p.year)} 年 ${t(p.month)} 月<small>${v}</small></th>
      ${f(h).map(($,k)=>`<td data-label="${d[k]}">${$}</td>`).join("")}
      <td class="lr-cost">${c(h)}</td></tr>`}).join("");return`${s}<section class="mc-sheet lr-training" aria-labelledby="lr-training-title">
    <div class="mc-score-items">${f(i).map((b,g)=>`<div><b>${b}</b><small>${d[g]}</small></div>`).join("")}</div>
    ${a.length?`<p class="yl-note">${r}</p>`:""}
    ${i.people==null?'<p class="yl-note">部分台账缺少签到名单，无法统计去重人数。</p>':""}
    <details class="mc-point-log">
      <summary>月度明细<span>训练成本　${c(i)}</span></summary>
      <table aria-label="按月统计训练"><thead><tr><th>月份</th>${d.map(b=>`<th>${b}</th>`).join("")}<th>训练成本</th></tr></thead>
        <tbody>${m}</tbody></table>
    </details>
  </section>`}function mf({esc:e},t){if(!t.length)return"";let n=a=>`<article class="lr-session" data-session-id="${e(a.id)}">
    <button type="button" data-module="sessions" data-session="${e(a.id)}" class="lr-session-open" title="查看场次详情" aria-haspopup="dialog">
      <span><b>${e(a.title)}</b><small>${e(a.date)}　${e(a.slot||a.time)} <span>${e(a.hours)} 课时 · ${e(a.attendances)} 人签到</span></small></span>
      <span class="yl-tag ${a.completed?"green":"violet"}">${a.completed?"已结课":"待结课"}</span>
    </button>
    ${a.completed&&a.coachProof?'<button type="button" class="yl-btn soft small" data-do="viewTrainingProof" aria-haspopup="dialog">查看打卡照片</button>':""}
  </article>`;return`<div class="mc-title"><h2>训练场次回顾<span class="mc-total">${t.length}</span></h2></div>
    <div class="mc-sheet lr-sessions">
      ${t.slice(0,3).map(n).join("")}
      ${t.length>3?`<details class="mc-extra"><summary>更早的训练 · ${t.length-3} 场</summary>${t.slice(3).map(n).join("")}</details>`:""}
    </div>`}function cd(e,t={},n=Va(e.data)){let{data:a,esc:s}=e,i=a.clubs.find(v=>v.id===a.managedClubId),o=nn(a,n),l=n.training.past,r=new Map(o.map(v=>[v.id,v])),c=[...a.trainingHub.history,...a.trainingHub.rows].filter(v=>v.club_id===i.id),d=[...new Set([...o,...a.honors,...c,...l].map(tn).filter(Boolean))].sort().reverse(),f=d.includes(t.mode)?t.mode:"all",u=v=>f==="all"||tn(v)===f,m=o.filter(u),b=m.filter(v=>v.isTeachingRecord).length,g=l.filter(u),p=a.honors.filter(u).sort(uf),h=d.length?`<div class="mc-modes" role="group" aria-label="回顾年份">
    ${["all",...d].map(v=>`<button data-do="filter" data-mode="${v}" aria-pressed="${v===f}">${v==="all"?"全部年份":v+" 年"}</button>`).join("")}
  </div>`:"";return`<div class="lr-review">
    <section class="mc-season"><div><small>${s(i.name)}</small><h2>${f==="all"?"历年回顾":f+" 年回顾"}</h2></div>
      <div><b>${m.length-b}</b> 场活动</div>
      ${b?`<div class="lr-teaching"><b>${b}</b> 条授课记录</div>`:""}
      <div><b>${p.length}</b> 项荣誉</div></section>
    <div class="lr-toolbar">${h}
      <button type="button" data-module="attendanceLog" data-year="${f}" aria-haspopup="dialog" class="yl-btn soft small">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 3v17h17M9 15v-5m5 5V5m5 10v-3"/></svg>
        签到统计
      </button>
    </div>
    ${pf(e,c.filter(u),g)}
    ${mf(e,g)}
    <div class="mc-title"><h2>俱乐部荣誉<span class="mc-total">${p.length}</span></h2>
      <button type="button" class="yl-btn soft small" data-do="addHonor" aria-haspopup="dialog"><span aria-hidden="true">＋</span>填写荣誉</button>
    </div>
    ${p.length?`<div class="mc-badges">${p.map(v=>Wa(e,v,r.get(v.activity_id))).join("")}</div>`:'<p class="mc-soft-empty">暂无荣誉记录。点击「填写荣誉」可关联已结束的活动。</p>'}
    ${mr(e,i)}
    <div class="mc-title"><h2>俱乐部活动回顾<span class="mc-total">${m.length}${b?" 条":""}</span></h2></div>
    ${m.length?wn(e,m):'<p class="mc-soft-empty">暂无已结束的活动。</p>'}
  </div>`}function dd(e,t){let{data:n,esc:a,money:s}=e,i=nn(n),o=i.find(d=>d.id===t),l=na(e,t,i);if(!o||o.isTeachingRecord)return l;if(o.isSample)return l+`<div class="mc-detail"><button class="mc-poster-link" data-go="detail" data-id="${a(o.id)}">查看体验场名单<span>${a(lt(o))} →</span></button></div>`;let r=!!o.date,c=[["预算",o.budget],[r?"已结算金额":"实付",r&&o.status!=="已结算"?null:o.actual]].filter(([,d])=>d!=null);return!c.length&&!r&&!o.settlementStatus?l:l+`<div class="mc-detail">
    ${o.settlementStatus?`<p>${o.settlementStatus==="待结算"?"待管理员结算":"已结算"}</p>`:""}
    ${c.length?`<section class="mc-numbers">${c.map(([d,f])=>`<div><b>¥${s(f)}</b><span>${d}</span></div>`).join("")}</section>`:""}
    ${r?`<button class="mc-poster-link" data-go="detail" data-id="${a(o.id)}">查看活动申请单<span>${a(lt(o))} →</span></button>`:""}
  </div>`}var uf,ud=W(()=>{sn();an();bi();_a();uf=(e,t)=>ld(t).localeCompare(ld(e))});function pd({data:e,role:t,roles:n,esc:a,money:s},i){let{managedClubId:o,trainingHub:l}=e,r=e.events.filter(p=>p.clubId===o&&!p.isSample),c=l.requests.filter(p=>p.clubId===o&&p.applicant===t),d=p=>a(p?.slice(0,16)),f=(p,h)=>a(h&&h!==p?p+" 至 "+h:p),u=(p,h,v,$,k)=>{let M=v.sort((w,x)=>+(x.status==="待审批")-+(w.status==="待审批"));return`<section aria-labelledby="la-${h}">
      <div class="la-heading"><h2 id="la-${h}">${p}</h2><span class="yl-tag">${v.length}</span></div>
      ${M.map($).join("")||`<p class="yl-card yl-note">${k}</p>`}
    </section>`};function m({title:p,state:h,details:v,submitted:$,applicant:k,reviewed:M,note:w,next:x,release:y,progress:I,action:S,label:N}){let T=h==="待审批",j=h==="已通过",L=(A,H,C)=>`<li class="${H}"><span>${A}</span><small>${C}</small></li>`;return`<article class="yl-card la-card">
      <div class="yl-row"><h3>${a(p)}</h3><span class="yl-tag ${T?"":j?"green":"red"}">${a(h)}</span></div>
      ${v}
      <ol class="la-steps" aria-label="审批流程">
        ${L("已提交","done",d($))}
        ${L(T?"管理员审批":j?"管理员已通过":"管理员"+h,T?"current":j?"done":"returned",T?"等待审核":d(M))}
        ${j?L(y,"done",a(I)):T?L(x,"later","通过后自动办理"):L("待修改","later","修改后重新提交")}
      </ol>
      ${T?`<p class="la-opinion">${a(I)}</p>`:w?`<p class="la-opinion ${j?"accepted":"rejected"}">${j?"审批意见":"退回原因"} · ${a(w)}</p>`:""}
      <footer class="yl-row"><span class="yl-note">申请人 · ${a(k)}</span>
        <button class="yl-link" ${S}>${N}${i("next",15)}</button></footer>
    </article>`}function b(p){let h=p.logs.findLast(M=>M.action==="提交申请"||M.action==="重新提交"),v=p.status==="待审批"?null:p.logs.findLast(M=>M.action==="审批通过并发布"||M.action==="驳回并释放预占"),$=["待审批","已驳回"].includes(p.status)?p.status:"已通过",k=p.startTime&&p.endTime?p.startTime+"–"+p.endTime:p.time;return m({title:p.name,state:$,submitted:h?.at,applicant:h?.actor||p.publisher,reviewed:v?.at,note:v?.note,next:"待发布",release:"已发布",progress:$==="待审批"?"预算已预占，方案与预算一起审批，通过后开放报名。":lt(p),details:`<p class="la-info">${i("events",15)}${f(p.date,p.endDate)} ${a(k)}</p>
        <p class="la-info">申请预算 <strong>¥${s(p.budget)}</strong> · ${p.lines.length} 项明细</p>`,action:`data-go="detail" data-id="${a(p.id)}"`,label:$==="已驳回"?"查看并修改":"查看方案与预算"})}function g(p){let h=p.slots??[p.slot],v=p.days.length*h.length,$=l.sessions.filter(w=>w.requestId===p.id&&w.completed).length,k=l.cancelled.filter(w=>w.requestId===p.id).length,M=[$&&`已结课 ${$} 场`,k&&`已取消 ${k} 场`].filter(Boolean).join(" · ");return m({title:p.title,state:p.status,submitted:p.submittedAt,applicant:n[p.applicant]?.name||p.applicant,reviewed:p.reviewedAt,note:p.note,next:"待排课",release:"已排课",progress:p.status==="待审批"?"审批通过后将锁定场地，并通知本队会员。":M||`已发布 ${v} 场`,details:`<p class="la-info">${i("events",15)}${f(p.date,p.endDate||p.days.at(-1))} ${a(h.join("、"))}</p>
        <p class="la-info">${a(p.location)} · ${v} 场 · 每场 ${a(p.hours)} 课时</p>`,action:`data-module="trainingApply" data-request="${a(p.id)}"`,label:p.status==="已退回"?"查看并修改":"查看训练申请"})}return`<div class="la-grid">
    ${u("活动方案与预算","events",r,b,"暂未提交活动方案和预算。")}
    ${u("训练申请","training",c,g,"暂未提交训练申请。直接排期的场次可在「训练排期」查看。")}
  </div>`}var md=W(()=>{an()});function ff({esc:e},t){let{rows:n,year:a}=t,s=mo(t),i=o=>{let l=`<span>${e(o.name)} <small>${e(o.id)}</small></span>`,r=fd(o);return`<tr>
      <th scope="row">${s&&!r?`<label><input type="checkbox" name="nominee" value="${e(o.id)}">${l}</label>`:l}${r?`<small>${e(r)}</small>`:""}</th>
      <td>${xs(o.activities)}</td><td>${xs(o.trainings)}</td><td>${o.honors.length}</td>
    </tr>`};return`<div class="yl-heading">
    <h2>俱乐部会员清单</h2>
    <span class="yl-tag">${n.length} 人</span>
  </div>
  <section class="yl-card ln-roster" aria-label="俱乐部会员清单">
    <div class="yl-row">
      <h3>${e(a)} 年参与情况</h3>
      <input type="search" aria-label="搜索会员姓名或编号" placeholder="姓名或编号" autocomplete="off">
    </div>
    ${s?`<p class="yl-note">勾选年度优秀会员候选人，最多可选 ${s} 人。</p>`:""}
    <div class="ln-scroll">
      <table aria-label="本俱乐部会员年度参与情况">
        <thead><tr><th>会员</th><th>活动到场</th><th>训练签到</th><th>关联荣誉</th></tr></thead>
        <tbody>${n.map(i).join("")}</tbody>
      </table>
      <p class="yl-note" ${n.length?"hidden":""}>${n.length?"未找到匹配的会员":"暂无会员"}</p>
    </div>
  </section>`}function bf({esc:e},t){let{rows:n,year:a,limit:s}=t,i=bd(t),o=n.filter(l=>l.nomination).map(l=>{let r=l.nomination,c=r.status==="已通过"?"green":r.status==="待审核"?"violet":"grey";return`<article data-person="${e(l.id)}">
      <div class="yl-row"><b>${e(l.name)} <small>${e(l.id)}</small></b>
        <span class="yl-tag ${c}">${e(r.status)}</span>
      </div>
      <p class="yl-note">${r.reviewedAt?"审核时间":"提报时间"}　${e(r.reviewedAt||r.submittedAt)}</p>
      ${r.reason?`<p class="yl-note">推荐理由　${e(r.reason)}</p>`:""}
      ${r.note?`<p class="yl-note">审核意见　${e(r.note)}</p>`:""}
    </article>`}).join("");return`<div class="yl-heading">
    <h2>${e(a)} 年度优秀会员</h2>
    <span class="yl-tag">剩余 ${i} 人</span>
  </div>
  <section class="yl-card ln-awards" aria-label="提报年度优秀会员">
    <div class="yl-row">
      <h3>本年度可提报 ${s} 人</h3>
      <button class="yl-link" type="button" data-do="refresh">刷新</button>
    </div>
    <p class="yl-note">按会员人数的 10% 向下取整，有会员的俱乐部至少 1 名。管理员在「年度优秀会员」中直接审核。</p>
    ${o}
    ${mo(t)?`<div class="ln-submit">
      <div class="ln-preview" aria-live="polite"></div>
      <div class="ln-reason"></div>
      <p class="yl-error" role="alert" hidden></p>
      <button class="yl-btn" type="submit" disabled>提报年度优秀会员</button>
    </div>`:`<p class="yl-note ln-limit">${s&&!i?"本年度提报名额已用完":"暂无可提报的会员"}</p>`}
  </section>`}function hd(e){let t=e.data.nominations;return e.role!=="M002"||!t?"":`<form class="ln-nomination">${ff(e,t)}${bf(e,t)}</form>`}function gd(e,t){let n=e.querySelector(".ln-nomination");if(!n||t.role!=="M002")return;let a=n.querySelector("input[type=search]"),s=n.querySelectorAll("tbody tr");a.onkeydown=$=>{$.key==="Enter"&&$.preventDefault()},a.oninput=()=>{let $=a.value.trim().toLowerCase(),k=0;for(let M of s)M.hidden=!M.cells[0].textContent.toLowerCase().includes($),M.hidden||k++;n.querySelector(".ln-scroll p").hidden=k>0,n.querySelector(".ln-scroll").scrollTop=0};let{esc:i,act:o,refresh:l,toast:r}=t,c=t.data.nominations,d=mo(c);if(!d){n.onsubmit=$=>$.preventDefault();return}let f=new Map(c.rows.map($=>[$.id,$])),u=[...n.querySelectorAll("[name=nominee]")],m=()=>u.filter($=>$.checked).map($=>$.value),b=n.querySelector(".ln-preview"),g=n.querySelector(".ln-reason"),p=n.querySelector("[type=submit]"),h=n.querySelector("[role=alert]");function v(){let $=m();h.hidden=!0,p.disabled=!$.length||$.length>d;for(let k of u)k.disabled=!k.checked&&$.length>=d;b.innerHTML=$.map(k=>{let M=f.get(k);return`<div class="yl-roll"><div class="yl-row">
        <b>${i(M.name)} · ${i(k)}</b>
        <button class="yl-link" type="button" data-remove="${i(k)}">移除</button>
      </div>活动到场 ${xs(M.activities)} 场 · 训练签到 ${xs(M.trainings)} 场
      ${M.honors.map(w=>`<p>${i([w.personal?"个人荣誉":"活动荣誉",w.level,w.name,w.activityName].filter(Boolean).join(" · "))}</p>`).join("")}
      </div>`}).join(""),$.length?g.firstChild||(g.innerHTML=`<label class="yl-field"><span>推荐理由 <small>${d>1?"选填，多人提报时共用":"选填"}</small></span>
      <textarea name="reason" rows="2" maxlength="300" placeholder="可填写参与表现或获奖情况"></textarea>
    </label>`):g.replaceChildren()}for(let $ of u)$.onchange=v;b.onclick=$=>{let k=u.find(M=>M.value===$.target.dataset.remove);!k||p.disabled||(k.checked=!1,v())},n.onsubmit=async $=>{$.preventDefault();let k=m();if(p.disabled||!k.length||k.length>d)return;let M=n.elements.reason;p.disabled=M.disabled=!0;for(let w of u)w.disabled=!0;h.hidden=!0;try{await o("merit.nominate",{clubId:c.clubId,people:k,reason:M.value.trim()})}catch(w){M.disabled=!1,v(),h.textContent=w.message,h.hidden=!1;return}try{await l()}catch{return r("提报成功，请刷新查看最新记录")}r("已提报，等待管理员审核")}}var fd,xs,bd,mo,vd=W(()=>{fd=e=>["待审核","已通过"].includes(e.nomination?.status)?e.nomination.status:e.blocked?"已提报或已评优":"",xs=e=>e.filter(t=>t.attended).length,bd=e=>Math.max(0,e.limit-e.used),mo=e=>Math.min(bd(e),e.rows.filter(t=>!fd(t)).length)});async function $d(e,t){let n=e.data.honors.find(s=>s.id===t),{image:a}=await e.act("honor.view",{id:t});Da(a,n?.name||"荣誉证书")}function hf({data:e,esc:t},n){if(!n)return"";if(n.status!=="已归档")return`<p class="rh-info">已确认到场 ${n.signups.filter(d=>d.attended&&d.status==="已报名").length} 人。签到或经负责人确认到场的会员可以在「回顾」中查看荣誉和证书。</p>`;let a=new Set(e.memberships.filter(c=>n.club_ids.includes(c.club_id)).map(c=>c.person_id)),s=new Set(e.memberships.filter(c=>c.club_id===e.managedClubId).map(c=>c.person_id)),i=e.honors.find(c=>c.activity_id===n.id&&c.participant_ids),o=new Set(i?.participant_ids),l=c=>o.has(c.id)?2:s.has(c.id)?1:0,r=e.people.filter(c=>a.has(c.id)).sort((c,d)=>l(d)-l(c));return`<div class="rh-people">
    <label class="yl-field"><span>确认参与会员 <small data-count>已选 ${o.size} 人</small></span>
      <input type="search" placeholder="搜索姓名或会员编号" aria-label="搜索参与会员"></label>
    <div class="rh-list">${r.map(c=>`<label>
      <input type="checkbox" name="participant_ids" value="${t(c.id)}" ${o.has(c.id)?"checked":""}>
      <span>${t(c.name)} <small>${t(c.id)}</small></span></label>`).join("")}
      <p hidden class="yl-note">未找到匹配的会员</p></div>
    <p class="yl-note">${i?"已带入上次确认的名单，请核对。":"历史台账只有人数，请勾选实际参与会员。"}只有勾选的会员能看到这项荣誉和证书。</p>
  </div>`}function yd(e,t,n,a){let s=n.filter(w=>!w.isTeachingRecord);if(!s.length)return e.toast("本俱乐部暂无已结束或已归档的活动可关联");let{data:i,esc:o}=e,l=i.clubs.find(w=>w.id===i.managedClubId),r=document.createElement("dialog");r.className="rh-dialog",r.setAttribute("aria-labelledby","rh-title"),r.innerHTML=`<form>
    <header><h2 id="rh-title">填写荣誉</h2><span>${o(l.name)}</span>
      <button type="button" aria-label="关闭" data-close>×</button></header>
    <div class="rh-scroll"><fieldset>
      <label class="yl-field"><span>关联活动</span>
        <select required name="id"><option value="">请选择已结束或已归档的活动</option>
          ${s.map(w=>`<option value="${o(w.id)}">${o(w.date||w.start_date||w.year)} · ${o(w.name)}</option>`).join("")}
        </select>
      </label>
      <div data-audience></div>
      <label class="yl-field"><span>奖项名称</span><input required name="name" maxlength="100" placeholder="如 群众合唱大赛一等奖"></label>
      <div class="yl-pair">
        <label class="yl-field"><span>获奖日期</span><input type="date" required name="date" min="1900-01-01" max="2099-12-31"></label>
        <label class="yl-field"><span>奖项级别 <small>选填</small></span>
          <select name="level"><option value="">未分级</option>${gn.map(w=>"<option>"+w+"</option>").join("")}</select></label>
      </div>
      <div class="yl-pair rh-organizations">
        <label class="yl-field"><span>授奖单位</span><input required name="issuer" maxlength="100" placeholder="填写授奖单位全称"></label>
        <label class="yl-field"><span>获奖集体</span><input name="recipient_org" maxlength="100" value="${o(l.name)}"></label>
      </div>
      <div class="rh-file">
        <label><input type="file" accept="image/jpeg,image/png,image/webp" aria-label="上传证书照片">
          <img hidden alt="证书预览"><span><b>＋ 上传证书照片</b><small>选填 · JPG、PNG 或 WebP，最大 8 MB</small></span></label>
        <button type="button" class="yl-link" data-remove hidden>移除</button>
      </div>
    </fieldset></div>
    <footer><p role="alert" hidden></p><button type="submit" class="yl-btn">保存荣誉</button></footer>
  </form>`;let c=w=>r.querySelector(w),d=c("form"),f=c("select[name=id]"),u=c("[data-audience]"),m=c("[type=submit]"),b=c("[type=file]"),g=c("img"),p=c("[data-remove]"),h=c("[role=alert]"),v=w=>{h.textContent=w,h.hidden=!w},$,k=!1,M=!1;f.onchange=()=>{let w=s.find(x=>x.id===f.value);u.innerHTML=hf(e,w),c("[name=date]").value=w?.endDate||w?.end_date||w?.date||w?.start_date||"",v("")},u.oninput=w=>{if(w.target.type==="search"){let x=w.target.value.trim().toLowerCase(),y=[...u.querySelectorAll(".rh-list label")];for(let I of y)I.hidden=!I.textContent.toLowerCase().includes(x);c(".rh-list p").hidden=y.some(I=>!I.hidden)}else c("[data-count]").textContent="已选 "+u.querySelectorAll(":checked").length+" 人",v("")},p.onclick=()=>{$=void 0,g.removeAttribute("src"),g.hidden=p.hidden=!0,c(".rh-file b").textContent="＋ 上传证书照片",v("")},b.onchange=async()=>{if(!b.files.length||k)return;let w=b.files[0];b.value="",p.onclick(),k=m.disabled=b.disabled=!0,c(".rh-file b").textContent="正在处理照片…";try{$=await At(w),g.src=$,g.hidden=p.hidden=!1,c(".rh-file b").textContent="更换证书照片"}catch(x){c(".rh-file b").textContent="＋ 重新上传证书照片",v(x.name==="InvalidStateError"?"无法读取这张照片，请重新选择":x.message)}finally{k=m.disabled=b.disabled=!1}},d.onsubmit=async w=>{if(w.preventDefault(),k||M)return;let x=new FormData(d),y=Object.fromEntries(x);if(u.querySelector(".rh-people")&&(y.participant_ids=x.getAll("participant_ids"),!y.participant_ids.length))return c(".rh-people input").focus(),v("请至少选择一位实际参与的会员");v(""),M=m.disabled=c("fieldset").disabled=!0,m.textContent="保存中…";let I;try{I=await e.act("achievement",{...y,kind:"honor",image:$})}catch(N){return M=m.disabled=c("fieldset").disabled=!1,m.textContent="保存荣誉",v(N.message)}let{record:S}=I;r.close(),a.mode!=="all"&&(a.mode=S.date.slice(0,4));try{await e.refresh(),t.querySelector(`[data-honor="${S.id}"]`)?.scrollIntoView({block:"center"}),e.toast("荣誉已保存，参与会员可在「回顾」中查看")}catch{e.toast("荣誉已保存，请刷新查看最新记录")}},c("[data-close]").onclick=()=>{M||r.close()},r.oncancel=w=>{M&&w.preventDefault()},r.onclose=()=>r.remove(),s.length===1&&(f.value=s[0].id,f.onchange()),t.querySelector(".yl").append(r),r.showModal()}var wd=W(()=>{Rt();_t()});function Md(e){let t=JSON.stringify(e.data.coachProfile),n=e.data.coachProvider;if(!bt||bt.person!==e.personId||bt.profile!==t||bt.service!==n){let a=bt?.person===e.personId?bt.draft:"";bt={person:e.personId,profile:t,service:n,draft:a,messages:[],pending:!1,mode:null,scroll:0}}return bt}function vf(e){let t=e.esc(Mt(e)),n=!!e.data.coachProfile;return`<div class="ac-hello">
    <div class="ac-picture"><img alt="" src="./coach-avatar.svg"></div>
    <h3>你好，${t}！最近想练点什么？</h3>
    <p>告诉我想参加的项目和空闲时间。<br>我会参考你参加过的项目和已报名的安排，推荐本队活动、训练与其他俱乐部的体验场次。</p>
    ${n?"":`<button class="ac-fill" data-ac="profile">${St("person")}去「我的」填写身高、体重、年龄和性别${St("next")}</button>`}
  </div>`}function $f(e,t){let{id:n,kind:a,date:s,time:i}=t,{data:o}=e,l=a==="training",r=l?o.trainingHub.sessions.find(u=>u.id===n):[...o.events,...o.showcase,...o.otherActivities].find(u=>u.id===n);if(!r)return{status:l&&o.trainingHub.cancelled?.some(u=>u.id===n)?"训练已取消":"排期有变"};let c=u=>({status:u,entry:r});if(l?r.member:r.checkedIn)return c("已签到");if(l?r.completed||!r.notified:r.status!=="报名中")return c("已结束");let d=l?r.registered&&"已报名":r.signups.find(u=>u.id===e.personId)?.status;if(d)return c(d);let f=Date.now();return f>=Date.parse(s+"T"+i.slice(0,5)+":00+08:00")?c("已开始"):r.deadline&&f>=Date.parse(r.deadline.slice(0,16)+":00+08:00")+6e4?c("报名截止"):!l&&r.signups.filter(u=>u.status==="已报名").length>=r.capacity?c("可候补"):c("可报名")}function yf(e,t,n){let{esc:a}=e,{kind:s,id:i,scope:o,clubName:l,title:r,date:c,time:d,location:f,reason:u}=t,m=s==="training",{entry:b,status:g}=n.get(t.key),h=n.get(t.alternativeKey)?.status==="已报名"&&["可报名","可候补"].includes(g)?"与已报名场次冲突":g,v=b?!!b.outsideClub:o==="trial",$=v?"未加入":m?"已加入 · 训练":"已加入",k="周"+"日一二三四五六"[new Date(c).getUTCDay()],M=Dt({name:r},l),w=`data-go="${m?"trainingDetail":"detail"}" data-id="${a(i)}"`,x=m?`data-roster-action="signup" data-kind="training" data-roster-id="${a(i)}" ${v?"data-trial":""}`:`data-do="signup" data-id="${a(i)}"`,y=h==="可候补"?"加入候补":v?"报名体验":m?"报名训练":"立即报名";return`<article class="ac-pick" data-scope="${v?"trial":"joined"}">
    <div class="ac-pick-head"><span class="ac-art">${M}</span><div>
      <small>${a(l)} · ${$}</small><h3>${a(r)}</h3>
      <span>${a(c.slice(5))} ${k}　${a(d)}</span>
    </div></div>
    ${f?`<div class="ac-place">${a(f)}</div>`:""}
    <p><b>推荐理由</b>${a(u)}</p>
    <div class="ac-pick-foot">
      ${b?`<button type="button" ${w}>查看详情${St("next")}</button>`:""}
      ${["可报名","可候补"].includes(h)?`<button type="button" class="ac-signup" ${x}>${y}</button>`:`<span>${a(h)}</span>`}
    </div>
  </article>`}function wf(e,t){if(t.role==="user")return`<div class="ac-user"><div>${e.esc(t.content)}</div></div>`;let n=new Map(t.picks?.map(a=>[a.key,$f(e,a)]));return`<div class="ac-answer">
    <img alt="" src="./coach-avatar.svg">
    <div class="ac-response">
      <small>${t.error?"请求未完成":t.source==="model"?"AI教练 · 外部 AI 分析":"AI教练 · 本机推荐"}</small>
      <div class="ac-bubble">${e.esc(t.content)}</div>
      ${t.picks?.length?`<div class="ac-picks">${t.picks.map(a=>yf(e,a,n)).join("")}</div>`:""}
      ${t.notice?`<p class="ac-notice">${e.esc(t.notice)}</p>`:""}
    </div>
  </div>`}function kf(e,t){return t.messages.length?t.messages.map(n=>wf(e,n)).join("")+(t.pending?`<div class="ac-loading" role="status">${St("star")}${t.mode==="external"?"正在分析个人资料和俱乐部排期…":"正在查找合适的场次…"}</div>`:""):vf(e)}function xd(e,t){return t.service?`<button type="button" data-ac="privacy">${t.mode==="local"?"本机推荐":t.mode==="external"?"已同意外部分析":"发送前将确认资料使用范围"} · ${e.esc(t.service)} ${St("next")}</button>`:"当前使用本机推荐，参考个人签到、报名和俱乐部排期。"}function Sd(e){let t=Md(e);return`<section class="ac-room" aria-label="AI教练">
    <div class="ac-head"><h2>${St("star")}AI教练</h2>
      <span>${t.service&&t.mode!=="local"?"外部 AI":"本机推荐"}</span>
      ${e.data.coachProfile?`<button data-ac="profile">${St("person")}个人资料</button>`:""}
      <button data-ac="new" ${t.messages.length&&!t.pending?"":"hidden"}>${St("newChat")}新对话</button>
    </div>
    <div class="ac-log" role="log" aria-label="教练对话" aria-live="polite" tabindex="0"><div class="ac-thread"></div></div>
    <div class="ac-controls">
      <div class="ac-suggestions">${kd.map(([n,a],s)=>`<button data-ac="prompt" data-index="${s}">${St(n)}${a}</button>`).join("")}</div>
      <form class="ac-form">
        <textarea rows="1" maxlength="500" autocomplete="off" aria-label="向AI教练提问" placeholder="例如，周末有空，想试试球类运动…">${e.esc(t.draft)}</textarea>
        <button type="submit" aria-label="发送问题">${St("send")}</button>
      </form>
      <div class="ac-privacy">${xd(e,t)}</div>
    </div>
  </section>`}function Mf(e,t){let n=document.createElement("dialog");return n.className="ac-confirm",n.setAttribute("aria-labelledby","ac-confirm-title"),n.innerHTML=`<form method="dialog"><h2 id="ac-confirm-title">使用外部 AI 分析？</h2>
    <p>同意后，本次对话每次提问都会将身高、体重、年龄、性别、问题、最近 3 轮提问与推荐场次和可选场次发送至 <b>${e.esc(t.service)}</b>，用于制定个人计划。</p>
    <p>签到历史只在本机用于说明推荐理由。系统不附加姓名和联系方式，请勿在提问中填写敏感信息。</p>
    <div><button value="cancel">取消</button><button value="local">本机推荐</button><button value="external">同意分析</button></div></form>`,document.body.append(n),n.showModal(),new Promise(a=>n.onclose=()=>{n.remove(),a(["external","local"].includes(n.returnValue)?n.returnValue:null)})}function Cd(e,t,n){let a=e.querySelector(".ac-room"),s=Md(t),i=a.querySelector("textarea"),o=a.querySelector("form"),l=a.querySelector(".ac-log"),r=(u=!1)=>{if(!(!a.isConnected||bt!==s)){l.firstElementChild.innerHTML=kf(t,s),a.querySelector("[data-ac=new]").hidden=!s.messages.length||s.pending,a.querySelector(".ac-head span").textContent=s.service&&s.mode!=="local"?"外部 AI":"本机推荐",a.querySelector(".ac-privacy").innerHTML=xd(t,s);for(let m of a.querySelectorAll("button[data-ac]"))m.disabled=s.pending;if(u){let m=l.querySelector(".ac-loading")||l.querySelector(".ac-answer:last-child");l.scrollTop=m?m.getBoundingClientRect().top-l.getBoundingClientRect().top+l.scrollTop-14:0}else l.scrollTop=s.scroll;c()}};function c(){i.style.height="auto",i.style.height=Math.min(108,i.scrollHeight)+"px",o.querySelector("button").disabled=s.pending||!i.value.trim()}async function d(){let u=await Mf(t,s);return!u||!a.isConnected||s!==bt?!1:(s.mode=u,r(),!0)}async function f(){let u=i.value.trim();if(!u||s.pending)return;if(!t.data.coachProfile)return n();if(s.service&&!s.mode&&!await d())return;let m=s.messages.filter(b=>!b.error).slice(-6).map(({role:b,content:g,picks:p})=>({role:b,content:b==="user"?g:(p||[]).map(h=>`${h.date} ${h.title}`).join(`
`)})).filter(b=>b.content);s.pending=!0,s.messages.push({role:"user",content:u}),s.draft=i.value="",r(!0);try{let b=await t.act("coach.ask",{question:u,history:m,provider:s.service,external:s.mode==="external"});s.messages.push({role:"assistant",content:b.reply,source:b.source,picks:b.picks,notice:b.notice})}catch(b){s.messages.push({role:"assistant",content:b.message,error:!0}),s.draft||(s.draft=u)}finally{s.pending=!1,s.messages.length>24&&s.messages.splice(0,2),s.update?.()}}s.update=()=>{!a.isConnected||bt!==s||(i.value=s.draft,r(!0))},l.onscroll=()=>s.scroll=l.scrollTop,i.oninput=()=>{s.draft=i.value,c()},i.onkeydown=u=>{u.key==="Enter"&&!u.shiftKey&&!u.isComposing&&u.keyCode!==229&&(u.preventDefault(),o.requestSubmit())},o.onsubmit=u=>{u.preventDefault(),f()},a.onclick=u=>{let m=u.target.closest("[data-ac]");if(!(!m||s.pending))switch(m.dataset.ac){case"profile":return n();case"privacy":return d();case"new":return s.messages=[],s.scroll=0,s.mode=null,i.value=s.draft="",r(!0),i.focus();case"prompt":return i.value=s.draft=kd[Number(m.dataset.index)][2],c(),f()}},r()}var gf,St,kd,bt,Id=W(()=>{sn();Rn();gf={star:"M10 4Q10 12 2 13 10 14 10 22 11 14 19 13 11 12 10 4ZM19 2v6m-3-3h6",send:"M12 20V4m-7 7 7-7 7 7",newChat:"M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6M16 5l3 3M9 11l9-9 3 3-9 9-4 1z",next:"M9 5l7 7-7 7",clock:"M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",explore:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 8l-3 6-5 2 2-6z",calendar:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18m-13 5h4",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",person:"M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM3 22a9 7 0 0 1 18 0"},St=e=>`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${gf[e]}"/></svg>`,kd=[["calendar","帮我安排近期计划","结合我的参与记录和已报名的安排，推荐已加入俱乐部的活动或训练，也推荐未加入俱乐部的体验活动，告诉我理由。"],["clock","下班后练一练","我想下班后练一练，帮我选几场晚上的活动或训练。"],["sun","周末轻松一点","周末想轻松一点，有哪些适合新手的场次？"],["explore","体验新俱乐部","想体验其他俱乐部的活动，推荐几场并告诉我理由。"]]});function qd({data:e,esc:t},n){let a=e.honors.filter(d=>d.activity_id===n),s=e.publicity.filter(d=>d.activity_id===n),i=Map.groupBy(s,d=>d.platform||"未标平台");function o(d,f){let u=d.filter(m=>m[f]!=null);return u.length?u.reduce((m,b)=>m+b[f],0).toLocaleString("zh-CN")+(u.length<d.length?"（部分）":""):"未填"}function l(d){return`阅读 ${o(d,"reads")}　点赞 ${o(d,"likes")}　转发 ${o(d,"shares")}`}let r=s.length?`<li class="ya-overview">
    <b>${new Set(s.map(d=>d.media)).size} 家媒体 · ${s.length} 篇报道</b>
    ${[...i].map(([d,f])=>`<div>${t(d)} · ${f.length} 篇</div><small>${l(f)}</small>`).join("")}
  </li>`:"";function c(d,f,u,m){return`<li>
      <div class="yl-row"><span class="yl-tag ${d.media?"violet":"green"}">${m}</span>
        <span class="yl-note">${t(d.date)}</span></div>
      <strong>${t(f)}</strong>
      ${d.media?`<div>${t(d.platform||"未标平台")} · ${l([d])}</div>`:`<div>获奖 · ${t(d.recipient_name||d.recipient_org||"未填")}</div>`}
      <div class="yl-note">${t([u,d.level].filter(Boolean).join(" · "))}</div>
      ${d.evaluation?`<p>活动反响 · ${t(d.evaluation)}</p>`:""}
      ${d.url?`<div class="ya-url">${t(d.url)}</div>`:""}
    </li>`}return{count:a.length+" 项荣誉 · "+s.length+" 篇报道",rows:r+a.map(d=>c(d,d.name,d.issuer,"荣誉")).join("")+s.map(d=>c(d,d.title,d.media,"报道")).join("")}}function xf({data:e,esc:t},n){let a=e.clubs.find(r=>r.id===(n.clubId||"C21")),s=new Set(n.signups.filter(r=>r.status==="已报名").map(r=>r.id)),i=new Set(e.memberships.filter(r=>r.club_id===a?.id).map(r=>r.person_id)),o=r=>s.has(r.id)?2:i.has(r.id)?1:0,l=e.people.toSorted((r,c)=>o(c)-o(r));return`<label class="yl-field"><span>获奖对象</span>
    <select data-mode><option value="group">集体</option><option value="person">个人（可多选）</option></select>
  </label>
  <label class="yl-field" data-collective><span>获奖集体</span><input name="recipient_org" placeholder="${t(a?.name||"默认本俱乐部")}" maxlength="100"></label>
  <div data-individual hidden>
    <label class="yl-field"><span>选择获奖人 <small data-selected>已选 0 人</small></span>
      <input type="search" data-search placeholder="搜索姓名或编号"></label>
    <div class="ya-people">${l.map(r=>`<label>
      <input type="checkbox" value="${t(r.id)}"><span>${t(r.name)} · ${t(r.id)}</span>
      <small>${s.has(r.id)?"已报名":i.has(r.id)?"本会":""}</small>
    </label>`).join("")}</div>
  </div>`}function jd(e,t,n,a){let s=e==="honor",i=s?gn:["国家级","省级","苏州市级","张家港市级","村级","公司级"],o=(l,r,c,d)=>`<label class="yl-field"><span>${r}</span>
    <input name="${l}" required maxlength="${d}" placeholder="${c}"></label>`;return`<fieldset data-entry="${e}" ${s?"":"hidden"}>
    ${s?o("name","奖项名称","如 群众合唱大赛一等奖",100)+o("issuer","授奖单位","填写授奖单位全称",100):o("title","报道标题","填写报道原文标题",160)+o("media","媒体名称","每家媒体单独录入",100)}
    <div class="yl-pair">
      <label class="yl-field"><span>${s?"获奖":"发布"}日期</span>
        <input type="date" required name="date" value="${t}" min="2026-01-01" max="2026-12-31"></label>
      <label class="yl-field"><span>${s?"奖项":"媒体"}级别 <small>选填</small></span>
        <select name="level"><option value="">未分级</option>${i.map(l=>"<option>"+l+"</option>").join("")}</select></label>
    </div>
    ${s?xf(n,a):`<label class="yl-field"><span>发布平台</span>
      <select name="platform"><option value="">未填</option>${["小红书","公众号","视频号","抖音","网站","报刊","其他"].map(l=>`<option>${l}</option>`).join("")}</select></label>
      <label class="yl-field"><span>报道链接 <small>选填，仅保存网址</small></span>
      <input name="url" type="url" maxlength="2048" placeholder="https://"></label>
      <div class="ya-numbers">${[["reads","阅读量"],["likes","点赞量"],["shares","转发量"]].map(([l,r])=>`<label class="yl-field"><span>${r}</span>
        <input name="${l}" inputmode="numeric" type="number" min="0" max="9999999999" step="1" placeholder="未填"></label>`).join("")}</div>
      <label class="yl-field"><span>活动反响</span><textarea name="evaluation" maxlength="500" rows="3" placeholder="记录媒体评价、观众留言或后续反馈"></textarea></label>`}
    <p class="ya-error" role="alert" hidden></p>
    <button type="button" class="yl-btn" data-save-entry>保存${s?"荣誉":"报道"}</button>
  </fieldset>`}function Td(e,t){if(e.role!=="M002"||t?.status!=="已结算")return"";let{count:n,rows:a}=qd(e,t.id);return`<details class="yl-card ya-box" data-achievements="${e.esc(t.id)}">
    <summary><strong>荣誉与宣传</strong><span class="yl-tag">${n}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>
    </summary>
    <ul aria-live="polite">${a}</ul>
    <div class="ya-switch" role="group" aria-label="录入类型">
      <button type="button" data-kind="honor" aria-pressed="true">录入荣誉</button>
      <button type="button" data-kind="publicity" aria-pressed="false">录入宣传</button>
    </div>
    ${jd("honor",e.esc(t.date),e,t)}
    ${jd("publicity",e.esc(t.date),e,t)}
  </details>`}function Ld(e,t,n){let a=e.querySelector("[data-achievements]");!a||a.dataset.achievements!==n?.id||a.dataset.bound||(a.dataset.bound="1",a.addEventListener("input",s=>{if(s.stopPropagation(),s.target.closest("fieldset").querySelector(".ya-error").hidden=!0,s.target.matches("[data-mode]")){let i=s.target.value==="person";a.querySelector("[data-individual]").hidden=!i,a.querySelector("[data-collective]").hidden=i}if(s.target.matches("[data-search]")){let i=s.target.value.trim().toLowerCase();a.querySelectorAll(".ya-people label").forEach(o=>o.hidden=!o.textContent.toLowerCase().includes(i))}s.target.type==="checkbox"&&(a.querySelector("[data-selected]").textContent="已选 "+a.querySelectorAll(".ya-people :checked").length+" 人")}),a.addEventListener("click",async s=>{s.stopPropagation();let i=s.target.closest("button");if(!i)return;let o=i.dataset.kind;if(o){a.querySelectorAll("[data-kind]").forEach(d=>d.setAttribute("aria-pressed",String(d===i))),a.querySelectorAll("fieldset").forEach(d=>d.hidden=d.dataset.entry!==o);return}let l=i.closest("fieldset");if(!l||l.disabled)return;let r={id:n.id,kind:l.dataset.entry};for(let d of l.elements)if(d.name){if(!d.reportValidity())return;r[d.name]=d.type==="number"?d.value===""?null:Number(d.value):d.value.trim()}let c=l.querySelector(".ya-error");if(l.querySelector("[data-mode]")?.value==="person"&&(delete r.recipient_org,r.recipient_ids=[...l.querySelectorAll(".ya-people :checked")].map(d=>d.value),!r.recipient_ids.length)){c.hidden=!1,c.textContent="请选择获奖人";return}c.hidden=!0,l.disabled=!0;try{let{record:d}=await t.act("achievement",r),f=r.kind==="honor"?"honors":"publicity";t.data[f].unshift(d),t.data.stats[f]=t.data[f].length;let{count:u,rows:m}=qd(t,n.id);a.querySelector("summary .yl-tag").textContent=u,a.querySelector("ul").innerHTML=m,l.querySelectorAll("input:not([type=date],[type=checkbox]), textarea").forEach(b=>b.value=""),l.querySelectorAll("input[type=checkbox]").forEach(b=>b.checked=!1),l.querySelectorAll(".ya-people label").forEach(b=>b.hidden=!1),r.kind==="honor"?l.querySelector("[data-selected]").textContent="已选 0 人":l.querySelector("[name=platform]").value="",t.toast(r.kind==="honor"?"荣誉已记入本场活动":"报道已保存，可继续录入其他媒体")}catch(d){c.textContent=d.message,c.hidden=!1}finally{l.disabled=!1}}))}var Ad=W(()=>{_t()});var Rd={};qe(Rd,{renderMobile:()=>Uf});function qf(){let e=Ct({clubId:we.managedClubId}),t="永联文体 · 会员中心",n="你好，"+z(Mt(Q)),a="我的队伍　"+vo().length+" 家";return Le&&(t=z(e.name)+" · 2026 可用余额",n=Be(e.available),a="年度额度 "+Be(e.limit)),`<button class="yl-hero" data-go="me">${If}<span>${t}</span><strong>${n}</strong><span>${a}${oe("next",15)}</span></button>`}function Tf(e,t){let n=a=>a.date+" "+(a.startTime||a.time||"");return n(e).localeCompare(n(t))}function Bd(e){let t=[e.startTime,e.endTime].filter(Boolean).join("–"),n=$a(e).length,a=e.signups.filter(s=>s.status==="候补").length;return`<section class="yl-card yl-training yl-event">
    ${ve(`<h3>${oe("events",17)}${z(e.name)}</h3>`,yo(e))}
    <div class="yl-facts">${ye(oe("clock",15)+z(e.date)+"　"+z(t||"时间待定"))}${ye(oe("map",15)+z(e.location||e.venueName||"地点待定"))}</div>
    <div class="yl-roll">${ve("报名人数",`<b>${n} / ${e.capacity} 人</b>`)}
      ${ve("候补人数",`${a} 人`)}</div>
    <div class="yl-event-footer">${en(e,"event")}${$o(e,"activity")}<button class="yl-link" ${_d(e)}>查看详情${oe("next",15)}</button></div>
  </section>`}function Lf(e){let t=e.events.upcoming,n=e.training.upcoming.slice(0,3),a=e.training.ongoing,s=a.length?`<button class="yl-link" data-module="sessions" ${a.length===1?'data-session="'+a[0].id+'"':""}>进行中 · ${a.length} 场${oe("next",15)}</button>`:"",i=e.events.ongoing.length+e.requests.length+e.unfinished.length,o=i?Nd(`活动办理 · ${i}`,"eventWork"):"",l=t.length>3?`<button class="yl-link" data-do="moreEvents" aria-expanded="${!!ge.moreEvents}" aria-controls="yl-recent-events">${ge.moreEvents?"收起":"全部活动"}${oe("next",15)}</button>`:"";return`<div class="yl-staff-top">${qf()}<div class="yl-staff-actions">${Nf()}</div></div>
    <div class="yl-staff-panels">
      <div>${it("近期活动",o+l)}
        <div id="yl-recent-events">${(ge.moreEvents?t:t.slice(0,3)).map(Bd).join("")||Ge(ye("暂无即将开始的活动。"))}</div></div>
      <div>${it("近期训练",s)}
        ${n.map(Of).join("")||Ge(ye("暂无即将开始的训练。"))}</div>
    </div>`}function Af({events:e,requests:t,unfinished:n}){let a=(i,o,l)=>o.length?it(i,It(o.length+" 场","grey"))+o.map(l).join(""):"",s=a("进行中的活动",e.ongoing,Bd)+a("申请进度",t,Ed)+a("待结算活动与出勤登记",n,Ed);return it("活动办理",wo())+(s||Ge(ye("当前没有进行中或待办理的活动。")))}function Hf(){let e=we.coachSessions;return e?.length?`<section class="yl-coach-rosters">${it("我的带队场次",It("教练"))}
    <div class="yl-card">${e.slice().sort(Tf).map(t=>`
    <div class="yl-coach-row">${It("训练","violet")}
      <div><h3>${z(t.title)}</h3>${ye(z([Ct(t).name,t.date,t.time].filter(Boolean).join(" · ")))}</div>
      ${en(t,t.kind)}</div>`).join("")}</div></section>`:""}function Ef(){let e=(we.trainingHub.cancelled||[]).filter(t=>!t.readAt);return e.length?`<section class="mc-cancellations" aria-label="训练取消通知" aria-live="polite">
    ${e.map(t=>`<article data-cancelled-session="${z(t.id)}">
      <span class="mc-alert-icon">${oe("bell",19)}</span>
      <div><h3>训练已取消<span>${z(t.title)}</span></h3>
        <p><span>${z(t.date)}　${z(t.slot)}</span><span>${z(t.location)} · ${z(Ct(t).name)}</span></p></div>
      <button type="button" data-do="training.ackCancellation" data-id="${z(t.id)}" aria-label="知道了，${z(t.title)}已取消">知道了</button>
    </article>`).join("")}
  </section>`:""}function Pf(e){if(Le)return Lf(e);let t=Sn(Q),n=t.filter(s=>s.lesson),a=t.filter(s=>!s.lesson);return'<div class="mc-top">'+kr(Q,vo().length,t)+Bf(a.length,n.length)+"</div>"+Ef()+Dr(Q,a)+Br(Q,n)+Hf()+_r(Q,ge)}function $o(e,t){let n=t==="training";if(n?!e.notified||e.completed:Qa(e).status!=="报名中")return"";let a=we.attendance.records.some(i=>i.valid&&i.kind===t&&i.id===e.id&&i.person===Pn);return`<button class="yl-self-sign" ${n?`data-do="checkin" data-session="${e.id}"`:`data-do="signActivity" data-id="${z(e.id)}"`} aria-haspopup="dialog" data-signed="${a}">
    ${oe(a?"ok":"checkin",16)}${a?n?"本人已签到":"已签到 · 管理":n?"训练签到":"活动签到"}</button>`}function yo(e){let t=lt(e);return It(t,{报名中:"green",进行中:"green",已驳回:"red",已结算:"grey",待管理员结算:"violet"}[t])}function Bf(e,t){let n=`<button data-do="daily" aria-haspopup="dialog"><span>${oe("checkin",23)}</span><b>签到打卡</b></button>`,a=`<button data-do="agenda" aria-controls="mc-agenda"><span>${oe("bell",23)}${e?`<em>${e}</em>`:""}</span><b>活动提醒</b></button>`,s=`<button data-do="recentTraining" aria-controls="mc-training"><span>${oe("pulse",23)}${t?`<em>${t}</em>`:""}</span><b>训练提醒</b></button>`;return`<div class="yl-shortcuts">${n}${a}${s}</div>`}function Ss(e,t=!1){let n=fe.querySelector(t?"#mc-training":"#mc-agenda");if(!n)return;let a=e&&n.querySelector(t?`[data-session-id="${e}"]`:`[data-event-id="${CSS.escape(e)}"]`),s=a||n;a&&a.closest(".mc-extra")?.setAttribute("open",""),(a?.querySelector(".mc-alert-open")||s).focus({preventScroll:!0}),s.scrollIntoView({block:a?"center":"start"}),a&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&a.animate([{backgroundColor:"#ffebdc"},{backgroundColor:"transparent"}],{duration:1800})}function _f(e,t){return!["待审批","已驳回","报名中"].includes(e.status)&&t.status==="已报名"?`<button type="button" class="mc-check" data-do="merit.attendance" data-person="${z(t.id)}" aria-pressed="${!!t.attended}">${t.attended?"已到场 · 撤销":"确认到场"}</button>`:It(t.attended?"已签到":t.status,t.status==="候补"?"violet":"green")}function Ed(e){let t=e.status==="报名中"?`已报名 ${$a(e).length}/${e.capacity} 人`:e.status==="已结算"?"已结算金额 "+Be(e.actual):"预算 "+Be(e.budget);return`<button class="yl-card yl-order" ${_d(e)}>
    ${ve(`<h3>${z(e.name)}</h3>`,yo(e))}
    ${ve(ye(z(Ct(e).name)+" · 演示 · "+Df(e.date)+" · "+t),oe("next",16))}
  </button>`}function Rf(e){return e.coachId?we.trainingHub.coaches.find(t=>t.id===e.coachId)?.name||e.coachId:""}function Of(e){let t=e.completed?"已完成":e.notified?"已通知":"待通知",n=e.signs.filter(d=>d.type==="member").map(d=>Mt(Q,d.person)),a=e.coachProof,s=e.coachId||e.teachingUnit||a,i=a?.name||Rf(e),o=a?"已提交打卡照片":e.teacher?"历史签到 · 待补照片":"待负责人确认",l=a?ht("viewTrainingProof",oe("camera",17)+"查看打卡照片","soft"):s||!e.completed?ht("finishTraining",(s?oe("camera",17):"")+aa(e),"soft"):"",r=!e.notified&&!e.completed?ht("notify",oe("bell",16)+"发送训练通知","soft"):"",c=!e.completed&&!e.teacher&&!a?'<button type="button" class="yl-cancel-session" data-do="training.cancel">取消本场训练</button>':"";return`<section data-session-id="${e.id}" class="yl-card yl-training">
      ${ve(`<h3>${oe("music",17)}${z(e.title)}</h3>`,It(t,e.completed?"grey":e.notified?"green":"violet"))}
      <div class="yl-facts">${ye(oe("clock",15)+z(e.date)+"　"+z(e.time)+" · "+e.hours+" 课时")}${ye(oe("map",15)+z(e.location))}</div>
      <div class="yl-roll">${ve("对应活动",z(e.eventName||"日常活动"))}
        ${ve("报名人数",`<b>${e.signupCount} 人</b>`)}${ve("到场签到",n.length?z(n.join("、"))+" · "+n.length+" 人次":"尚未签到")}
        ${e.teachingUnit?ve("授课单位",z(e.teachingUnit)):""}
        ${s?ve("教练凭证",[z(i),o].filter(Boolean).join(" · ")):ve("授课安排","自主训练（无教练）")}</div>
      <div class="yl-event-footer">${en(e,"training")}${$o(e,"training")}${c}</div>
      ${r||l?`<div class="yl-session-actions">${r}${l}</div>`:""}
    </section>`}async function Vf(e,t){let n=we.trainingHub.sessions.find(s=>s.id===t);if(!n)return Q.toast("场次已变更，请刷新后查看");if(e==="viewTrainingProof")return Cn(Q,{kind:"training",id:n.id,title:n.title});let a=await Xa(Q,n);if(a){try{await Q.refresh()}catch{return Q.toast("提交成功，请刷新查看最新记录")}Q.toast(a)}}function Qf(){let e=Ct({clubId:we.managedClubId}),t=vo(),n=it(z(Mt(Q)),It(Q.roles[Pn].label));return Le?n+it("俱乐部资料",Dd("clubProfile","编辑资料",e.id))+Bt(Q,e,{joined:!1})+it("2026 年预算",It(e.name,"grey"))+Ge(`<div class="yl-roll">${ve("年度额度",Be(e.limit))}${ve("当前预占",Be(e.reserved))}${ve("已结算金额",Be(e.spent))}${ve("可用余额",`<b>${Be(e.available)}</b>`)}</div>`)+hd(Q):Or(Q,t)+yi(Q)}function Nn(e,t="",n){let a=!zt[ce]&&e===Dn;zt[ce]&&!zt[e]&&(fo=window.scrollY),["home","year","audit"].includes(e)&&!a&&(ge={mode:n||"all",club:""}),e==="events"&&(ge.catalogue={mode:n||"all",club:""}),ce=e,st=t,zt[e]&&(Dn=e),gt(),window.scrollTo(0,a?fo:0)}function gt(){let e=[".mc-point-log",".mc-mark-log","#mc-agenda .mc-extra","#mc-training .mc-extra",".lr-sessions .mc-extra","#club-certificates .mc-extra"].filter(l=>fe.querySelector(l+"[open]")),t=!zt[ce],n=Le&&["home","year","eventWork"].includes(ce)?Va(we):null,a=Le?we.clubJoin?.requests.filter(l=>l.status==="待审核").length:0,s={home:()=>Pf(n),eventWork:()=>Af(n),coach:()=>Sd(Q),feed:()=>Pi(Q),year:()=>Le?cd(Q,ge,n):Rr(Q,ge),audit:()=>it("审批进度",`<div class="la-tools"><button data-go="joinReview">入会审核${Hd(a)}${oe("next",15)}</button>${wo()}</div>`)+pd(Q,oe),joinReview:()=>"<section data-join-inbox></section>",events:()=>Vr(Q,ge.catalogue),me:Qf,detail:Zf,trainingDetail:()=>Ga(Q,st),recap:()=>Le?dd(Q,st):na(Q,st),form:Gf}[ce](),i=t?`<button class="yl-back" data-go="${Dn}">${oe("back")}返回</button>`:Cf+"<h1>永联文体俱乐部</h1>",o=Number.isFinite(n?.nextChange)?` data-schedule-change="${n.nextChange}"`:"";fe.innerHTML=`<div class="yl${Le?" yl-leader":" mc-member"}" data-page="${ce}"${o}>
    <header class="yl-header">${i}${Q.roleButton()}</header>
    <main class="yl-main">${s}</main>
    ${t?"":`<nav class="yl-nav">${Object.entries(zt).map(([l,r])=>`<button data-go="${l}" ${l===Dn?'aria-current="page"':""}>${oe({home:"house",coach:"sparkle",feed:"camera",year:"clock"}[l]||l,22)}${r}${l==="audit"?Hd(a):""}</button>`).join("")}</nav>`}
  </div>`;for(let l of e)fe.querySelector(l)?.setAttribute("open","");if(fe.querySelector(".yl").onclick=Ff,fe.querySelector(".yl").oninput=Kf,ce==="joinReview"&&wi(Q,fe.querySelector("[data-join-inbox]"),ge),ce==="feed"?_i(fe,Q):Bi(),ce==="coach"&&Cd(fe,Q,()=>Nn("me","coach")),ce===(Le?"year":"me")&&fr(fe,Q),ce==="me"&&Le&&gd(fe,Q),ce==="me"&&!Le){let l=st==="coach";st="",hr(fe,Q),Bo(fe,Q,{open:l,onSaved:()=>Nn("coach")})}if(Le&&ce==="detail"&&(Ld(fe,Q,wa(st)),Ba(fe,Q)),Ra(fe.querySelector(".yl"),{...Q,onTrainingSignup:l=>{ce==="trainingDetail"&&Nn("home"),Ss(l,!0)}}),ce==="form"){let l=fe.querySelector(".yl-main");Fs(l),ad(l,Q,je,Cs,Ct(je).available),od(l,Q,je,Ct(je),()=>{gt(),window.scrollTo(0,0),Q.toast("已填入识别结果，请核对后再提交")})}}async function Ff(e){let t=e.target.closest("[data-go],[data-do]");if(!t||va)return;let n=document.querySelector("#notice");if(n&&(n.hidden=!0),t.dataset.go)return Nn(t.dataset.go,t.dataset.id,t.dataset.mode);if(t.dataset.do==="filter"){let l=ce==="events"?ge.catalogue:ge;l.mode=t.dataset.mode,gt(),window.scrollTo(0,0);return}let{do:a,id:s=st}=t.dataset;if(Le&&a==="addHonor")return yd(Q,fe,nn(we),ge);if(a==="viewHonor"){t.disabled=!0;try{await $d(Q,s)}catch(l){Q.toast(l.message)}finally{t.disabled=!1}return}if(Le&&["viewTrainingProof","finishTraining"].includes(a)){va=!0;try{await Vf(a,Number(t.closest("[data-session-id]").dataset.sessionId))}catch(l){Q.toast(l.message)}finally{va=!1}return}if(a==="agenda")return Ss();if(a==="moreEvents"){ge.moreEvents=!ge.moreEvents,gt(),fe.querySelector("[data-do=moreEvents]")?.focus({preventScroll:!0});return}if(a==="moreClubs"||a==="moreTrials"){ge[a]=!ge[a],t.setAttribute("aria-expanded",String(ge[a])),t.querySelector("span").textContent=ge[a]?"收起":"更多";return}if(a==="recentTraining")return Ss(null,!0);if(a==="daily")return Q.openAttendance();if(a==="checkin")return Q.openAttendance("training",Number(t.dataset.session));if(a==="signActivity")return Q.openAttendance("activity",s);if(a==="end"){let l=Qa(wa(s));if(!Le||l?.status!=="报名中")return Q.toast("当前场次已不可签到，请刷新查看最新状态");if(!Ya(l))return}if(["create","edit"].includes(a))return Wf(a);if(ce==="form"&&Xf(a))return;let i={};if(a==="training.ackCancellation"&&(i.sessionId=Number(s)),["notify","training.cancel"].includes(a)){let l=Number(t.closest("[data-session-id]").dataset.sessionId),r=we.trainingHub.sessions.find(c=>c.id===l);if(!r)return Q.toast("场次已变更，请刷新后查看");if(a==="training.cancel"&&!Ka(r))return;i={sessionId:l}}if(a==="submit"&&(i=Yf(),!i))return;if(a==="plan"){let{name:l,purpose:r,people:c,trips:d,reference:f,clubId:u}=je;if(!l.trim())return Zt("请填写活动名称","name");if(!r.trim())return Zt("请补充活动目的","purpose");i={name:l,purpose:r,people:c,trips:d,reference:f,clubId:u}}["signup","cancel","end"].includes(a)&&(i={id:s}),a==="signup"&&wa(s)?.outsideClub&&(i.trial=!0),a==="merit.attendance"&&(i={id:s,person:t.dataset.person,selected:t.getAttribute("aria-pressed")!=="true"}),va=!0,t.disabled=!0;let o=t.innerHTML;a==="plan"&&(t.textContent="正在起草…");try{if(a==="refresh")return await Q.refresh();let l=await Q.act(a,i);if(a==="plan")return je.missing=l.missing,je.preview=l.missing.length?null:l,gt(),Is("#yl-plan");a==="submit"&&(st=l.id,ce="detail",je=null),await Q.refresh(),(a==="submit"||a==="end")&&window.scrollTo(0,0),Pn==="M001"&&a==="signup"&&((ce==="detail"||ce==="events")&&Nn("home"),Ss(s));let r={"merit.attendance":i.selected?"已确认到场，积分已更新":"已撤销到场，积分已更新",submit:"申请已提交，预算已预占",end:"签到已结束，待管理员结算",signup:l.status==="候补"?"已加入候补":i.trial?"体验报名成功":"报名成功",cancel:"已取消","training.ackCancellation":"已读，可在「全部训练」查看取消记录","training.cancel":l?.noticeCount?`本场已取消，已通知 ${l.noticeCount} 位会员`:"本场训练已取消，场地已释放",checkin:"会员签到成功",notify:"已发送演示站内通知"};Q.toast(r[a]||"已更新")}catch(l){let r=ce==="form"?[["排期","slot"],["时段","slot"],["报名截止","deadline"],["计划演员","plannedPerformers"],["计划参与","plannedParticipants"],["结束日期","endDate"],["结束时间","endTime"],["开始时间","startTime"]]:[];Zt(l.message,r.find(([c])=>l.message.includes(c))?.[1])}finally{va=!1,t.disabled=!1,t.innerHTML=o}}function Uf(e,t){if(Pn!==t.role||Ne(Q)!==Ne(t)||!e.querySelector(".yl")){let n=new URLSearchParams(location.search).get("panel");zt=t.role==="M001"?jf:Pd,ce=Dn=t.role==="M001"?{coach:"coach",aiCoach:"coach",feed:"feed",recap:"year",year:"year",me:"me",clubJoin:"me",events:"home"}[n]||"home":{events:"year",feed:"feed",award:"year",recap:"year",year:"year",attendanceLog:"year",audit:"audit",clubJoin:"audit",clubProfile:"me",me:"me"}[n]||"home",Object.hasOwn(zt,ce)||(ce=Dn="home"),t.role==="M002"&&n==="clubJoin"&&(ce="joinReview"),ge={mode:t.role==="M001"&&n==="recap"?"past":"all",club:""},fo=0,je=st=null,window.scrollTo(0,0)}fe=e,Q=t,{role:Pn,data:we,esc:z,money:go}=t,Le=Pn==="M002",gt()}function Cs(e){let t=String(e).trim();if(!/^\d{1,8}(?:\.\d{1,2})?$/.test(t))return null;let[n,a=""]=t.split(".");return Number(n)*100+Number(a.padEnd(2,"0"))}function Zf(){let e=Qa(wa(st));if(!e)return Ge("该活动单已不存在。"+Nd("返回首页","home"));if(!Le)return Zr(Q,e);let t=e.status==="报名中",n=t?ho($o(e,"activity")+ht("end","结束签到","soft")):"";if(e.isSample||e.id===we.sample?.id)return Qr(Q,e)+n;let a=yn(e),s=e.status==="已结算",i=Na(Q,e,!0),o=e.status==="待审批"?"审批通过后开放报名":e.status==="已驳回"?"未发布，请修改后重新提交":t?"已发布，结束签到后由管理员结算。":a?"签到已结束。请核对出勤，费用由管理员结算。":"活动已结束，会员可查看回顾",l=Ge(ve(`<h3>${z(e.name)}</h3>`,yo(e))+ye(z(e.date)+" · "+z(Ct(e).name))+ve(ye(z(e.id)+" · 演示数据"),Dd("poster","宣传海报",e.id))+`<p class="mc-visibility">${oe(t?"ok":"bell",15)}${o}</p>`),r=Ge(`<h3>活动方案</h3>${e.purpose?ye(z(e.purpose)):""}
    <div class="yl-prose">${z(e.plan||"暂无补充说明")}</div>
    ${e.reference?ye("参考 · "+z(e.reference)):""}`),c=e.signups.filter(p=>p.status==="候补"),d=Ge(ve("<h3>报名情况</h3>",It($a(e).length+" / "+e.capacity+" 人","violet"))+`<progress max="${e.capacity}" value="${$a(e).length}"></progress>`+(c.length?ye("候补 "+c.length+" 人"):"")+(!t&&$a(e).length?ye("请按实际参赛或到场情况逐人确认。确认后计入个人年度积分。"):"")+zn(z,e.signups,{status:p=>_f(e,p)})),f=!["已驳回","待审批"].includes(e.status),u=e.status==="已驳回"?`<p class="yl-error">审核意见 · ${z(e.logs.at(-1)?.note)}</p>`:"",m=Ge(ve(`<h3>${f?"批复金额":"申请预算"}</h3>`,`<b>${Be(e.budget)}</b>`)+`<div class="yl-roll">${e.lines.map(p=>sd(p,Q,!s)).join("")}</div>`+(s&&e.actual!=null?ve("已结算金额",`<b>${Be(e.actual)}</b>`)+zf(e.budget,e.actual)+(e.note?ye("说明 · "+z(e.note)):""):"")+ve(ye("2026 年可用余额"),`<b>${Be(Ct(e).available)}</b>`)),b=it("流转记录")+Ge(`<ol class="yl-logs">${e.logs.toReversed().map(p=>`<li>
    <b>${z(p.action)}</b>${ye(z(p.actor)+" · "+z(p.at))}${p.note?`<div>${z(p.note)}</div>`:""}
    </li>`).join("")}</ol>`),g=e.status==="已驳回"?ho(ht("edit","修改并重新提交")):n;return it("活动申请单",wo())+l+u+Td(Q,e)+(f?d:"")+m+(i?Ge(i):"")+r+b+g}function zf(e,t){let n=e-t;return n<0?`<p class="yl-over">超出批复 ${Be(-n)}</p>`:n===0?ye("实付与批复一致。"):`<p class="yl-save">已回补 ${Be(n)}</p>`}function Wf(e){let t=e==="edit"?wa(st):null;je={...zs(t),clubId:we.managedClubId,id:t?.id,reference:t?.reference||"",name:t?.name||"",date:t?.date||"",purpose:t?.purpose||"",capacity:String(t?.capacity??""),allowTrial:t?.allowTrial??!0,plan:t?.plan||"",people:"",trips:"",missing:null,preview:null,lines:ha(t?.lines,we.prices)},Nn("form",t?.id)}function Gf(){let e=je,t=Ct(e),n=e.id?"修改活动申请":"活动申请",a=ar(e,bo,ya),s=Ge("<h3>活动信息</h3>"+ya("name","活动名称",e.name,e.name.length>40?3:1,100)+a.basics+ya("purpose","活动目的",e.purpose,2,600,"用于起草活动方案"));return it(n,It(t.name))+id(Q,e)+`<div class="bk-column">
      <div class="bk-info">${s}</div>
      ${Jf()}
    </div>
    <div class="bk-column">
      <div class="bk-time">${Ge("<h3>时间与地点</h3>"+a.time)}</div>
      <div class="bk-people">${Ge("<h3>报名与参加人员</h3>"+a.people)}</div>
    </div>
    <div class="bk-budget">${td(Q,e,Cs,t.available)}</div>`+ho(`<div class="yl-totals" aria-live="polite">${ro(e.lines,Cs,go,t.available)}</div>${ht("submit",e.id?"重新提交":"提交申请")}`)}function Jf(){let e=je,t=i=>i==="people"?bo("people","投保人数（人）",e.people,'inputmode="numeric" maxlength="5" placeholder="例如 25"'):bo("trips","包车趟数（趟）",e.trips,'inputmode="numeric" maxlength="5" placeholder="例如 1"'),n=e.missing?.length?`<div class="yl-questions">${ye("请补充以下报价信息。投保人数与报名名额分别填写。")}
      <div class="yl-pair">${e.missing.map(t).join("")}</div>
      ${ht("fill","使用示例数量","soft small")}
    </div>`:"",a=e.preview,s=a?`<div class="yl-preview">
    <strong>${z(a.label)}</strong>
    ${ya("suggestion","草稿预览",a.text,5,6e3)}
    ${a.lines.map(i=>ve(z(i.category)+" · "+z(i.quantity)+z(i.unit)+" × "+Be(i.price),Be(i.amount))).join("")}
    ${ve(ye("参考报价合计"),`<b>${Be(a.total)}</b>`)}
    ${ye("采用后将替换当前方案和预算，仍可修改。")}
    <div class="yl-actions">${ht("dismiss","保留原稿","soft")}${ht("adopt","采用草稿")}</div>
  </div>`:"";return`<section id="yl-plan" class="yl-card">
    ${ve("<h3>活动策划</h3>",ht("plan",oe("sparkle",16)+(e.missing?.length?"生成草稿":"AI 起草方案"),"small ai"))}
    ${e.people&&e.trips&&!e.missing?.length?`<button data-do="quantity" class="yl-link">投保 ${z(e.people)} 人 · 包车 ${z(e.trips)} 趟　修改${oe("next",14)}</button>`:""}
    ${n}${s}
    ${e.applied?ye(z(e.applied)):""}
    ${ya("plan","活动方案",e.plan,e.plan?5:2,6e3,"可手动填写，或用 AI 起草")}
  </section>`}function Is(e){let t=fe.querySelector(e);t&&(t.matches("input,textarea,select")&&t.focus({preventScroll:!0}),t.scrollIntoView({block:t.matches("input,textarea,select")?"center":"start"}))}function Zt(e,t){let n=fe.querySelector('.yl-error[role="alert"]');if(!n)return Q.toast(e);let a=t&&fe.querySelector(`[name="${t}"]`),s=a?.closest("details");s&&(s.open=!0);let i=/投保人数|包车趟数/.test(e)?".yl-questions":"#yl-budget";a?(a.closest("[data-booking]")||a.closest(".yl-field,[data-choice]")||a).after(n):fe.querySelector(i)?.append(n),n.textContent=e,n.hidden=!1,Is(a&&a.type!=="hidden"?`[name="${t}"]`:'.yl-error[role="alert"]')}function Yf(){let{name:e,date:t,capacity:n,purpose:a,lines:s,plan:i,reference:o,id:l}=je;if(!e.trim())return Zt("请填写活动名称","name");if(je.activityType===Te&&!fe.querySelector("[name=teachingHours]").checkValidity())return Zt("授课课时应为 0 至 100 万之间的数字，可填小数","teachingHours");if(!t||!t.startsWith("2026-"))return Zt("请选择 2026 年活动日期","date");if(!/^\d+$/.test(n)||Number(n)<1||Number(n)>1e4)return Zt("报名名额需为 1 到 10,000 的整数","capacity");let{rows:r,error:c,i:d,field:f}=Gc(s,Cs);if(c){Zt(d==null?c:`第 ${d+1} 项费用 · ${c}`),f&&Is(`[data-line="${d}"] [name="${f}"]`);return}return{id:l,reference:o,name:e,date:t,purpose:a,plan:i,capacity:Number(n),lines:r,allowTrial:je.allowTrial,...nr(je)}}function Xf(e){let t=je;switch(e){case"quantity":t.missing=["people","trips"],t.preview=null;break;case"fill":t.missing.includes("people")&&(t.people="25"),t.missing.includes("trips")&&(t.trips="1");break;case"dismiss":t.preview=null;break;case"adopt":return t.lines=ha(t.preview.lines,we.prices),t.plan=t.preview.text,t.applied=t.preview.label,t.preview=null,gt(),Is("#yl-budget"),!0;default:return!1}return gt(),!0}function Kf(e){let{name:t,value:n,checked:a}=e.target;if(ce==="home"&&t==="trainingDate"){ge.trainingDates??=new Map,ge.trainingDates.set(e.target.dataset.series,Number(n)),gt(),fe.querySelector(`.mc-lesson[data-session-id="${Number(n)}"] select`)?.focus({preventScroll:!0});return}if(ce==="home"&&t==="filterTrainingClub"){ge.trainingClub=n,gt();return}if(["home","year","events"].includes(ce)&&t==="filterClub"){ce==="events"?ge.catalogue.club=n:ge.club=n,gt();return}let s=document.querySelector("#notice");s&&(s.hidden=!0);let i=fe.querySelector('.yl-error[role="alert"]');if(i&&(i.hidden=!0),ce==="form"&&!(!t||e.target.closest("#yl-budget"))){if(t==="activityType"){let o=fe.querySelector(".ye-outreach");o.disabled=o.hidden=n!==Te}t==="suggestion"?je.preview.text=n:je[t]=t==="allowTrial"?a:n}}var Sf,oe,Cf,If,Pd,jf,zt,fe,Q,we,Pn,z,go,Le,ce,st,Dn,je,va,ge,fo,vo,it,Nd,Be,Ct,Dd,It,Ge,ye,ve,ht,Nf,Hd,$a,_d,wo,Df,wa,bo,ya,ho,Od=W(()=>{uo();Pa();Wn();ti();_a();rd();sn();Ri();ki();On();ud();md();vd();wd();an();mi();es();Hs();Id();Ad();Rt();_t();Sf={camera:"M3 8a2 2 0 0 1 2-2h3l2-3h4l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",pulse:"M2 12h4l3-8 5 16 3-8h5",house:"M3 11L12 3l9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z",home:"M2 20h20L12 3 2 20Zm6 0 4-7 4 7",audit:"M9 3h6v4H9zM9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M8.5 14l2.5 2.5 5-5",events:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18",me:"M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 22a9 7 0 0 1 18 0",back:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",add:"M12 4v16M4 12h16",ok:"m4 12 5 5L20 6",refresh:"M21 11a9 9 0 1 0-2 7m2-14v7h-7",bell:"M10 21h4M5 11a7 7 0 0 1 14 0v3l2 3H3l2-3v-3Zm7-9v2",music:"M9 18V5l12-3v13M9 8l12-3M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",clock:"M12 7v5l4 2m5-2a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",sparkle:"M10 3Q10 12 2 13 10 14 10 22 11 14 19 13 11 12 10 3ZM19 2v6m-3-3h6",close:"M5 5l14 14M19 5 5 19",checkin:"M14 2 4 14h7l-1 8 10-12h-7Z",map:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"},oe=(e,t=18)=>`<svg class="yl-icon" aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${Sf[e]}"/></svg>`,Cf='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="10" fill="#ff682f"/><circle cx="21" cy="8" r="3" fill="#ffe57c"/><path d="M5 24 13.8 8l4.3 8 2.2-3.6L27 24h-4.4l-2.5-4.7-2.2 4L14 16l-4.4 8Z" fill="#fff"/></svg>',If=`<svg class="yl-art" viewBox="0 0 190 154" fill="none" aria-hidden="true">
  <circle cx="115" cy="91" r="68" fill="#ffb441"/><circle cx="115" cy="91" r="58" stroke="#ffe672" stroke-dasharray="2 5" stroke-width="2"/>
  <path d="M4 115q32-44 95-23t98-35M7 125q32-44 95-23t98-35M10 135q32-44 95-23t98-35" stroke="#fff1ba" opacity=".6" stroke-width="1.5"/>
  <path d="M82 121c-39 32-5 44 39 23 60-28 68-9 62 22" stroke="#362051" stroke-width="4" stroke-linecap="round"/>
  <g transform="rotate(34 108 82)">
   <rect x="102" y="99" width="12" height="34" rx="5" fill="#462147"/>
   <path d="M90 69h36l-9 54H99Z" fill="#462147"/><path d="M90 69h24l-6 54h-9Z" fill="#693a7d"/>
   <path d="M98 116h20" stroke="#ffbf54" stroke-width="4"/><rect x="101" y="87" width="6" height="14" rx="3" fill="#ffe2b5"/>
   <circle cx="108" cy="51" r="29" fill="#ffefd2"/><path d="M131 33a29 29 0 0 1-45 36q38 7 45-36" fill="#ffcea0"/>
   <path d="M80 51h56" stroke="#4d2b5f" stroke-width="7" stroke-linecap="round"/>
   <path d="M86 42h43M91 35h34M98 28h19" stroke="#f29e66" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>
  </g>
  <path d="m43 59 1-24 22-6-1 23c0 7-13 9-13 2 0-4 6-7 9-6l1-11-14 4-1 18c0 7-13 9-13 2 0-4 6-7 9-6Z" fill="#fff6d8"/>
  <path d="M153 104q1-10 10-11-9-1-10-11-1 10-10 11 9 1 10 11ZM86 31q1-9 9-9-8-1-9-9-1 8-9 9 8 0 9 9Z" fill="#fff"/>
  <path d="m160 27 9-7m-6 17 13-2m-25-14 3-9" stroke="#ffed99" stroke-width="4" stroke-linecap="round"/>
</svg>`,Pd={home:"首页",feed:"文体圈",year:"回顾",audit:"审核",me:"我的"},jf={home:"首页",coach:"AI教练",feed:"文体圈",year:"回顾",me:"我的"},zt=Pd,ge={mode:"all",club:""},fo=0,vo=()=>we.clubs.filter(e=>we.memberships.some(t=>t.person_id===Ne(Q)&&t.club_id===e.id)),it=(e,t="")=>`<div class="yl-heading"><h2>${e}</h2>${t}</div>`,Nd=(e,t,n="")=>`<button class="yl-link" data-go="${t}" data-id="${z(n)}">${e}${oe("next",15)}</button>`,Be=e=>e==null?"未填":"¥"+go(e),Ct=e=>we.clubs.find(t=>t.id===(e?.clubId||"C21"))||we.stats.choir,Dd=(e,t,n="")=>`<button class="yl-link" data-module="${e}" data-id="${z(n)}">${t}${oe("next",15)}</button>`,It=(e,t="")=>`<span class="yl-tag ${t}">${z(e)}</span>`,Ge=e=>`<section class="yl-card">${e}</section>`,ye=e=>`<p class="yl-note">${e}</p>`,ve=(e,t)=>`<div class="yl-row">${[e,t].map(n=>String(n).startsWith("<")?n:`<span>${n}</span>`).join("")}</div>`,ht=(e,t,n="",a=!1)=>`<button type="button" data-do="${e}" class="yl-btn ${n}" ${a?"disabled":""}>${t}</button>`;Nf=()=>`<div class="yl-actions yl-leader-actions">
  ${ht("create",oe("add")+"活动申请")}
  <button type="button" class="yl-btn yl-lesson-link" data-module="trainingApply">${oe("pulse")}训练申请</button>
  <button type="button" class="yl-btn yl-schedule-link" data-module="sessions">${oe("events")}训练排期</button>
  <button type="button" class="yl-btn yl-venue-link" data-module="venues">${oe("map")}场地情况</button>
  </div>`,Hd=e=>e?`<b class="yl-pending" aria-label="${e} 项待处理">${e}</b>`:"";$a=e=>e.signups.filter(t=>t.status==="已报名");_d=e=>`data-go="detail" data-id="${z(e.id)}"`,wo=()=>`<button data-do="refresh" class="yl-link" aria-label="刷新数据">${oe("refresh",15)}刷新</button>`,Df=e=>`${Number(e.slice(5,7))}月${Number(e.slice(8,10))}日`;wa=e=>[...we.events,...$n(we),...we.otherActivities||[]].find(t=>t?.id===e),bo=(e,t,n,a="")=>`<label class="yl-field"><span>${t}</span><input name="${e}" value="${z(n)}" ${a}></label>`,ya=(e,t,n,a,s,i="")=>`<label class="yl-field"><span>${t}</span><textarea name="${e}" maxlength="${s}" rows="${a}" placeholder="${z(i)}">${z(n)}</textarea></label>`,ho=e=>`<div class="yl-bar">${e}</div>`});var eb,tb,Vd,Qd,Fd=W(()=>{eb=[{id:"tennis",name:"网球装",bg:"#ffe9a8"},{id:"badminton",name:"羽毛球装",bg:"#bfe0ff"},{id:"pingpong",name:"乒乓球装",bg:"#ffc9c2"},{id:"basketball",name:"篮球装",bg:"#ffc79a"}],tb="yl-coach-",Vd=e=>{try{let t=localStorage.getItem(tb+e);return eb.some(n=>n.id===t)?t:null}catch{return null}},Qd=(e,t)=>e==="tennis"?"./coach-"+t+".webp":"./coach-"+e+"-"+({happy:"hello",look:"think",sorry:"think"}[t]||t)+".webp"});var Zd={};qe(Zd,{mountGuide:()=>sb});function nb(){let e=a=>new Date(a+288e5).toISOString().slice(0,10),t=Date.now(),n=Sn(ka).find(a=>!a.wait&&!a.checkedIn&&[e(t),e(t+864e5)].includes(a.date));return[...n?[(n.date===e(t)?"今天":"明天")+"有"+n.name+`，
有问题先问我`]:[],`我是小教练，
哪种球打不好？`,`想参加活动？
跟我说就行`,`正手老下网？
我教你`,`羽毛球打不到底？
来问我`]}function Ud(){Je.querySelector("p").textContent=js[ko%js.length],Je.querySelector("p").classList.remove("turn"),Je.offsetWidth,Je.querySelector("p").classList.add("turn")}function ab(){Je=document.createElement("a"),Je.className="guide",Je.setAttribute("aria-label","问问小教练"),Je.innerHTML='<p></p><img src="./coach-hello.webp" alt="" width="104" height="102">',document.body.append(Je),setInterval(()=>{!document.hidden&&!Je.classList.contains("small")&&(ko++,Ud())},6e3),addEventListener("scroll",()=>Je.classList.toggle("small",scrollY>120),{passive:!0})}function sb(e){ka=e,Je||ab(),Je.href="./ai.html?role=M001"+(ka.personId==="M001"?"":"&member="+encodeURIComponent(ka.personId)),Je.querySelector("img").src=Qd(Vd(ka.personId)||"tennis","hello");let t=nb();t.join()!==js.join()&&(js=t,ko=0,Ud())}var Je,ka,js,ko,zd=W(()=>{sn();Fd();js=[],ko=0});var Yd={};qe(Yd,{mountPhoto:()=>Jd,reportPhoto:()=>lb});function Wd(e={}){let{esc:t,data:n}=Jt,a=e.date||qs();Ma=e.people??null;let s=(i,o,l,r="")=>`<label><span>${o}</span><input name="${i}" value="${t(l||"")}" ${r}></label>`;Gt("body").innerHTML=`<form>
    <div class="ph-count ${e.clear?"":"ph-check"}">
      <div><b>${Ma===null?"来了几个人？":e.clear?"照片里数到":"照片里大约"}</b><small>${Ma===null?"请填写到场人数":e.clear?"不对可以改":"有人被挡住或看不清，请核对"}</small></div>
      <button type="button" data-step="-1" aria-label="减一人">−</button>
      <input name="participants" inputmode="numeric" maxlength="5" required aria-label="到场人数" value="${Ma??""}"><em>人</em>
      <button type="button" data-step="1" aria-label="加一人">＋</button>
    </div>
    ${e.tools?.length?`<p class="ph-tools">看到了 ${e.tools.map(i=>"<i>"+t(i)+"</i>").join("")}</p>`:""}
    <label><span>俱乐部</span><select name="clubId" required><option value="">请选择</option>${n.clubs.filter(i=>i.id===n.managedClubId).map(i=>`<option value="${t(i.id)}" selected>${t(i.name)}</option>`).join("")}</select></label>
    ${s("name","活动名称",e.name,'maxlength="100" required')}
    <div class="ph-pair">${s("date","哪天办的",a,`type="date" required min="2026-01-01" max="${qs()}"`)}${s("location","地点",e.place,'maxlength="160"')}</div>
    <label><span>记一句</span><textarea name="recap" rows="2" maxlength="1000">${t(e.recap||"")}</textarea></label>
    <p class="ph-error" role="alert" hidden></p>
    <button class="ph-main">确认报备</button>
    <p class="ph-note">没花钱的小活动用这里。有费用的请走“活动申请”。</p>
  </form>`}function Mo(e){let t=xe.querySelector(".ph-error");t.textContent=e,t.hidden=!1,t.scrollIntoView({block:"nearest"})}async function Gd(e){if(!e)return;let t=++pn;try{xa=await At(e)}catch(s){return Jt.toast(s.name==="InvalidStateError"?"无法读取这张图片":s.message)}if(t!==pn)return;let n=new Date(e.lastModified+8*36e5).toISOString().slice(0,10),a=n.startsWith("2026-")&&n<=qs()?n:qs();Gt("img").src=xa,Gt("title").textContent="正在看照片…",Gt("body").innerHTML='<p class="ph-note">只数人数，不认人</p>',xo("read"),xe.open||xe.showModal();try{let s=await Jt.act("photo.read",{image:xa});if(t!==pn||!xe.open)return;Gt("title").textContent=s.activity?"看看对不对":"没看出是什么活动",Wd({...s,date:a})}catch(s){if(t!==pn||!xe.open)return;Gt("title").textContent=s.message,Wd({date:a})}xo("form")}async function ob(e,t=!1){let n=Object.fromEntries(new FormData(e)),a=Number(n.participants);if(!/^\d+$/.test(n.participants)||a<1)return Mo("请填写到场人数");let s=e.querySelector(".ph-main"),i=pn;s.disabled=!0;try{let o=await Jt.act("photo.report",{...n,participants:a,counted:Ma,image:xa,another:t});if(i!==pn)return;if(o.same){Mo("这家俱乐部当天已经有“"+o.same.name+"”（"+o.same.status+"）。"),s.textContent="是另一场，照样报备",s.dataset.another="1";return}Gt("title").textContent="报备好了",Gt("body").innerHTML=`<p class="ph-done"><b>${Jt.esc(o.name)}</b>${Jt.esc(o.clubName)} · ${o.participants} 人</p><p class="ph-note">总部看板上已经能看到这一场</p><button class="ph-main" type="button" data-p="again">再拍一张</button>`,xo("done"),await Jt.refresh()}catch(o){Mo(o.message)}finally{s.disabled=!1}}function rb(){Wt=document.createElement("button"),Wt.type="button",Wt.className="vo-fab ph-fab",Wt.innerHTML=ib+"<span>拍一张报备</span>",jt=document.createElement("input"),jt.type="file",jt.accept="image/jpeg,image/png,image/webp",jt.hidden=!0,xe=document.createElement("dialog"),xe.className="ph",xe.setAttribute("aria-label","拍照报备活动"),xe.innerHTML=`<button class="ph-close" type="button" data-p="close" aria-label="关闭">×</button>
    <figure><img data-p="img" alt="活动现场照片"><button type="button" data-p="retake">换一张</button></figure>
    <div class="ph-side"><h2 data-p="title" aria-live="polite"></h2><div data-p="body"></div></div>`,document.body.append(Wt,jt,xe),Wt.onclick=()=>jt.click(),jt.onchange=()=>{let[e]=jt.files;jt.value="",Gd(e)},xe.addEventListener("close",()=>{pn++,xa=null}),xe.onclick=e=>{let t=e.target.closest("button");if(t&&(t.dataset.p==="close"&&xe.close(),["retake","again"].includes(t.dataset.p)&&jt.click(),t.dataset.step)){let n=xe.querySelector("[name=participants]");n.value=Math.max(1,(Number(n.value)||0)+Number(t.dataset.step))}},xe.addEventListener("submit",e=>{e.preventDefault(),ob(e.target,!!e.target.querySelector(".ph-main").dataset.another)}),xe.addEventListener("change",e=>{let t=xe.querySelector(".ph-main");["clubId","date"].includes(e.target.name)&&t?.dataset.another&&(delete t.dataset.another,t.textContent="确认报备",xe.querySelector(".ph-error").hidden=!0)})}function Jd(e){Jt=e,Wt||rb()}function lb(e,t){return Jd(e),Wt.hidden=!0,Gd(t)}var ib,Jt,Wt,xe,jt,xa,Ma,pn,qs,Gt,xo,Xd=W(()=>{Rt();ib='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5a2 2 0 0 1 2-2h2.6l1.6-2.4h5.6l1.6 2.4H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.8"/></svg>',pn=0,qs=()=>new Date(Date.now()+8*36e5).toISOString().slice(0,10),Gt=e=>xe.querySelector("[data-p="+e+"]"),xo=e=>{xe.dataset.state=e}});var vt=document.querySelector("#app"),ot=document.querySelector("#switcher"),So=document.querySelector("#notice"),mn=new URLSearchParams(location.search),K=mn.get("role")?.match(/^M00[124]$/)?.[0]||"M001",Bn=K==="M001"&&mn.get("member")||void 0,Ue=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),cb=e=>e==null?"未填":(e/100).toLocaleString("zh-CN",{maximumFractionDigits:2}),qt,Kd,eu=0;function Tt(e){clearTimeout(Kd),So.textContent=e,So.hidden=!1,Kd=setTimeout(()=>So.hidden=!0,3400)}async function jo(e,t){let n;try{n=await fetch(e,t)}catch{throw Error("无法连接本机服务，请检查服务是否启动")}let a=await n.json();if(!n.ok)throw Object.assign(Error(a.error||"请求失败，请刷新后重试"),{status:n.status});return a}var tu=typeof BroadcastChannel=="function"?new BroadcastChannel("yl-demo"):null;async function nu(e,t={}){let n=await jo(e==="notice.parse"?"/api/notice":"/api/act",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,action:e,role:K,demoMember:Bn})});return["notice.parse","publicity.preview","roster.view","honor.view","certificate.view"].includes(e)||!/^(local\.|model\.|voice\.|photo\.read|coach\.(home|swing))/.test(e)&&!["summary","plan","viewCertificate","coachProof.view","coach.ask","leisure.image","leisure.view","eventFile","poster","venue.read","venue.orders","venue.check","merit.board"].includes(e)&&tu?.postMessage(e.startsWith("venue.")?"venue.updated":"changed"),n}var fn=!1;function qo(){if(fn&&_e?.preserveLedger?.()){Sa().catch(e=>Tt(e.message));return}!fn||!qt||document.querySelector('dialog[open],details[open]:not(.mc-point-log,.mc-mark-log,.mc-extra),.yl-main textarea:not(.ac-form textarea,.cj-review textarea),.yl-main input[name="date"],.yl-main input:focus,.yl-main select:focus,:is(.yr-board,.ca-board) :is(input,select):focus')||(fn=!1,Sa().catch(e=>Tt(e.message)))}tu?.addEventListener("message",()=>{fn=!0,qo()});document.addEventListener("close",qo,!0);var Co=!1;async function To(){if(!(Co||document.hidden||!_e?.data?.revision)){Co=!0;try{let{revision:e}=await jo("/api/revision"),t=vt.querySelector("[data-schedule-change]")?.dataset.scheduleChange;if(t&&Date.now()>=Number(t)&&(fn=!0),_e.data.revision!==e){fn=!0,document.dispatchEvent(new CustomEvent("yl-revision",{detail:e}));for(let n of document.querySelectorAll("[data-booking]"))n.dispatchEvent(new CustomEvent("booking-revision",{detail:e}))}qo()}catch{}finally{Co=!1}}}window.addEventListener("focus",To);document.addEventListener("visibilitychange",To);setInterval(To,1500);var Io=()=>_e?.data.people.find(e=>e.id===_e.personId)?.name||qt[K].name,au=()=>`<button type="button" class="role-switch" data-role-switch aria-label="切换角色，当前${Ue(qt[K].label)} · ${Ue(Io())}" aria-haspopup="dialog"><span class="face">${Ue(Io()[0])}</span>${K==="M002"?"负责人":Ue(qt[K].label)}模式<svg width="12" height="12" viewBox="0 0 12 12"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`,su='<button class="sw-close" data-dismiss aria-label="关闭">×</button>';function iu(){let e=Object.entries(qt).map(([t,n])=>{let a=t===K,s=a?Io():n.name,i=a?_e.personId:t;return`<button class="sw-choice" data-user="${t}" aria-current="${a}"><span class="face">${Ue(s[0])}</span><strong>${Ue(n.label)}<small>${Ue(s)} · ${Ue(i)}</small></strong>${a?"当前":"→"}</button>`});ot.innerHTML=su+"<h2>切换演示身份</h2><p>本机演示 · 会员、负责人和管理员共用一份数据</p>"+e.join("")+`<button data-choose-member class="sw-local">按俱乐部切换会员　→</button>
    <button data-module="identity" class="sw-local">登录联调与站内消息</button><div class="sw-footer"><button data-reload>刷新数据</button>${K==="M004"?'<button class="sw-danger" data-reset>恢复初始样本</button>':""}</div>`,ot.open||ot.showModal()}function db(){let{people:e,memberships:t,clubs:n}=_e.data,a=new Map(n.map(d=>[d.id,d.name])),s=new Map;for(let d of t)s.has(d.person_id)||s.set(d.person_id,new Set),s.get(d.person_id).add(d.club_id);let i=e.filter(d=>s.has(d.id)&&(d.id==="M001"||!Object.hasOwn(qt,d.id)));ot.innerHTML=su+`<h2>切换演示会员</h2><p>选择会员后，按本人的会籍查看活动和训练。</p>
    <div class="sw-pick">
      <select aria-label="按俱乐部选会员" name="demoClub"><option value="">全部俱乐部</option>${n.map(d=>`<option value="${Ue(d.id)}">${Ue(d.name)}</option>`).join("")}</select>
      <input type="search" aria-label="搜索姓名或会员编号" placeholder="搜索姓名或会员编号" name="demoSearch">
      <div class="sw-members"></div>
    </div><div class="sw-footer"><button data-back-roles>返回角色选择</button></div>`;let o=ot.querySelector("select"),l=ot.querySelector("input"),r=ot.querySelector(".sw-members");function c(){let d=l.value.trim().toLowerCase(),f=i.filter(u=>(!o.value||s.get(u.id).has(o.value))&&(u.name.toLowerCase().includes(d)||u.id.toLowerCase().includes(d)));r.innerHTML=f.map(u=>{let m=u.id===_e.personId,b=[...s.get(u.id)].map(g=>a.get(g)).join("、");return`<button class="sw-choice" aria-current="${m}" data-member="${Ue(u.id)}"><strong>${Ue(u.name)} · ${Ue(u.id)}<small>${Ue(b)}</small></strong>${m?"当前":"→"}</button>`}).join("")||"<p>没有符合条件的演示会员</p>",r.scrollTop=0}o.onchange=l.oninput=c,c(),o.focus()}document.addEventListener("click",e=>{e.target.closest("[data-role-switch]")&&iu()});ot.addEventListener("click",async e=>{let t=e.target.closest("button");if(!t)return;let n=t.dataset;if("chooseMember"in n)return db();if("backRoles"in n)return iu();if(n.member&&location.assign("./?role=M001"+(n.member==="M001"?"":"&member="+encodeURIComponent(n.member))),n.user===K)return ot.close();if(n.user&&location.assign("./?role="+n.user),"reload"in n&&location.reload(),"dismiss"in n&&ot.close(),"reset"in n&&(ot.innerHTML='<h2>恢复初始样本？</h2><p>这会清空本机演示中新增的业务记录，包括 AI 教练个人资料、俱乐部资料修改、入会申请、试导入会籍、供应商报价、场地预约、动态、训练、课时核对记录、证书和图片。原始台账保持不变。其他窗口请刷新。</p><div class="sw-footer"><button data-dismiss>取消</button><button class="sw-danger" data-confirm>确认恢复</button></div>'),"confirm"in n)try{t.disabled=!0,await nu("reset",{confirm:"RESET"}),location.reload()}catch(a){ot.close(),Tt(a.message)}});var ou=e=>e==="venues"||e==="localVenues",ru=K==="M002"||K==="M004",Ts=async()=>{try{let e=await jo("/api/state?role="+K+(Bn?"&member="+encodeURIComponent(Bn):""));if(Bn&&e.personId!==Bn)throw new Error("会员身份已变化，请重新选择");return e}catch(e){throw Bn&&e.status===403&&location.replace("./?role=M001"),e}},_e;async function lu(e){if(K!=="M002"&&K!=="M004")return Tt("仅俱乐部负责人和后台管理员可修改资料");let[t,n]=await Promise.all([Promise.resolve().then(()=>(Po(),Eo)),Ts()]);return t.openClubProfile({..._e,data:n},e)}async function cu(e,t,n=_e){if(["M001","M002"].includes(K))try{let[a,s]=await Promise.all([Promise.resolve().then(()=>(mi(),Wr)),Ts()]);a.openAttendance({...n,data:s},e,t)}catch(a){n.toast(a.message)}}document.addEventListener("click",async e=>{let t=e.target.closest("[data-module]");if(!t||!_e||t.disabled)return;e.preventDefault();let n=K==="M002"&&t.dataset.module==="localVenues"?"venues":t.dataset.module;if(ou(n)&&!ru)return Tt("场地预约仅对俱乐部负责人开放");let a={..._e,official:!!document.querySelector("[data-source=official][aria-pressed=true]")};t.disabled=!0;try{["sessions","trainingApply","trainingReview"].includes(n)?await(await Promise.resolve().then(()=>(ss(),as))).openTraining(a,n,t.dataset):n==="clubJoin"&&K==="M001"?await(await Promise.resolve().then(()=>(ki(),$l))).openClubJoin(a):n==="clubProfile"?await lu(t.dataset.id):n==="attendanceLog"&&K==="M002"?await(await Promise.resolve().then(()=>(kl(),wl))).openAttendanceLog(a,t.dataset.year):n==="excellence"&&K==="M004"?await(await Promise.resolve().then(()=>(Sl(),xl))).openExcellence(a):n==="venues"?await(await Promise.resolve().then(()=>(Qs(),Vs))).openVenue(a):["localVenues","feed"].includes(n)?await(await Promise.resolve().then(()=>(Xt(),Ea))).openLeisure(a,n):await(await Promise.resolve().then(()=>(Pl(),El))).openTool(a,n,t.dataset.id)}catch(s){Tt(s.message)}finally{t.disabled=!1}});async function Sa(){fn=!1;let e=++eu,t=await Ts();if(e!==eu)return;qt=t.roles;let n=K==="M004";document.body.className=n?"admin":"mobile",document.title="永联文体俱乐部 · "+qt[K].label;let a=_e={role:K,personId:t.personId||K,roles:qt,data:t,act:nu,refresh:Sa,fresh:Ts,esc:Ue,money:cb,toast:Tt,roleButton:au,openAttendance:cu};n?(await Promise.resolve().then(()=>(Wc(),zc))).renderAdmin(vt,a):((await Promise.resolve().then(()=>(Od(),Rd))).renderMobile(vt,a),K==="M001"&&(await Promise.resolve().then(()=>(zd(),Zd))).mountGuide(a),K==="M002"&&(await Promise.resolve().then(()=>(Xd(),Yd))).mountPhoto(a))}K==="M004"&&window.addEventListener("popstate",()=>{document.querySelector(".yx-import[open]")?.close(),Sa().catch(e=>Tt(e.message))});Sa().then(()=>{let e=mn.get("panel"),t=K==="M004"&&["coaches","contracts"].includes(e)?"suppliers":K==="M002"&&e==="localVenues"?"venues":e;if(K==="M001"&&t==="agenda"&&vt.querySelector("[data-do=agenda]")?.click(),K==="M001"&&t==="training"&&vt.querySelector("[data-do=recentTraining]")?.click(),K==="M004"&&["training","attendanceLog"].includes(t)){let a=new URL(location.href);return a.searchParams.set("panel","training"),Promise.resolve().then(()=>(ss(),as)).then(({openTraining:s})=>s({..._e},"sessions",{statsMonth:mn.get("month")||"",statsClub:mn.get("club")||"",statsUrl:a}))}if(t==="attendance")return cu();if(K==="M002"&&t==="activityApply"&&vt.querySelector("[data-do=create]")?.click(),t==="clubJoin"&&K==="M001"&&vt.querySelector("[data-module=clubJoin]")?.click(),t==="clubProfile")return lu(mn.get("club")||_e.data.managedClubId).catch(a=>Tt(a.message));if(ou(t)&&!ru)return Tt("场地预约仅对俱乐部负责人开放");if(t==="localVenues")return Promise.resolve().then(()=>(Xt(),Ea)).then(a=>a.openLeisure(_e,t));(K==="M004"?["sessions","trainingReview","suppliers","model","venues","excellence"]:["sessions",...K==="M002"?["trainingApply","attendanceLog","venues"]:[]]).includes(t)&&vt.querySelector('[data-module="'+t+'"]')?.click(),K==="M004"&&["wallet","review","settlement","calendar","media"].includes(t)&&vt.querySelector('[data-open="'+t+'"]')?.click(),K==="M004"&&t==="settlement"&&mn.get("tab")==="fees"&&vt.querySelector('.yd-drawer [data-filter="fees"]')?.click()}).catch(e=>{console.error(e),vt.innerHTML='<div class="sw-cover">'+(qt?au():"")+'<h1>永联文体俱乐部</h1><p>页面加载失败，请刷新重试</p><button id="retry">重新加载</button></div>',document.getElementById("retry").onclick=()=>location.reload()});
