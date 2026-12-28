import{Bt as e,Dn as t,h as n,l as r,m as i,p as a,sr as o,tr as s,u}from"./index-51aftGvL.js";import{a as l,i as c,n as d,t as f}from"./ships-DNt7CzNC.js";var p=7,m=8,h=9,g=[[.74,.7,.6],[.7,.64,.52],[.78,.75,.67],[.62,.52,.38],[.72,.6,.46],[.58,.64,.64]],_=[.6,.53,.41],v=[.56,.44,.29],y=[.6,.47,.3],b=[.2,.145,.09],x=[.4,.33,.2],S=[.03,.028,.026],C=[.145,.068,.042],w=[.075,.06,.05],T=[.24,.17,.1],E=(e,t)=>e[Math.floor(t()*e.length)];function D(e,t,n,r,i,a,o,s=p,u=-3){e.box(t,u,n,r,i-u,a,o,s,!1),e.face([[t-r/2,i,n-a/2],[t-r/2,i,n+a/2],[t+r/2,i,n+a/2],[t+r/2,i,n-a/2]],_);for(let s of[-1,1])e.box(t+s*(r/2-.18),i,n,.36,.65,a,o),e.box(t,i,n+s*(a/2-.18),r,.65,.36,o)}function O(e,t,n,r,i,a){for(let o=0;o<5;o++){let[s,u]=[o/5*Math.PI/2,(o+1)/5*Math.PI/2];e.cone(t,n+Math.sin(s)*i,r,Math.cos(s)*i,Math.max(.005,Math.cos(u)*i),(Math.sin(u)-Math.sin(s))*i,a,0,14,!1)}}function k(e,t,n,r,i,a,o=14,s=1){e.cone(0,-.6,0,t*.96,t*.96,.68,b,0,o);for(let u=s;u<o;u++){let[s,l]=[u/o*2*Math.PI,(u+1.04)/o*2*Math.PI];e.beam([Math.cos(s)*t,n*.32,Math.sin(s)*t],[Math.cos(l)*t,n*.32,Math.sin(l)*t],r,i,a),e.beam([Math.cos(s)*t,n*.78,Math.sin(s)*t],[Math.cos(l)*t,n*.78,Math.sin(l)*t],r*.72,i,a)}}var A={dar(e,{width:t,length:n,height:r},i){let a=E(g,i);if(r>5&&i()<.6){let o=n*(.45+i()*.2);D(e,0,-n/2+o/2,t,r,o,a),D(e,0,o/2,t,r*.52,n-o,a)}else D(e,0,0,t,r,n,a);if(i()<.55&&e.box((i()-.5)*t*.5,+r,-n*.28,2.6,2.1,2.4,a),i()<.35){let[r,o]=[5+i()*3,i()<.5?-1:1];e.box(o*(t/2+r),-2,0,.35,4,n*.8,a);for(let i of[-1,1])e.box(o*(t/2+r/2),-2,i*n*.4,r,4,.35,a)}i()<.12&&O(e,0,r,n*.15,Math.min(t,n)*.26,a)},ruin(e,{width:t,length:n,height:r},i){let a=E(g,i).map(e=>e*.86),o=()=>r*(.35+i()*.65);for(let r of[-1,1])for(let i=0;i<3;i++)e.box(r*(t/2-.25),-2,-n/2+(i+.5)/3*n,.5,2+o(),n/3,a,p),e.box(-t/2+(i+.5)/3*t,-2,r*(n/2-.25),t/3,2+o(),.5,a,p);e.box(0,-1,0,t-1,1.5,n-1,[.36,.3,.21]),e.cone(t*.15,.2,-n*.2,t*.33,.6,1.9,[.44,.38,.28],0,7),i()<.6&&e.beam([-t/2,r*.7,0],[t/2,.8,n*.2],.3,w)},mosque(e,{width:t,length:n,height:r}){let i=g[2];D(e,0,0,t,r,n,i);for(let[t,n,a]of[[0,4,5.2],[-6,-8,2.3],[0,-8,2.3],[6,-8,2.3]])e.cone(t,r,n,a*1.04,a*1.04,a*.35,i,0,14,!1),O(e,t,r+a*.35,n,a,[.7,.71,.66]);let[a,o]=[t/2+3,-n/2+4];e.box(a,-3,o,4.2,18,4.2,i,m),e.box(a,15,o,5.4,.6,5.4,i),e.cone(a,15.6,o,1.5,1.4,6,i,0,12),e.cone(a,21.6,o,1.9,.05,3.2,[.16,.3,.24],0,12)},basilica(e,{width:t,length:n,height:r}){let i=g[1];e.box(0,-3,0,t*.56,r+3,n,i,p,!1),e.gable(0,r,0,t*.56,n,3.2,[.36,.17,.09],i);for(let a of[-1,1])e.box(a*t*.39,-3,0,t*.22,r*.6+3,n,i,p),e.box(a*t*.41,-3,-n/2-1,4.6,21,4.6,i,p),e.cone(a*t*.41,18,-n/2-1,2.6,.1,3.4,[.36,.17,.09],0,8)},hall(e,{width:t,length:n,height:r}){let i=g[4];D(e,0,0,t,r,n,i),D(e,0,0,t*.4,r+4,n*.24,i,p,r-.1);for(let r=-4;r<=4;r++)e.box(-t/2-2.6,-2,r*n*.1,.7,6.4,.7,g[2]);e.box(-t/2-1.6,4.4,0,3.4,.5,n*.88,g[2])},depot(e,{width:t,length:n,height:i},a){let o=E(g.slice(1,5),a),s=a()<.5?[.3,.15,.085]:[.3,.275,.235];e.box(0,-3,0,t,i+3,n,o,m,!1),e.gable(0,i,0,t,n,t*.2,s,o,r.corrugated);for(let r=0;r<4;r++)for(let i of[-1,1])e.box(i*t/2,-1,(r-1.5)*n*.23,.2,5,4,S)},oiltank(e,{width:t,height:n}){e.cone(0,-2,0,t/2+5,t/2+4,3.2,v,0,24),e.cone(0,1,0,t/2,t/2,n,[.52,.47,.37],r.corrugated,28,!1),e.cone(0,n+1,0,t/2,.4,1.8,[.58,.53,.42],0,28)},burnttank(e,{width:t,height:n}){e.cone(0,-2,0,t/2+5,t/2+4,3.2,w,0,24),e.cone(0,1,0,t/2,t/2-1.6,n*.55,C,r.corrugated,22,!1),e.cone(0,n*.35,0,t/2-1,t/2-1.2,.2,S,0,22)},pier(e,{width:t,length:n,height:i}){e.box(0,-7,0,t,i+7,n,[.52,.45,.33],m),e.box(-t*.2,i,-n*.12,t*.36,3.6,n*.22,[.32,.25,.16],r.corrugated);let a=n*.18;for(let t of[-2.2,2.2])for(let n of[-2,2])e.beam([t,i,a+n],[t*.6,i+8,a+n*.6],.4,w);e.box(0,i+8,a,3.4,2.4,3.4,C),e.beam([0,i+9.5,a],[t*.9,i+19,a-5],.55,C);for(let r=0;r<5;r++)e.box(t*.3-r%2*2.6,i,n*.3+r*3,2.2,1.6,2.2,r%2?T:x)},boat(e,{width:t,length:n},r){d(e,n,t,1.5,1.2,E([[.1,.2,.24],[.42,.36,.25],[.3,.09,.05],[.62,.58,.48]],r),[.34,.24,.14]),e.box(0,1,-n*.24,t*.5,2.2,n*.2,[.55,.5,.4]),e.beam([0,.8,n*.1],[0,n*.55,n*.08],.2,T)},cruiser(e,{width:t,length:n}){d(e,n,t,2.3,1.2,w,[.17,.125,.085]),e.box(0,1.2,30,11,5.6,17,[.17,.14,.115],r.corrugated),e.box(0,6.8,31,8,3.2,8,[.2,.16,.13]),e.box(0,1.2,-27,11,4.6,15,[.17,.14,.115],r.corrugated);for(let t of[18,11,-8,-15])e.cone(0,1,t,2.1,1.8,12.5,t>0?w:C,0,14);e.beam([0,6,28],[1.6,30,25],.7,w),e.beam([0,5,-27],[-1.2,25,-30],.6,w);for(let[t,n,r]of[[0,46,1],[0,-43,-1],[8,21,1],[-8,21,1],[8,-18,-1],[-8,-18,-1]]){e.cone(t,1.4,n,3.2,2.8,2.9,[.14,.12,.105],0,14);for(let i of[-.9,.9])e.beam([t+i,3,n+r*2],[t+i,3.8,n+r*9],.5,w)}},wreck(e,{width:t,length:n}){d(e,n,t,2.2,6.4,C,[.15,.09,.055]),e.box(0,.6,-5,t*.72,5.2,13,[.3,.22,.15],r.corrugated),e.box(0,5.8,-2,t*.6,2.6,5,[.34,.26,.18]),e.cone(0,5.5,-9,1.7,1.6,6.5,w,0,12),e.beam([0,2,22],[2.4,20,21],.55,w),e.beam([0,1,-28],[-3,14,-29],.55,w),e.beam([1.8,14,21.4],[5,9,33],.3,w)},capsized(e,{width:t,length:n}){e.arch(0,-1.6,0,t,n*.72,4.6,[.1,.055,.04],C,0,12);for(let r of[-1,1])e.cone(0,-1.6,r*n*.36,t*.48,t*.12,4,[.085,.05,.037],0,14);e.box(0,2.6,0,.7,.9,n*.62,w)},beacon(e,{}){e.box(0,-3,0,12,7,9,g[2],p),e.cone(0,0,0,3,2.1,19,g[2],0,16),e.cone(0,19,0,2.9,2.9,.6,g[2],0,16),e.cone(0,19.6,0,1.5,1.5,2.6,[.12,.15,.16],r.glossy,12),e.cone(0,22.2,0,1.9,.1,1.8,[.3,.09,.05],0,12)},fort(e,{}){for(let t of[-1,1]){if(e.box(t*32,-4,0,5,11.5,64,v,m),t>0)e.box(0,-4,32,64,11.5,5,v,m);else for(let t of[-1,1])e.box(t*19,-4,-32,27,11.5,5,v,m);for(let n of[-1,1])e.cone(t*34,-4,n*34,7.4,6.4,14,v,m,14),e.cone(t*34,10,n*34,6.9,6.9,1.1,[.6,.48,.32],0,14,!1);for(let n=-7;n<=7;n++)e.box(t*34,7.5,n*4,.9,1.1,2.2,v),(Math.abs(n)>1||t>0)&&e.box(n*4,7.5,t*34,2.2,1.1,.9,v)}e.box(0,6,-32,11,5,6,v,m),D(e,22,6,13,4.6,34,g[3]),D(e,-20,16,15,4.2,18,g[3]),e.cone(-4,-1,-4,1.8,1.8,2,v,m,10),e.beam([20,4,-20],[20,18,-20],.22,T)},gunpit(e,{},t){k(e,4.8,1.35,.95,y,h),e.box(0,.4,.3,2.1,1.3,.25,[.22,.2,.13]),e.beam([0,1.1,.2],[0,1.6,3.6],.2,[.17,.155,.11]);for(let t of[-1,1])e.beam([t*.3,.7,0],[t*1.1,.2,-3.2],.2,[.22,.2,.13]);if(t()<.6)for(let t=0;t<4;t++)e.box(-6.5+t%2*1.1,0,-4.5-Math.floor(t/2)*.9,.9,.5,.6,T)},sangar(e,{}){k(e,3.1,1,.85,[.55,.45,.31],m,11,2)},revetment(e,{width:t,length:n,height:r}){for(let i of[-1,1])e.box(i*t*.45,-1,0,1.6,r+1,n*.9,y,h);e.box(0,-1,-n*.45,t*.96,r+1,1.6,y,h)},tent(e,{width:t,length:n,height:r},i){let a=E([x,[.46,.38,.24],[.33,.3,.18]],i);e.gable(0,0,0,t,n,r,a,a,0,0,.3)},lorry(e,{}){let t=[.4,.31,.17];e.box(0,.6,1.9,1.9,.9,1.6,t),e.box(0,.6,.6,2.1,1.9,1.3,t),e.box(0,1.6,.75,1.9,.6,1.1,S,r.glossy),e.arch(0,1.1,-1.9,2.2,3.6,1.7,x,x,0,6),e.box(0,.7,-1.9,2.2,.5,3.7,t);for(let t of[-1,1])for(let n of[1.9,-1.3,-2.7])e.box(t*.9,0,n,.35,.95,.95,S)},dump(e,{},t){for(let n=0;n<12;n++)e.cone(-2.4+n%4*1.5,-.1,-2+Math.floor(n/4)*1.4,.34,.34,1,t()<.3?C:[.17,.16,.1],0,7);e.box(1.5,-.2,3.2,4.4,1.6,2.2,t()<.5?x:T)}},j=[[1012,9,2490,1],[2985,14,2420,.6]],M=26;function N({scene:r,environment:o}){let s=u(`worldSmoke`,r,{attributes:{position:`vec3`,origin:`vec4`},varyings:{vPosition:`vec3`,vPuff:`vec4`},uniforms:{...n,viewProjection:`mat4`},textures:i,common:a,vertex:`
  float random = hash12(vec2(position.z * 91.0, origin.x));
  float age = fract(position.z + time * 0.011);
  float rise = pow(age, 0.72);
  float reach = age * age * 0.65 + age * 0.35;
  vec3 center = origin.xyz + vec3(560.0 * reach, 330.0 * rise, -430.0 * reach) * origin.w;
  center = center + vec3(sin(random * 40.0 + age * 5.0), 0.4 * sin(random * 71.0 + age * 4.0), cos(random * 23.0 + age * 5.0)) * (26.0 * age * origin.w);
  float size = (9.0 + 78.0 * pow(age, 0.8)) * origin.w * (0.8 + 0.4 * random);
  vec3 toward = normalize(eye - center);
  vec3 right = normalize(vec3(-toward.z, 0.0001, toward.x));
  vec3 up = cross(-toward, right);
  vPosition = center + (right * position.x + up * position.y) * size;
  // Közvetlenül a kamera előtt elhalványul, hogy átrepüléskor ne villanjon.
  float close = smoothstep(size * 0.35, size * 1.3, length(eye - center));
  vPuff = vec4(position.xy, random, smoothstep(0.0, 0.03, age) * pow(1.0 - age, 1.25) * close);
  outPosition = viewProjection * vec4(vPosition, 1.0);`,fragment:`
  float d = length(vPuff.xy);
  vec2 q = vPuff.xy * 2.3 + vec2(vPuff.z * 37.0, vPuff.z * 71.0 - time * 0.05);
  float billow = valueNoise(q) * 0.55 + valueNoise(q * 2.3 + vec2(4.0, 9.0)) * 0.3 + valueNoise(q * 5.1) * 0.15;
  float body = smoothstep(1.0, 0.35, d + 0.75 * (0.5 - billow));
  float alpha = body * vPuff.w * 0.72 * smoothstep(1.0, 0.8, d);
  if (alpha < 0.004) {
    discard;
  }
  vec3 view = normalize(eye - vPosition);
  vec3 right = normalize(vec3(-view.z, 0.0001, view.x));
  vec3 up = cross(-view, right);
  vec2 bump = vPuff.xy * 0.8 + vec2(valueNoise(q + vec2(0.35, 0.0)) - valueNoise(q - vec2(0.35, 0.0)), valueNoise(q + vec2(0.0, 0.35)) - valueNoise(q - vec2(0.0, 0.35))) * -0.9;
  vec3 normal = normalize(right * bump.x + up * bump.y + view * 0.75);
  float thin = 1.0 - vPuff.w;
  vec3 soot = mix(vec3(0.022, 0.02, 0.019), vec3(0.20, 0.17, 0.145), vec3(thin * thin));
  vec3 color = soot * (sunLight * (max(dot(normal, sunDirection), 0.0) * 1.25 + 0.12) + skyAmbient(normal) * 1.1);
  outColor = vec4(applyHaze(color, vPosition), alpha);`},{blending:!0});s.backFaceCulling=!1,s.disableDepthWrite=!0,o.register(s);for(let[n,i,a,o]of j){let u=new e(`smoke`,r),l=new t,c=[[-1,-1],[1,-1],[1,1],[-1,1]],d=Array.from({length:M},(e,t)=>t);l.positions=d.flatMap(e=>c.flatMap(([t,n])=>[t,n,e/M])),l.indices=d.flatMap(e=>[0,1,2,0,2,3].map(t=>e*4+t)),l.applyToMesh(u),u.setVerticesData(`origin`,d.flatMap(()=>c.flatMap(()=>[n,i,a,o])),!1,4),u.material=s,u.isPickable=!1,u.alwaysSelectAsActiveMesh=!0,u.alphaIndex=-1900}}var P={sun:[-.86,.45,.2],look:{sunColor:new s(1,.8,.54),sunIrradiance:4.3,skyAmbient:new s(.56,.68,.92),skyIrradiance:.95,groundBounce:new s(.52,.38,.23),haze:new o(56e-6,61e-6,72e-6),hazeScaleHeight:1e3,skyTint:new s(1.16,1.03,.87),skyWarm:new s(.3,.18,.07),hazeAway:new s(.335,.356,.347),hazeToward:new s(.526,.459,.39),exposure:2.05,contrast:1.12,bloomWeight:.2},clouds:{wind:{x:5,z:-4},shadow:.6,cirrus:.75},surface:{crops:[[.5,.32,.16],[.68,.44,.2],[.74,.44,.18],[.7,.56,.36],[.4,.2,.1],[.16,.18,.05],[.74,.58,.38],[.6,.48,.32],[.12,.13,.04],[.52,.36,.2],[.82,.7,.5],[.66,.48,.27],[.6,.5,.34],[.34,.27,.13],[.17,.18,.06],[.76,.66,.48]],ground:`
    float dryness = dot(overview, vec3(0.3, 0.5, 0.2));
    float sandy = step(0.62, valueNoise(world / 19.0) * 0.6 + valueNoise(world / 4.0) * 0.4);
    if (kind > 1.5) { sandy = 0.0; }
    if (kind > 0.5 && kind < 2.5) { sandy = 1.0; }
    // Közepes léptékű, éles rajzolat: a sütött szín képpontjainál finomabb kőfoltok.
    vec2 leaned = vec2(world.x * 0.6 + world.y * 0.8, world.y * 0.6 - world.x * 0.8) / 173.0;
    vec2 leanedDx = vec2(dx.x * 0.6 + dx.y * 0.8, dx.y * 0.6 - dx.x * 0.8) / 173.0;
    vec2 leanedDz = vec2(dz.x * 0.6 + dz.y * 0.8, dz.y * 0.6 - dz.x * 0.8) / 173.0;
    ground = ground * mix(vec3(1.0), 2.0 * sampleArrayGrad(detailMap, leaned, 2.0, leanedDx, leanedDz).rgb, vec3(0.46 - 0.30 * sandy));
    if (kind > 9.5 && kind < 10.5) { sandy = 1.0; }
    layer = 0.0;
    if (dryness + 0.07 * (valueNoise(world / 4.3) - 0.5) < 0.215) { layer = 2.0; }
    if (sandy > 0.5) { layer = 4.0; }
    float close = 1.0 - smoothstep(0.12, 0.55, footprint);
    if (sandy > 0.5) {
      // Szélfodrok a hullámzó homokon.
      float crest = world.x * 0.76 - world.y * 0.65 + 9.0 * valueNoise(world / 13.0) + 1.6 * valueNoise(world / 2.9);
      ground = ground * (1.0 - 0.07 * rows(crest, 1.9, 0.7, footprint) * smoothstep(0.35, 0.7, valueNoise(world / 27.0)));
    } else if (close > 0.0 && (kind < 4.5 || kind > 6.5)) {
      // Szórt kövek: napos és árnyékos oldallal, rövid vetett árnyékkal.
      vec2 toSun = normalize(sunDirection.xz);
      for (int k = 0; k < 2; k++) {
        float size = 2.6 + 3.9 * float(k);
        vec2 id = floor(world / size);
        float chance = hash12(id + vec2(3.1, 7.7));
        vec2 spot = (id + vec2(0.3) + 0.4 * vec2(hash12(id + vec2(1.7, 9.2)), hash12(id + vec2(8.3, 2.8)))) * size;
        float radius = size * (0.05 + 0.10 * chance * chance);
        vec2 away2 = world - spot;
        float shadowSide = length(away2 + toSun * radius * 1.3) / radius;
        float d = length(away2) / radius;
        float edge = 0.3 + footprint / radius;
        float present = step(0.45, chance) * close;
        ground = ground * (1.0 - 0.55 * present * (1.0 - smoothstep(1.0, 1.0 + edge, shadowSide)));
        ground = mix(ground, vec3(0.62, 0.50, 0.35) * clamp(0.85 + 0.5 * dot(away2, toSun) / radius, 0.3, 1.4), vec3(present * (1.0 - smoothstep(0.9, 0.9 + edge, d))));
      }
    }
    if (kind > 13.5 && kind < 14.5) {
      // Öntözött kertek sávjai.
      ground = ground * (1.0 - 0.28 * rows(world.x * 0.95 + world.y * 0.31, 4.2, 1.6, footprint));
      layer = 1.0;
    }
    if (kind > 5.5 && kind < 6.5) { layer = 1.0; }
`,lines:`
    float soft = footprint * 0.6 + 0.25;
    float ragged = away + (valueNoise(world / 1.9) - 0.5) * 1.1;
    if (lineKind > 2.5 && lineKind < 3.5) {
      // Köves műút, homokkal befújt padkával.
      vec3 road = vec3(0.185, 0.155, 0.125) * (0.85 + 0.3 * valueNoise(world / 5.0)) * (1.0 + 0.12 * rows(away + 0.4, 1.9, 0.5, footprint));
      road = mix(road, vec3(0.56, 0.41, 0.24), vec3(smoothstep(0.62, 0.9, valueNoise(world / 9.0)) * 0.8));
      ground = mix(vec3(0.62, 0.49, 0.31), ground, vec3(smoothstep(3.4, 7.5, ragged)));
      ground = mix(road, ground, vec3(smoothstep(3.0 - soft, 3.0 + soft, ragged)));
    } else if (lineKind > 3.5 && lineKind < 4.5) {
      // Szétjárt sivatagi csapás: több párhuzamos keréknyom világos porban.
      vec3 dust = vec3(0.70, 0.55, 0.36) * (0.86 + 0.28 * valueNoise(world / 4.0));
      ground = mix(dust, ground, vec3(smoothstep(2.0, 6.0, ragged)));
      float wheel = abs(abs(away + 0.8 * (valueNoise(world / 23.0) - 0.5) - 2.4) - 0.8);
      ground = ground * (1.0 - 0.30 * (1.0 - smoothstep(0.22, 0.30 + footprint, wheel)) * (1.0 - smoothstep(0.4, 1.6, footprint)));
    } else if (lineKind > 4.5) {
      // Harckocsiárok: kihányt, világos föld, benne árnyékos és napos rézsű.
      vec3 spoil = vec3(0.74, 0.60, 0.40) * (0.8 + 0.4 * valueNoise(world / 2.2));
      ground = mix(spoil, ground, vec3(smoothstep(5.5, 10.5, away + 3.4 * valueNoise(world / 5.0))));
      float sunny = dot(lineNormal * side, normalize(sunDirection.xz));
      vec3 wall = mix(vec3(0.10, 0.065, 0.04), vec3(0.52, 0.37, 0.22), vec3(clamp(0.45 - 0.75 * sunny, 0.0, 1.0)));
      ground = mix(mix(vec3(0.07, 0.048, 0.03), wall, vec3(smoothstep(0.6, 1.4, away))), ground, vec3(smoothstep(3.1 - soft, 3.1 + soft, away + 0.5 * (valueNoise(world / 1.4) - 0.5))));
    } else if (lineKind > 1.5) {
      // Lövészárok keskeny mellvéddel.
      ground = mix(vec3(0.66, 0.52, 0.33), ground, vec3(smoothstep(1.6, 4.2, ragged)));
      ground = mix(vec3(0.06, 0.042, 0.028), ground, vec3(smoothstep(0.75 - soft * 0.6, 0.75 + soft, away)));
    }
`,cliff:`
  // Réteges mészkő- és márgafal: vízszintes padok, függőlegesen vetített kőzetminta.
  if (cliff > 0.0) {
    vec2 wall = normalize(normal.xz + vec2(0.0001));
    float blend = smoothstep(0.35, 0.65, abs(wall.x));
    vec3 rockA = sampleArrayGrad(detailMap, vec2(world.x, vPosition.y) / 26.0, 3.0, vec2(dx.x, dy.x) / 26.0, vec2(dz.x, dy.y) / 26.0).rgb;
    vec3 rockB = sampleArrayGrad(detailMap, vec2(world.y, vPosition.y) / 26.0, 3.0, vec2(dx.y, dy.x) / 26.0, vec2(dz.y, dy.y) / 26.0).rgb;
    vec3 rockC = sampleArrayGrad(detailMap, vec2(world.x + world.y, vPosition.y * 0.8) / 110.0, 5.0, vec2(dx.x + dx.y, dy.x * 0.8) / 110.0, vec2(dz.x + dz.y, dy.y * 0.8) / 110.0).rgb;
    vec3 rock = mix(vec3(1.0), mix(rockA, rockB, vec3(blend)) * 2.0, vec3(0.75)) * mix(vec3(1.0), rockC * 2.0, vec3(0.45));
    float bed = vPosition.y + 1.8 * valueNoise(world / 70.0) + 0.5 * valueNoise(world / 11.0);
    float band = rows(bed, 4.1, 0.7, footprint) * 0.34 + rows(bed + 1.3, 9.7, 1.5, footprint) * 0.22;
    float streak = valueNoise(vec2((world.x + world.y) / 3.4, vPosition.y / 30.0));
    vec3 stone = overview * 1.08 * rock * (1.0 - band) * (0.82 + 0.34 * streak);
    stone = mix(stone, stone * vec3(1.12, 0.84, 0.62), vec3(0.55 * smoothstep(0.45, 0.9, valueNoise(vec2((world.x - world.y) / 21.0, vPosition.y / 9.0)))));
    color = mix(color, stone, vec3(cliff));
  }
`,shore:`
  // Közép- és nagy távolságra is megmaradó, tízméteres léptékű kőrajzolat; a homoklepleken és a dűnéken alig látszik.
  float dunes = smoothstep(0.46, 0.62, overview.r) * (1.0 - smoothstep(0.30, 0.48, overview.b / max(overview.r, 0.02)));
  float reachFade = (1.0 - smoothstep(9.0, 34.0, footprint)) * (1.0 - cliff) * smoothstep(2.0, 5.0, vPosition.y);
  if (reachFade > 0.0) {
    vec2 broad = vec2(world.x * 0.92 + world.y * 0.39, world.y * 0.92 - world.x * 0.39) / 640.0;
    vec2 broadDx = vec2(dx.x * 0.92 + dx.y * 0.39, dx.y * 0.92 - dx.x * 0.39) / 640.0;
    vec2 broadDz = vec2(dz.x * 0.92 + dz.y * 0.39, dz.y * 0.92 - dz.x * 0.39) / 640.0;
    color = color * mix(vec3(1.0), 2.0 * sampleArrayGrad(detailMap, broad, 2.0, broadDx, broadDz).rgb, vec3((0.22 + 0.38 * smoothstep(0.2, 1.6, footprint)) * reachFade * (1.0 - 0.85 * dunes)));
  }
  // Nedves sáv és sós, sötétebb szikla a vízvonalnál.
  color = color * mix(vec3(0.62, 0.58, 0.52), vec3(1.0), vec3(smoothstep(0.1, 0.9, vPosition.y)));
`},front:{x:-125,z:-150,rx:900,rz:1150,turn:1.0821,soil:[.2,.125,.07],dust:[.72,.57,.38]},water:{deep:[.006,.05,.105],shelf:[.022,.3,.33],shallow:[.2,.56,.49],milk:[.42,.66,.54],milkiness:.42,river:[.01,.105,.125],riverWaves:.7,foam:[.8,.8,.76],whitecaps:.55},plants:{species:[{cells:[0,1,2]},{cells:[3]},{cells:[4,5]},{cells:[6,7],bush:!0},{cells:[8],bush:!0},{cells:[9,10],bush:!0},{cells:[11]}],leaves:[[.105,.125,.042],[.115,.128,.042],[.098,.12,.046],[.13,.15,.052],[.135,.142,.055],[.15,.142,.056],[.175,.168,.078],[.2,.175,.08],[.33,.235,.115],[.5,.38,.24],[.56,.45,.31],[.13,.145,.08]],trunk:[.17,.12,.075]},buildings:A,props:`
  if (kind > 6.5 && kind < 7.5) {
    // Meszelt vakolat ritkás, kis ablakokkal, ajtókkal, lefolyásnyomokkal.
    vec2 cell = vec2(fract(vMeters.x / 3.7), fract((vMeters.y - 2.3) / 3.5));
    vec2 inside = abs(cell - vec2(0.5, 0.52)) * vec2(3.7, 3.5);
    float used = step(0.32, hash12(floor(vec2(vMeters.x / 3.7, (vMeters.y - 2.3) / 3.5)) + floor(vPosition.xz * 0.02)));
    float opening = (1.0 - smoothstep(0.44, 0.46 + pixel, inside.x)) * (1.0 - smoothstep(0.68, 0.70 + pixel, inside.y)) * used * (1.0 - smoothstep(0.7, 2.4, pixel));
    float streaks = valueNoise(vec2(vMeters.x * 1.7 + vPosition.x * 0.3, vMeters.y * 0.22));
    albedo = albedo * (0.84 + 0.2 * streaks);
    albedo = mix(albedo, vec3(0.44, 0.33, 0.21), vec3(0.35 * (1.0 - smoothstep(2.4, 4.4, vMeters.y + streaks))));
    albedo = mix(albedo, vec3(0.045, 0.05, 0.052), vec3(opening * 0.92));
  }
  if (kind > 7.5 && kind < 8.5) {
    // Terméskő sorok.
    float course = floor(vMeters.y / 0.62);
    float block = hash12(vec2(floor(vMeters.x / 1.15 + 0.5 * course), course));
    float joint = max(step(0.93, fract(vMeters.y / 0.62)), step(0.96, fract(vMeters.x / 1.15 + 0.5 * course)));
    albedo = albedo * mix(1.0, (0.80 + 0.36 * block) * (1.0 - 0.4 * joint), fine);
    albedo = albedo * (0.82 + 0.34 * valueNoise(vMeters * vec2(0.35, 0.16) + vPosition.xz * 0.1));
  }
  if (kind > 8.5 && kind < 9.5) {
    // Homokzsákok: domború, eltolt sorok.
    float course = floor(vMeters.y / 0.3);
    vec2 bag = vec2(fract(vMeters.x / 0.7 + 0.5 * course), fract(vMeters.y / 0.3)) - vec2(0.5);
    albedo = albedo * mix(1.0, 1.15 - 1.5 * dot(bag, bag), fine);
  }
`,waterlineBuildings:[`pier`,`boat`,`cruiser`,`wreck`,`capsized`],scenery(e){N(e);let t=e=>({x:1500,z:9800,radius:3600,angle:e,speed:5});return new f(e).add(e=>c(e,[.15,.16,.17],[.42,.1,.05]),96,14.5,t(4.45)).add(e=>c(e,[.045,.055,.075],[.05,.05,.055]),96,14.5,t(4.62)).add(e=>l(e,[.55,.5,.4]),23,6.2,{x:-3200,z:3700,radius:420,angle:.4,speed:3}).add(e=>l(e,[.07,.17,.2]),23,6.2,{x:4600,z:1500,radius:170,angle:2.6,speed:2.4})}};export{P as default};