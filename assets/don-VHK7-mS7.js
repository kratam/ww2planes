import{l as e,sr as t,tr as n}from"./index-51aftGvL.js";import{i as r}from"./surfaces-BdRxDFJC.js";var i=[.74,.71,.63],a=[[.4,.31,.17],[.33,.265,.155],[.45,.36,.2],[.27,.225,.14]],o=[.21,.16,.105],s=[.1,.22,.34];function c(t,n,r,a,o,s){let c=[[.62,0],[.98,.42],[1,.78],[.72,1.28],[.3,1.74],[.1,2.15],[.03,2.7]];t.cone(n,r-o*1.3,a,o*.6,o*.6,o*1.3,i,0,12,!1);for(let i=0;i<c.length-1;i++){let[[l,u],[d,f]]=[c[i],c[i+1]];t.cone(n,r+u*o,a,l*o,d*o,(f-u)*o,s,e.glossy,14,!1)}let l=r+2.65*o;t.beam([n,l,a],[n,l+1.9,a],.16,[.62,.43,.1],e.glossy),t.beam([n-.6,l+1.25,a],[n+.6,l+1.25,a],.14,[.62,.43,.1],e.glossy)}var l={sun:[.42,.6,-.68],look:{sunColor:new n(1,.885,.7),sunIrradiance:3.7,skyAmbient:new n(.6,.72,.95),skyIrradiance:1.15,groundBounce:new n(.46,.37,.21),haze:new t(56e-6,64e-6,79e-6),hazeScaleHeight:1700,skyTint:new n(1.1,1.02,.92),skyWarm:new n(.16,.12,.07),skyVeil:new n(.11,.075,.035),hazeAway:new n(.3,.31,.3),hazeToward:new n(.28,.24,.17),cloudSun:new n(1,1.03,1.12),cloudSky:new n(1.1,1.15,1.25),exposure:2,contrast:1.08},clouds:{wind:{x:5,z:4},shadow:.8,cirrus:.45},front:{x:-1150,z:0,rx:560,rz:850,turn:Math.PI/2,soil:[.115,.08,.05],dust:[.44,.35,.23]},surface:{crops:[[.287,.246,.08],[.604,.371,.076],[.631,.445,.144],[.503,.342,.117],[.122,.08,.048],[.552,.352,.019],[.352,.305,.076],[.342,.296,.107],[.048,.068,.019],[.162,.188,.045],[.716,.578,.332],[.107,.144,.03],[.254,.216,.068],[.133,.144,.04],[.15,.175,.048],[.807,.761,.631]],ground:`
    if (kind > 0.5 && kind < 2.5) {
      layer = 2.0;
      // Érett gabona: a szél lassú hullámokban futja végig a táblát.
      float gust = valueNoise(world / 34.0 + vec2(time * 0.22, time * 0.09));
      float wind = valueNoise(world / 8.0 + vec2(time * 0.5, time * 0.2)) - 0.5;
      ground = ground * (0.92 + 0.20 * gust * gust + 0.08 * wind - 0.12 * rows(across, 0.9, 0.35, footprint) - 0.14 * rows(across, 24.0, 0.7, footprint));
    }
    if (kind > 2.5 && kind < 3.5) {
      layer = 2.0;
      ground = ground * (1.0 - 0.15 * rows(across, 6.5, 2.6, footprint) + 0.09 * rows(across + 3.0, 13.0, 2.0, footprint));
      vec2 stook = vec2(fract(across / 13.0) - 0.5, fract(along / 10.0) - 0.5) * vec2(13.0, 10.0);
      float sheaf = (1.0 - smoothstep(0.6, 0.85 + footprint, length(stook))) * step(0.1, fract(tone * 7.0 + 0.4));
      ground = mix(ground, vec3(0.66, 0.45, 0.17), vec3(sheaf * 0.9));
    }
    if (kind > 3.5 && kind < 4.5) {
      layer = 1.0;
      ground = ground * (1.0 - 0.22 * rows(across, 1.2, 0.5, footprint) + 0.10 * rows(across, 17.0, 3.0, footprint));
    }
    if (kind > 4.5 && kind < 5.5) {
      // Napraforgó: sötétzöld lombsorok közt világító sárga tányérok, mind a nap felé fordulva.
      float leafRow = rows(across, 1.4, 0.85, footprint);
      vec3 leaves = mix(vec3(0.150, 0.105, 0.060), vec3(0.085, 0.135, 0.030), vec3(0.45 + 0.55 * leafRow));
      vec2 plant = vec2(across / 1.4, along / 0.9);
      vec2 id = floor(plant);
      vec2 inside = (plant - id - vec2(0.5)) * vec2(1.4, 0.9) + vec2(0.34 * (hash12(id) - 0.5), 0.34 * (hash12(id + vec2(5.0, 3.0)) - 0.5));
      float head = length(inside);
      float crisp = 1.0 - smoothstep(0.05, 0.26, footprint);
      float petals = 1.0 - smoothstep(0.17, 0.21 + footprint, head);
      float seeds = 1.0 - smoothstep(0.065, 0.09 + footprint, head);
      vec3 flower = mix(vec3(0.86, 0.56, 0.035), vec3(0.10, 0.055, 0.02), vec3(seeds));
      vec3 close = mix(leaves, flower, vec3(petals));
      vec3 blended = mix(leaves, vec3(0.74, 0.50, 0.045), vec3(0.62));
      float patchy = 0.80 + 0.36 * valueNoise(world / 21.0) - 0.16 * rows(across, 22.0, 0.9, footprint);
      ground = mix(ground, mix(blended, close, vec3(crisp)) * patchy, vec3(0.8));
    }
    if (kind > 5.5 && kind < 6.5) {
      ground = ground * (1.0 + 0.14 * rows(across, 7.0, 3.2, footprint));
    }
    if ((kind > 6.5 && kind < 7.5) || kind < 0.5) {
      // Árvalányhaj: ezüstös, széltől fodrozódó foltok.
      float plume = valueNoise(world / 5.0 + vec2(time * 0.6, time * 0.25)) * 0.6 + valueNoise(world / 1.9) * 0.4;
      float stand = smoothstep(0.35, 0.8, valueNoise(world / 47.0));
      ground = mix(ground, vec3(0.62, 0.55, 0.38), vec3(0.42 * stand * smoothstep(0.35, 0.85, plume)));
    }
    if (kind > 8.5 && kind < 9.5) {
      ground = ground * (0.88 + 0.24 * valueNoise(world / 13.0));
    }
    if (kind > 9.5 && kind < 10.5) {
      layer = 4.0;
      ground = ground * (0.95 + 0.10 * valueNoise(world / 6.0));
    }
    if (kind > 10.5 && kind < 11.5) {
      ground = mix(ground, vec3(0.19, 0.135, 0.08), vec3(0.45 * rows(across, 1.1, 0.42, footprint)));
    }
    if (kind > 11.5 && kind < 12.5) {
      // Veteményeskert: keskeny, eltérő parcellák.
      float bed = hash12(floor(vec2(across / 7.0, along / 23.0)));
      ground = ground * (0.75 + 0.55 * bed);
      ground = mix(ground, vec3(0.21, 0.155, 0.095), vec3(step(0.62, bed) * 0.55 + 0.25 * rows(across, 1.0, 0.4, footprint)));
    }`,lines:`
    vec3 verge = vec3(0.225, 0.235, 0.065) * (0.8 + 0.45 * valueNoise(world / 2.3));
    vec3 dust = vec3(0.66, 0.54, 0.35) * (0.82 + 0.30 * valueNoise(world / 5.0));
    float soft = footprint * 0.6 + 0.3;
    float ragged = away + (valueNoise(world / 2.1) - 0.5) * 1.5 + (valueNoise(world / 11.0) - 0.5) * 1.8;
    if (lineKind > 2.5 && lineKind < 3.5) {
      float braid = best + 1.6 * (valueNoise(world / 40.0) - 0.5);
      float worn = 0.80 + 0.32 * rows(braid + 0.8, 1.7, 0.5, footprint);
      ground = mix(mix(dust, verge, vec3(0.45)), ground, vec3(smoothstep(6.4 - soft, 7.6 + soft, ragged)));
      ground = mix(dust * worn, ground, vec3(smoothstep(3.7 - soft, 4.3 + soft, ragged)));
    } else if (lineKind > 3.5 && lineKind < 4.5) {
      float rut = smoothstep(0.35, 0.8, abs(away + 0.3 * (valueNoise(world / 3.0) - 0.5)));
      ground = mix(mix(mix(dust, verge, vec3(0.6)), dust, vec3(rut)), ground, vec3(smoothstep(2.2 - soft, 2.5 + soft, ragged)));
    } else if (lineKind > 0.5) {
      float width = 0.9 + 1.8 * (1.0 - step(1.5, lineKind));
      ground = mix(verge * (0.6 + 0.4 * step(1.5, lineKind)), ground, vec3(smoothstep(width - soft, width + soft, ragged)));
    }`,cliff:`
  float steep = 1.0 - smoothstep(0.70, 0.86, normal.y + 0.36 * (valueNoise(world / 210.0) - 0.4) + 0.12 * (valueNoise(world / 62.0) - 0.5) + 0.12 * (valueNoise(world / 23.0) - 0.5) + 0.06 * (valueNoise(world / 6.0) - 0.5));
  steep = steep * (1.0 - smoothstep(0.93, 0.98, normal.y));
  if (steep > 0.0) {
    vec2 wall = normalize(normal.xz + vec2(0.0001));
    float blend = smoothstep(0.35, 0.65, abs(wall.x));
    vec3 chalkA = sampleArrayGrad(detailMap, vec2(world.x, vPosition.y) / 31.0, 3.0, vec2(dx.x, dy.x) / 31.0, vec2(dz.x, dy.y) / 31.0).rgb;
    vec3 chalkB = sampleArrayGrad(detailMap, vec2(world.y, vPosition.y) / 31.0, 3.0, vec2(dx.y, dy.x) / 31.0, vec2(dz.y, dy.y) / 31.0).rgb;
    vec3 rock = mix(vec3(1.0), mix(chalkA, chalkB, vec3(blend)) * 2.0, vec3(0.6));
    float contour = dot(world, vec2(-wall.y, wall.x));
    float wash = valueNoise(vec2(contour / 4.2, vPosition.y / 45.0)) * 0.65 + valueNoise(vec2(contour / 13.0, vPosition.y / 60.0)) * 0.35;
    vec3 chalk = vec3(0.78, 0.73, 0.61) * rock * (0.72 + 0.44 * wash);
    float tufts = smoothstep(0.52, 0.74, valueNoise(world / 7.0) * 0.6 + valueNoise(world / 2.6) * 0.4 + 0.35 * (normal.y - 0.72));
    chalk = mix(chalk, vec3(0.235, 0.230, 0.095), vec3(tufts * 0.9));
    chalk = mix(chalk, vec3(0.50, 0.44, 0.31), vec3((1.0 - smoothstep(3.0, 16.0, vPosition.y)) * 0.55));
    color = mix(color, chalk, vec3(steep * 0.92 * smoothstep(1.5, 4.0, vPosition.y)));
  }`,shore:r},water:{deep:[.03,.07,.06],shelf:[.05,.1,.075],shallow:[.2,.21,.13],milk:[.2,.2,.13],milkiness:.3,river:[.036,.078,.066],riverWaves:.2,riverShallow:[.27,.25,.15],foam:[.74,.76,.75],whitecaps:0},plants:{species:[{cells:[0,1]},{cells:[2]},{cells:[3,4]},{cells:[5,11]},{cells:[6,7,8],bush:!0},{cells:[9],bush:!0},{cells:[10]}],leaves:[[.088,.112,.03],[.096,.12,.034],[.062,.088,.024],[.122,.146,.056],[.112,.14,.05],[.064,.082,.022],[.088,.1,.028],[.1,.106,.032],[.08,.092,.026],[.175,.165,.055],[.1,.122,.036],[.072,.088,.024]],trunk:[.115,.098,.074]},buildings:{khata(t,{width:n,length:r,height:o},c){let l=a[Math.floor(c()*a.length)],u=c()<.85?i:[.5,.42,.29];t.box(0,-2,0,n,o+2,r,u,0,!1),t.box(0,-2,0,n+.12,2.35,r+.12,[.26,.21,.15],0,!1);let d=n*(.52+c()*.14);t.gable(0,o,0,n,r,d,l,u,e.thatch,0,.75,n*.42);for(let i of[-1,1])for(let a=-r/2+1.7;a<r/2-1;a+=2.7){t.box(i*(n/2+.03),1,a,.1,1.05,.75,[.03,.035,.04],e.glossy);for(let e of[-1,1])t.box(i*(n/2+.06),.95,a+e*.6,.08,1.15,.4,s)}t.box(.2,o+d*.55,r*.12,.7,d*.45+.8,.7,i)},shed(t,{width:n,length:r,height:i},s){let c=s()<.5?o:[.46,.38,.26];t.box(0,-2,0,n,i+2,r,c,e.board,!1),t.gable(0,i,0,n,r,n*.42,a[Math.floor(s()*a.length)],c,e.thatch,e.board,.5,0)},orthodox(t,{width:n,length:r,height:a},s){let l=s()<.6?[.055,.17,.33]:[.075,.24,.16],u=[.12,.23,.17];t.box(0,-3,0,n,a+3,r,i,0,!1),t.box(0,a-.7,0,n+.5,.4,r+.5,i,0);for(let a of[-1,1])for(let o=-r/2+3;o<r/2-1;o+=4)t.box(a*(n/2+.05),2.6,o,.12,3.4,1.25,[.04,.045,.055],e.glossy),t.box(a*(n/2+.12),6,o,.3,.3,1.9,i);t.gable(0,a,0,n,r,2.8,u,i,e.corrugated,0,.5,n*.3),t.cone(0,a+.5,0,3.3,3.3,6.2,i,0,14,!0),c(t,0,a+8.2,0,3,l);for(let[e,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])c(t,e*n*.3,a+3.8,i*r*.28,1.15,l);let d=-r/2-4;t.box(0,-3,d,6,14.5,6,i,0),t.box(0,7.2,d,6.4,.4,6.4,i,0),t.box(0,0,d-3.05,1.8,3.2,.12,o,e.board),t.box(0,11.5,d,4.9,5.2,4.9,i,0);for(let e of[-1,1])t.box(e*2.47,12.4,d,.08,3,1.7,[.05,.05,.055]),t.box(0,12.4,d+e*2.47,1.7,3,.08,[.05,.05,.055]);t.cone(0,16.7,d,3.4,.9,3,u,e.corrugated,8,!1),c(t,0,21,d,1.25,l),t.cone(0,-3,r/2,n*.36,n*.36,a*.8+3,i,0,12,!1),t.cone(0,a*.8,r/2,n*.4,.2,2.6,u,e.corrugated,12,!1)},windmill(t,{width:n,height:r},i){t.cone(0,-2,0,n*.62,n*.6,3.1,[.36,.33,.28],0,8),t.cone(0,1.1,0,n*.56,n*.4,r,o,e.board,8,!1),t.gable(0,r+1.1,0,n*.92,n*1.05,n*.55,[.26,.21,.14],o,e.thatch,e.board,.3);let[a,s]=[r+1.9,n*.62];t.beam([0,a,0],[0,a,s+.6],.5,o);let c=i()*1.5;for(let e=0;e<4;e++){let n=c+e*Math.PI/2,[r,i]=[Math.cos(n),Math.sin(n)],l=(e,t)=>[r*e-i*t,a+i*e+r*t,s+.4];t.beam(l(0,0),l(9.2,0),.24,o),t.beam(l(2,1.7),l(9.2,1.7),.12,o);for(let e=2;e<=9.3;e+=.9)t.beam(l(e,0),l(e,1.7),.1,o);let u=[l(2,.1),l(9.2,.1),l(9.2,1.6),l(2,1.6)];e%2==0&&(t.face(u,[.55,.5,.4]),t.face([...u].reverse(),[.55,.5,.4]))}},barn(t,{width:n,length:r,height:s},c){t.box(0,-3,0,n,s*.7+3,r,i,0,!1),t.gable(0,s*.7,0,n,r,n*.36,c()<.5?a[1]:[.26,.11,.07],i,c()<.5?e.thatch:e.roof,0,.6,0);for(let e of[-1,1])for(let i=-r/2+3;i<r/2-2;i+=4.6)t.box(e*(n/2+.03),1.5,i,.1,.8,1.2,[.03,.035,.04]);t.box(0,-.5,-r/2-.1,3.2,3.2,.2,o,e.board)}}};export{l as default};