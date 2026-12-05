/* Erzeugt aus der Free Exercise DB (Muskeln, Bild-Ordner) plus eigenen Texten.
 * Bilder und Muskelangaben: Free Exercise DB, gemeinfrei (Unlicense), github.com/yuhonas/free-exercise-db
 * Ausführungshinweise: eigene Texte. */

export type Muscle = 'abdominals' | 'abductors' | 'adductors' | 'biceps' | 'calves' | 'chest' | 'forearms' | 'glutes' | 'hamstrings' | 'lats' | 'lower back' | 'middle back' | 'neck' | 'quadriceps' | 'shoulders' | 'traps' | 'triceps'

export interface ExerciseInfo {
  /** Ordnername in der Free Exercise DB */
  img?: string
  frames?: number
  primary: Muscle[]
  secondary: Muscle[]
  cues: string[]
}

export const EXERCISE_INFO: Record<string, ExerciseInfo> = {
  "Bankdrücken (Langhantel)": {
    "img": "Barbell_Bench_Press_-_Medium_Grip",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Schulterblätter zusammen und nach unten ziehen, leichtes Hohlkreuz.",
      "Stange kontrolliert zur unteren Brust senken.",
      "Ellbogen etwa 45° vom Körper, nicht ganz seitlich."
    ]
  },
  "Bankdrücken (Kurzhanteln)": {
    "img": "Dumbbell_Bench_Press",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Hanteln seitlich der Brust tief absenken, Dehnung spüren.",
      "Nach oben drücken, Hanteln oben nicht aneinanderschlagen.",
      "Schulterblätter bleiben auf der Bank fixiert."
    ]
  },
  "Bankdrücken an der Multipresse": {
    "img": "Smith_Machine_Bench_Press",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Bank so stellen, dass die Stange über der unteren Brust landet.",
      "Schulterblätter zusammen, Füße fest am Boden.",
      "Langsam ablassen, kurz an der Brust, kräftig hochdrücken."
    ]
  },
  "Schrägbankdrücken (Kurzhanteln)": {
    "img": "Incline_Dumbbell_Press",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Bank auf etwa 30° stellen, nicht steiler.",
      "Hanteln zur oberen Brust absenken.",
      "Trifft vor allem die obere Brust."
    ]
  },
  "Schrägbankdrücken an der Multipresse": {
    "img": "Smith_Machine_Incline_Bench_Press",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Bank auf etwa 30°, Stange zur oberen Brust.",
      "Schulterblätter zurück, Ellbogen leicht angelegt.",
      "Kontrolliert ablassen, nicht abfedern."
    ]
  },
  "Brustpresse": {
    "img": "Leverage_Chest_Press",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Sitz so einstellen, dass die Griffe auf Brusthöhe sind.",
      "Schulterblätter an die Lehne, Brust raus.",
      "Hinten tief dehnen, vorne Arme nicht ganz durchstrecken."
    ]
  },
  "Butterfly": {
    "img": "Butterfly",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [],
    "cues": [
      "Ellbogen leicht gebeugt und fixiert.",
      "Arme im Bogen zusammenführen, Brust anspannen.",
      "Langsam zurück bis zu einer guten Dehnung."
    ]
  },
  "Cable Flys": {
    "img": "Flat_Bench_Cable_Flyes",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [],
    "cues": [
      "Leichte Beugung im Ellbogen halten.",
      "Im großen Bogen zusammenführen.",
      "Die Spannung bleibt auch in der Dehnung erhalten."
    ]
  },
  "Dips": {
    "img": "Dips_-_Chest_Version",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Schultern nach unten, nicht zu den Ohren ziehen.",
      "Absenken, bis die Oberarme etwa waagerecht sind.",
      "Leicht nach vorne lehnen = mehr Brust, aufrecht = mehr Trizeps.",
      "Zusatzgewicht: Dip-Gürtel oder Rucksack."
    ]
  },
  "Liegestütz": {
    "img": "Pushups",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Körper bildet eine gerade Linie, Po nicht durchhängen lassen.",
      "Hände etwas breiter als schulterbreit.",
      "Brust fast bis zum Boden, dann kräftig hochdrücken."
    ]
  },
  "Liegestütz mit erhöhten Füßen": {
    "img": "Push-Ups_With_Feet_Elevated",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Füße auf Bank oder Box, Körper gerade halten.",
      "Trifft mehr die obere Brust und Schultern.",
      "Schwerer: Gewichtsweste oder Hantelscheibe auf dem Rücken."
    ]
  },
  "Archer-Liegestütz": {
    "img": "Pushups_Close_and_Wide_Hand_Positions",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "cues": [
      "Hände sehr breit, Gewicht zu einer Seite verlagern.",
      "Der andere Arm bleibt fast gestreckt.",
      "Vorstufe zum einarmigen Liegestütz."
    ]
  },
  "Klimmzüge": {
    "img": "Pullups",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "middle back"
    ],
    "cues": [
      "Aus dem ganzen Hang starten, Schultern zuerst nach unten ziehen.",
      "Brust zur Stange, Ellbogen nach unten führen.",
      "Kontrolliert ablassen, nicht fallen lassen.",
      "Zusatzgewicht: Dip-Gürtel oder Gewichtsweste."
    ]
  },
  "Chin-ups (Untergriff)": {
    "img": "Chin-Up",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "forearms",
      "middle back"
    ],
    "cues": [
      "Untergriff, schulterbreit.",
      "Kinn über die Stange, Ellbogen eng.",
      "Mehr Bizeps als beim normalen Klimmzug."
    ]
  },
  "Rudern am Körper (Inverted Rows)": {
    "img": "Inverted_Row",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "lats"
    ],
    "cues": [
      "Unter einer Stange oder an Ringen, Körper gerade wie beim Liegestütz.",
      "Brust zur Stange ziehen, Schulterblätter zusammen.",
      "Je flacher der Körper, desto schwerer."
    ]
  },
  "Latzug (breit zur Brust)": {
    "img": "Wide-Grip_Lat_Pulldown",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "middle back",
      "shoulders"
    ],
    "cues": [
      "Breiter Griff, leicht nach hinten lehnen.",
      "Stange zur oberen Brust ziehen, Ellbogen nach unten.",
      "Oben ganz strecken, um den Lat zu dehnen."
    ]
  },
  "Latzug (breiter Griff, enge Ausführung)": {
    "img": "Wide-Grip_Lat_Pulldown",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "middle back",
      "shoulders"
    ],
    "cues": [
      "Breiter Griff, Ellbogen nah am Körper nach unten führen.",
      "Schulterblätter zuerst nach unten ziehen.",
      "Kein Schwung aus dem Oberkörper."
    ]
  },
  "Latzug (enger Griff)": {
    "img": "Close-Grip_Front_Lat_Pulldown",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps",
      "middle back",
      "shoulders"
    ],
    "cues": [
      "Enger Griff oder V-Griff.",
      "Zur Brust ziehen, Ellbogen eng am Körper.",
      "Oben ganz lang werden lassen."
    ]
  },
  "Rudern (sitzend, Rudergriff)": {
    "img": "Seated_Cable_Rows",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "biceps",
      "lats",
      "shoulders"
    ],
    "cues": [
      "Rücken gerade, Brust raus.",
      "Griff zum Bauch ziehen, Schulterblätter zusammen.",
      "Vorne die Schultern lang nach vorne lassen."
    ]
  },
  "Rudern an der Maschine": {
    "img": "Seated_Cable_Rows",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "biceps",
      "lats",
      "shoulders"
    ],
    "cues": [
      "Brust ans Polster, Rücken gerade.",
      "Ellbogen nach hinten ziehen, Schulterblätter zusammen.",
      "Langsam zurück in die Dehnung."
    ]
  },
  "T-Bar Rudern (breiter Griff)": {
    "img": "T-Bar_Row_with_Handle",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "biceps",
      "lats"
    ],
    "cues": [
      "Hüfte gebeugt, Rücken gerade wie ein Tisch.",
      "Griff zur unteren Brust ziehen.",
      "Breiter Griff trifft mehr den oberen Rücken."
    ]
  },
  "Langhantelrudern": {
    "img": "Bent_Over_Barbell_Row",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "biceps",
      "lats",
      "shoulders"
    ],
    "cues": [
      "Oberkörper etwa 45° vorgebeugt, Rücken gerade.",
      "Stange zum Bauchnabel ziehen.",
      "Kein Schwung aus der Hüfte."
    ]
  },
  "Kurzhantelrudern (einarmig)": {
    "img": "One-Arm_Dumbbell_Row",
    "frames": 2,
    "primary": [
      "middle back"
    ],
    "secondary": [
      "biceps",
      "lats",
      "shoulders"
    ],
    "cues": [
      "Hand und Knie auf der Bank, Rücken flach.",
      "Hantel Richtung Hüfte ziehen, nicht zur Brust.",
      "Unten ganz lang werden lassen."
    ]
  },
  "Überzüge am Kabel": {
    "img": "Straight-Arm_Pulldown",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [],
    "cues": [
      "Arme fast gestreckt, leicht vorgebeugt.",
      "Stange im Bogen zu den Oberschenkeln führen.",
      "Isoliert den Latissimus."
    ]
  },
  "Kreuzheben": {
    "img": "Barbell_Deadlift",
    "frames": 2,
    "primary": [
      "lower back"
    ],
    "secondary": [
      "calves",
      "forearms",
      "glutes",
      "hamstrings",
      "lats",
      "middle back",
      "quadriceps",
      "traps"
    ],
    "cues": [
      "Stange über der Fußmitte, Schienbeine nah dran.",
      "Rücken gerade, Brust raus, aus den Beinen hochdrücken.",
      "Stange am Körper entlang führen. 1–2 Wdh. Reserve lassen."
    ]
  },
  "Rückenstrecker": {
    "img": "Hyperextensions_Back_Extensions",
    "frames": 2,
    "primary": [
      "lower back"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Hüfte an der Kante des Polsters.",
      "Mit geradem Rücken absenken und wieder hoch.",
      "Oben nicht ins Hohlkreuz überstrecken."
    ]
  },
  "Superman": {
    "img": "Superman",
    "frames": 2,
    "primary": [
      "lower back"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Bauchlage, Arme nach vorne gestreckt.",
      "Arme, Brust und Beine gleichzeitig leicht anheben.",
      "Oben 2 Sekunden halten, Blick zum Boden."
    ]
  },
  "Schulterpresse": {
    "img": "Machine_Shoulder_Military_Press",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "triceps"
    ],
    "cues": [
      "Griffe etwa auf Kinnhöhe starten.",
      "Nach oben drücken, ohne die Arme ganz durchzustrecken.",
      "Rücken fest an der Lehne."
    ]
  },
  "Schulterdrücken (Kurzhanteln)": {
    "img": "Dumbbell_Shoulder_Press",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "triceps"
    ],
    "cues": [
      "Hanteln auf Ohrhöhe, Ellbogen leicht vor dem Körper.",
      "Nach oben drücken, oben nicht zusammenschlagen.",
      "Rumpf fest, kein Hohlkreuz."
    ]
  },
  "Seitheben (Kurzhanteln)": {
    "img": "Side_Lateral_Raise",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [],
    "cues": [
      "Leicht vorgebeugt, Ellbogen minimal gebeugt.",
      "Arme seitlich bis Schulterhöhe heben, Ellbogen führen.",
      "Langsam ablassen, kein Schwung. 10–15 Wdh. sind ideal."
    ]
  },
  "Seitheben (Maschine)": {
    "img": "Cable_Seated_Lateral_Raise",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "middle back",
      "traps"
    ],
    "cues": [
      "Polster an der Außenseite der Oberarme.",
      "Arme bis Schulterhöhe heben.",
      "Kurz halten, langsam zurück."
    ]
  },
  "Seitheben am Kabel": {
    "img": "Cable_Seated_Lateral_Raise",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "middle back",
      "traps"
    ],
    "cues": [
      "Kabel kommt von der anderen Seite unten.",
      "Arm seitlich bis Schulterhöhe führen.",
      "Konstante Spannung über die ganze Bewegung."
    ]
  },
  "Butterfly reverse": {
    "img": "Reverse_Machine_Flyes",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [],
    "cues": [
      "Brust ans Polster, Arme fast gestreckt.",
      "Arme nach hinten führen, bis sie in einer Linie mit dem Körper sind.",
      "Trifft die hintere Schulter."
    ]
  },
  "Face Pulls": {
    "img": "Face_Pull",
    "frames": 2,
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "middle back"
    ],
    "cues": [
      "Seil auf Augenhöhe.",
      "Zum Gesicht ziehen, Hände dabei auseinander.",
      "Ellbogen hoch, oben kurz halten."
    ]
  },
  "Bizepsmaschine": {
    "img": "Machine_Bicep_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Oberarme ganz aufs Polster legen.",
      "Ganz strecken, dann voll beugen.",
      "Langsam ablassen, nicht fallen lassen."
    ]
  },
  "Hammer-Curls (sitzend, Kurzhanteln)": {
    "img": "Hammer_Curls",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Daumen zeigen nach oben (Neutralgriff).",
      "Ellbogen bleiben am Körper.",
      "Trifft Bizeps und Unterarm."
    ]
  },
  "Kurzhantel-Curls": {
    "img": "Dumbbell_Bicep_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [
      "forearms"
    ],
    "cues": [
      "Ellbogen am Körper fixieren.",
      "Beim Hochgehen die Handfläche nach oben drehen.",
      "Kein Schwung aus dem Rücken."
    ]
  },
  "Schrägbank-Curls": {
    "img": "Incline_Dumbbell_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Auf der Schrägbank zurücklehnen, Arme hängen lassen.",
      "Starke Dehnung unten, das macht die Übung effektiv.",
      "Ellbogen bleiben hinter dem Körper."
    ]
  },
  "SZ-Curls": {
    "img": "EZ-Bar_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Schulterbreiter Griff an der SZ-Stange.",
      "Ellbogen fest am Körper.",
      "Kontrolliert ablassen."
    ]
  },
  "Curls am Kabel": {
    "img": "Standing_Biceps_Cable_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Kabel von unten, Ellbogen am Körper.",
      "Konstante Spannung über die ganze Bewegung.",
      "Oben kurz anspannen."
    ]
  },
  "Preacher Curls": {
    "img": "Preacher_Curl",
    "frames": 2,
    "primary": [
      "biceps"
    ],
    "secondary": [],
    "cues": [
      "Oberarme flach aufs Polster.",
      "Unten fast strecken, ohne abzulegen.",
      "Langsam, kein Schwung möglich."
    ]
  },
  "Trizepsdrücken am Kabelzug (gerade Stange)": {
    "img": "Triceps_Pushdown",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [],
    "cues": [
      "Ellbogen eng am Körper, sie bewegen sich nicht.",
      "Stange nach unten drücken, bis die Arme gestreckt sind.",
      "Langsam zurück bis etwa Brusthöhe."
    ]
  },
  "Trizepsdrücken am Kabelzug (Seil)": {
    "img": "Triceps_Pushdown_-_Rope_Attachment",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [],
    "cues": [
      "Ellbogen fixiert am Körper.",
      "Unten das Seil auseinanderziehen.",
      "Kontrolliert zurück."
    ]
  },
  "Trizepsdrücken am Kabelzug (Seil, überkopf)": {
    "img": "Cable_Rope_Overhead_Triceps_Extension",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [],
    "cues": [
      "Rücken zum Kabelzug, Seil hinter dem Kopf.",
      "Arme nach vorne oben strecken, Ellbogen bleiben vorne.",
      "Die Dehnung hinter dem Kopf trifft den langen Trizepskopf."
    ]
  },
  "Trizepsdrücken am Kabelzug (einarmig)": {
    "img": "Triceps_Pushdown",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [],
    "cues": [
      "Einarmig, Ellbogen am Körper.",
      "Bis zur vollen Streckung drücken.",
      "Gut, um eine schwächere Seite auszugleichen."
    ]
  },
  "Trizepsdrücken (TRX-Band)": {
    "primary": [
      "triceps"
    ],
    "secondary": [
      "shoulders",
      "abdominals"
    ],
    "cues": [
      "Schräg nach vorne lehnen, Hände am TRX über dem Kopf.",
      "Ellbogen beugen, Kopf zwischen die Hände senken.",
      "Arme strecken. Je steiler, desto leichter."
    ]
  },
  "Enges Bankdrücken": {
    "img": "Close-Grip_Barbell_Bench_Press",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [
      "chest",
      "shoulders"
    ],
    "cues": [
      "Griff etwa schulterbreit.",
      "Ellbogen nah am Körper.",
      "Trifft vor allem den Trizeps."
    ]
  },
  "French Press (SZ-Stange)": {
    "img": "EZ-Bar_Skullcrusher",
    "frames": 2,
    "primary": [
      "triceps"
    ],
    "secondary": [
      "forearms"
    ],
    "cues": [
      "Oberarme senkrecht halten.",
      "Stange Richtung Stirn bzw. hinter den Kopf senken.",
      "Nur aus dem Ellbogen strecken."
    ]
  },
  "Kniebeuge": {
    "img": "Barbell_Squat",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "calves",
      "glutes",
      "hamstrings",
      "lower back"
    ],
    "cues": [
      "Füße schulterbreit, Zehen leicht nach außen.",
      "Hüfte nach hinten unten, Knie folgen den Zehen.",
      "Mindestens bis die Oberschenkel waagerecht sind, Rücken gerade."
    ]
  },
  "Beinpresse 45°": {
    "img": "Leg_Press",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "calves",
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Füße schulterbreit mittig auf der Platte.",
      "Tief ablassen, ohne dass der Po abhebt.",
      "Knie oben nicht ganz durchstrecken."
    ]
  },
  "Hackenschmidt-Kniebeuge": {
    "img": "Hack_Squat",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "calves",
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Rücken fest an der Lehne.",
      "Tief runter, Knie dürfen über die Zehen.",
      "Trifft stark die Oberschenkel vorne."
    ]
  },
  "Bulgarian Split Squat": {
    "img": "Split_Squat_with_Dumbbells",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Hinterer Fuß auf einer Bank.",
      "Gerade nach unten absenken, vorderes Knie stabil.",
      "Leicht vorgebeugt = mehr Po, aufrecht = mehr Oberschenkel."
    ]
  },
  "Ausfallschritte": {
    "img": "Dumbbell_Lunges",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "calves",
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Großer Schritt nach vorne.",
      "Hinteres Knie fast bis zum Boden.",
      "Aus der Ferse vorne zurückdrücken."
    ]
  },
  "Step-ups": {
    "img": "Step-up_with_Knee_Raise",
    "frames": 2,
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings",
      "quadriceps"
    ],
    "cues": [
      "Ganzen Fuß auf die Box.",
      "Aus dem vorderen Bein hochdrücken, nicht abstoßen.",
      "Langsam wieder runter."
    ]
  },
  "Beinstrecker": {
    "img": "Leg_Extensions",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "cues": [
      "Drehpunkt auf Kniehöhe einstellen.",
      "Beine ganz strecken, oben kurz halten.",
      "Langsam ablassen."
    ]
  },
  "Beinbeuger": {
    "img": "Lying_Leg_Curls",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [],
    "cues": [
      "Hüfte bleibt am Polster.",
      "Fersen zum Po ziehen.",
      "Langsam zurück, nicht fallen lassen."
    ]
  },
  "Beinbeuger (sitzend)": {
    "img": "Seated_Leg_Curl",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [],
    "cues": [
      "Oberschenkelpolster fest einstellen.",
      "Fersen nach unten hinten ziehen.",
      "Sitzend wird der Beinbeuger stärker gedehnt."
    ]
  },
  "Rumänisches Kreuzheben": {
    "img": "Romanian_Deadlift",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves",
      "glutes",
      "lower back"
    ],
    "cues": [
      "Knie leicht gebeugt und fix.",
      "Hüfte nach hinten schieben, Stange nah an den Beinen.",
      "Runter bis zur Dehnung hinten am Bein, Rücken bleibt gerade."
    ]
  },
  "Hip Thrust": {
    "img": "Barbell_Hip_Thrust",
    "frames": 2,
    "primary": [
      "glutes"
    ],
    "secondary": [
      "calves",
      "hamstrings"
    ],
    "cues": [
      "Oberer Rücken an der Bank, Stange auf der Hüfte.",
      "Hüfte hochdrücken, bis der Körper gerade ist.",
      "Oben den Po fest anspannen."
    ]
  },
  "Adduktorenmaschine": {
    "img": "Thigh_Adductor",
    "frames": 2,
    "primary": [
      "adductors"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Beine gegen die Polster nach innen drücken.",
      "Langsam zurück in die Dehnung.",
      "Trifft die Innenseite der Oberschenkel."
    ]
  },
  "Abduktorenmaschine": {
    "img": "Thigh_Abductor",
    "frames": 2,
    "primary": [
      "abductors"
    ],
    "secondary": [
      "glutes"
    ],
    "cues": [
      "Beine gegen die Polster nach außen drücken.",
      "Leicht nach vorne lehnen trifft mehr den Po.",
      "Stabilisiert Becken und Knie beim Laufen."
    ]
  },
  "Wadenheben (sitzend)": {
    "img": "Seated_Calf_Raise",
    "frames": 2,
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Polster auf den Knien, Fußballen auf der Kante.",
      "Ganz tief in die Dehnung, dann ganz hoch.",
      "Trifft den Schollenmuskel, wichtig für Läufer."
    ]
  },
  "Wadenheben (stehend)": {
    "img": "Standing_Calf_Raises",
    "frames": 2,
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Fußballen auf der Kante, Knie gestreckt.",
      "Unten 1 Sekunde dehnen, oben 1 Sekunde halten.",
      "Langsam runter (ca. 3 Sekunden)."
    ]
  },
  "Wadenheben an der Beinpresse": {
    "img": "Calf_Press_On_The_Leg_Press_Machine",
    "frames": 2,
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Nur die Fußballen auf der Platte.",
      "Platte mit den Zehen wegdrücken.",
      "Volle Bewegung, langsam zurück."
    ]
  },
  "Einbeiniges Wadenheben": {
    "img": "Calf_Raise_On_A_Dumbbell",
    "frames": 2,
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Auf einem Bein an einer Stufe, festhalten erlaubt.",
      "Ganz tief und ganz hoch.",
      "Gleicht Unterschiede zwischen links und rechts aus."
    ]
  },
  "Seitstütz mit Beinheben": {
    "primary": [
      "abductors"
    ],
    "secondary": [
      "abdominals",
      "glutes"
    ],
    "cues": [
      "Seitstütz auf dem Unterarm, Körper gerade.",
      "Oberes Bein gestreckt anheben und senken.",
      "Kräftigt die seitliche Hüfte."
    ]
  },
  "Einbeinige Kniebeuge an der Box": {
    "img": "Single-Leg_High_Box_Squat",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Auf einem Bein vor einer Box oder Bank.",
      "Kontrolliert hinsetzen, kurz antippen, wieder hoch.",
      "Box Schritt für Schritt niedriger, bis zur ganzen Pistol Squat."
    ]
  },
  "Einbeinige Glute Bridge": {
    "img": "Single_Leg_Glute_Bridge",
    "frames": 2,
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings"
    ],
    "cues": [
      "Rückenlage, ein Fuß aufgestellt, das andere Bein gestreckt.",
      "Hüfte hochdrücken, bis der Körper gerade ist.",
      "Oben 1–2 Sekunden halten."
    ]
  },
  "Nordic Hamstring Curls": {
    "img": "Natural_Glute_Ham_Raise",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves",
      "glutes",
      "lower back"
    ],
    "cues": [
      "Knien, Füße fixiert (Partner oder Sprossenwand).",
      "Mit geradem Körper so langsam wie möglich nach vorne ablassen.",
      "Mit den Händen auffangen und zurückdrücken. Starker Muskelkater möglich."
    ]
  },
  "Sprungkniebeugen": {
    "img": "Freehand_Jump_Squat",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [
      "calves",
      "glutes",
      "hamstrings"
    ],
    "cues": [
      "Halbe Kniebeuge, dann explosiv nach oben springen.",
      "Weich und leise landen.",
      "Trainiert Sprungkraft, gut für die Laufökonomie."
    ]
  },
  "Crunches am Kabelzug": {
    "img": "Cable_Crunch",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "Knien, Seil neben dem Kopf.",
      "Mit dem Bauch einrollen, Ellbogen zu den Knien.",
      "Die Hüfte bleibt still."
    ]
  },
  "Beinheben im Unterarmstütz": {
    "img": "Knee_Hip_Raise_On_Parallel_Bars",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "Unterarme auf den Polstern, Rücken an der Lehne.",
      "Knie zur Brust ziehen, Becken einrollen.",
      "Langsam ablassen, kein Schwung."
    ]
  },
  "Beinheben hängend": {
    "img": "Hanging_Leg_Raise",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "An der Stange hängen, Schultern aktiv.",
      "Knie oder gestreckte Beine hochziehen, Becken einrollen.",
      "Nicht schwingen. Gestreckte Beine sind die schwere Variante."
    ]
  },
  "Russian Twists": {
    "img": "Russian_Twist",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "lower back"
    ],
    "cues": [
      "Oberkörper zurücklehnen, Füße am Boden oder in der Luft.",
      "Oberkörper von Seite zu Seite drehen.",
      "Schwerer mit Hantelscheibe."
    ]
  },
  "Plank": {
    "img": "Plank",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "Unterarme unter den Schultern.",
      "Körper gerade, Po und Bauch fest.",
      "Nicht durchhängen, normal weiteratmen."
    ]
  },
  "Ab Wheel": {
    "img": "Ab_Roller",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "shoulders"
    ],
    "cues": [
      "Aus dem Knien nach vorne rollen.",
      "Rücken bleibt rund, nicht ins Hohlkreuz.",
      "Nur so weit, wie du sauber zurückkommst."
    ]
  },
  "Bauchmaschine": {
    "img": "Ab_Crunch_Machine",
    "frames": 2,
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "Mit dem Bauch einrollen, nicht mit den Armen ziehen.",
      "Unten kurz dehnen.",
      "Langsam und kontrolliert."
    ]
  },
  "Hollow Body Hold": {
    "primary": [
      "abdominals"
    ],
    "secondary": [],
    "cues": [
      "Rückenlage, unterer Rücken fest am Boden.",
      "Schultern und gestreckte Beine leicht anheben.",
      "Halten. Leichter: Knie anwinkeln."
    ]
  },
  "L-Sit": {
    "primary": [
      "abdominals"
    ],
    "secondary": [
      "triceps",
      "quadriceps"
    ],
    "cues": [
      "Am Barren oder an Griffen abstützen, Schultern nach unten.",
      "Gestreckte Beine waagerecht halten.",
      "Leichter: ein Bein oder beide Knie angewinkelt."
    ]
  },
  "Katze-Kuh": {
    "img": "Cat_Stretch",
    "frames": 2,
    "primary": [
      "lower back"
    ],
    "secondary": [
      "middle back",
      "traps"
    ],
    "cues": [
      "Vierfüßlerstand.",
      "Rücken rund machen (Katze), dann ins leichte Hohlkreuz (Kuh).",
      "Langsam, im Atemrhythmus."
    ]
  },
  "BWS-Rotation im Vierfüßlerstand": {
    "primary": [
      "middle back"
    ],
    "secondary": [
      "shoulders"
    ],
    "cues": [
      "Vierfüßlerstand, eine Hand an den Hinterkopf.",
      "Ellbogen zur anderen Hand, dann weit nach oben aufdrehen.",
      "Blick folgt dem Ellbogen. Lockert die Brustwirbelsäule."
    ]
  },
  "World's Greatest Stretch": {
    "img": "Worlds_Greatest_Stretch",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [
      "calves",
      "glutes",
      "quadriceps"
    ],
    "cues": [
      "Großer Ausfallschritt, beide Hände innen neben den vorderen Fuß.",
      "Inneren Arm nach oben aufdrehen.",
      "Zurück und das vordere Bein strecken. Dehnt Hüfte, Beinbeuger und Rücken."
    ]
  },
  "90/90 Hüftrotation": {
    "primary": [
      "glutes"
    ],
    "secondary": [
      "adductors",
      "abductors"
    ],
    "cues": [
      "Sitzen, beide Beine im 90°-Winkel (eines vorne, eines seitlich).",
      "Knie langsam auf die andere Seite drehen.",
      "Oberkörper aufrecht. Verbessert die Hüftbeweglichkeit."
    ]
  },
  "Hüftbeuger-Dehnung (Couch Stretch)": {
    "img": "Intermediate_Hip_Flexor_and_Quad_Stretch",
    "frames": 2,
    "primary": [
      "quadriceps"
    ],
    "secondary": [],
    "cues": [
      "Hinteres Knie auf dem Boden, Fuß an der Wand oder Couch.",
      "Po anspannen, Hüfte nach vorne schieben.",
      "Dehnt Hüftbeuger und Oberschenkel vorne, gut für Läufer."
    ]
  },
  "Sprunggelenk: Knie zur Wand": {
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Fuß ca. 10 cm vor der Wand.",
      "Knie zur Wand schieben, Ferse bleibt am Boden.",
      "Abstand langsam vergrößern."
    ]
  },
  "Tiefe Hocke halten": {
    "primary": [
      "quadriceps",
      "glutes"
    ],
    "secondary": [
      "adductors",
      "calves"
    ],
    "cues": [
      "Füße schulterbreit, tief in die Hocke.",
      "Fersen am Boden, Brust aufrecht.",
      "Mit den Ellbogen die Knie sanft nach außen drücken."
    ]
  },
  "Wadendehnung an der Wand": {
    "img": "Calf_Stretch_Hands_Against_Wall",
    "frames": 2,
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Hände an die Wand, ein Bein nach hinten.",
      "Hintere Ferse am Boden, Knie gestreckt.",
      "Mit gebeugtem Knie dehnst du den Schollenmuskel."
    ]
  },
  "Beinbeuger-Dehnung": {
    "img": "Hamstring_Stretch",
    "frames": 2,
    "primary": [
      "hamstrings"
    ],
    "secondary": [],
    "cues": [
      "Bein gestreckt auf eine Erhöhung oder im Liegen hoch.",
      "Mit geradem Rücken nach vorne beugen.",
      "Ziehen, nicht schmerzen. 30–45 Sekunden."
    ]
  },
  "Taubenhaltung (Pigeon)": {
    "img": "IT_Band_and_Glute_Stretch",
    "frames": 2,
    "primary": [
      "abductors"
    ],
    "secondary": [],
    "cues": [
      "Vorderes Bein angewinkelt vor dem Körper, hinteres Bein gestreckt.",
      "Oberkörper langsam nach vorne sinken lassen.",
      "Dehnt Po und Hüfte."
    ]
  },
  "Beinpendel vorwärts und seitlich": {
    "primary": [
      "hamstrings",
      "adductors"
    ],
    "secondary": [
      "glutes"
    ],
    "cues": [
      "An einer Wand festhalten.",
      "Bein locker vor und zurück, dann seitlich pendeln.",
      "Gutes Aufwärmen vor dem Laufen."
    ]
  },
  "Schulterkreisen mit Band (Dislocates)": {
    "primary": [
      "shoulders"
    ],
    "secondary": [
      "chest"
    ],
    "cues": [
      "Band oder Stock weit greifen.",
      "Mit gestreckten Armen über den Kopf nach hinten und zurück führen.",
      "Griff enger machen, wenn es leicht geht."
    ]
  },
  "Brustdehnung im Türrahmen": {
    "img": "Chest_And_Front_Of_Shoulder_Stretch",
    "frames": 2,
    "primary": [
      "chest"
    ],
    "secondary": [
      "shoulders"
    ],
    "cues": [
      "Unterarm am Türrahmen, Ellbogen auf Schulterhöhe.",
      "Langsam nach vorne lehnen.",
      "Dehnt Brust und vordere Schulter."
    ]
  },
  "Hängen an der Klimmzugstange": {
    "img": "One_Handed_Hang",
    "frames": 2,
    "primary": [
      "lats"
    ],
    "secondary": [
      "biceps"
    ],
    "cues": [
      "Locker an der Stange hängen, Schultern entspannt.",
      "20–45 Sekunden.",
      "Entlastet die Wirbelsäule und dehnt den Latissimus."
    ]
  },
  "Glute Bridge": {
    "img": "Butt_Lift_Bridge",
    "frames": 2,
    "primary": [
      "glutes"
    ],
    "secondary": [
      "hamstrings"
    ],
    "cues": [
      "Rückenlage, Füße aufgestellt.",
      "Hüfte hochdrücken, Po anspannen.",
      "Oben kurz halten."
    ]
  },
  "Tibialis-Heben an der Wand": {
    "primary": [
      "calves"
    ],
    "secondary": [],
    "cues": [
      "Mit dem Rücken an die Wand lehnen, Füße etwas davor.",
      "Zehen hochziehen, Fersen bleiben am Boden.",
      "Kräftigt das Schienbein, hilft gegen Schienbeinschmerzen."
    ]
  }
}
