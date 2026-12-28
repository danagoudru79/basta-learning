// Hand-picked YouTube videos for each concept used in syllabus.js.
// Titles and channels live in video-meta.js, which `npm run check:videos -- --write`
// rebuilds from YouTube itself. Only channels in channels.js are accepted.
const v = (s) => s.split(' ');

export const VIDEOS = {
  // Early years
  counting: v('PEeUTQ0Gri8 Fb4N1dFWEHY y2-uaPiyoxc'), shapes: v('10dTx1Zy_4w fkYNQ-_Xck8'),
  phonics: v('xg4_gWt8N_Q 9HKbQ1QyLaU'), blending: v('IoTuCwD3dcU uQT_wEw46nw'),
  stories: v('oepRTA4s4XM rKB1_wBueFM'), senses: v('XtSq1wcFSEI vKxpbmdPSyk'), body: v('GYtJKrbqhiQ'),
  family: v('D1EeK3p-n2Y'), family3: v('AQKSJB44Y_E'),
  animals: v('5hFoZq0qgrM OhrhcsICrE8'), food: v('tsgyWIsYvxs ycwwSWhTV74'), hygiene: v('aOebfGGcjVw JZjzQhFG6Ec'),
  plants: v('p3St51F4kE8 tkFPyue5X3Q'), weather: v('Uo8lbeVVb4M XnQy_aKpMcw'), moon: v('yXe0yxzYkjo BQvo7vyCmuE'),
  watercycle: v('ncORPosDrjI LkGvA0WZS5o'), water3: v('M8gqGWKNNME'), recycle: v('VlRVPum9cp4'), soil: v('bgqea0E2eAY uo_ntewAemw'),
  // Maths
  addition: v('kpEJwpemL2Q G2gUDPVEa6s'), subtraction: v('kpEJwpemL2Q X_CFk9Fsiyc'), addsub: v('TmTyLwjbfhQ EVYgQMqDPg8'),
  placevalue: v('EKdkcdD4ZzA pjdfEsqbPi0 Dy5uDkOoMNc'), multiplication: v('6Kt29Djfhy0 FG18571ruVQ'), division: v('moxvGnhXB3A RKqA3UGPw0Q'),
  fractions: v('7Y2UC95U1ls jgWqSjgMAtw'), equivfractions: v('yV82YGjnuw8 BSjtP-Co7B4'), fractionops: v('8_jIyZhxCKA W9tAdkxaA9c'),
  decimals: v('Tny1-OEaHzw B-T_wqh4cgI'), measure: v('AVC-426M6V0 xK42VbSeJtE'), measurecurve: v('htRwQWui0Uc'),
  time: v('qiWM5Y6IWfQ iK1CUKzKB3c'), data: v('ZMAEzt0sN0k lGJhPv4XMQk'), factors: v('-R8VD80xia8 eTvTj1j2cSI'), factors2: v('hbZleAPNw58'),
  integers: v('99Ifo_QSmas dVmyhotCmqc l2OD6bf74d8'), ratio: v('NsGAEyRQrMA _IeWwPvTNpQ'), percentage: v('KBlTZZkxySQ HSh2Oyp_dzc'),
  perimeter: v('EnKre0h2An4 x0HY84ToZt0'), area: v('7iA7agY_1C0 x0HY84ToZt0'), angles: v('Jj8XhAb1-zA'), anglepairs: v('hMYV-Pp3Li0'),
  triangles: v('GnZKfP--HvQ RFKQq6yvRSc'), quadrilaterals: v('d7ADRjkGaJQ I7fth67_IeA'), symmetry: v('l0kxNks_q5g vELA60vPMGw'),
  volume: v('ixnlOTtmDRE ANc85RET5Fk'), surfacearea: v('-YDRlDSDPh4 QDQw66_TeaE'), circlearea: v('ZyOhRgnFmIY'),
  exponents: v('UtwHQT-6o64 4ISUtL3ZCic'), squares: v('5cDK_XFeS9U P7kesuMnqhs'), cubes: v('n6qDPRw1x54'), algebra: v('OM2tkWEeWAE 9_AHtU-8wFY'),
  lineareq: v('OM2tkWEeWAE WwMIOMbKTKI'), lineareq2: v('kIEiobAgksg 4gEmIRbkPvU'), polynomials: v('v-mo8ImHU-s Dzx5rCdpbdM'), quadratic: v('okiOrsRie2k NtTgKkxbeZg'),
  ap: v('AGQlSuBCQwk 99WuGco97ro'), gp: v('FfE2-E6nbwI DuUlZhc2518'), coordinate: v('tmSna3hL12w XOLry3IRNyE'), trig: v('rliM153JMKs nUMtbVtnN-E'),
  tangents: v('Yafd2uAlPoQ Rrjbglv4sH4'), similar: v('FPKIueFZxxQ 94IRgatBRjM'), congruence: v('CJrVOf_3dN0 d5UCZ9hO8X4'), pythagoras: v('mL9Q9pm96Qw AA6RfgP-AHU'),
  stats: v('itqgfAa2zm8 FSygiNE1M9o'), probability: v('dTQT4NFQOl4 uzkc-qNVoOk'), realnum: v('EVDAAe8DigM cJqtazMGf2I'),
  interest: v('Rmol9IzSDXk qWnEEKqeWL0'), compound: v('inayVc1w72M QxzlQS6G8JQ'), shares: v('Sj_twOmBXAc'), gst: v('-67vxEEedzU'), logs: v('yMGPAfpmxLQ'),
  sets: v('K_f3c6Q0AhQ XVXN6DBD4z8'), functions: v('hJHATgIrdo0 A5kAC-L83lY'), complex: v('GkgwbsFs2TE MWzxWQHpnas'), inequalities: v('WZmMHZseee4 ZIviiA7aOcc'),
  permutations: v('HDLBCv4yyIs Zryrco_IrsA'), binomial: v('5g_koVnNvIQ DQh0ex8m5hA'), lines: v('voEdFEX_h34 VAgGvhFtk7Q'), conics: v('vc71xYspy5U 0CW15AceH_w'),
  threed: v('UXgiobhYfBc UR7bf8yjYHQ'), limits: v('H4CqdZZI_5Q iGDtyDPrEKE'), derivatives: v('HvrHNR26irM WdVX7nQqow0'), invtrig: v('mVOdFVsn8HA cxUcpe7neSY'),
  matrices: v('yva08BLbjK0 MkCPHe9YJoM'), determinants: v('ozpLNYnXQA0 0L_huhDWBjA'), continuity: v('MKmLeZsDJQU 8m9CSg2N8jM'), appderiv: v('Zy6bgcTydn4 gMBtjKfEBUY'),
  integrals: v('-LFQAh8Vrec gDp6wz7sTdI'), areacurve: v('sjb8EtKDNNg'), diffeq: v('xhLRGQioNXU i3E5bOA_h-k'), vectors: v('XK8iPlmKpWA F3i9jNTI5mE'), bayes: v('r20BpCvSIfI 6AZExqKdcC8'),
  // Physics
  force: v('5-2NLHB4Gxg adLj6kygwds'), friction: v('DcxKGqUBJfI'), pressure: v('zY2QlLzBq94 Oa0xDx24Lm0'), magnets: v('yXCeuSiTOug s236Q1nuWXg'),
  heat: v('QaQUMHmgvJY x8u2pp9YbeA'), sound: v('eA19gFOH1JA LR-AYApQbNE'), reflection: v('eWago54rGRQ uCJpIudI9W8'), lenses: v('eyqcyk4axh4'), eye: v('27txjQwRETI 7HGxjs_aYyg'),
  circuit: v('oy98Pzsn284 3x1iz_0ysfI'), ohm: v('8Wjs7OGIQJ8 5-8R7xITXrY DXtkhJU0JIE'), current12: v('27AzHe5Qpj4'), kirchhoff: v('lsqIyTAGJnA mOLolox-LDE'), household: v('Z35NARhfnS8 pJYh4HgovaE'), heatingeffect: v('kH71mDpLMVk SDzeCSHZwkg'),
  magneticeffects: v('V-irinjvhmc fav3olr-ra0'), motion: v('4-WNdVvTG1s a451lmDKv9w'), newton: v('iZz7jaEypjY 02s3o-C49HA'), work: v('ewfMcg3wRaQ nnMirzeTepQ'),
  simplemachines: v('tk9iUjMEnaY lueqE0lxLyc'), pulleys: v('4QcoWPbUVbc'), calorimetry: v('mUzZAbLbk-I'), gravitation: v('AoTNK9FK470 LKDAjDleEoQ'), solar: v('w36yxLgwUOc LBGAAtLP0F4'),
  units: v('b2M08aCzfTc c2KhOBz3y7s'), projectile: v('1alA0xQJcOU dh1nKHQjTlg'), rotation: v('lSRjLiJvpfM lj6xHl3A3c8'), fluids: v('q3jKJwPwZpo bKAKOFg5n-E'),
  thermo: v('vZ5PMz8DNBk b0RkYYROO9k'), shm: v('xNVK6uiwOic X7peRrcf0uk'), charges: v('YJlLdblcB-U owMznEZPNt4'), capacitor: v('vV2Fkfcecb8 CUvSyBmudeo'),
  movingcharges: v('1kPLBKFVT5U I8X1EpH_VQY'), magmatter: v('wK7Jr1g4_ws sEGLcpmIIBY'), emi: v('yU--8Zk57-Y 0H3Ru8O2zG0'), ac: v('fQcPEeoiUwU VB1ZYtzqPQo'), emwaves: v('1OUW4nbrZgc'),
  lensformula: v('fQLIyeoM5uw BM7xvaTIm9k'), waveoptics: v('ipDOF8Zp_AM 4JjhiyXcPl8'), photoelectric: v('iPpJQv1ScKk Hy-XdwU343s'), nuclei: v('vjfWsQK0wo4 kVqCLiRmom4'), semiconductor: v('JRf2VuwBVvs DlcVE-lKDlU'),
  // Chemistry
  states: v('KrR3VPGt6BY QkiULYmCO3g'), mixtures: v('gNJPKV1m_Ek'), separation: v('v2skK5_JXWU TNFNBaRyv_A'), atoms: v('EXCa58rcIKc rnpy_SHsMNg'), atomstructure: v('4Odpzk0Ud1w H4bvY_CkSf0 haFTkhOcQaY'),
  reactions: v('1wQqGFebxyA 6esN2vQCwrY'), acids: v('HyKNyV0dfTI c4_albNQJKk'), metals: v('b4ktbfQFNug vLKnFm2vCB0'), carbon: v('lkT92vHUd_E cExhtwVT1v0'), periodic: v('QjRN0rkt-gg aU9Iqikb0mk'),
  mole: v('ycrl-uDb30s e8grRPRJ1GQ'), bonding: v('fhPP68c068Q 7xWmRUWq9BA'), equilibrium: v('_iQFaHhwyOE aLqb_wSQoKs'), redox: v('RM2fwQvC7ZI'), hydrocarbons: v('S6UG_JZYyFI NlhANtNRVL8'),
  solutions: v('9iHiPaiPwmY PzMmWwaEWLc'), electrochem: v('8dVSFXwoq88 lxqTyZvMYDc'), kinetics: v('pIBEOHNj4gw V2mHd3-MtXc'), coordination: v('lcYg4JVFluw ipIzotIMew8'),
  haloalkanes: v('9mGs_4sFhmw 08-aGBW4ub8'), alcohols: v('27Rp3BrHGVc 0QBtQwbz-BY'), aldehydes: v('XXi_8jLxN2U g1pnGZnBAIE'), amines: v('GZ9pRoIRQYQ S2qlsxDX50o'), biomolecules: v('1Dx7LDwINLU'),
  // Biology
  nutrition: v('44MsQw8VjEs tsgyWIsYvxs'), digestion: v('2uL4b1yMhm8 wIN_OwWT2Kk'), photosynthesis: v('D1Ymc311XS8 PSGKRd7Bbl0'), respiration: v('dYltl8u7wcE'), breathing: v('v8TMdO_Uzws'), cellresp: v('mpXGXocXmz8'),
  heart: v('b7dVS3BsG6E Db2qHIfACvM'), excretion: v('PDKAv6xW9_U'), nervous: v('RClEbcPD9q0 t3ZtKGcVrDs'), cell: v('vFMSQ3YtodQ XSocI9zhs44'), tissues: v('Qk-GmAbg0bo TJpJWyih5bU'), transpiration: v('d60lqIfGeQw'),
  classification: v('6dub9UGH10Y DVouQRAKxYo'), phyla: v('3y1dTsyfNQ4'), reproduction: v('19NKRHY_3kk'), plantrepro: v('19NKRHY_3kk yGw0qXl57qg'), pollination: v('W-daJxfe4As'), humanrepro: v('LjwqNB-WDZE iKL3goUeVrk'),
  heredity: v('B7VMXUk6TEg wQltEeAPtIk'), evolution: v('RpPwLdrJETE'), dna: v('6YSvGVZpPkQ Qqe4thU-os8'), biotech: v('Gqm6FYsDWU8 pUal4v44LQc'), immunity: v('z-eZnk1__ZY fSEFXl2XQpc'), microbes: v('LqL492kifkU Yt6N59q-b8I'),
  ecosystem: v('HRyjMbuMDn0 1z6hrVdDDb4'), ecology: v('rNjPI84sApQ srpl5YRw-_U'), pollution: v('fephtrPt6wk 7qkaz8ChelI'),
  // Geography
  geography: v('93LLwiMjDko'), humangeo: v('4y2nndDs8m4 vGm8nIYOvzQ'), maps: v('YWeZQFNmUp8'), continents: v('-84U1EsZCbY'), landforms: v('NZ_sR6FMVrQ'), physicalindia: v('JzBlvdMemKA 1gZ_Z-X_wt8'), earthlayers: v('eXiVGEEPQ6c'), tectonics: v('7jbwX1Uvd18 u5uZWNOyoVY'),
  volcano: v('lAmqsMQG3RM'), atmosphere: v('5sg9sCOXFIk'), storms: v('fR8-yQlZ9Ts'), climate: v('xiGhLGFkJjo Y1mPWVzaGQY'), resources: v('d-6NM2ierIo x89JhH1FA7I'), minerals: v('x89JhH1FA7I'), resourcesdev: v('ppBfOYhrRAk'),
  agriculture: v('x17Oo00ky7k 7zd0nTY5xO4'), farmworld: v('xx_Cu7Le3ZY'), population: v('JpAiBg0hrfQ'),
  // History and civics
  indus: v('mi9sMazNPxM n7ndRwqJYDM'), mesopotamia: v('9GQdh2eGP-Y sohXPx_XZ6Y'), buddha: v('8Nn5uqE3C9w'), sultanate: v('IWtLRXrbtS4'), mughal: v('mGnm89Rfi98 fMsmCxIEQr4'), marathas: v('GwxulWEA-Zo x1trgRlaw6Y'), colonial: v('gT-CINytDBo'), revolt1857: v('c5UhlZ_s1X0'),
  nationalismindia: v('jdDOEmVCG3U kIIYmdxqeuQ'), decolonisation: v('T_sGTspaF4Y'), mongols: v('szxPar0BcMo'), renaissance: v('Vufba_ZcoR0'), industrial: v('zjK7PWmRRyg'), french: v('BDWqwcTtZa0 lTTvKwCylFY'), russian: v('U6KR4cLLVzQ'),
  ww1: v('KMMAL3v0lA0 _XPZQ0LAlR4'), ww2: v('-kKCjwNvNkQ Q78COTwT7nE'), nazism: v('DehfXqrFCXQ'), coldwar: v('y9HjvHZfCUI'), unity: v('Jg4R-Ko75gU'), democracy: v('HbzvIrRdVY4'), constitution: v('gRCGFupML9I 4fCJ8Laldwk'),
  rights: v('Zr-NjPRUw9s MmseDG1X4I0'), elections: v('-ymHCAuBjVk'), parliament: v('rjsfLQS8DT8'), judiciary: v('J8kpSsG610M 9urD7IjU4no'), federalism: v('NsHb5VQIBEg hitSQ8SBRqo'),
  // Economics and commerce
  demand: v('ShzPtU7IOXs g9aDizJpd_s PEMkfgrifDw'), elasticity: v('FBWJYH8DZ1g'), gdp: v('Rgr1vRjxzFg lBDT2w5Wl84'), nationalincome: v('2IOGqrsWoMc 1d-KpRwbx7M'), inflation: v('AaR1mPrdbTc'), money: v('Dugn51K_6WA GFTKKyYSCKs'), moneycredit: v('_e7fcGnnvEA'), globalisation: v('5SnR-e0S6Ic'),
  accounting: v('_HK5gpg39pY mxsYHiDVNlk'), journal: v('ClJIuSmFc4A y_SUZij6ntw'), journal2: v('TGjFXI9UsWI'), partnership: v('aEu0ItJzY1E fe_sQK6PKZ8'), retirement: v('IjyHsPGkepI'),
  business: v('lB88UORThZY'), businessforms: v('ViwqqpB-6To'), management: v('XPMGCUogYrs'), mgmtprinciples: v('LW4PBM37iCc'), planning: v('uPrrU_eTftA'), organising: v('jH5A0fKTeOs'),
  // Computing, psychology, sociology
  binary: v('ry1hpm1GXVI ku4KOFQ-bB4'), algorithms: v('rL8X2mlNHPM l26oaHV7D40'), datastruct: v('DuDz6B4cqVc'), python: v('ORl71ni9V6g eWRfhZUzrAc'), java: v('GoXwIVyNvX0 A74TOX803D0'), sql: v('HXV3zeQKqGY'), html: v('kUMe1FH4CHE'), networks: v('3QhU9jd03a0 aD_yi5VjF78'), cyber: v('bPVaOlJ6ln0'),
  psychology: v('vo4pMVb0R6M'), sociology: v('YnCJU6PaCio DbTt_ySTjaY'),
  // Languages
  nouns: v('UejW-WQpujs bGz1acC3Wew'), pronouns: v('nkjKPhleQ5E qtkivKA4h9w'), verbs: v('gRlrZrDL5QI'), tenses: v('faUvT7zfsyk gRlrZrDL5QI zS6N5EqXpCY'), adjectives: v('pt-cjNaErxI 7sHbB9VQBgo'), agreement: v('4fMipjAnlRk ZTLyE-FXmSU'), punctuation: v('Wk0k2FLjM1c GHnl1O3NGJk'),
  voice: v('wxIvJtb_iPk hMIVAzd1J1w'), reported: v('_iXzumAtG18'), letter: v('GTqWWRw_cbc -yvQF_92Rb8'), comprehension: v('c8L2RqyCdvM'), writing: v('RSoRzTtwgP4'), poetry: v('JwhouCNq-Fc'),
  sangya: v('uxr9kXUXzhU'), vakya: v('aEtlfGrZ1XU'), samas: v('hHoGGTzkBGA'),
};
