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

// Rudern am Körper: Brust zur Stange, Ellbogen gehen nach außen und Richtung Boden (nicht nach oben)
const invA = line([50, 170], [178, 156])
const invB = line([50, 170], [168, 112])
const invertedRow: Pattern = {
  supine: true,
  props: [floor, { t: 'bar', x1: 130, x2: 215, y: 102 }, { t: 'line', x1: 206, y1: 102, x2: 206, y2: F, w: 4 }],
  poses: [
    { ...invA, hands: [[160, 102], [164, 102]], feet: [[50, 170], [54, 170]], toe: [-70, -70], elbow: [-1, -1] },
    { ...invB, hands: [[160, 102], [164, 102]], feet: [[50, 170], [54, 170]], toe: [-70, -70], elbow: [-1, -1], head: -6 },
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

/* ---------- Gym-Übungen (statt Videos) ---------- */

const seat = { t: 'box' as const, x: 76, y: 122, w: 58, h: 54, r: 6 }
const backrest = { t: 'box' as const, x: 70, y: 52, w: 12, h: 74, r: 4 }

const withDb = (p: Pattern): Pattern => ({ ...p, props: [...(p.props ?? []), { t: 'dumbbell' }] })
const withBar = (p: Pattern): Pattern => ({ ...p, props: [...(p.props ?? []).filter((x) => x.t !== 'barbell'), { t: 'barbell' }] })
const withSmall = (p: Pattern): Pattern => ({ ...p, props: [...(p.props ?? []).filter((x) => x.t !== 'barbell' && x.t !== 'dumbbell'), { t: 'smallbar' }] })

const benchDb: Pattern = { ...benchPress, props: [floor, bench, { t: 'line', x1: 80, y1: 138, x2: 80, y2: F, w: 5 }, { t: 'line', x1: 188, y1: 138, x2: 188, y2: F, w: 5 }, { t: 'dumbbell' }] }
const benchSmith: Pattern = {
  ...benchPress,
  props: [...(benchPress.props ?? []), { t: 'line', x1: 160, y1: 10, x2: 160, y2: F, w: 3 }],
}

const inclinePress: Pattern = {
  supine: true,
  props: [floor, { t: 'line', x1: 84, y1: 132, x2: 146, y2: 74, w: 9 }, { t: 'line', x1: 104, y1: 132, x2: 104, y2: F, w: 5 }, { t: 'dumbbell' }],
  poses: [
    { pelvis: [100, 128], torso: -42, hands: [[150, 36], [154, 36]], feet: [[64, 174], [68, 174]], elbow: [-1, -1], knee: [1, 1] },
    { pelvis: [100, 128], torso: -42, hands: [[142, 88], [146, 88]], feet: [[64, 174], [68, 174]], elbow: [-1, -1], knee: [1, 1] },
  ],
}

const chestPress: Pattern = {
  props: [floor, seat, backrest, { t: 'grip' }],
  poses: [
    { pelvis: [104, 120], torso: -95, hands: [[124, 76], [128, 76]], feet: [[150, 174], [154, 174]] },
    { pelvis: [104, 120], torso: -95, hands: [[158, 74], [162, 74]], feet: [[150, 174], [154, 174]] },
  ],
}

const fly: Pattern = {
  view: 'front',
  props: [floor, { t: 'grip' }],
  poses: [
    { pelvis: [130, 96], torso: -90, hands: [[66, 54], [194, 54]], feet: [[120, 174], [140, 174]], elbow: [-1, 1] },
    { pelvis: [130, 96], torso: -90, hands: [[124, 66], [136, 66]], feet: [[120, 174], [140, 174]], elbow: [1, -1] },
  ],
}

const dips: Pattern = {
  props: [floor, { t: 'bar', x1: 116, x2: 156, y: 98 }, { t: 'line', x1: 152, y1: 98, x2: 152, y2: F, w: 4 }],
  poses: [
    { pelvis: [130, 92], torso: -88, hands: [[134, 98], [138, 98]], feet: [[116, 150], [120, 150]], toe: [60, 60] },
    { pelvis: [124, 118], torso: -74, head: 8, hands: [[134, 98], [138, 98]], feet: [[108, 172], [112, 172]], toe: [60, 60] },
  ],
}

const pullup: Pattern = {
  props: [{ t: 'bar', x1: 100, x2: 180, y: 10 }],
  poses: [
    { pelvis: [136, 118], torso: -90, hands: [[138, 10], [142, 10]], feet: [[126, 184], [130, 184]], toe: [70, 70] },
    { pelvis: [128, 78], torso: -86, head: -8, hands: [[140, 10], [144, 10]], feet: [[116, 146], [120, 146]], toe: [70, 70] },
  ],
}

const latPulldown: Pattern = {
  props: [floor, { t: 'box', x: 84, y: 126, w: 56, h: 50, r: 6 }, { t: 'box', x: 132, y: 108, w: 18, h: 8, r: 3 }, { t: 'cable', x: 118, y: 0 }, { t: 'smallbar' }],
  poses: [
    { pelvis: [112, 124], torso: -96, hands: [[116, 16], [120, 16]], feet: [[150, 174], [154, 174]] },
    { pelvis: [112, 124], torso: -102, head: -8, hands: [[124, 74], [128, 74]], feet: [[150, 174], [154, 174]] },
  ],
}

const seatedRow: Pattern = {
  props: [floor, { t: 'box', x: 68, y: 150, w: 70, h: 26, r: 4 }, { t: 'box', x: 174, y: 132, w: 10, h: 44, r: 3 }, { t: 'cable', x: 250, y: 140 }, { t: 'grip' }],
  poses: [
    { pelvis: [100, 146], torso: -80, hands: [[156, 112], [160, 112]], feet: [[172, 154], [172, 160]] },
    { pelvis: [100, 146], torso: -94, hands: [[118, 120], [122, 120]], feet: [[172, 154], [172, 160]] },
  ],
}

const machineRow: Pattern = {
  props: [floor, seat, { t: 'box', x: 134, y: 72, w: 10, h: 54, r: 3 }, { t: 'grip' }],
  poses: [
    { pelvis: [104, 120], torso: -85, hands: [[162, 88], [166, 88]], feet: [[150, 174], [154, 174]] },
    { pelvis: [104, 120], torso: -88, hands: [[120, 98], [124, 98]], feet: [[150, 174], [154, 174]] },
  ],
}

const oneArmRow: Pattern = {
  props: [floor, { t: 'box', x: 70, y: 132, w: 120, h: 10, r: 3 }, { t: 'line', x1: 86, y1: 142, x2: 86, y2: F, w: 5 }, { t: 'line', x1: 174, y1: 142, x2: 174, y2: F, w: 5 }, { t: 'dumbbell1' }],
  poses: [
    { pelvis: [114, 106], torso: -8, hands: [[168, 156], [176, 130]], feet: [[110, 174], [80, 128]], toe: [0, 180] },
    { pelvis: [114, 106], torso: -10, hands: [[146, 112], [176, 130]], feet: [[110, 174], [80, 128]], toe: [0, 180] },
  ],
}

const straightArm: Pattern = {
  props: [floor, { t: 'cable', x: 236, y: 0 }, { t: 'smallbar' }],
  poses: [
    { pelvis: [118, 98], torso: -72, hands: [[180, 22], [184, 22]], feet: [[122, 174], [130, 174]] },
    { pelvis: [118, 98], torso: -76, hands: [[146, 108], [150, 108]], feet: [[122, 174], [130, 174]] },
  ],
}

const deadlift: Pattern = {
  props: [floor, { t: 'barbell' }],
  period: 3,
  poses: [
    { pelvis: [104, 132], torso: -36, hands: [[148, 160], [152, 160]], feet: [[136, 174], [140, 174]] },
    { pelvis: [128, 96], torso: -90, hands: [[134, 100], [138, 100]], feet: [[136, 174], [140, 174]] },
  ],
}

const rdl: Pattern = {
  props: [floor, { t: 'barbell' }],
  period: 3,
  poses: [
    { pelvis: [126, 96], torso: -90, hands: [[132, 100], [136, 100]], feet: [[130, 174], [134, 174]] },
    { pelvis: [106, 102], torso: -16, hands: [[156, 140], [160, 140]], feet: [[130, 174], [134, 174]] },
  ],
}

const shoulderPress: Pattern = {
  props: [floor, seat, backrest, { t: 'grip' }],
  poses: [
    { pelvis: [106, 120], torso: -92, hands: [[118, 60], [122, 60]], feet: [[150, 174], [154, 174]] },
    { pelvis: [106, 120], torso: -92, hands: [[112, 12], [116, 12]], feet: [[150, 174], [154, 174]] },
  ],
}

const lateralRaise: Pattern = {
  view: 'front',
  props: [floor, { t: 'dumbbell' }],
  poses: [
    { pelvis: [130, 96], torso: -90, hands: [[110, 100], [150, 100]], feet: [[120, 174], [140, 174]] },
    { pelvis: [130, 96], torso: -90, hands: [[62, 56], [198, 56]], feet: [[120, 174], [140, 174]] },
  ],
}

const reverseFly: Pattern = {
  view: 'front',
  props: [floor, { t: 'grip' }],
  poses: [
    { pelvis: [130, 96], torso: -90, hands: [[122, 60], [138, 60]], feet: [[120, 174], [140, 174]], elbow: [1, -1] },
    { pelvis: [130, 96], torso: -90, hands: [[60, 52], [200, 52]], feet: [[120, 174], [140, 174]], elbow: [1, -1] },
  ],
}

const facePull: Pattern = {
  props: [floor, { t: 'cable', x: 250, y: 46 }, { t: 'grip' }],
  poses: [
    { pelvis: [124, 96], torso: -86, hands: [[184, 48], [188, 48]], feet: [[118, 174], [140, 174]] },
    { pelvis: [122, 96], torso: -92, head: -4, hands: [[140, 34], [144, 34]], feet: [[118, 174], [140, 174]], elbow: [-1, -1] },
  ],
}

const curl: Pattern = {
  props: [floor, { t: 'dumbbell' }],
  poses: [
    { pelvis: [128, 96], torso: -90, hands: [[134, 100], [138, 100]], feet: [[126, 174], [134, 174]] },
    { pelvis: [128, 96], torso: -90, hands: [[140, 52], [144, 52]], feet: [[126, 174], [134, 174]] },
  ],
}
const curlCable: Pattern = { ...curl, props: [floor, { t: 'cable', x: 150, y: 176 }, { t: 'smallbar' }] }

const preacher: Pattern = {
  props: [floor, { t: 'box', x: 76, y: 124, w: 50, h: 52, r: 6 }, { t: 'line', x1: 124, y1: 92, x2: 152, y2: 124, w: 10 }, { t: 'smallbar' }],
  poses: [
    { pelvis: [104, 122], torso: -80, hands: [[162, 126], [164, 126]], feet: [[146, 174], [150, 174]] },
    { pelvis: [104, 122], torso: -80, hands: [[136, 74], [138, 74]], feet: [[146, 174], [150, 174]] },
  ],
}

const pushdown: Pattern = {
  props: [floor, { t: 'cable', x: 176, y: 0 }, { t: 'smallbar' }],
  poses: [
    { pelvis: [126, 96], torso: -86, hands: [[148, 72], [150, 72]], feet: [[122, 174], [132, 174]] },
    { pelvis: [126, 96], torso: -86, hands: [[146, 104], [148, 104]], feet: [[122, 174], [132, 174]] },
  ],
}

const overheadExt: Pattern = {
  props: [floor, { t: 'cable', x: 20, y: 30 }, { t: 'grip' }],
  poses: [
    { pelvis: [118, 98], torso: -68, hands: [[124, 40], [128, 40]], feet: [[106, 174], [160, 174]], elbow: [1, 1] },
    { pelvis: [118, 98], torso: -68, hands: [[186, 8], [190, 8]], feet: [[106, 174], [160, 174]] },
  ],
}

const skullcrusher: Pattern = {
  supine: true,
  props: [floor, bench, { t: 'line', x1: 80, y1: 138, x2: 80, y2: F, w: 5 }, { t: 'line', x1: 188, y1: 138, x2: 188, y2: F, w: 5 }, { t: 'smallbar' }],
  poses: [
    { pelvis: [100, 122], torso: 0, hands: [[152, 66], [156, 66]], feet: [[62, 174], [66, 174]], elbow: [-1, -1], knee: [1, 1] },
    { pelvis: [100, 122], torso: 0, hands: [[170, 104], [174, 104]], feet: [[62, 174], [66, 174]], elbow: [-1, -1], knee: [1, 1] },
  ],
}

const squat: Pattern = {
  props: [floor, { t: 'barbell' }],
  period: 2.8,
  poses: [
    { pelvis: [128, 96], torso: -90, hands: [[122, 46], [126, 46]], feet: [[132, 174], [138, 174]], elbow: [1, 1] },
    { pelvis: [110, 134], torso: -58, hands: [[132, 90], [136, 90]], feet: [[132, 174], [138, 174]], elbow: [1, 1] },
  ],
}

const hackSquat: Pattern = {
  props: [floor, { t: 'line', x1: 77, y1: 6, x2: 106, y2: 172, w: 10 }, { t: 'box', x: 128, y: 166, w: 56, h: 10, r: 3 }],
  period: 2.8,
  poses: [
    { pelvis: [104, 92], torso: -100, hands: [[100, 42], [104, 42]], feet: [[152, 166], [156, 166]] },
    { pelvis: [112, 134], torso: -100, hands: [[108, 84], [112, 84]], feet: [[152, 166], [156, 166]] },
  ],
}

const legPress: Pattern = {
  supine: true,
  props: [floor, { t: 'line', x1: 40, y1: 104, x2: 102, y2: 150, w: 10 }, { t: 'footplate', angle: 45 }],
  period: 2.8,
  poses: [
    { pelvis: [96, 146], torso: -150, hands: [[100, 154], [104, 154]], feet: [[154, 106], [158, 106]], knee: [1, 1], toe: [-45, -45] },
    { pelvis: [96, 146], torso: -150, hands: [[100, 154], [104, 154]], feet: [[190, 72], [194, 72]], knee: [1, 1], toe: [-45, -45] },
  ],
}

const bulgarian: Pattern = {
  props: [floor, { t: 'box', x: 36, y: 132, w: 46, h: 44, r: 5 }, { t: 'dumbbell' }],
  poses: [
    { pelvis: [122, 100], torso: -88, hands: [[124, 104], [128, 104]], feet: [[156, 174], [68, 130]], toe: [0, 180], knee: [-1, 1] },
    { pelvis: [112, 134], torso: -80, hands: [[114, 138], [118, 138]], feet: [[156, 174], [68, 130]], toe: [0, 180], knee: [-1, 1] },
  ],
}

const lunge: Pattern = {
  props: [floor, { t: 'dumbbell' }],
  period: 3,
  poses: [
    { pelvis: [124, 96], torso: -90, hands: [[126, 100], [130, 100]], feet: [[126, 174], [130, 174]] },
    { pelvis: [126, 134], torso: -88, hands: [[128, 138], [132, 138]], feet: [[176, 174], [84, 170]], toe: [0, 30], knee: [-1, 1] },
  ],
}

const legCurlLying: Pattern = {
  props: [floor, { t: 'box', x: 36, y: 122, w: 158, h: 10, r: 3 }, { t: 'line', x1: 60, y1: 132, x2: 60, y2: F, w: 5 }, { t: 'line', x1: 170, y1: 132, x2: 170, y2: F, w: 5 }],
  poses: [
    { pelvis: [110, 112], torso: -2, hands: [[182, 126], [186, 126]], feet: [[34, 114], [36, 114]], toe: [180, 180], knee: [-1, -1] },
    { pelvis: [110, 112], torso: -2, hands: [[182, 126], [186, 126]], feet: [[68, 72], [70, 72]], toe: [-100, -100], knee: [-1, -1] },
  ],
}

const legCurlSeated: Pattern = {
  props: [floor, seat, backrest],
  poses: [
    { pelvis: [104, 120], torso: -96, hands: [[112, 126], [116, 126]], feet: [[180, 114], [184, 114]] },
    { pelvis: [104, 120], torso: -96, hands: [[112, 126], [116, 126]], feet: [[132, 160], [136, 160]] },
  ],
}

const seatedCalf: Pattern = {
  props: [floor, { t: 'box', x: 70, y: 126, w: 50, h: 50, r: 6 }, { t: 'box', x: 134, y: 166, w: 30, h: 10, r: 2 }, { t: 'line', x1: 126, y1: 110, x2: 166, y2: 110, w: 8 }],
  poses: [
    { pelvis: [100, 124], torso: -90, hands: [[128, 112], [132, 112]], feet: [[142, 168], [146, 168]], toe: [-22, -22] },
    { pelvis: [100, 124], torso: -90, hands: [[128, 106], [132, 106]], feet: [[142, 158], [146, 158]], toe: [55, 55] },
  ],
}

const hipThrust: Pattern = {
  supine: true,
  props: [floor, { t: 'box', x: 150, y: 140, w: 74, h: 36, r: 5 }, { t: 'barbell' }],
  poses: [
    { pelvis: [116, 166], torso: -28, hands: [[120, 156], [124, 156]], feet: [[78, 174], [82, 174]], knee: [1, 1], toe: [180, 180] },
    { pelvis: [110, 136], torso: 4, hands: [[114, 128], [118, 128]], feet: [[78, 174], [82, 174]], knee: [1, 1], toe: [180, 180] },
  ],
}

const abductor: Pattern = {
  view: 'front',
  props: [floor, { t: 'box', x: 100, y: 112, w: 60, h: 64, r: 6 }],
  poses: [
    { pelvis: [130, 110], torso: -90, hands: [[112, 120], [148, 120]], feet: [[122, 172], [138, 172]], knee: [-1, 1] },
    { pelvis: [130, 110], torso: -90, hands: [[112, 120], [148, 120]], feet: [[94, 170], [166, 170]], knee: [-1, 1] },
  ],
}
const adductor: Pattern = { ...abductor, poses: [abductor.poses[1], abductor.poses[0]] }

export const GYM_PATTERNS: Record<string, Pattern> = {
  'Bankdrücken (Langhantel)': benchPress,
  'Bankdrücken (Kurzhanteln)': benchDb,
  'Bankdrücken an der Multipresse': benchSmith,
  'Enges Bankdrücken': benchPress,
  'Schrägbankdrücken (Kurzhanteln)': inclinePress,
  'Schrägbankdrücken an der Multipresse': withBar(inclinePress),
  Brustpresse: chestPress,
  Butterfly: fly,
  'Cable Flys': fly,
  Dips: dips,
  Klimmzüge: pullup,
  'Chin-ups (Untergriff)': pullup,
  'Latzug (breit zur Brust)': latPulldown,
  'Latzug (breiter Griff, enge Ausführung)': latPulldown,
  'Latzug (enger Griff)': latPulldown,
  'Rudern (sitzend, Rudergriff)': seatedRow,
  'Rudern an der Maschine': machineRow,
  'T-Bar Rudern (breiter Griff)': bentRow,
  Langhantelrudern: bentRow,
  'Kurzhantelrudern (einarmig)': oneArmRow,
  'Überzüge am Kabel': straightArm,
  Kreuzheben: deadlift,
  'Rumänisches Kreuzheben': rdl,
  Schulterpresse: shoulderPress,
  'Schulterdrücken (Kurzhanteln)': withDb({ ...shoulderPress, props: [floor, seat, backrest] }),
  'Seitheben (Kurzhanteln)': lateralRaise,
  'Seitheben (Maschine)': { ...lateralRaise, props: [floor, { t: 'grip' }] },
  'Seitheben am Kabel': { ...lateralRaise, props: [floor, { t: 'grip' }] },
  'Butterfly reverse': reverseFly,
  'Face Pulls': facePull,
  'Kurzhantel-Curls': curl,
  'Hammer-Curls (sitzend, Kurzhanteln)': curl,
  'SZ-Curls': withSmall(curl),
  'Curls am Kabel': curlCable,
  'Preacher Curls': preacher,
  Bizepsmaschine: { ...preacher, props: [...(preacher.props ?? []).filter((p) => p.t !== 'smallbar'), { t: 'grip' }] },
  'Schrägbank-Curls': inclineCurl,
  'Trizepsdrücken am Kabelzug (gerade Stange)': pushdown,
  'Trizepsdrücken am Kabelzug (Seil)': { ...pushdown, props: [floor, { t: 'cable', x: 176, y: 0 }, { t: 'grip' }] },
  'Trizepsdrücken am Kabelzug (einarmig)': { ...pushdown, props: [floor, { t: 'cable', x: 176, y: 0 }, { t: 'grip' }] },
  'Trizepsdrücken am Kabelzug (Seil, überkopf)': overheadExt,
  'French Press (SZ-Stange)': skullcrusher,
  Kniebeuge: squat,
  'Beinpresse 45°': legPress,
  'Hackenschmidt-Kniebeuge': hackSquat,
  'Bulgarian Split Squat': bulgarian,
  Ausfallschritte: lunge,
  Beinbeuger: legCurlLying,
  'Beinbeuger (sitzend)': legCurlSeated,
  'Wadenheben (stehend)': calfRaise,
  'Wadenheben (sitzend)': seatedCalf,
  'Einbeiniges Wadenheben': calfRaise,
  Abduktorenmaschine: abductor,
  Adduktorenmaschine: adductor,
  'Hip Thrust': hipThrust,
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
  ...GYM_PATTERNS,
}
