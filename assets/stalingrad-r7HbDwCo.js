import{Bt as e,Dn as t,h as n,l as r,m as i,p as a,sr as o,tr as s,u as c}from"./index-51aftGvL.js";var l=(e,t,n)=>`
      {
        vec2 spot = (world + vec2(${n.toFixed(1)}, ${(n*.7).toFixed(1)})) / ${e.toFixed(1)};
        vec2 id = floor(spot);
        float pick = hash12(id + vec2(3.7, 8.1));
        if (pick < cluster * ${t.toFixed(2)}) {
          vec2 jitter = vec2(hash12(id + vec2(17.3, 5.9)), hash12(id + vec2(41.9, 23.3)));
          float radius = ${e.toFixed(1)} * (0.06 + 0.10 * jitter.x * jitter.y + 0.03 * jitter.x);
          vec2 off = (spot - id - vec2(0.36) - 0.28 * jitter) * ${e.toFixed(1)};
          float far = length(off);
          vec2 outward = off / max(far, 0.01);
          float d = far / radius * (0.86 + 0.28 * valueNoise(off / (radius * 0.55) + id));
          float soft = clamp(footprint / radius, 0.06, 1.0);
          float rays = valueNoise(outward * 4.0 + id * 3.1) * 0.6 + valueNoise(world / (radius * 0.4)) * 0.4;
          float splash = (1.0 - smoothstep(0.9, 1.5 + 2.6 * rays, d)) * (0.35 + 0.65 * rays);
          ground = mix(ground, vec3(0.115, 0.088, 0.066), vec3(splash * 0.82));
          float bowl = 1.0 - smoothstep(0.8 - soft * 0.4, 0.8 + soft * 0.4, d);
          ground = mix(ground, vec3(0.085, 0.066, 0.052), vec3(bowl * 0.8));
          float lean = (smoothstep(0.1, 0.7, d) * (1.0 - smoothstep(0.85, 1.05, d)) * 0.62 - smoothstep(0.95, 1.1, d) * (1.0 - smoothstep(1.2, 1.9, d)) * 0.30) * (1.0 - 0.7 * soft);
          normal = normalize(normal - vec3(outward.x * lean, 0.0, outward.y * lean));
        }
      }`,u=`
    vec3 snow = vec3(0.74, 0.77, 0.82);
    vec3 soil = vec3(0.20, 0.155, 0.115);
    float relief = 1.0 - smoothstep(0.35, 2.4, footprint);
    // Szélbarázdák (sztrugák): nyúlt hullámok, a domborulatukat az alacsony nap rajzolja ki.
    vec2 gale = vec2(world.x * 0.94 + world.y * 0.34, world.y * 0.94 - world.x * 0.34);
    float crisp = 0.35;
    if (kind < 0.5 || kind > 13.5) { crisp = 1.0; }
    if (kind > 0.5 && kind < 3.5) { crisp = 0.7; }
    if (kind > 10.5 && kind < 11.5) { crisp = 0.45; }
    float sastrugi = 0.5;
    if (relief > 0.0) {
    vec2 ridge = vec2(gale.x / 21.0 + 0.3 * valueNoise(gale / 60.0), gale.y / 5.2);
    sastrugi = valueNoise(ridge);
    vec2 climb = vec2(valueNoise(ridge + vec2(0.15, 0.0)) - sastrugi, valueNoise(ridge + vec2(0.0, 0.15)) - sastrugi) / 0.15 * vec2(0.03, 0.115);
//#if HIGH
    vec2 ripple = vec2(gale.x / 6.1, gale.y / 1.55) + vec2(3.0, sastrugi);
    float small = valueNoise(ripple);
    float tight = 1.0 - smoothstep(0.1, 0.8, footprint);
    climb = climb + vec2(valueNoise(ripple + vec2(0.2, 0.0)) - small, valueNoise(ripple + vec2(0.0, 0.2)) - small) / 0.2 * vec2(0.03, 0.10) * tight;
    ground = ground * (1.0 + 0.10 * (small - 0.5) * crisp * tight);
//#endif
    climb = climb * (relief * crisp * (0.45 + 0.75 * valueNoise(world / 170.0)));
    normal = normalize(normal - vec3(climb.x * 0.94 - climb.y * 0.34, 0.0, climb.x * 0.34 + climb.y * 0.94));
    }
    ground = ground * (1.0 + 0.10 * (sastrugi - 0.5) * crisp);
    float patches = valueNoise(world / 11.0) * 0.6 + valueNoise(world / 3.7) * 0.4;

    if (kind > 0.5 && kind < 1.5) {
      // Tarló: a hóból sorokban kilógó szalma, a kombájn széles nyomaival.
      layer = 1.0;
      float straw = rows(across, 1.6, 0.7, footprint) * 0.5 + rows(across, 17.0, 3.0, footprint) * 0.45;
      ground = mix(ground, vec3(0.40, 0.31, 0.17), vec3(straw * (0.35 + 0.5 * patches)));
    }
    if (kind > 1.5 && kind < 2.5) {
      // Őszi szántás: a barázdák taraja fekete, az árkaiban hó ül.
      layer = 1.0;
      float furrow = rows(across, 2.6, 1.1, footprint);
      ground = mix(ground, soil * 0.8, vec3(furrow * (0.35 + 0.55 * patches)));
      ground = ground * (1.0 - 0.10 * rows(across, 31.0, 1.2, footprint));
    }
    if (kind > 2.5 && kind < 3.5) {
      layer = 1.0;
      ground = mix(ground, vec3(0.36, 0.27, 0.15), vec3(0.55 * smoothstep(0.5, 0.8, patches) * relief));
    }
    if (kind > 3.5 && kind < 4.5) {
      // Belváros: letaposott hó, törmelék, gyalogösvények.
      layer = 1.0;
      ground = mix(ground, vec3(0.13, 0.105, 0.09), vec3(0.6 * smoothstep(0.55, 0.78, patches)));
      ground = mix(ground, snow, vec3(0.5 * smoothstep(0.42, 0.22, patches)));
    }
    if (kind > 4.5 && kind < 5.5) {
      layer = 4.0;
      vec3 brick = mix(vec3(0.10, 0.085, 0.08), vec3(0.24, 0.115, 0.075), vec3(valueNoise(world / 5.3 + vec2(9.0))));
      ground = mix(ground, brick, vec3(0.75 * smoothstep(0.42, 0.62, patches)));
      ground = mix(ground, snow, vec3(0.6 * smoothstep(0.40, 0.25, patches)));
    }
    if (kind > 5.5 && kind < 6.5) {
      // Pályaudvar: párhuzamos vágányok salakágyban.
      layer = 1.0;
      float lane = across - wobble;
      ground = mix(ground, vec3(0.10, 0.085, 0.075), vec3(0.75 * rows(lane, 10.5, 3.4, footprint)));
      float offset = abs(fract(lane / 10.5) - 0.5) * 10.5;
      float rails = 1.0 - smoothstep(0.08, 0.10 + max(footprint, 0.05), abs(offset - 0.76));
      ground = mix(ground, vec3(0.34, 0.33, 0.33), vec3(rails * min(1.0, 0.22 / max(footprint, 0.01))));
    }
    if (kind > 6.5 && kind < 7.5) {
      layer = 4.0;
      ground = mix(ground, vec3(0.075, 0.066, 0.062), vec3(0.6 * smoothstep(0.45, 0.7, patches)));
      ground = mix(ground, snow, vec3(0.6 * smoothstep(0.40, 0.22, patches)));
    }
    if (kind > 7.5 && kind < 9.5) {
      layer = 1.0;
      ground = ground * (0.86 + 0.28 * patches);
    }
    if (kind > 9.5 && kind < 10.5) { layer = 2.0; }
    if (kind > 10.5 && kind < 11.5) {
      // Befagyott holtág: szélsöpörte kék jég hófoltokkal, repedésekkel.
      float blown = smoothstep(0.40, 0.62, valueNoise(vec2(gale.x / 34.0, gale.y / 8.0)) * 0.7 + patches * 0.3);
      float crack = 1.0 - smoothstep(0.0, 0.05 + footprint * 0.12, abs(valueNoise(world / 24.0) - 0.5));
      vec3 bare = mix(vec3(0.20, 0.31, 0.38), vec3(0.55, 0.64, 0.70), vec3(crack * 0.5));
      ground = mix(bare, snow, vec3(0.15 + 0.85 * blown));
    }
    if (kind > 11.5 && kind < 12.5) {
      layer = 1.0;
      ground = mix(ground, vec3(0.16, 0.13, 0.11), vec3(0.5 * smoothstep(0.56, 0.78, patches)));
      ground = mix(ground, vec3(0.20, 0.16, 0.13), vec3(0.5 * rows(along, 23.0, 0.35, footprint)));
    }
    if (kind > 12.5 && kind < 13.5) {
      // Partfal: lefelé futó vízmosások, az aljukban megmaradt hóval.
      layer = 1.0;
      vec2 bank = vec2(world.x * 0.15 + world.y * 0.989, world.x * 0.989 - world.y * 0.15);
      float chute = valueNoise(vec2(bank.x / 9.0 + 3.2 * valueNoise(bank / 37.0), bank.y / 42.0)) * 0.5 + valueNoise(bank / vec2(3.1, 11.0)) * 0.3 + valueNoise(bank / vec2(31.0, 60.0)) * 0.2;
      ground = mix(ground * vec3(0.60, 0.565, 0.55), snow, vec3(0.72 * smoothstep(0.34, 0.68, chute)));
    }
    if (kind > 13.5 && kind < 14.5) {
      ground = mix(ground, vec3(0.38, 0.30, 0.19), vec3(0.4 * smoothstep(0.55, 0.8, patches) * relief));
    }
    if (kind > 14.5) {
      // Arcvonal: lánctalpnyomok, lövészárok-foszlányok és tölcsérek; a sűrűséget a tónus hordozza.
      float heat = clamp(tone * 0.5 + 0.5, 0.0, 1.0);
      float cluster = heat * smoothstep(0.30, 0.66, valueNoise(world / 95.0 + vec2(7.0, 2.0)));
      for (int k = 0; k < 2; k++) {
        float turn = float(k) * 0.9 - 0.25;
        vec2 way = vec2(world.x * cos(turn) + world.y * sin(turn), world.y * cos(turn) - world.x * sin(turn));
        float weave = way.y + 34.0 * (valueNoise(vec2(way.x / 120.0, 3.0 + turn)) - 0.5) + 8.0 * (valueNoise(vec2(way.x / 27.0, 9.0)) - 0.5);
        float column = floor(weave / 26.0);
        float used = step(hash12(vec2(column, 5.0 + turn * 7.0)), 0.5) * smoothstep(0.30, 0.6, valueNoise(vec2(way.x / 210.0, column * 3.7)));
        float inside = weave - (column + 0.3 + 0.4 * hash12(vec2(column, 11.0))) * 26.0;
        float tread = 1.0 - smoothstep(0.26, 0.34 + footprint, abs(abs(inside) - 1.25));
        ground = mix(ground, vec3(0.19, 0.155, 0.13), vec3(tread * used * smoothstep(0.02, 0.35, heat) * 0.75 * min(1.0, 0.9 / max(footprint, 0.001))));
      }
${l(47,.62,0)}
${l(22,.6,31)}
//#if HIGH
${l(10,.4,67)}
//#endif
    }
`,d=(e,t,n)=>`
      if (footprint < ${(e*.42).toFixed(2)}) {
        vec2 q = bent / ${e.toFixed(1)};
        vec2 id = floor(q);
        float d1 = 9.0;
        float d2 = 9.0;
        float pick = 0.0;
        for (int k = 0; k < 9; k++) {
          vec2 cell = id + vec2(float(k % 3), float(k / 3)) - vec2(1.0);
          float a = hash12(cell + vec2(3.1, 7.7));
          float b = hash12(cell + vec2(29.3, 13.9));
          float d = length(cell + vec2(0.15) + 0.7 * vec2(a, b) - q);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            pick = fract(a * 7.0 + b * 3.0);
          } else if (d < d2) {
            d2 = d;
          }
        }
        float rim = (d2 - d1) * ${(e*.5).toFixed(2)};
        // Nulla sűrűségnél egyetlen tábla se maradjon: különben a jégmentes víz határa egyenesen vágná el őket.
        float spare = pick - ice * ${(t+.17).toFixed(2)};
        float gap = ${e.toFixed(1)} * (0.004 + 0.30 * smoothstep(-0.29, -0.01, spare));
        float blur = max(footprint * 0.7, 0.35);
        float body = smoothstep(gap - blur, gap + blur, rim) * (1.0 - smoothstep(-0.07, 0.0, spare));
        body = mix(body, smoothstep(0.05, 0.95, ice * ${t.toFixed(2)}), smoothstep(${(e*.12).toFixed(2)}, ${(e*.4).toFixed(2)}, footprint));
        ${n}
      }`,f=`
  // Zajló jég: hóval fedett nagy táblák, közöttük apró kása; a part mentén összefüggő lemez repedésekkel.
  float ice = mix(clamp(1.0 - open / 0.385, 0.0, 1.0), 0.42 + 0.5 * (valueNoise(p / 900.0) - 0.4), outside);
  if (ice > 0.004) {
    vec2 bent = p + 15.0 * vec2(valueNoise(p / 31.0), valueNoise(p / 31.0 + vec2(17.0, 5.0))) + 3.0 * vec2(valueNoise(p / 7.0), valueNoise(p / 7.0 + vec2(5.0, 31.0)));
    float solid = smoothstep(0.86, 1.0, ice);
    float mask = smoothstep(0.05, 0.95, ice * 0.9);
    float white = 0.62;
    float lip = 0.0;
${d(64,.92,`mask = body; white = 0.45 + 0.55 * fract(pick * 13.0); lip = (1.0 - smoothstep(0.5, 2.6 + footprint, rim - gap)) * body;`)}
//#if HIGH
    if (mask < 0.96) {
${d(17,.8,`float bits = body * (1.0 - mask);
        white = mix(white, 0.25 + 0.6 * fract(pick * 13.0), bits / max(bits + mask, 0.001));
        lip = max(lip, (1.0 - smoothstep(0.3, 1.2 + footprint, rim - gap)) * bits);
        mask = max(mask, body * 0.94);`)}
    }
//#endif
    float drifted = smoothstep(0.42, 0.58, valueNoise(vec2(p.x * 0.94 + p.y * 0.34, (p.y * 0.94 - p.x * 0.34) * 3.0) / 46.0) * 0.65 + valueNoise(p / 9.0) * 0.2 + valueNoise(p / vec2(3.4, 1.3)) * 0.15);
    vec3 grey = vec3(0.17, 0.27, 0.35);
    vec3 cover = vec3(0.72, 0.755, 0.80);
    vec3 sheet = mix(grey, cover, vec3(clamp(white * 0.62 + 0.42 * drifted + 0.2 * solid, 0.0, 1.0)));
    sheet = mix(sheet, vec3(0.80, 0.82, 0.85), vec3(lip * 0.6));
    vec3 iceLight = sunLight * (sunDirection.y * shade) + skyLight;
    color = mix(color, sheet * iceLight + sparkle * (0.03 * (1.0 - white)), vec3(mask));
  }
`,p={burnt:7,concrete:8,rubble:9,hall:10,logs:11},m=[[.36,.33,.29],[.29,.26,.23],[.24,.225,.215],[.175,.12,.1],[.2,.135,.11],[.38,.355,.32]],h=[.72,.75,.8],g=[.055,.048,.045],_=[.1,.07,.06],v=[.105,.078,.058],y=[.128,.096,.086],b=3.4,x=3.2;function S(e,t,n,i,a,o,s,c,l,u=.7){let[d,f]=t,[p,m]=n;if(e.face([[d,i,f],[p,i,m],[p,o,m],[d,a,f]],s,c),!l)return;let g=Math.hypot(p-d,m-f)||1,_=(m-f)/g*u,v=-(p-d)/g*u,[y,b,x,S]=[d+_,f+v,p+_,m+v];e.face([[x,0,S],[y,0,b],[y,a,b],[x,o,S]],l,c),e.face([[d,a,f],[p,o,m],[x,o,S],[y,a,b]],h,r.plain)}function C(e,t,n,r,i,a,o,s,c,l){let[u,d]=[t/2,n/2],f=[[u,-d],[-u,-d],[-u,d],[u,d]],p=o()*4,m=e=>{let t=Math.min(Math.abs(e-p),4-Math.abs(e-p)),n=Math.max(0,1-t/.95)*(.35+.5*o())+(o()<l?o()*.35:0);return Math.max(2.2,r*(1-Math.min(n,.86))+(o()-.5)*.8)},h=[i[0]*.42,i[1]*.4,i[2]*.4],g=m(0),_=g;for(let t=0;t<4;t++){let[n,r]=[f[t],f[(t+1)%4]],o=Math.hypot(r[0]-n[0],r[1]-n[1]),l=Math.max(1,Math.round(o/(s*c)));for(let o=0;o<l;o++){let[s,c]=[o/l,(o+1)/l],u=t===3&&o===l-1?g:m(t+c);S(e,[n[0]+(r[0]-n[0])*s,n[1]+(r[1]-n[1])*s],[n[0]+(r[0]-n[0])*c,n[1]+(r[1]-n[1])*c],-3.4,_,u,i,a,h),_=u}}}function w(e,t,n,r,i){e.face([[t,0,n],[-t,0,n],[-t,r,n],[t,r*.8,n]],i,p.burnt),e.face([[-t,0,n+.4],[t,0,n+.4],[t,r*.8,n+.4],[-t,r,n+.4]],i,p.burnt)}var T={shell(e,{width:t,length:n,height:r},i){let a=Math.round(t/x)*x,o=Math.round(n/x)*x,s=m[Math.floor(i()*m.length)];C(e,a,o,r,s,p.burnt,i,x,3,.35);let c=.7+i()*1.4;e.face([[-a/2,c,-o/2],[-a/2,c*.6,o/2],[a/2,c,o/2],[a/2,c*1.5,-o/2]],[.16,.14,.13],p.rubble);let l=[s[0]*.5,s[1]*.46,s[2]*.45];for(let t=-o/2+11;t<o/2-6;t+=11+i()*7)w(e,a/2-.6,t,r*(.35+.6*i()),l)},house(e,{width:t,length:n,height:i},a){let o=m[Math.floor(a()*m.length)];e.box(0,-3.4,0,t,i+b,n,o,p.burnt,!1),e.gable(0,i,0,t,n,t*.3,[.14,.09,.07],o,r.plain,0,.4,a()<.5?t*.3:0);for(let r=0;r<2;r++)e.box((a()-.5)*t*.4,i,(a()-.5)*n*.7,1,t*.3+1.4,1.4,y)},heap(e,{width:t,length:n,height:r},i){let a=[.18,.15,.135],o=Array.from({length:10},(e,r)=>{let a=r/10*2*Math.PI,o=.62+i()*.25;return[Math.cos(a)*t*o,Math.sin(a)*n*o*.8]}),s=[(i()-.5)*t*.4,r,(i()-.5)*n*.3],c=o.map(([e,t])=>[e*(.45+i()*.25),r*(.35+i()*.6),t*(.45+i()*.25)]);if(o.forEach(([t,n],r)=>{let[i,l]=o[(r+1)%o.length],[u,d]=[c[r],c[(r+1)%o.length]];e.face([[i,-1,l],[t,-1,n],u,d],a,p.rubble),e.face([d,u,s],a,p.rubble)}),n<22)return;let l=m[Math.floor(i()*m.length)],u=Math.floor(n*(.25+i()*.3)/x)*x;S(e,[t/2,n/2],[t/2,n/2-u],-3.4,b*3,b*(.7+i()),l,p.burnt,[l[0]*.45,l[1]*.42,l[2]*.4])},shed(e,{width:t,length:n,height:i},a){e.box(0,-2,0,t,i+2,n,a()<.5?y:v,r.board,!1),a()<.6?e.gable(0,i,0,t,n,1.6,v,v,r.plain,0,.3):e.face([[-t/2,.8,-n/2],[-t/2,.8,n/2],[t/2,.8,n/2],[t/2,.8,-n/2]],g,p.rubble)},stove(e,{width:t,length:n,height:i},a){e.box(0,-1,0,1.8,2.6,2.2,[.4,.36,.32]),e.box(.2,1.6,-.3,.8,i-1.4+a(),.8,y);let[o,s]=[t/2,n/2];e.face([[-o,.35,-s],[-o,.3,s],[o,.35,s],[o,.3,-s]],[.09,.075,.07],p.rubble),a()<.5&&e.box(o,-1,0,.3,1.5+a(),n*.7,g,r.board)},izba(e,{width:t,length:n,height:i},a){let o=a()<.25?[.12,.15,.16]:v;e.box(0,-2,0,t,i+2,n,o,p.logs,!1),e.gable(0,i,0,t,n,t*.42,h,o,r.plain,r.board,.5),e.box(.5,i+.8,(a()-.5)*n*.4,.7,t*.42+.5,.7,y),a()<.4&&e.box(t/2+3,-1.5,-n*.2,5,3.4,4,v,r.board)},hall(e,{width:t,length:n,height:i},a){C(e,t,n,i,y,p.hall,a,6,4,.2),e.face([[-t/2,.5,-n/2],[-t/2,.4,n/2],[t/2,.5,n/2],[t/2,.4,-n/2]],[.1,.09,.085],p.rubble);let o=t*.13,s=Math.floor((n-8)/11);for(let c=0;c<=s;c++){let l=-n/2+4+c*11,u=a()<.22,d=u?i*.35:i-.6;for(let n of[-1,1])if(e.beam([n*t/2,i-.6,l],[0,d+o,l],.55,_),e.beam([n*t/4,d*.5+(i-.6)*.5+o*.5,l],[0,d,l],.3,_),!u&&c<s&&a()<.42){let[a,s,c,u]=[n*t/2,n*t*.08,i-.2,i-.2+o*.84],d=[[a,c,l],[a,c,l+11],[s,u,l+11],[s,u,l]];e.face(n>0?[...d].reverse():d,_,r.corrugated),e.face(n>0?d:[...d].reverse(),g,r.plain)}u||e.beam([-t/2,i-.6,l],[t/2,i-.6,l],.4,_)}for(let r of[-t/6,t/6])for(let t=-n/2+15;t<n/2;t+=22)e.box(r,0,t,.9,i-.8,.9,_)},works(e,{width:t,length:n,height:i},a){e.box(0,-3.4,0,t,i+b,n,y,t>22?p.hall:p.burnt,!1);let o=Math.max(2,Math.round(n/13)),s=n/o,[c,l]=[t/2,Math.min(4.2,i*.32)];for(let t=0;t<o;t++){let[o,u]=[-n/2+t*s,-n/2+(t+1)*s],d=a()<.2;e.face([[-c,i,o],[-c,i+l,u],[c,i+l,u],[c,i,o]],d?g:[.16,.14,.13],d?p.rubble:r.corrugated),e.face([[-c,i,u],[c,i,u],[c,i+l,u],[-c,i+l,u]],[.07,.08,.09],r.board),e.face([[-c,i,o],[-c,i,u],[-c,i+l,u]],y),e.face([[c,i,u],[c,i,o],[c,i+l,u]],y)}},chimney(e,{width:t,height:n},r){let i=r()<.2?n*(.45+r()*.3):n,a=e=>t/2*(1.15-e/n*.45);e.box(0,-3,0,t*1.7,7,t*1.7,y);for(let t=0;t<4;t++){let[n,r]=[t/4*i,(t+1)/4*i];e.cone(0,n,0,a(n),a(r),r-n,t===3?[.12,.075,.06]:y,p.concrete,10,!1)}e.cone(0,i-.2,0,a(i)*1.18,a(i)*1.12,1.4,[.1,.07,.06],0,10,!0)},oiltank(e,{width:t,height:n},i){let a=t/2,o=i()<.4?[.33,.32,.3]:[.15,.095,.07],s=i()<.35?n*.55:n;e.cone(0,-2,0,a,a*(s<n?.94:1),s+2,o,p.concrete,20,!1),s<n?e.cone(0,s-1.5,0,a*.9,.1,.2,g,p.rubble,20,!1):e.cone(0,s,0,a,.3,1.8,o,r.plain,20,!1)},elevator(e,{width:t,length:n,height:r}){let i=[.38,.355,.32],a=(n-14)/7;for(let o=0;o<7;o++)for(let s of[-1,1])e.cone(s*t*.26,-3,-n/2+14+(o+.5)*a,t*.27,t*.27,r+3,i,p.concrete,14,!0);e.box(0,r,7,t*.5,5.5,n-16,i,p.burnt),e.box(0,-3,-n/2+7,t*.92,r+19,13,i,p.burnt),e.box(0,r+16,-n/2+7,t*.55,5,8,i,p.concrete),e.box(t*.5+5,-3,4,10,10,n*.6,y,p.burnt)},watertower(e,{width:t,height:n}){e.cone(0,-2,0,t*.36,t*.3,n+2,y,p.concrete,12,!1),e.cone(0,n-2,0,t*.32,t*.56,2,y,0,12,!1),e.cone(0,n,0,t*.56,t*.56,5.5,[.3,.24,.19],p.concrete,12,!1),e.cone(0,n+5.5,0,t*.62,.2,2.6,v,0,12,!1)},wagon(e,{width:t,length:n,height:i},a){let o=a()<.3,s=o?_:a()<.5?[.19,.08,.055]:[.12,.1,.085],c=a()<.25;e.box(0,.5,0,t*.7,.8,n*.94,g,0,!1),e.box(0,1.25,0,t,c?.9:i-1.3,n,s,r.board,c),c||e.gable(0,i-.05,0,t,n,.55,o?g:h,s,r.plain,0,.1)},barge(e,{width:t,length:n,height:i},a){let o=(a()-.5)*1.4,s=a()<.5?_:[.1,.095,.09],c=[[-.5,.75],[-.38,1],[.34,1],[.5,.35]];for(let a=0;a<c.length-1;a++){let[[l,u],[d,f]]=[c[a],c[a+1]],[p,m,h,g]=[l*n,d*n,u*t/2,f*t/2],_=e=>i*.7+e*o;e.face([[g,-1,m],[g,_(1),m],[h,_(1),p],[h,-1,p]],s),e.face([[-h,-1,p],[-h,_(-1),p],[-g,_(-1),m],[-g,-1,m]],s),e.face([[-h,_(-1),p],[-g,_(-1),m],[g,_(1),m],[h,_(1),p]],v,r.board)}e.face([[t*.375,-1,-n/2],[-t*.375,-1,-n/2],[-t*.375,i*.7-o,-n/2],[t*.375,i*.7+o,-n/2]],s),e.box(0,i*.6,-n*.36,t*.5,3,6,[.2,.17,.14],r.board),a()<.6&&e.beam([0,1,n*.12],[2,12,n*.14],.3,v)}},E=[[1010,1880,900,1.25,1],[-60,-1750,620,.9,.75],[560,-3250,700,1,.85],[1500,4350,760,1.1,.8],[560,2900,430,.7,.6],[2480,6750,820,1.2,.95],[-900,-4700,520,.8,.65]],D={sun:[.43,.22,-.875],look:{sunColor:new s(1,.67,.39),sunIrradiance:7.4,skyAmbient:new s(.44,.63,1),skyIrradiance:.84,groundBounce:new s(.55,.56,.6),haze:new o(92e-6,102e-6,118e-6),cloudSun:new s(1,.98,1.04),cloudSky:new s(1,1.1,1.35),hazeScaleHeight:1300,skyTint:new s(1.17,1.1,1.22),skyWarm:new s(.34,.2,.09),skyVeil:new s(.085,.105,.135),hazeAway:new s(.25,.26,.32),hazeToward:new s(1,.53,.24),exposure:1.62},clouds:{wind:{x:5,z:7.5},shadow:.7,cirrus:1.6},surface:{crops:[[.745,.768,.807],[.658,.638,.591],[.515,.491,.468],[.631,.597,.527],[.305,.296,.305],[.162,.138,.127],[.174,.162,.162],[.15,.138,.138],[.503,.503,.515],[.604,.578,.565],[.552,.527,.491],[.434,.527,.617],[.456,.445,.445],[.434,.391,.352],[.658,.658,.644],[.672,.679,.708]],ground:u,lines:`
    float soft = footprint * 0.6 + 0.25;
    float ragged = away + (valueNoise(world / 1.7) - 0.5) * 0.8;
    vec3 packed = vec3(0.34, 0.31, 0.29) * (0.75 + 0.5 * valueNoise(world / 5.0));
    if (lineKind > 5.5) {
      // Vasút: salakágy, két sínszál.
      ground = mix(vec3(0.17, 0.145, 0.125) * (0.8 + 0.5 * valueNoise(world / 2.1)), ground, vec3(smoothstep(2.3 - soft, 2.9 + soft, ragged)));
      float steel = (1.0 - smoothstep(0.07, 0.10 + footprint, abs(away - 0.76))) * min(1.0, 0.2 / max(footprint, 0.01));
      ground = mix(ground, vec3(0.05, 0.045, 0.045), vec3(steel));
    } else if (lineKind > 4.5) {
      float rut = 1.0 - smoothstep(0.26, 0.36 + footprint, abs(ragged - 0.9));
      ground = mix(ground, vec3(0.26, 0.21, 0.17), vec3(rut * 0.8 * min(1.0, 1.0 / max(footprint, 0.001))));
    } else if (lineKind > 3.5) {
      vec3 track = mix(packed, vec3(0.62, 0.63, 0.66), vec3(0.55 * (1.0 - smoothstep(0.2, 0.6, away))));
      ground = mix(track, ground, vec3(smoothstep(2.2 - soft, 2.2 + soft, ragged)));
    } else if (lineKind > 2.5) {
      // Városi út: sötét, felszórt közép, kétoldalt félrekotort hó.
      vec3 bankSnow = vec3(0.60, 0.61, 0.64);
      vec3 road = vec3(0.13, 0.118, 0.115) * (0.75 + 0.6 * valueNoise(world / 4.0));
      road = mix(road, bankSnow, vec3(0.55 * smoothstep(0.55, 0.8, valueNoise(world / 13.0 + vec2(4.0)))));
      ground = mix(bankSnow, ground, vec3(smoothstep(5.2 - soft, 5.2 + soft, ragged)));
      ground = mix(road, ground, vec3(smoothstep(3.5 - soft, 3.5 + soft, ragged)));
    } else if (lineKind > 1.5) {
      // Hófogó kerítés, a szélárnyékában hófúvással.
      ground = mix(vec3(0.15, 0.115, 0.085), ground, vec3(smoothstep(0.22, 0.30 + soft, away)));
    }
`,cliff:`
  // Löszfal: függőleges erek, a párkányokon megülő hó.
  if (cliff > 0.0) {
    vec2 wall = normalize(normal.xz + vec2(0.0001));
    float blend = smoothstep(0.35, 0.65, abs(wall.x));
    vec3 loessA = sampleArrayGrad(detailMap, vec2(world.x, vPosition.y) / 21.0, 3.0, vec2(dx.x, dy.x) / 21.0, vec2(dz.x, dy.y) / 21.0).rgb;
    vec3 loessB = sampleArrayGrad(detailMap, vec2(world.y, vPosition.y) / 21.0, 3.0, vec2(dx.y, dy.x) / 21.0, vec2(dz.y, dy.y) / 21.0).rgb;
    float gulch = valueNoise(vec2((world.x + world.y) / 4.3, vPosition.y / 26.0));
    vec3 loess = vec3(0.235, 0.185, 0.14) * mix(loessA, loessB, vec3(blend)) * 2.0 * (0.66 + 0.55 * gulch);
    float ledge = smoothstep(0.50, 0.74, valueNoise(vec2((world.x - world.y) / 9.0, vPosition.y / 1.7 + gulch)) + 0.35 * (normal.y - 0.6));
    loess = mix(loess, vec3(0.70, 0.73, 0.78), vec3(ledge * 0.85));
    color = mix(color, loess, vec3(cliff));
  }
`,shore:`
  // Jeges, nedves perem a vízvonalnál.
  float damp = 1.0 - smoothstep(0.15, 0.9, vPosition.y + 0.5 * (valueNoise(world / 6.0) - 0.5));
  color = mix(color, vec3(0.30, 0.35, 0.39), vec3(damp * 0.7));
`},water:{deep:[.01,.022,.028],shelf:[.016,.034,.04],shallow:[.05,.075,.08],milk:[.05,.075,.08],milkiness:.3,river:[.012,.026,.032],riverWaves:.12,foam:[.6,.64,.66],whitecaps:0,surface:f},plants:{species:[{cells:[0,1]},{cells:[2,3]},{cells:[4,5]},{cells:[6,7],bush:!0},{cells:[8],bush:!0},{cells:[9],bush:!0},{cells:[10,11]}],leaves:[[.112,.118,.135],[.1,.106,.122],[.098,.1,.112],[.088,.09,.102],[.46,.48,.53],[.4,.42,.47],[.115,.108,.108],[.102,.097,.098],[.5,.52,.57],[.34,.26,.15],[.09,.075,.065],[.09,.075,.065]],trunk:[.12,.105,.095]},buildings:T,waterlineBuildings:[`barge`],props:`
  if (kind > 6.5 && kind < 7.5) {
    // Kiégett ház fala: üres ablakok, fölöttük koromnyelvek, a vakolat alól kilátszó tégla.
    vec2 cell = vec2(fract(vMeters.x / 3.2), fract(vMeters.y / 3.4));
    vec2 inside = abs(cell - vec2(0.5, 0.52)) * vec2(3.2, 3.4);
    float blurred = clamp(pixel * 0.8, 0.03, 0.6);
    float window = (1.0 - smoothstep(0.66 - blurred, 0.66 + blurred, inside.x)) * (1.0 - smoothstep(0.98 - blurred, 0.98 + blurred, inside.y));
    float story = floor(vMeters.y / 3.4);
    float bay = floor(vMeters.x / 3.2);
    float burnt = hash12(vec2(bay, story) + floor(vPosition.xz / 60.0));
    float tongue = (1.0 - smoothstep(0.5, 1.25, inside.x)) * smoothstep(0.55, 0.85, fract(cell.y + 0.02)) * step(0.35, burnt);
    float peel = smoothstep(0.52, 0.66, valueNoise(vMeters / 2.7 + vPosition.xz * 0.02) * 0.65 + valueNoise(vMeters / 0.8) * 0.35);
    albedo = mix(albedo, vec3(0.145, 0.10, 0.085), vec3(peel * 0.75));
    albedo = albedo * (1.0 - 0.10 * step(0.82, fract(vMeters.y / 0.16)) * fine);
    albedo = mix(albedo, vec3(0.04, 0.036, 0.035), vec3(tongue * 0.75));
    albedo = albedo * (0.72 + 0.45 * valueNoise(vec2(vMeters.x / 2.1, vMeters.y / 9.0)));
    albedo = mix(albedo, vec3(0.022, 0.022, 0.025), vec3(window * 0.94));
    float sill = (1.0 - smoothstep(0.7, 0.8, inside.x)) * smoothstep(0.94, 1.0, inside.y) * (1.0 - smoothstep(1.14, 1.2, inside.y)) * step(cell.y, 0.5);
    albedo = mix(albedo, vec3(0.66, 0.69, 0.74), vec3(sill * fine * 0.9));
  }
  if (kind > 7.5 && kind < 8.5) {
    float run = valueNoise(vec2(vMeters.x / 1.3, vMeters.y / 17.0)) * 0.6 + valueNoise(vMeters / 5.0) * 0.4;
    albedo = albedo * (0.6 + 0.7 * run);
    albedo = albedo * (1.0 - 0.12 * step(0.93, fract(vMeters.y / 1.2)) * fine);
  }
  if (kind > 8.5 && kind < 9.5) {
    float lump = valueNoise(vPosition.xz / 1.9 + vec2(vPosition.y)) * 0.55 + valueNoise(vPosition.xz / 0.6) * 0.45;
    albedo = mix(albedo * 0.55, vec3(0.145, 0.10, 0.085), vec3(smoothstep(0.35, 0.7, lump)));
    albedo = mix(albedo, vec3(0.70, 0.73, 0.78), vec3(smoothstep(0.30, 0.72, valueNoise(vPosition.xz / 4.3 + vec2(3.0)) * 0.55 + lump * 0.45) * 0.85));
  }
  if (kind > 9.5 && kind < 10.5) {
    // Gyárcsarnok: téglapillérek között magas, betört üvegfelületek.
    vec2 cell = vec2(fract(vMeters.x / 6.0), clamp((vMeters.y - 4.6) / 7.0, -0.2, 1.2));
    float blurred = clamp(pixel * 0.8, 0.04, 0.8);
    float glass = (1.0 - smoothstep(2.0 - blurred, 2.0 + blurred, abs(cell.x - 0.5) * 6.0)) * step(0.0, cell.y) * step(cell.y, 1.0);
    vec2 pane = floor(vec2(vMeters.x / 1.0, vMeters.y / 1.4));
    float broken = step(0.42, hash12(pane + floor(vPosition.xz / 90.0)));
    float bars = max(step(0.88, fract(vMeters.x / 1.0)), step(0.9, fract(vMeters.y / 1.4))) * fine;
    vec3 opening = mix(vec3(0.03, 0.03, 0.033), vec3(0.13, 0.15, 0.18), vec3((1.0 - broken) * mix(0.35, 1.0, fine)));
    opening = mix(opening, vec3(0.09, 0.07, 0.06), vec3(bars));
    albedo = albedo * (0.55 + 0.6 * valueNoise(vec2(vMeters.x / 3.0, vMeters.y / 11.0)));
    albedo = mix(albedo, vec3(0.05, 0.045, 0.043), vec3(0.75 * smoothstep(0.45, 0.8, valueNoise(vPosition.xz / 23.0 + vec2(vMeters.y / 14.0)))));
    albedo = albedo * (1.0 - 0.10 * step(0.82, fract(vMeters.y / 0.16)) * fine);
    // Lepergett, szürke vakolat és a falhoz fújt hó.
    float render = smoothstep(0.46, 0.58, valueNoise(vec2(vMeters.x / 13.0, vMeters.y / 5.0) + floor(vPosition.xz / 120.0)) * 0.7 + valueNoise(vMeters / 1.7) * 0.3);
    albedo = mix(albedo, vec3(0.17, 0.158, 0.15) * (0.6 + 0.5 * valueNoise(vMeters / 6.0)), vec3(render * 0.7));
    albedo = mix(albedo, opening, vec3(glass * 0.95));
    float bank = -1.0 + 3.4 * valueNoise(vec2(vMeters.x / 7.0, 3.0));
    albedo = mix(albedo, vec3(0.66, 0.69, 0.74), vec3((1.0 - smoothstep(bank - 0.5, bank + 0.3, vMeters.y - 3.4)) * 0.85));
  }
  if (kind > 10.5) {
    // Gerendafal két kis ablakkal.
    albedo = albedo * (1.0 - 0.45 * step(0.74, fract(vMeters.y / 0.3)) * fine) * (0.8 + 0.4 * valueNoise(vec2(vMeters.x / 4.0, vMeters.y * 3.0)));
    vec2 inside = abs(vec2(fract(vMeters.x / 3.0) - 0.5, vMeters.y - 3.4) * vec2(3.0, 1.0));
    albedo = mix(albedo, vec3(0.03, 0.03, 0.035), vec3(step(inside.x, 0.38) * step(inside.y, 0.5)));
  }
  // Minden vízszintes felületen hó ül.
  if (kind < 4.5 || kind > 5.5) {
    float settled = smoothstep(0.50, 0.82, normal.y) * smoothstep(0.10, 0.30, valueNoise(vPosition.xz / vec2(7.0, 4.0)) * 0.7 + valueNoise(vPosition.xz / 1.1) * 0.3);
    if (kind > 8.5 && kind < 9.5) { settled = 0.0; }
    albedo = mix(albedo, vec3(0.73, 0.76, 0.81), vec3(settled * 0.93));
  }
`,scenery:function({scene:r,environment:s,field:l}){let u=[],d=[],f=[],p=[],m=[];for(let[e,t,n,r,i]of E){let a=Math.max(0,l.sample(e,t)),s=r=>new o(e+.55*n*1.9*r**1.7+Math.sin(r*9+e)*14*r,a-2+n*(1-(1-r)**1.6),t+.83*n*1.9*r**1.7+Math.cos(r*7+t)*14*r),c=0,h=s(0);for(let t=0;t<=28;t++){let n=(t/28)**1.35,a=s(n);c+=o.Distance(h,a),h=a;let l=s(Math.min(1,n+.01)).subtract(s(Math.max(0,n-.01))).normalize();for(let t of[-1,1])u.push(a.x,a.y,a.z),d.push(l.x,l.y,l.z),f.push(r*(9+150*n**.85),c,i,e*.013%7),p.push(t,n);if(t<28){let e=u.length/3-2;m.push(e,e+1,e+2,e+1,e+3,e+2)}}}let h=c(`stalingradSmoke`,r,{attributes:{position:`vec3`,normal:`vec3`,color:`vec4`,uv:`vec2`},varyings:{vPosition:`vec3`,vPuff:`vec4`,vAcross:`vec4`},uniforms:{...n,viewProjection:`mat4`},textures:i,common:a,vertex:`
  vec3 toward = normalize(eye - position);
  vec3 sideways = cross(normal, toward);
  float straight = length(sideways);
  sideways = sideways / max(straight, 0.05);
  vPosition = position + sideways * (uv.x * color.x);
  vPuff = vec4(uv.x, uv.y, color.y, color.x);
  // Oldalirányú megvilágítás; a szalaggal szemből nézve elhalványul.
  vAcross = vec4(dot(sideways, sunDirection), color.z, color.w, smoothstep(0.10, 0.45, straight));
  outPosition = viewProjection * vec4(vPosition, 1.0);`,fragment:`
  float x = vPuff.x;
  float rise = vPuff.z;
  float broad = vPuff.w;
  vec2 q = vec2(x * broad, rise - time * 7.0);
  float size = 14.0 + broad * 0.5;
  // A gomolyok mérete az oszloppal nő; két lépték úszik át egymásba, hogy a minta ne nyúljon.
  float step2 = log2(size / 14.0);
  float base = floor(step2);
  float blend = step2 - base;
  float s0 = 14.0 * exp2(base);
  float s1 = s0 * 2.0;
  vec2 seed = vec2(vAcross.z * 13.0, vAcross.z * 7.0);
  float n0 = valueNoise(q / s0 + seed) * 0.55 + valueNoise(q / s0 * 2.7 + seed) * 0.30 + valueNoise(q / s0 * 6.1) * 0.15;
  float n1 = valueNoise(q / s1 + seed) * 0.55 + valueNoise(q / s1 * 2.7 + seed) * 0.30 + valueNoise(q / s1 * 6.1) * 0.15;
  float puff = mix(n0, n1, blend);
  float edge = 1.0 - x * x;
  float body = smoothstep(0.30, 0.95, edge * 0.95 + (puff - 0.5) * 1.15);
  float up = vPuff.y;
  float alpha = body * mix(0.95, 0.0, smoothstep(0.12, 1.0, up)) * vAcross.y * vAcross.w;
  alpha = alpha * smoothstep(0.0, 0.03, up) * smoothstep(40.0, 260.0, length(eye - vPosition));
  float lit = clamp(0.42 + 0.55 * x * vAcross.x + 0.9 * (puff - 0.45), 0.05, 1.0);
  vec3 tint = mix(vec3(0.045, 0.040, 0.040), vec3(0.20, 0.19, 0.19), vec3(smoothstep(0.0, 0.7, up)));
  vec3 lighting = sunLight * (lit * 0.8) + skyLight * 0.75;
  outColor = vec4(applyHaze(tint * lighting, vPosition), alpha);`},{blending:!0});h.backFaceCulling=!1,h.disableDepthWrite=!0,s.register(h);let g=new t;g.positions=u,g.normals=d,g.colors=f,g.uvs=p,g.indices=m;let _=new e(`smokeColumns`,r);g.applyToMesh(_),_.hasVertexAlpha=!1,_.material=h,_.isPickable=!1,_.alwaysSelectAsActiveMesh=!0,_.alphaIndex=-500,_.freezeWorldMatrix()}};export{D as default};