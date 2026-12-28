// Application areas and methods, rebuilt from the lab's research map.

import type { Tone } from '../lib/art';

export const researchIntro =
  'We design authentication and key agreement protocols, prove their security with formal tools, and plan how real networks can move to post-quantum cryptography without breaking what already works. Alongside, we study how AI can help defend networks and how AI systems themselves can be attacked.';

// APPLICATION AREAS: the "Where it applies" stage on the home page and the
// list on the Research page.
// - tone: the silk colour of the slide (see src/styles/tokens.css)
// - papers: ids from publications.yaml, shown as links under the sentence
// - art: the illustration's file name in src/assets/art/, without extension
// - network: a short label for the kind of network, shown above the sentence
// - alt: what the illustration shows. Update it when the image changes.
// The sentences are awaiting the supervisor's approval (CONTENT-TODO.md).
export const applicationAreas: {
  id: string;
  name: string;
  tone: Tone;
  network: string;
  sentence: string;
  papers: string[];
  art: string;
  alt: string;
}[] = [
  {
    id: 'drones',
    name: 'Drones and UAVs',
    tone: 'cobalt',
    network: '5G links to the tower and between drones',
    sentence: 'Drones in a swarm have to prove who they are before they share commands.',
    papers: [],
    art: 'area-01-drones',
    alt: 'Woven illustration: a 5G mobile tower in open farmland sends a separate gold beam to each of three drones, and shorter signals pass directly between the drones.',
  },
  {
    id: 'vehicles',
    name: 'Connected vehicles',
    tone: 'rani',
    network: '5G vehicle-to-everything (V2X)',
    sentence: 'Cars and roadside units trade warnings that must be genuine and arrive in time.',
    papers: ['J10'],
    art: 'area-02-vehicles',
    alt: 'Woven illustration: a 5G tower at a road junction sends a beam to each of three cars and a bus, with signals passing between the cars.',
  },
  {
    id: 'industry',
    name: 'Industrial IoT',
    tone: 'zari',
    network: 'Private 5G on the factory floor',
    sentence: "Factory machines run for decades, so their security has to outlast today's cryptography.",
    papers: [],
    art: 'area-03-industry',
    alt: 'Woven illustration: two 5G antenna units on a factory ceiling send blue beams down to robotic arms, a conveyor line and a driverless cart.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    tone: 'leaf',
    network: '5G from ambulance to hospital',
    sentence: 'Medical devices must identify themselves without revealing whose data they carry.',
    papers: ['J13'],
    art: 'area-04-healthcare',
    alt: 'Woven illustration: an ambulance with a patient monitor sends a beam to a 5G tower, which relays it to a hospital; a wristband health sensor also connects to the tower.',
  },
  {
    id: 'cities',
    name: 'Smart cities',
    tone: 'violet',
    network: 'Dense 5G small cells',
    sentence: 'Thousands of small sensors share one network, and any one of them could be the weak point.',
    papers: [],
    art: 'area-05-cities',
    alt: 'Woven illustration: a 5G tower in a dense city sends beams to a tram, traffic lights, cameras and houses, while small antennas on rooftops and street lights cover their own streets.',
  },
  {
    id: 'maritime',
    name: 'Maritime',
    tone: 'peacock',
    network: 'Coastal 5G and satellite links',
    sentence: 'Ships spend weeks on thin satellite links, so security has to work with very little bandwidth.',
    papers: [],
    art: 'area-06-maritime',
    alt: 'Woven illustration: a container ship at sea receives one beam from a coastal 5G tower beside a harbour crane and another from a satellite, and exchanges signals with a buoy and a small boat.',
  },
  {
    id: 'space',
    name: 'Space and satellites',
    tone: 'ink',
    network: '6G with satellites in the network',
    sentence: 'Hardware in orbit is hard to replace, so its cryptography has to be ready before launch.',
    papers: [],
    art: 'area-07-space',
    alt: 'Woven illustration: a satellite above the Earth sends three cone-shaped beams down to a mobile tower, a ship and a smartphone, and exchanges signals with two smaller satellites.',
  },
  {
    id: 'grid',
    name: 'Smart grid',
    tone: 'brick',
    network: '5G monitoring and control',
    sentence: 'A false command to a substation has physical effects, so every message needs a verified sender.',
    papers: [],
    art: 'area-08-grid',
    alt: 'Woven illustration: a 5G tower sends a beam to each part of the power network: a pylon, a substation, a wind turbine, solar panels and a house with a smart meter.',
  },
];

// HOW THE NETWORK WORKS: the slider on the "5G/6G & Network Slicing Security"
// theme page. Timing: `network` in src/data/sliders.ts.
export const networkSlides: { title: string; caption: string; art: string; alt: string }[] = [
  {
    title: 'How 5G connects',
    caption: 'A phone, a car and a sensor reach the mobile tower over the air. From there a cable carries the call to an edge server and on to the core network.',
    art: 'network-5g',
    alt: 'Woven illustration: a smartphone, a car and a small sensor each send a gold beam to a mobile tower, and a cyan cable runs from the tower to an edge server building and then to a core network building with server racks.',
  },
  {
    title: 'How 6G extends it',
    caption: 'Satellites, drones and high-altitude balloons join the network above the ground, and reflecting panels on buildings bend signals around corners.',
    art: 'network-6g',
    alt: 'Woven illustration in three layers: satellites at the top, a drone and a balloon carrying antennas in the middle, and towers, a car, a ship, a phone and a building with a reflecting panel at the bottom, all joined by gold beams.',
  },
  {
    title: 'Network slicing',
    caption: 'One physical network is divided into separate slices, each tuned for its own use: video, industrial control or many small sensors.',
    art: 'network-slicing',
    alt: 'Woven illustration: one mobile tower sends a wide beam that splits into three separate lanes in gold, magenta and cyan, ending at a smartphone playing video, a robotic arm and a cluster of small sensors.',
  },
  {
    title: 'Open RAN',
    caption: 'The radio equipment of a tower is split into separate units, a radio unit, a processing unit and a controller, joined by open interfaces.',
    art: 'network-open-ran',
    alt: 'Woven illustration: a mobile tower with its equipment split into three blocks joined by gold links: a radio unit on the mast, a processing block and a control block. Beams go from the radio unit to two phones and a car.',
  },
];

export const methods = [
  {
    title: 'Formal verification',
    items: ['Scyther', 'AVISPA', 'ProVerif'],
  },
  {
    title: 'Classical cryptography',
    items: ['ECC', 'RSA', 'AES', 'Hash functions'],
  },
  {
    title: 'Post-quantum schemes',
    items: ['ML-KEM', 'ML-DSA', 'Falcon', 'SPHINCS+', 'HQC', 'BIKE', 'McEliece'],
  },
  {
    title: 'Quantum key distribution',
    items: ['BB84'],
  },
];
