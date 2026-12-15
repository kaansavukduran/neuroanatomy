// Original schematics. The endpoint numbers follow the teaching sequence,
// not stereotactic coordinates, axon counts or single-synapse connections.
const ink = '#161b26', orange = '#ff804d'
const path = (d, fill = 'none', color = 'none', width = 1.5) =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}"/>`
const circle = (x,y,r,fill,stroke = 'none',width = 1.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const line = (d,color,width) => path(d,'none',color,width)
const blue = '#83d9f6', gold = '#ffd16c', rose = '#ee977f', red = '#b45a60', pale = '#ffd6b4'
const nucleus = (x,y) => circle(x,y,2.5,'#fff3bf')

const retina = [
  path('M87 72Q101 80 117 75L118 90Q103 86 87 94Z','#d99350'),
  circle(67,82,36,'#a9c8e4',ink,2),
  circle(67,82,32,'#314c6c','#f8e0c5',3),
  path('M43 59Q36 66 32 70Q19 83 32 95L43 105Q36 83 43 59Z','#8ac4d8','#e2fafb',2),
  path('M46 64Q29 82 46 100Q60 82 46 64Z','#b2eff6','#eefbff',1.6),
  line('M42 59L37 74M42 105L37 90','#46c9b5',4),
  line('M61 52A31 31 0 0 1 65 113','#fc9a7a',4),
  line('M17 70L44 75L95 82L44 89L17 94M16 82H95',blue,1.5),
  line('M86 61L86 68L93 75M87 67L81 68M90 90L85 97L78 99M85 97V104','#dd6f6a',2),
  nucleus(80,55),nucleus(78,109)
].join('')

const hearing = [
  line('M16 73Q20 82 16 91M22 67Q29 82 22 97M29 61Q39 82 29 103',blue,2.5),
  path('M41 83C36 65 36 47 54 44C69 41 79 56 72 71L66 91C58 100 60 119 47 118Q37 117 41 105Q47 97 41 83Z',rose,pale,2),
  path('M47 72C42 57 53 50 61 54Q71 60 62 74L57 80H77V91H56Q47 103 48 94L51 85Z','#95465b'),
  line('M61 63Q55 69 55 76M55 76L49 72M45 103L50 99',pale,2.2),
  line('M71 76L78 94',blue,3),
  line('M73 83L77 69L86 70L88 79L94 83',gold,3),
  circle(78,69,3,gold),circle(86,70,3,gold),
  line('M100 76Q111 76 117 81M97 82L115 87',gold,2.5),
  circle(96,91,16,'#428b9e','#98dfec',2),
  line('M108 87C104 75 81 83 86 96C90 106 106 100 102 90Q99 84 94 89Q91 94 96 95','#b3eef3',2)
].join('')

const touch = [
  circle(65,43,14,'#57c7b2','#a7f4dc',2),
  line('M56 43Q56 37 63 35','#daf5ee',2),
  path('M53 124L45 82Q42 60 61 57Q82 53 86 75L95 118Q75 133 53 124Z',rose,pale,2),
  path('M48 83Q45 62 57 63L60 87L51 91Z','#f2bfaf',pale),
  line('M50 104Q58 107 64 103M53 110Q58 111 62 109M81 97L87 97',red,1.7),
  line('M80 123L74 93L64 81L62 68M74 95L77 80L72 70M71 89L67 77L69 65',gold,2.8),
  nucleus(62,68),nucleus(72,70),nucleus(69,65),
  line('M43 47L35 43M85 46L93 40M48 54L40 53M83 52L95 53','#cce8e8',1.8)
].join('')

const skin = [
  line('M52 56C63 45 43 45 54 34M68 56C79 45 59 45 70 34M84 56C95 45 75 45 86 34','#fc825f',3),
  path('M28 64Q37 61 50 64T80 64T109 64V109Q70 133 28 109Z','#b96064'),
  path('M28 64Q37 61 50 64T80 64T109 64V78Q102 84 96 78T82 78T68 78T54 78T40 78T28 78Z',rose),
  line('M28 64Q37 61 50 64T80 64T109 64',pale,3),
  ...[0,1,2,3,4].map(i=>circle(38+15*i,106+Math.sin(i*Math.PI/4)*6,7,'#e6ac67','#ffe198',1.2)),
  line('M83 119L76 96L59 83L56 70M76 96L81 88L78 71M81 88L93 83L94 76M61 85L45 88L38 78M56 72L61 69M38 78L42 73',gold,2.4)
].join('')

const hand = [
  circle(87,61,16,'#62b8ef','#c1e6fd',1.5),
  line('M78 60Q79 53 85 53','#d9f3ff',2.5),
  path('M50 127L48 113Q32 102 36 82L40 58Q42 49 51 43L69 34Q76 31 87 35Q97 40 92 45Q89 49 81 46L72 45L56 59L55 76Q69 90 78 80L88 74Q99 68 103 76C109 85 94 89 90 96Q85 109 73 113L75 126Q62 130 50 127Z',rose,pale,2),
  path('M35 85C29 79 32 66 38 65C43 60 56 70 57 79C65 88 58 91 54 92Q39 94 35 85Z','#e18779',pale,1.3),
  line('M39 68L47 78Q55 87 58 82M36 77Q48 94 53 88M66 54L59 50M89 78L93 84',red,1.5),
  path('M58 114Q55 98 82 86Q78 102 58 114Z','#ca5455','#f8b0a5',1.5),
  line('M62 108L74 94M67 108L79 93','#ffd4ba',1.4),
  line('M102 44L111 36M107 53L118 50',blue,2.5)
].join('')

const vestibule = [
  line('M57 80C29 8 103 36 78 75M60 77C3 99 25 41 68 76M64 77C85 20 25 31 45 66L59 85','#4c96ac',9),
  line('M57 80C29 8 103 36 78 75M60 77C3 99 25 41 68 76M64 77C85 20 25 31 45 66L59 85','#9ce6ec',3),
  line('M61 82L111 86M66 89L113 90',gold,2.5),
  circle(65,81,14,'#4d96a5','#b4eced',1.7),
  circle(77,90,8,'#5193ad','#a5e8f4',1.7),
  line('M73 94C49 101 63 130 85 117C100 105 85 91 74 102C69 110 82 116 81 107','#5b9db1',7),
  line('M73 94C49 101 63 130 85 117C100 105 85 91 74 102C69 110 82 116 81 107','#bde9f4',2),
  nucleus(59,79),nucleus(65,76),nucleus(72,82)
].join('')

const smell = [
  path('M65 34C63 55 51 71 33 85Q20 98 42 103L53 102L53 115Q80 129 97 111L104 62L92 46Z','#844956'),
  line('M65 34C63 55 51 71 33 85Q20 98 42 103L53 102L53 111',pale,2),
  path('M43 100Q52 91 62 87L76 65Q87 58 105 67L103 101L65 102L52 97Z','#2f3449'),
  line('M98 75L85 72Q76 74 85 79L94 80M96 88Q66 84 70 91Q75 96 96 95',rose,4),
  line('M68 59L102 57',pale,3),
  ...[72,78,84,90,96].map((x,i)=>line(`M${x-2} 69L${x} 65L${x+2} 69M${x} 65L${x} 58L${80+i*3} 48`,gold,1.6)),
  path('M73 47Q74 39 90 42L107 37L109 41Q100 43 93 50Q76 54 73 47Z',gold),
  ...[[19,111],[30,116],[39,108],[49,102],[58,94],[65,86],[70,78]].map(([x,y])=>circle(x,y,2.5,blue))
].join('')

const taste = [
  path('M32 64Q46 50 60 54L64 61H73L77 54Q101 47 107 67L104 106Q62 122 34 102Z','#a34e63'),
  line('M32 64Q46 50 60 54L64 61M73 61L77 54Q101 47 107 67',rose,4),
  line('M58 102Q58 110 73 113T99 122M77 99Q75 107 82 112L101 119',gold,3),
  ...[-1,1].flatMap(sign=>[0,1,2].map((i)=>{
    const x=68+sign*(27-i*9)
    return path(`M${68+sign*(5-i)} 61C${x} 68 ${x} 97 68 106Z`,['#df8083','#edb585','#66c9b6'][i],pale,1.4)
  })),
  line('M64 65L62 50M68 63V48M72 65L74 50',pale,1.8),
  ...[[58,38],[69,43],[81,35],[54,49],[77,46]].map(([x,y])=>circle(x,y,2.7,blue)),
  ...[[53,83],[62,92],[78,78],[84,86],[71,90]].map(([x,y])=>circle(x,y,2.7,'#ae5369'))
].join('')

const head = [
  path('M211 161Q228 144 211 140L197 141Q186 141 189 129L186 123L190 119L184 115L186 107L173 104Q168 102 173 96L187 77L184 67Q183 48 198 31C223 2 288 1 318 31Q355 70 315 111Q296 134 329 161','#303949','#8998ae',1.6),
  line('M185 115L199 116Q203 118 210 116M185 107L197 105M199 105Q207 100 203 97M191 73Q198 67 211 73M192 81L210 78M193 81L201 84','#a6b2c7',1.5),
  circle(201,80,3,'#b6d4e9'),
  path('M266 96Q272 124 272 161L289 161L283 108Z','#aa8296','#d9a8b6'),
  line('M279 119L281 161','#e7bcc8',1.4),
  path('M236 94C226 90 221 112 231 118Q237 123 242 114C253 100 246 92 236 94Z','#404d62','#8594aa'),
  line('M231 102Q238 94 241 101Q242 104 236 110L236 114','#8f9bae')
].join('')

const lobes = [
  ['brainstem','#f48aa1','M253 70Q250 84 259 89C251 95 258 107 266 106L270 123L284 122Q279 93 279 73Z','M260 94L268 93M261 100L271 99M270 108L280 107M271 113L281 112'],
  ['cerebellum','#f4c46c','M284 84Q282 90 280 97Q281 111 293 111Q317 113 318 89L309 83Z','M285 94Q295 101 313 91M285 99Q297 106 313 97M288 105Q298 110 309 103'],
  ['frontal','#ff9466','M253 17Q236 15 232 20Q221 18 218 26Q208 25 207 32Q195 35 198 43Q189 48 194 54Q188 67 203 68Q211 73 223 65L247 61L252 45Z','M208 32Q213 37 208 42L201 46M213 57Q218 53 213 47Q211 40 221 40Q226 41 228 36M220 26Q221 32 231 30Q239 28 236 21M229 34Q238 43 228 47Q222 50 225 56M242 24Q248 29 242 37L239 47M197 57Q202 52 208 54M202 66Q204 60 210 62'],
  ['parietal','#62b8ef','M253 17Q260 13 269 19Q282 15 289 25Q302 23 303 31Q318 32 313 50L310 61L273 64L245 59Q256 49 251 37Q257 27 253 17Z','M264 19Q263 23 265 31Q268 43 262 48M276 25Q271 31 279 37L286 42M281 37Q293 39 288 26M273 45Q280 43 284 50M296 34Q295 43 302 45M297 42Q290 45 292 53M309 39Q305 44 308 49'],
  ['occipital','#bd95fa','M310 48Q319 40 324 53Q331 58 326 68Q330 75 324 79Q322 92 310 87Q303 94 292 85L294 66L300 60Z','M319 52Q313 57 321 63M308 59Q312 66 306 71M321 72Q315 69 316 79M309 82Q304 80 304 77'],
  ['temporal','#49cbb3','M225 67Q240 56 260 57Q276 62 291 54Q302 51 306 59Q295 64 299 71Q294 77 295 85Q284 93 274 89Q264 97 254 90Q243 96 236 90C221 96 214 77 225 67Z','M225 76Q231 68 246 67Q266 68 278 63M286 62Q277 72 258 74Q243 72 237 79M234 87Q232 82 243 83Q249 86 256 81L270 80M276 86Q273 80 280 76Q291 75 291 67'],
  ['thalamus',gold,'M257 60C255 50 274 48 278 58C282 70 257 73 257 60Z',''],
  ['insula','#fa82bc','M227 68Q243 49 257 61Q249 72 238 77Z','M239 65L241 72M245 63L247 68'],
  ['amygdala','#ff8a74','M258 82Q265 76 270 83Q273 94 258 91Z',''],
  ['cingulate','#88d99d','M226 51C238 28 288 30 294 53L287 55C279 38 245 37 233 54Z','']
]

// Anatomical drawing and educational route are intentionally separate.
// A waypoint is [x, y, short name, area]. Each edge has two Bézier handles.
const routesArt = [
  ['Görme',retina,
    [[95,82,'Retina'],[222,79,'Görme siniri'],[268,61,'Talamus','thalamus'],[316,65,'Görme korteksi','occipital'],[247,84,'Nesneyi tanıma','temporal']],
    [[140,82,181,80],[237,79,245,62],[291,53,304,53],[296,89,283,86]],
    [[3,4,[280,29],[310,44,300,38]]]],
  ['İşitme',hearing,
    [[100,77,'Kulak'],[267,100,'Beyin sapı','brainstem'],[268,61,'Talamus','thalamus'],[235,70,'İşitme korteksi','temporal']],
    [[153,114,208,105],[271,87,268,79],[253,56,242,61]]],
  ['İnce dokunma',touch,
    [[68,66,'Parmak ucu'],[279,145,'Omurilik'],[275,114,'Omurilik soğanı','brainstem'],[268,61,'Talamus','thalamus'],[262,28,'Duyu korteksi','parietal']],
    [[72,163,176,151],[283,136,282,126],[256,95,274,82],[273,48,265,40]]],
  ['Ağrı ve sıcaklık',skin,
    [[80,75,'Deri'],[279,145,'Omurilik'],[268,102,'Yükselen yol','brainstem'],[268,61,'Talamus','thalamus'],[236,69,'Ağrı deneyimi','insula']],
    [[79,151,186,151],[266,129,277,116],[271,88,270,78],[251,59,243,63]],
    [[3,4,[232,44],[260,48,245,44]],[3,4,[265,27],[277,50,275,40]]]],
  ['Elini oynat',hand,
    [[279,32,'Hedefi belirle','parietal'],[234,36,'Hareket planı','frontal'],[273,114,'Çaprazlaşma','brainstem'],[279,145,'Omurilik'],[72,96,'El kası']],
    [[264,21,245,23],[239,63,268,78],[286,127,279,130],[198,146,82,169]]],
  ['Denge',vestibule,
    [[70,82,'İç kulak'],[267,100,'Vestibüler çekirdekler','brainstem'],[302,101,'Beyincik','cerebellum'],[201,80,'Göz ve gövde','brainstem']],
    [[123,100,203,99],[279,111,291,115],[247,80,218,80]],
    [[0,1,[302,101],[160,120,244,120]],[1,3,[279,147],[270,116,282,128]]]],
  ['Koku',smell,
    [[81,64,'Burun'],[214,63,'Koku soğancığı'],[239,84,'Piriform korteks','temporal'],[267,85,'Çağrışım','amygdala']],
    [[115,61,178,77],[224,66,238,74],[248,87,257,87]]],
  ['Tat',taste,
    [[68,76,'Tat tomurcuğu'],[269,109,'Beyin sapı','brainstem'],[268,61,'Talamus','thalamus'],[237,69,'Tat korteksi','insula']],
    [[86,117,176,126],[266,96,275,83],[256,60,248,64]]]
]

function segment([x,y],[u,v],[a,b,c,d],reached,branch=false) {
  const color = reached ? '#ff9a62' : '#c1cede'
  const curve = `M${x} ${y}C${a} ${b} ${c} ${d} ${u} ${v}`
  const midpoint = [(x + 3*a + 3*c + u)/8,(y + 3*b + 3*d + v)/8]
  const direction = Math.atan2(-y - b + d + v, -x - a + c + u) * 180 / Math.PI
  const arrow = Math.hypot(u-x,v-y) > 32
    ? `<g transform="translate(${midpoint.join(' ')}) rotate(${direction})">${path('M-4 -4L3 0L-4 4',ink,ink,3)}${line('M-4 -4L3 0L-4 4',color,2)}</g>` : ''
  const motion=reached&&!branch&&typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches
    ? `<circle r="4" fill="#fff4c2" stroke="#c94c11" pointer-events="none"><animateMotion path="${curve}" dur="1.45s" repeatCount="2" fill="freeze"/></circle>` : ''
  return `<g ${branch ? 'stroke-dasharray="4 4"' : ''}>${line(curve,ink,4.5)}${line(curve,color,2)}</g>${arrow}${motion}${branch ? circle(u,v,3.5,color,ink) : ''}`
}

export function routeArt(routeIndex,stepIndex) {
  const data = routesArt[routeIndex]
  if (!data || !data[2][stepIndex]) return ''
  const [title, organ, points, edges, branches=[]] = data
  const selected = points[stepIndex][3]
  const areas = lobes.map(([region,color,body,folds],i)=>{
    const active = region===selected
    if (i>=6 && !points.some(p=>p[3]===region) && !(routeIndex===3 && region==='cingulate')) return ''
    return `<g opacity="${active ? 1 : .55}">${path(body,color,ink,1.7)}${line(folds,ink,1.45)}</g>`
  }).join('')
  const route = edges.map((handles,i)=>{
    // Vestibular reflexes reach the eye muscles through brainstem nuclei.
    if (routeIndex===5 && i===2) {
      return segment(points[2],points[1],[292,85,279,86],i<stepIndex)
        +segment(points[1],points[3],handles,i<stepIndex)
    }
    return segment(points[i],points[i+1],handles,i<stepIndex)
  }).join('')
  const forks = branches.map(([i,j,endpoint,handles])=>segment(points[i],endpoint,handles,j<=stepIndex,true)).join('')
  const nodes = points.map(([x,y],i)=>{
    const active = i===stepIndex
    const ring = active ? circle(x,y,12,ink,'#ffe2c4',1.5) : ''
    const node = circle(x,y,active ? 10 : 8.5, active ? orange : ink,active ? ink : i<stepIndex ? orange : '#d7dfec')
    return `<g role="button" tabindex="0" data-action="go:${i}" aria-label="${i+1}. ${points[i][2]}" aria-pressed="${active}" style="cursor:pointer"><title>${points[i][2]}</title><circle cx="${x}" cy="${y}" r="15" fill="transparent"/>`+ring+node+`<text x="${x}" y="${y+3.7}" text-anchor="middle" fill="${active ? ink : '#fff'}" font-family="system-ui,sans-serif" font-size="11" font-weight="750">${i+1}</text></g>`
  }).join('')
  const alt = `${title}, ${stepIndex+1}. adım, ${points[stepIndex][2]}. Şemadaki sıra: ${points.map(p=>p[2]).join(', ')}.`
  return `<svg xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${alt}" viewBox="0 0 360 165" width="360" height="165" style="display:block;width:100%;height:auto" stroke-linecap="round" stroke-linejoin="round"><title>${alt}</title>
    ${circle(68,82,56,'#1b2130','#4b566d')}
    ${head}${areas}${organ}${forks}${route}${nodes}
  </svg>`
}
