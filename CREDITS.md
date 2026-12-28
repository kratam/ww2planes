## Repülőgépek (`models/`)

A Supermarine Spitfire Mk Vb, a Messerschmitt Bf 109 F-4, a Jakovlev Jak-1b, a MÁVAG Héja II, a Petljakov Pe-2 és a Heinkel He 111 H-6 modellje, textúrája és jelzései saját munkák:
a `tools/blender/` szkriptjei állítják elő őket (Blender 5.3, NumPy, Pillow). Külső háló vagy textúra nincs bennük.

Az arányokhoz nézett, a játékba be nem került referenciák:

- „Messerschmitt Bf 109 F-2 3-seiten neu.jpg” háromnézeti rajz, Wikimedia Commons
- Spitfire-fényképek, Wikimedia Commons
- Spitfire háromnézeti rajz nyilvános előnézete, the-blueprints.com
- Jak-1b háromnézeti rajz és gyári fénykép, airpages.ru
- „Yakovlev Yak-1 3-view line drawing.svg” rajz és „Yakovlev Yak-1B.jpg” fénykép, Wikimedia Commons
- Jak-1/7/9 részletrajzok és makettfotók, massimotessitori.altervista.org
- „MÁVAG Héja-II.svg” háromnézeti rajz, Wikimedia Commons
- Héja I és Héja II fényképek (Fortepan 9232, 9233, 27121, 52958), Wikimedia Commons
- Pe-2 háromnézeti rajzok (1941-es, 110. és 350. széria), airpages.ru; „Petljakov Pe-2.svg” rajz, Wikimedia Commons
- He 111 H-6 háromnézeti rajzok, airpages.ru; „Heinkel He 111.svg” rajz és He 111 H fényképek, Wikimedia Commons

A Caproni Ca.135bis és a Vickers Wellington Mk III bombázó modellje, textúrája és jelzései ugyanígy, saját szkriptekkel készültek. Referenciáik:

- „Caproni Ca 135 bis 3-view line drawing.svg” háromnézeti rajz és „1937-aereo-bimotore-Caproni-135-A-vista-posteriore.jpg” fénykép, Wikimedia Commons
- „Vickers Wellington.svg” nézeti rajz és a 115. század KO-P jelű Wellington Mk III gépének fényképe (IWM CH 16994), Wikimedia Commons

Az Avro Lancaster B Mk I, a Petljakov Pe-8, a Focke-Wulf Fw 200 C-4 Condor és a Piaggio P.108B négymotoros bombázó modellje, textúrája és jelzései is saját szkriptekkel készültek,
nyilvános háromnézeti rajzok arányai alapján. A P.108 magyar festése kitalált: ilyen gép magyar szolgálatban nem volt.

## Földi és vízi egységek (`models/tank_*`, `flak_*`, `ship_*`)

A 40M Turán I, a T-34/76, a Panzer IV F2 és a Crusader III harckocsi, a Bofors 40 mm-es, a 61-K 37 mm-es és a Flak 36 8,8 cm-es légvédelmi löveg a kezelőivel,
valamint a Hunt osztályú kísérőromboló, az M35 típusú aknaszedő és a BK-1125 páncélnaszád modellje, textúrája és jelzései saját munkák:
a `tools/blender/ground_*.py` szkriptjei állítják elő őket, a téli festésű (`_winter`) változatokat is. Külső háló vagy textúra nincs bennük.

Az arányokhoz nézett, a játékba be nem került referenciák:

- Panzer IV F2, Crusader III, 40M Turán, T-34/76, Flak 37, Bofors L/60, Hunt osztály (ORP Ślązak, Krakowiak) és M24–M85 aknaszedő nézeti rajzainak nyilvános előnézetei, the-blueprints.com
- „HMS Calpe IWM FL 7411.jpg”, „The British Army in North Africa 1942 E16706.jpg” és „Bofors L60 HK Hong Kong Museum of Coastal Defence.jpg” fénykép, Wikimedia Commons
- M35 típusú aknaszedők fényképe, kbismarck.com
- BK-1125 fényképek, wio.ru

A feliratok a macOS rendszerbetűivel készültek, a textúrába égetve; betűfájl nincs a csomagban.

## Táj (`world/`)

A domborzat, a táblák, a fák, az épületek, a hullámok és a felhők saját munkák: a `tools/world/` szkriptjei állítják elő.
A `details.webp` felszínrészletei a Poly Haven CC0 licencű textúráiból készültek (https://polyhaven.com):
`grass_ground`, `farm_soil`, `withered_grass`, `marble_cliff_04`, `aerial_beach_01`, `marble_cliff_01`.
Sztálingrád: `snow_02`, `snow_03`, `snow_field_aerial`, `excavated_soil_wall`, `rubble`, `dirt_aerial_02`.
Don-kanyar: `sparse_grass`, `dry_mud_field_001`, `withered_grass`, `marble_cliff_04`, `aerial_beach_01`, `marble_cliff_01`.
Tobruk: `coast_sand_01`, `aerial_ground_rock`, `rocks_ground_08`, `cliff_side`, `aerial_beach_01`, `marble_cliff_04`.

## Program

- Babylon.js motor, Apache-2.0 licenc (`licenses/babylonjs-Apache-2.0.txt`)
- Barlow Condensed betűtípus, SIL Open Font License 1.1 (`licenses/barlow-condensed-OFL.txt`)
