import type { Pattern, Pose, Pt } from '../lib/figure'

/* Bewegungsmuster für die animierte Figur (Bühne 260 × 190, Boden bei y = 176).
 * Nur für Übungen ohne freies Video. */

const F = 176
const floor = { t: 'floor' as const, y: F }

const stand = (x: number, extra: Partial<Pose> = {}): Pose => ({
  pelvis: [x, 96],
  torso: -90,
  hands: [
    [x - 2, 100],
    [x + 4, 100],
  ],
  feet: [
    [x - 4, F - 2],
    [x + 6, F - 2],
  ],
  ...extra,
})

/** Gerader Körper vom Knöchel aus (Liegestütz, Plank …) */
function line(ankle: Pt, neck: Pt): { pelvis: Pt; torso: number } {
  const dx = neck[0] - ankle[0]
  const dy = neck[1] - ankle[1]
  const d = Math.hypot(dx, dy)
  const legs = 78
  return { pelvis: [ankle[0] + (dx / d) * legs, ankle[1] + (dy / d) * legs], torso: (Math.atan2(dy, dx) * 180) / Math.PI }
}

const pushTop = line([42, 165], [170, 119])
const pushBottom = line([42, 165], [176, 152])
const pushup: Pattern = {
  props: [floor],
  poses: [
    { ...pushTop, hands: [[172, 174], [176, 174]], feet: [[42, 165], [46, 165]], toe: [75, 75], head: -5 },
    { ...pushBottom, hands: [[172, 174], [176, 174]], feet: [[42, 165], [46, 165]], toe: [75, 75], head: -10 },
  ],
}

const pfTop = line([42, 137], [170, 120])
const pfBottom = line([42, 137], [176, 154])
const pushupFeet: Pattern = {
  props: [floor, { t: 'box', x: 14, y: 146, w: 46, h: 30, r: 4 }],
  poses: [
    { ...pfTop, hands: [[172, 174], [176, 174]], feet: [[42, 137], [46, 137]], toe: [75, 75] },
    { ...pfBottom, hands: [[172, 174], [176, 174]], feet: [[42, 137], [46, 137]], toe: [75, 75], head: -10 },
  ],
}

const plankBody = line([40, 166], [168, 143])
const plank: Pattern = {
  hold: true,
  props: [floor],
  poses: [
    { ...plankBody, hands: [[196, 172], [200, 172]], feet: [[40, 166], [44, 166]], toe: [75, 75], head: -5 },
    { ...plankBody, pelvis: [plankBody.pelvis[0], plankBody.pelvis[1] + 2], hands: [[196, 172], [200, 172]], feet: [[40, 166], [44, 166]], toe: [75, 75], head: -5 },
  ],
}

const sidePlank: Pattern = {
  props: [floor],
  poses: [
    { ...plankBody, hands: [[196, 172], [200, 172]], feet: [[40, 166], [44, 166]], toe: [75, 75] },
    { ...plankBody, hands: [[196, 172], [200, 172]], feet: [[40, 166], [58, 130]], toe: [75, 40] },
  ],
}

const invA = line([40, 170], [168, 158])
const invB = line([40, 170], [160, 118])
const invertedRow: Pattern = {
  supine: true,
  props: [floor, { t: 'bar', x1: 140, x2: 210, y: 102 }, { t: 'line', x1: 200, y1: 102, x2: 200, y2: F, w: 4 }],
  poses: [
    { ...invA, hands: [[168, 102], [172, 102]], feet: [[40, 170], [44, 170]], toe: [-70, -70], elbow: [1, 1] },
    { ...invB, hands: [[168, 102], [172, 102]], feet: [[40, 170], [44, 170]], toe: [-70, -70], elbow: [1, 1], head: -10 },
  ],
}

const superman: Pattern = {
  props: [floor],
  poses: [
    { pelvis: [110, 166], torso: -2, hands: [[214, 170], [216, 170]], feet: [[34, 170], [36, 170]], toe: [180, 180], knee: [1, 1] },
    { pelvis: [110, 166], torso: -14, arch: -4, head: -12, hands: [[212, 146], [214, 146]], feet: [[38, 154], [40, 156]], toe: [190, 190], knee: [1, 1] },
  ],
}

const backExt: Pattern = {
  props: [floor, { t: 'box', x: 96, y: 118, w: 34, h: 58, r: 6 }, { t: 'box', x: 40, y: 150, w: 18, h: 26, r: 4 }],
  poses: [
    { pelvis: [118, 112], torso: 72, head: 10, hands: [[140, 140], [142, 140]], feet: [[52, 148], [56, 148]], toe: [100, 100], knee: [1, 1] },
    { pelvis: [118, 112], torso: -6, head: -5, hands: [[160, 120], [162, 120]], feet: [[52, 148], [56, 148]], toe: [100, 100], knee: [1, 1] },
  ],
}

const stepUp: Pattern = {
  props: [floor, { t: 'box', x: 140, y: 150, w: 56, h: 26, r: 4 }],
  poses: [
    stand(118, { feet: [[160, 148], [118, 174]], hands: [[114, 100], [122, 100]] }),
    stand(158, { pelvis: [158, 72], feet: [[160, 148], [172, 116]], hands: [[154, 76], [162, 76]] }),
  ],
}

const pistolBox: Pattern = {
  props: [floor, { t: 'box', x: 72, y: 138, w: 44, h: 38, r: 4 }],
  poses: [
    stand(128, { hands: [[176, 62], [178, 62]], feet: [[132, 174], [150, 166]], toe: [0, 20] }),
    { pelvis: [104, 134], torso: -62, hands: [[178, 98], [180, 98]], feet: [[132, 174], [184, 140]], toe: [0, -10] },
  ],
}

const jumpSquat: Pattern = {
  props: [floor],
  period: 1.8,
  poses: [
    { pelvis: [112, 132], torso: -55, hands: [[94, 128], [98, 128]], feet: [[130, 174], [136, 174]] },
    { pelvis: [130, 70], torso: -88, hands: [[146, 6], [150, 8]], feet: [[128, 146], [134, 146]], toe: [60, 60] },
  ],
}

const bridgeA: Pose = { pelvis: [146, 172], torso: -2, hands: [[148, 175], [150, 175]], feet: [[100, 174], [104, 174]], knee: [1, 1], toe: [180, 180] }
const gluteBridge: Pattern = {
  supine: true,
  props: [floor],
  poses: [bridgeA, { ...bridgeA, pelvis: [146, 140], torso: 30 }],
}
const gluteBridge1: Pattern = {
  supine: true,
  props: [floor],
  poses: [
    { ...bridgeA, feet: [[100, 174], [74, 160]] },
    { ...bridgeA, pelvis: [146, 140], torso: 30, feet: [[100, 174], [72, 116]] },
  ],
}

const nordic: Pattern = {
  props: [floor, { t: 'box', x: 64, y: 160, w: 24, h: 16, r: 3 }],
  period: 3.2,
  poses: [
    { pelvis: [120, 132], torso: -90, hands: [[130, 96], [132, 96]], feet: [[82, 170], [84, 170]], toe: [180, 180] },
    { pelvis: [152.8, 149], torso: -35, head: -10, hands: [[208, 160], [210, 160]], feet: [[82, 170], [84, 170]], toe: [180, 180] },
  ],
}

const legExt: Pattern = {
  props: [floor, { t: 'box', x: 76, y: 120, w: 70, h: 56, r: 6 }, { t: 'box', x: 72, y: 56, w: 12, h: 70, r: 4 }],
  poses: [
    { pelvis: [108, 116], torso: -100, hands: [[112, 124], [116, 124]], feet: [[150, 156], [154, 156]] },
    { pelvis: [108, 116], torso: -100, hands: [[112, 124], [116, 124]], feet: [[184, 108], [188, 108]] },
  ],
}

const calfRaise: Pattern = {
  props: [floor, { t: 'box', x: 112, y: 166, w: 40, h: 10, r: 2 }, { t: 'line', x1: 170, y1: 70, x2: 170, y2: F, w: 4 }],
  poses: [
    stand(122, { pelvis: [122, 92], feet: [[120, 168], [126, 168]], toe: [-25, -25], hands: [[166, 92], [168, 92]] }),
    stand(124, { pelvis: [124, 80], feet: [[124, 156], [130, 156]], toe: [62, 62], hands: [[166, 86], [168, 86]] }),
  ],
}

const tibRaise: Pattern = {
  props: [floor, { t: 'wall', x: 84 }],
  poses: [
    { pelvis: [100, 96], torso: -100, hands: [[96, 100], [100, 100]], feet: [[128, 174], [132, 174]] },
    { pelvis: [100, 96], torso: -100, hands: [[96, 100], [100, 100]], feet: [[128, 174], [132, 174]], toe: [-35, -35] },
  ],
}

const kneel = (pelvis: Pt, torso: number, extra: Partial<Pose>): Pose => ({
  pelvis,
  torso,
  hands: [
    [0, 0],
    [0, 0],
  ],
  feet: [
    [90, 174],
    [92, 174],
  ],
  toe: [180, 180],
  ...extra,
})

const cableCrunch: Pattern = {
  props: [floor, { t: 'cable', x: 210, y: 0 }],
  poses: [
    kneel([130, 134], -80, { hands: [[146, 76], [148, 76]] }),
    kneel([126, 136], -22, { arch: 10, head: 35, hands: [[176, 120], [178, 120]] }),
  ],
}

const machineCrunch: Pattern = {
  props: [floor, { t: 'box', x: 80, y: 120, w: 64, h: 56, r: 6 }],
  poses: [
    { pelvis: [108, 116], torso: -95, hands: [[118, 72], [120, 72]], feet: [[148, 174], [152, 174]] },
    { pelvis: [108, 116], torso: -45, arch: 8, head: 25, hands: [[150, 90], [152, 90]], feet: [[148, 174], [152, 174]] },
  ],
}

const hangLeg: Pattern = {
  props: [{ t: 'bar', x1: 100, x2: 170, y: 6 }],
  poses: [
    { pelvis: [130, 116], torso: -90, hands: [[130, 6], [134, 6]], feet: [[128, 188], [132, 188]], toe: [70, 70] },
    { pelvis: [134, 112], torso: -96, hands: [[130, 6], [134, 6]], feet: [[208, 104], [210, 106]], toe: [-10, -10] },
  ],
}

const russian: Pattern = {
  props: [floor],
  period: 2.2,
  poses: [
    { pelvis: [120, 166], torso: -128, hands: [[132, 128], [134, 128]], feet: [[170, 150], [172, 150]], knee: [-1, -1] },
    { pelvis: [120, 166], torso: -122, hands: [[104, 162], [108, 162]], feet: [[170, 150], [172, 150]], knee: [-1, -1] },
  ],
}

const abWheel: Pattern = {
  props: [floor, { t: 'wheel' }],
  period: 3,
  poses: [
    kneel([104, 136], -42, { feet: [[66, 174], [68, 174]], hands: [[148, 168], [150, 168]] }),
    kneel([124, 156], -8, { feet: [[66, 174], [68, 174]], hands: [[226, 168], [228, 168]] }),
  ],
}

const hollow: Pattern = {
  supine: true,
  hold: true,
  props: [floor],
  poses: [
    { pelvis: [130, 168], torso: -12, head: -10, hands: [[232, 146], [234, 146]], feet: [[56, 148], [58, 148]], toe: [180, 180], knee: [1, 1] },
    { pelvis: [130, 168], torso: -14, head: -10, hands: [[232, 143], [234, 143]], feet: [[56, 145], [58, 145]], toe: [180, 180], knee: [1, 1] },
  ],
}

const lsit: Pattern = {
  hold: true,
  props: [floor, { t: 'box', x: 122, y: 150, w: 18, h: 26, r: 3 }],
  poses: [
    { pelvis: [126, 142], torso: -86, hands: [[131, 150], [133, 150]], feet: [[204, 136], [206, 136]], toe: [-20, -20] },
    { pelvis: [126, 140], torso: -86, hands: [[131, 150], [133, 150]], feet: [[204, 132], [206, 132]], toe: [-20, -20] },
  ],
}

const bench = { t: 'box' as const, x: 58, y: 128, w: 150, h: 10, r: 4 }
const benchPress: Pattern = {
  supine: true,
  props: [floor, bench, { t: 'line', x1: 80, y1: 138, x2: 80, y2: F, w: 5 }, { t: 'line', x1: 188, y1: 138, x2: 188, y2: F, w: 5 }, { t: 'barbell' }],
  poses: [
    { pelvis: [100, 122], torso: 0, hands: [[154, 66], [158, 66]], feet: [[62, 174], [66, 174]], elbow: [-1, -1], knee: [1, 1], toe: [0, 0] },
    { pelvis: [100, 122], torso: 0, hands: [[150, 112], [154, 112]], feet: [[62, 174], [66, 174]], elbow: [-1, -1], knee: [1, 1], toe: [0, 0] },
  ],
}

const inclineCurl: Pattern = {
  props: [floor, { t: 'line', x1: 104, y1: 132, x2: 62, y2: 70, w: 8 }, { t: 'line', x1: 104, y1: 132, x2: 104, y2: F, w: 5 }, { t: 'dumbbell' }],
  poses: [
    { pelvis: [110, 124], torso: -125, hands: [[80, 140], [82, 140]], feet: [[160, 174], [164, 174]] },
    { pelvis: [110, 124], torso: -125, hands: [[92, 88], [94, 88]], feet: [[160, 174], [164, 174]], elbow: [-1, -1] },
  ],
}

const trx: Pattern = {
  props: [floor, { t: 'cable', x: 236, y: 0 }],
  poses: [
    { pelvis: [100, 112], torso: -55, hands: [[182, 34], [184, 34]], feet: [[66, 174], [70, 174]] },
    { pelvis: [110, 122], torso: -38, hands: [[178, 70], [180, 70]], feet: [[66, 174], [70, 174]], elbow: [1, 1] },
  ],
}

const bentRow: Pattern = {
  props: [floor, { t: 'barbell' }],
  poses: [
    { pelvis: [110, 104], torso: -22, hands: [[160, 150], [162, 150]], feet: [[116, 174], [120, 174]] },
    { pelvis: [110, 104], torso: -22, hands: [[146, 112], [148, 112]], feet: [[116, 174], [120, 174]] },
  ],
}

/* ---------- Mobility ---------- */
const quad = (extra: Partial<Pose>): Pose => ({
  pelvis: [118, 134],
  torso: -17,
  hands: [
    [168, 174],
    [172, 174],
  ],
  feet: [
    [80, 174],
    [82, 174],
  ],
  toe: [180, 180],
  ...extra,
})
const catCow: Pattern = { props: [floor], period: 3.6, poses: [quad({ arch: 10, head: 45 }), quad({ arch: -8, head: -30 })] }
const quadRot: Pattern = {
  props: [floor],
  period: 3.4,
  poses: [quad({ hands: [[146, 158], [172, 174]], head: 30 }), quad({ hands: [[172, 64], [172, 174]], head: -50 })],
}

const worlds: Pattern = {
  props: [floor],
  period: 3.6,
  poses: [
    { pelvis: [126, 142], torso: -38, hands: [[174, 174], [178, 174]], feet: [[184, 174], [62, 170]], toe: [0, 180], head: 20 },
    { pelvis: [126, 142], torso: -48, hands: [[188, 34], [178, 174]], feet: [[184, 174], [62, 170]], toe: [0, 180], head: -40 },
  ],
}

const hip9090: Pattern = {
  props: [floor],
  period: 3.4,
  poses: [
    { pelvis: [120, 170], torso: -84, hands: [[110, 174], [108, 174]], feet: [[176, 174], [96, 160]], knee: [-1, 1], toe: [0, 180] },
    { pelvis: [120, 170], torso: -96, hands: [[132, 174], [134, 174]], feet: [[164, 160], [70, 174]], knee: [-1, 1], toe: [0, 180] },
  ],
}

const couch: Pattern = {
  hold: true,
  props: [floor, { t: 'wall', x: 70 }],
  poses: [
    { pelvis: [116, 134], torso: -86, hands: [[150, 132], [152, 132]], feet: [[176, 174], [76, 136]], toe: [0, -90], knee: [-1, 1] },
    { pelvis: [124, 138], torso: -94, hands: [[152, 134], [154, 134]], feet: [[176, 174], [76, 136]], toe: [0, -90], knee: [-1, 1] },
  ],
}

const kneeWall: Pattern = {
  props: [floor, { t: 'wall', x: 214 }],
  poses: [
    stand(130, { pelvis: [130, 98], feet: [[176, 174], [92, 174]], hands: [[210, 80], [212, 82]] }),
    stand(144, { pelvis: [146, 108], feet: [[176, 174], [92, 174]], hands: [[210, 84], [212, 86]] }),
  ],
}

const deepSquat: Pattern = {
  hold: true,
  props: [floor],
  poses: [
    { pelvis: [118, 150], torso: -72, hands: [[160, 132], [162, 132]], feet: [[132, 174], [136, 174]] },
    { pelvis: [118, 152], torso: -76, hands: [[160, 134], [162, 134]], feet: [[132, 174], [136, 174]] },
  ],
}

const calfStretch: Pattern = {
  hold: true,
  props: [floor, { t: 'wall', x: 214 }],
  poses: [
    { pelvis: [126, 108], torso: -58, hands: [[210, 70], [212, 72]], feet: [[164, 174], [70, 174]] },
    { pelvis: [134, 112], torso: -54, hands: [[210, 72], [212, 74]], feet: [[164, 174], [70, 174]] },
  ],
}

const hamStretch: Pattern = {
  props: [floor, { t: 'box', x: 150, y: 132, w: 56, h: 44, r: 4 }],
  period: 3.6,
  poses: [
    stand(112, { pelvis: [112, 98], feet: [[188, 128], [112, 174]], toe: [-80, 0], hands: [[118, 102], [122, 102]] }),
    { pelvis: [108, 100], torso: -28, hands: [[176, 122], [178, 122]], feet: [[188, 128], [112, 174]], toe: [-80, 0], head: 15 },
  ],
}

const pigeon: Pattern = {
  props: [floor],
  period: 4,
  poses: [
    { pelvis: [122, 150], torso: -80, hands: [[150, 174], [154, 174]], feet: [[132, 174], [40, 172]], knee: [-1, 1], toe: [180, 180] },
    { pelvis: [122, 152], torso: -12, hands: [[214, 174], [218, 174]], feet: [[132, 174], [40, 172]], knee: [-1, 1], toe: [180, 180], head: 20 },
  ],
}

const legSwing: Pattern = {
  props: [floor, { t: 'wall', x: 216 }],
  period: 1.8,
  poses: [
    stand(132, { feet: [[196, 120], [132, 174]], hands: [[212, 80], [212, 84]] }),
    stand(132, { feet: [[72, 144], [132, 174]], hands: [[212, 80], [212, 84]], knee: [1, -1] }),
  ],
}

const dislocates: Pattern = {
  props: [floor],
  period: 3.6,
  poses: [
    stand(124, { hands: [[176, 100], [178, 100]] }),
    stand(124, { hands: [[134, -6], [136, -6]], elbow: [1, 1] }),
    stand(124, { hands: [[72, 98], [74, 98]] }),
  ],
}

const doorChest: Pattern = {
  hold: true,
  props: [floor, { t: 'line', x1: 152, y1: 0, x2: 152, y2: F, w: 6 }],
  poses: [
    stand(120, { hands: [[150, 18], [124, 100]], elbow: [-1, 1] }),
    stand(130, { pelvis: [132, 98], torso: -82, hands: [[150, 18], [136, 102]], elbow: [-1, 1] }),
  ],
}

const deadHang: Pattern = {
  hold: true,
  props: [{ t: 'bar', x1: 96, x2: 170, y: 8 }],
  poses: [
    { pelvis: [130, 118], torso: -90, hands: [[128, 8], [134, 8]], feet: [[128, 190], [134, 190]], toe: [70, 70] },
    { pelvis: [130, 120], torso: -90, hands: [[128, 8], [134, 8]], feet: [[128, 190], [134, 190]], toe: [70, 70] },
  ],
}

export const PATTERNS: Record<string, Pattern> = {
  'Trizepsdrücken (TRX-Band)': trx,
  Liegestütz: pushup,
  'Archer-Liegestütz': pushup,
  'Liegestütz mit erhöhten Füßen': pushupFeet,
  'Rudern am Körper (Inverted Rows)': invertedRow,
  Rückenstrecker: backExt,
  Superman: superman,
  'Step-ups': stepUp,
  Beinstrecker: legExt,
  'Seitstütz mit Beinheben': sidePlank,
  'Einbeinige Kniebeuge an der Box': pistolBox,
  'Einbeinige Glute Bridge': gluteBridge1,
  'Glute Bridge': gluteBridge,
  'Nordic Hamstring Curls': nordic,
  Sprungkniebeugen: jumpSquat,
  'Wadenheben an der Beinpresse': calfRaise,
  'Crunches am Kabelzug': cableCrunch,
  'Beinheben im Unterarmstütz': hangLeg,
  'Beinheben hängend': hangLeg,
  'Russian Twists': russian,
  Plank: plank,
  'Ab Wheel': abWheel,
  Bauchmaschine: machineCrunch,
  'Hollow Body Hold': hollow,
  'L-Sit': lsit,
  'Katze-Kuh': catCow,
  'BWS-Rotation im Vierfüßlerstand': quadRot,
  "World's Greatest Stretch": worlds,
  '90/90 Hüftrotation': hip9090,
  'Hüftbeuger-Dehnung (Couch Stretch)': couch,
  'Sprunggelenk: Knie zur Wand': kneeWall,
  'Tiefe Hocke halten': deepSquat,
  'Wadendehnung an der Wand': calfStretch,
  'Beinbeuger-Dehnung': hamStretch,
  'Taubenhaltung (Pigeon)': pigeon,
  'Beinpendel vorwärts und seitlich': legSwing,
  'Schulterkreisen mit Band (Dislocates)': dislocates,
  'Brustdehnung im Türrahmen': doorChest,
  'Hängen an der Klimmzugstange': deadHang,
  'Tibialis-Heben an der Wand': tibRaise,
  'Enges Bankdrücken (Figur)': benchPress,
  'Schrägbank-Curls (Figur)': inclineCurl,
  'T-Bar (Figur)': bentRow,
}
