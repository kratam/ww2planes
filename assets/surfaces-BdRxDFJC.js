var e=`
    if (kind > 0.5 && kind < 3.5) {
      layer = 2.0;
      if (kind < 2.5) {
        // Gabona: vetéssorok, nyomvonalak és szélfútta foltok.
        float wind = valueNoise(world / 9.0 + vec2(time * 0.35, time * 0.2)) - 0.5;
        ground = ground * (1.0 + 0.10 * wind - 0.16 * rows(across, 0.9, 0.35, footprint) - 0.30 * rows(across, 19.0, 0.8, footprint));
      } else {
        // Tarló: rendek és kévekeresztek.
        ground = ground * (1.0 - 0.16 * rows(across, 5.5, 2.4, footprint) + 0.10 * rows(across + 2.7, 11.0, 2.0, footprint));
        vec2 stook = vec2(fract(across / 11.0) - 0.5, fract(along / 9.0) - 0.5) * vec2(11.0, 9.0);
        float dotMask = (1.0 - smoothstep(0.55, 0.75 + footprint, length(stook))) * step(0.35, fract(tone * 7.0 + 0.4));
        ground = mix(ground, vec3(0.62, 0.42, 0.17), vec3(dotMask * 0.9));
      }
    }
    if (kind > 3.5 && kind < 4.5) {
      layer = 1.0;
      ground = ground * (1.0 - 0.20 * rows(across, 1.1, 0.5, footprint) - 0.12 * rows(across, 14.0, 2.5, footprint) + 0.10 * rows(across + 6.0, 28.0, 8.0, footprint));
    }
    if (kind > 4.5 && kind < 5.5) {
      layer = 0.0;
      ground = mix(ground, vec3(0.20, 0.135, 0.075), vec3(0.5 * rows(across, 0.8, 0.32, footprint) + 0.12 * rows(across, 7.0, 0.8, footprint)));
    }
    if (kind > 5.5 && kind < 6.5) {
      ground = ground * (1.0 + 0.16 * rows(across, 6.0, 3.0, footprint) - 0.08 * rows(across + 3.0, 6.0, 1.2, footprint));
    }
    if (kind > 8.5 && kind < 9.5) {
      ground = ground * (0.93 + 0.18 * valueNoise(world / 14.0));
    }
    if (kind > 9.5 && kind < 10.5) { layer = 4.0; }
    if (kind > 10.5 && kind < 11.5) {
      // Kaszált füves repülőtér.
      ground = ground * (1.0 + 0.09 * rows(world.x * 0.94 + world.y * 0.34, 24.0, 12.0, footprint));
    }
`,t=`
    // Határvonalak: fűszegély, út két keréknyommal, mészkőösvény, vízzel telt árok.
    vec3 verge = vec3(0.135, 0.160, 0.045) * (0.8 + 0.5 * valueNoise(world / 2.3));
    float soft = footprint * 0.6 + 0.25;
    float ragged = away + (valueNoise(world / 1.7) - 0.5) * 0.9;
    if (lineKind > 2.5 && lineKind < 3.5) {
      vec3 road = vec3(0.32, 0.285, 0.225) * (1.0 - 0.18 * rows(away + 0.55, 1.5, 0.4, footprint)) * (0.9 + 0.2 * valueNoise(world / 6.0));
      ground = mix(verge, ground, vec3(smoothstep(4.6 - soft, 4.6 + soft, ragged)));
      ground = mix(road, ground, vec3(smoothstep(2.5 - soft, 2.5 + soft, ragged)));
    } else if (lineKind > 3.5 && lineKind < 4.5) {
      vec3 track = vec3(0.60, 0.56, 0.45) * (0.85 + 0.3 * valueNoise(world / 4.0));
      float ruts = smoothstep(0.35, 0.75, abs(ragged - 0.0));
      track = mix(mix(track, verge, vec3(0.55)), track, vec3(ruts));
      ground = mix(track, ground, vec3(smoothstep(1.7 - soft, 1.7 + soft, ragged)));
    } else if (lineKind > 4.5) {
      ground = mix(verge * 0.8, ground, vec3(smoothstep(2.6 - soft, 2.6 + soft, ragged)));
      ground = mix(vec3(0.03, 0.045, 0.04), ground, vec3(smoothstep(0.8 - soft, 0.8 + soft, ragged)));
    } else if (lineKind > 0.5) {
      float width = 1.6 + 1.6 * step(lineKind, 1.5);
      ground = mix(verge * (0.45 + 0.5 * step(1.5, lineKind)), ground, vec3(smoothstep(width - soft, width + soft, ragged)));
    }
`,n=`
  // Mészkőfal: függőlegesen vetített kőzetrészlet, kovasávok, repedések és nedves láb.
  if (cliff > 0.0) {
    vec2 wall = normalize(normal.xz + vec2(0.0001));
    float wx = abs(wall.x);
    float blend = smoothstep(0.35, 0.65, wx);
    vec3 chalkA = sampleArrayGrad(detailMap, vec2(world.x, vPosition.y) / 34.0, 3.0, vec2(dx.x, dy.x) / 34.0, vec2(dz.x, dy.y) / 34.0).rgb;
    vec3 chalkB = sampleArrayGrad(detailMap, vec2(world.y, vPosition.y) / 34.0, 3.0, vec2(dx.y, dy.x) / 34.0, vec2(dz.y, dy.y) / 34.0).rgb;
    vec3 chalkC = sampleArrayGrad(detailMap, vec2(world.x + world.y, vPosition.y * 0.8) / 120.0, 5.0, vec2(dx.x + dx.y, dy.x * 0.8) / 120.0, vec2(dz.x + dz.y, dy.y * 0.8) / 120.0).rgb;
    vec3 rock = mix(chalkA, chalkB, vec3(blend)) * 2.0;
    rock = mix(vec3(1.0), rock, vec3(0.62)) * mix(vec3(1.0), chalkC * 2.0, vec3(0.38));
    float bed = vPosition.y + 1.5 * valueNoise(world / 60.0) + 0.4 * valueNoise(world / 9.0);
    float band = rows(bed, 5.3, 0.45, footprint) * 0.30 + rows(bed + 1.1, 12.7, 1.1, footprint) * 0.16;
    float streak = valueNoise(vec2((world.x + world.y) / 3.1, vPosition.y / 38.0));
    float stain = smoothstep(0.55, 0.95, valueNoise(vec2((world.x - world.y) / 17.0, vPosition.y / 30.0)));
    vec3 chalk = vec3(0.80, 0.77, 0.69) * rock * (1.0 - band) * (0.84 + 0.26 * streak);
    chalk = mix(chalk, chalk * vec3(0.86, 0.76, 0.56), vec3(stain * 0.6));
    chalk = mix(chalk * vec3(0.50, 0.53, 0.42), chalk, vec3(smoothstep(0.5, 7.0, vPosition.y + 3.0 * streak)));
    color = mix(color, chalk, vec3(cliff));
  }
`,r=`
  // Nedves sáv a vízvonalnál.
  color = color * mix(0.55, 1.0, smoothstep(0.1, 1.3, vPosition.y));
`;export{r as i,e as n,t as r,n as t};