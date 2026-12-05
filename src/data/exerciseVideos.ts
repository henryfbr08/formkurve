/* Übungsvideos von wger.de (https://wger.de), Lizenz CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
 * Unverändert eingebunden. Autor:innen stehen bei jedem Video. exact = false: ähnliche Variante der Übung. */

export interface ExerciseVideo {
  src: string
  author: string
  exact: boolean
  /** Größe in MB */
  mb: number
}

export const EXERCISE_VIDEOS: Record<string, ExerciseVideo> = {
  "Bankdrücken (Langhantel)": {
    "src": "https://wger.de/media/exercise-video/73/636fc5a2-b156-4de7-9c1a-6f9ff8a74ccb.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 0.6
  },
  "Bankdrücken (Kurzhanteln)": {
    "src": "https://wger.de/media/exercise-video/75/9b11376f-ba10-4e74-b43d-fd22a077e960.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 4.3
  },
  "Bankdrücken an der Multipresse": {
    "src": "https://wger.de/media/exercise-video/73/636fc5a2-b156-4de7-9c1a-6f9ff8a74ccb.MP4",
    "author": "Goulart",
    "exact": false,
    "mb": 0.6
  },
  "Enges Bankdrücken": {
    "src": "https://wger.de/media/exercise-video/73/636fc5a2-b156-4de7-9c1a-6f9ff8a74ccb.MP4",
    "author": "Goulart",
    "exact": false,
    "mb": 0.6
  },
  "Schrägbankdrücken (Kurzhanteln)": {
    "src": "https://wger.de/media/exercise-video/537/e8987644-a057-43e4-a404-b9794dfe23ad.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 10.2
  },
  "Schrägbankdrücken an der Multipresse": {
    "src": "https://wger.de/media/exercise-video/538/1add5513-4c51-49d1-affe-e8ccfc6a4526.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 5.9
  },
  "Brustpresse": {
    "src": "https://wger.de/media/exercise-video/1694/f6e35627-9e39-4feb-92be-21e7837afe0c.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 9.4
  },
  "Butterfly": {
    "src": "https://wger.de/media/exercise-video/1922/ca41bcdc-e07b-40d3-a8c5-49cc59713710.MP4",
    "author": "Goulart",
    "exact": false,
    "mb": 3.2
  },
  "Cable Flys": {
    "src": "https://wger.de/media/exercise-video/1270/ba908bfe-ce54-4d14-be88-f5f5827761f0.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 13.5
  },
  "Dips": {
    "src": "https://wger.de/media/exercise-video/194/7bd969ea-a602-420b-ab92-607388f2f91b.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 4.3
  },
  "Klimmzüge": {
    "src": "https://wger.de/media/exercise-video/475/11ab2a25-ca6b-481f-9161-1043c17e2534.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 14.2
  },
  "Chin-ups (Untergriff)": {
    "src": "https://wger.de/media/exercise-video/475/11ab2a25-ca6b-481f-9161-1043c17e2534.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 14.2
  },
  "Latzug (breit zur Brust)": {
    "src": "https://wger.de/media/exercise-video/355/f4e760e3-bc34-4aa1-a1b4-650a07338377.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 15.7
  },
  "Latzug (breiter Griff, enge Ausführung)": {
    "src": "https://wger.de/media/exercise-video/355/f4e760e3-bc34-4aa1-a1b4-650a07338377.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 15.7
  },
  "Latzug (enger Griff)": {
    "src": "https://wger.de/media/exercise-video/355/f4e760e3-bc34-4aa1-a1b4-650a07338377.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 15.7
  },
  "Rudern (sitzend, Rudergriff)": {
    "src": "https://wger.de/media/exercise-video/1117/164a6d0d-dacf-44f3-81f1-8e74a35b0300.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 11.7
  },
  "Rudern an der Maschine": {
    "src": "https://wger.de/media/exercise-video/1725/c0b21805-f0f8-4d42-8e09-595b6232c3e7.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 4.9
  },
  "T-Bar Rudern (breiter Griff)": {
    "src": "https://wger.de/media/exercise-video/448/00aeec11-15ff-4ce0-a880-b0f411632987.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 8
  },
  "Langhantelrudern": {
    "src": "https://wger.de/media/exercise-video/83/087194df-3359-4137-a902-9f8d20a79d1f.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.1
  },
  "Kurzhantelrudern (einarmig)": {
    "src": "https://wger.de/media/exercise-video/81/e77555c7-8165-44c9-904d-2007471d8232.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 16.9
  },
  "Überzüge am Kabel": {
    "src": "https://wger.de/media/exercise-video/1726/5225e2d2-7491-46d6-8fe4-935dadee9342.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 7.5
  },
  "Kreuzheben": {
    "src": "https://wger.de/media/exercise-video/184/264851ae-0fa3-4ff8-9f55-4208c7fe1f2d.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 12.8
  },
  "Rumänisches Kreuzheben": {
    "src": "https://wger.de/media/exercise-video/507/b683ff23-5eb7-4631-bd82-12ca7cd61165.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 8.1
  },
  "Schulterpresse": {
    "src": "https://wger.de/media/exercise-video/543/73d2d156-0e3d-4a2b-8849-a3365863e83a.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 10
  },
  "Schulterdrücken (Kurzhanteln)": {
    "src": "https://wger.de/media/exercise-video/567/f8d771f9-492f-4743-a45d-747a3ef735ae.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 4.1
  },
  "Seitheben (Kurzhanteln)": {
    "src": "https://wger.de/media/exercise-video/348/db747ec0-6f38-4735-a0e4-5e5048a7536c.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 14.3
  },
  "Seitheben (Maschine)": {
    "src": "https://wger.de/media/exercise-video/1744/252137db-e041-426c-8445-dc1278283e1d.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.9
  },
  "Seitheben am Kabel": {
    "src": "https://wger.de/media/exercise-video/349/c4f0a4e3-fac5-427e-952e-32f68f759730.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 8.9
  },
  "Butterfly reverse": {
    "src": "https://wger.de/media/exercise-video/1775/4e40061f-6f69-4ba0-9938-af7081180401.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 6.1
  },
  "Face Pulls": {
    "src": "https://wger.de/media/exercise-video/222/8cce1853-e034-4953-8c41-0ba52b4442e7.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.1
  },
  "Kurzhantel-Curls": {
    "src": "https://wger.de/media/exercise-video/92/4b2bd6aa-6104-48c1-a7db-4a333dc2aff0.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.9
  },
  "Hammer-Curls (sitzend, Kurzhanteln)": {
    "src": "https://wger.de/media/exercise-video/272/90caa959-13da-4620-94cb-d99212158bb8.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.6
  },
  "SZ-Curls": {
    "src": "https://wger.de/media/exercise-video/91/116bd377-03f1-4cbb-b766-0e7b71fedc77.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 7.7
  },
  "Curls am Kabel": {
    "src": "https://wger.de/media/exercise-video/95/8294680f-3e56-4947-af14-9d66645dd8e2.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 3.4
  },
  "Preacher Curls": {
    "src": "https://wger.de/media/exercise-video/465/be212721-5167-4a2f-9a16-70d8a8c5aec7.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 10.9
  },
  "Bizepsmaschine": {
    "src": "https://wger.de/media/exercise-video/465/be212721-5167-4a2f-9a16-70d8a8c5aec7.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 10.9
  },
  "Schrägbank-Curls": {
    "src": "https://wger.de/media/exercise-video/92/4b2bd6aa-6104-48c1-a7db-4a333dc2aff0.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 5.9
  },
  "Trizepsdrücken am Kabelzug (gerade Stange)": {
    "src": "https://wger.de/media/exercise-video/660/be6eded8-0bbb-4590-8240-07fc3f1fee36.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 5.5
  },
  "Trizepsdrücken am Kabelzug (Seil)": {
    "src": "https://wger.de/media/exercise-video/1900/007caf9d-6be0-4e9e-8b72-577a666d23e5.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 2.7
  },
  "Trizepsdrücken am Kabelzug (Seil, überkopf)": {
    "src": "https://wger.de/media/exercise-video/1513/fd300c18-73e5-4441-a863-833e5bde49a2.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 5
  },
  "Trizepsdrücken am Kabelzug (einarmig)": {
    "src": "https://wger.de/media/exercise-video/1969/27402ef5-fc94-4302-a913-f6dc17dec9a5.MP4",
    "author": "Goulart",
    "exact": true,
    "mb": 6.4
  },
  "French Press (SZ-Stange)": {
    "src": "https://wger.de/media/exercise-video/246/0f5dd0d2-6c1e-4482-bdd5-6d4532e2e64d.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 3
  },
  "Kniebeuge": {
    "src": "https://wger.de/media/exercise-video/615/4a49b327-60a9-4e14-838f-42146a0f8c47.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 12.2
  },
  "Beinpresse 45°": {
    "src": "https://wger.de/media/exercise-video/371/ead7ed04-41e9-46f2-86c4-72694229ba72.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 8.2
  },
  "Hackenschmidt-Kniebeuge": {
    "src": "https://wger.de/media/exercise-video/375/042c0c50-5186-439f-acd7-653880231508.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 21.7
  },
  "Bulgarian Split Squat": {
    "src": "https://wger.de/media/exercise-video/1706/b49070e3-e460-4ad5-be17-fbcaa13ba6e9.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 11.8
  },
  "Ausfallschritte": {
    "src": "https://wger.de/media/exercise-video/205/93b5f6bd-bddc-4a47-9a7c-f1be45c52b1c.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 12.4
  },
  "Beinbeuger": {
    "src": "https://wger.de/media/exercise-video/365/61c8c988-2a61-4254-b992-52f68b822eff.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 9.7
  },
  "Beinbeuger (sitzend)": {
    "src": "https://wger.de/media/exercise-video/366/b230ec0b-1c08-4578-9d27-7e7fd5ff6392.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 15.9
  },
  "Wadenheben (stehend)": {
    "src": "https://wger.de/media/exercise-video/622/53776e4d-a2f3-4042-b3c1-b0f2be2d99af.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 6.8
  },
  "Wadenheben (sitzend)": {
    "src": "https://wger.de/media/exercise-video/590/aced4d22-1d08-49a0-90e8-09b2c07b7f00.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 11.1
  },
  "Einbeiniges Wadenheben": {
    "src": "https://wger.de/media/exercise-video/622/53776e4d-a2f3-4042-b3c1-b0f2be2d99af.mp4",
    "author": "Goulart",
    "exact": false,
    "mb": 6.8
  },
  "Abduktorenmaschine": {
    "src": "https://wger.de/media/exercise-video/1748/a98aa4e6-59be-44f0-83a6-f389e7395d8a.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 16.3
  },
  "Adduktorenmaschine": {
    "src": "https://wger.de/media/exercise-video/12/a79a9c84-d84f-4152-a8f1-8c524343f0c3.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 14.6
  },
  "Hip Thrust": {
    "src": "https://wger.de/media/exercise-video/294/c6cf78b8-25b8-4afe-854b-6d29af10fcc9.mp4",
    "author": "Goulart",
    "exact": true,
    "mb": 15.9
  }
}
