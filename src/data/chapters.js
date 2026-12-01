/*!
 * SPDX-License-Identifier: Apache-2.0
 * Author: Rutvik Patel (https://github.com/rutvikp259/battery-refinery-3d)
 */
// Universal educational chapter data for the battery recycling & refining process
const chapters = [
  {
    id: 'intro',
    number: 1,
    title: 'Safety & Testing',
    subtitle: 'Checking Used Batteries Before Recycling',
    description: 'Step into the analytical testing and radiation screening laboratories where incoming battery batches are checked before entering the refining process.',
    timestamp: '0:00',
    audioFile: '/audio/01-intro.mp3',
    keyPoints: [
      'Analytical testing lab measures exact metal ratios',
      'Radiation & fume-hood safety verification',
      'Indigenous process R&D for critical minerals',
      'Closed-loop material recovery mission'
    ]
  },
  {
    id: 'battery-types',
    number: 2,
    title: 'Battery Types',
    subtitle: '100+ Varieties of Lithium Batteries',
    description: 'Lithium batteries come in over 100 form factors across phones, laptops, two-wheelers, electric cars, and buses — broadly grouped into four chemistries.',
    timestamp: '0:38',
    audioFile: '/audio/02-battery-types.mp3',
    keyPoints: [
      'Mobile phone batteries (pouch cells)',
      'Laptop batteries (cylindrical 18650 cells)',
      'Two-wheeler batteries (commuter & high-speed packs)',
      'Four-wheeler EV batteries (prismatic & cylindrical cells)',
      'Electric bus batteries (large format cells)'
    ]
  },
  {
    id: 'battery-architecture',
    number: 3,
    title: 'Inside a Battery',
    subtitle: 'The Anatomy of a Lithium Cell',
    description: 'Every lithium battery — from an earphone cell to an electric bus pack — shares the same four core parts: casing, positive cathode, negative anode, and separator.',
    timestamp: '2:54',
    audioFile: '/audio/03-architecture.mp3',
    keyPoints: [
      'Casing — outer protective shell',
      'Cathode — aluminium foil coated on both sides',
      'Anode — copper foil coated with graphite',
      'Separator — thin plastic membrane between foils',
      'Electrolyte — liquid that enables ion movement'
    ]
  },
  {
    id: 'degradation',
    number: 4,
    title: 'Why Batteries Die',
    subtitle: 'The Ball & Lake Analogy',
    description: 'Imagine millions of tiny balls crossing a lake during every charge and discharge. Gradually some stay stuck — when 20% fail to return, mobility life ends.',
    timestamp: '4:43',
    audioFile: '/audio/04-degradation.mp3',
    analogies: [
      {
        concept: 'Charging',
        analogy: 'Millions of balls crossing a lake from one side to sit in empty chairs',
        technical: 'Li+ ions travel from cathode to anode through electrolyte'
      },
      {
        concept: 'Degradation',
        analogy: 'Over 8–9 months, some balls sit down and never return',
        technical: 'Side reactions at the SEI layer trap lithium ions'
      },
      {
        concept: 'Fast Charging',
        analogy: 'Everyone rushing across in 5 minutes needs smooth tracks',
        technical: 'High current density can cause dendrite crystal spikes'
      }
    ]
  },
  {
    id: 'recycling-process',
    number: 5,
    title: 'The Recycling Process',
    subtitle: 'From Dead Battery to Black Mass',
    description: 'At 5,000 tons per year capacity, mechanical shredding and crushing separate foils and casings to concentrate active powders into Black Mass.',
    timestamp: '8:35',
    audioFile: '/audio/05-recycling.mp3',
    stats: [
      { label: 'Annual Capacity', value: 5000, unit: 'tons/year' },
      { label: 'Extraction Rate', value: 95, unit: '%' },
      { label: 'Metals Recovered', value: 5, unit: 'types' },
      { label: 'Purity Level', value: 99, unit: '%+' }
    ]
  },
  {
    id: 'chemical-extraction',
    number: 6,
    title: 'Chemical Separation',
    subtitle: 'Hydrometallurgy — Separating Metals by Density',
    description: 'Black mass is dissolved into liquid, graphite is filtered out first, and counter-current solvent extraction separates each metal one by one using density.',
    timestamp: '10:32',
    audioFile: '/audio/06-extraction.mp3'
  },
  {
    id: 'material-recovery',
    number: 7,
    title: 'What We Recover',
    subtitle: '5 Battery-Grade Materials',
    description: 'Precipitation, filtration, and electro-winning turn separated streams into pure Cobalt Sulfate, Lithium Carbonate, Nickel Sulfate, Manganese Sulfate, and Graphite.',
    timestamp: '12:39',
    audioFile: '/audio/07-products.mp3'
  },
  {
    id: 'second-life',
    number: 8,
    title: 'Second Life',
    subtitle: 'From Cars to Street Lights & Storage',
    description: 'Retired EV cells with 60–80% health are individually tested, sorted into capacity bins, and reused for 3 to 5 additional years in stationary systems.',
    timestamp: '14:04',
    audioFile: '/audio/08-second-life.mp3'
  },
  {
    id: 'energy-products',
    number: 9,
    title: 'Energy Products',
    subtitle: 'Clean Energy Solutions',
    description: 'Graded second-life cells and custom power electronics build 20 kW solar EV stations, 1 kW inverters, 50–100 KVA generators, and 30 kW highway rescue chargers.',
    timestamp: '16:06',
    audioFile: '/audio/09-energy-products.mp3'
  },
  {
    id: 'pilot-plant',
    number: 10,
    title: 'The Journey',
    subtitle: 'From Lab Bench to Refinery',
    description: 'Process engineering scaled across three stages: 2 years of gram-scale R&D, 1 year running a 50 kg/day in-house pilot, and full 5,000 ton/year production.',
    timestamp: '19:51',
    audioFile: '/audio/10-journey.mp3',
    timeline: [
      { year: 'Year 1–2', event: 'Laboratory R&D', description: 'Gram-scale chemical extraction experiments', stage: 'research' },
      { year: 'Year 2', event: 'Chemistry Validated', description: 'Solvent extraction & precipitation recipes proven', stage: 'research' },
      { year: 'Year 3', event: 'Pilot Plant Built', description: '50 kg/day capacity using in-house fiberglass units', stage: 'pilot' },
      { year: 'Year 3–4', event: 'Pilot Validation', description: 'Scalability and continuous flow verified at kg scale', stage: 'pilot' },
      { year: 'Year 4', event: 'Commercial Refinery', description: '5,000 tons/year automated plant operational', stage: 'commercial' },
      { year: 'Next', event: 'Mega-Scale Expansion', description: 'Replicating molds toward 1,00,000 metric tons capacity', stage: 'future' }
    ]
  },
  {
    id: 'automation',
    number: 11,
    title: 'Smart Automation',
    subtitle: 'Automatic Recipes for Any Battery',
    description: 'The plant panel reads daily black mass lab assays, auto-generates processing recipes (SOPs), and controls 6 kL boiler reactors across NMC, LFP, and LCO cells.',
    timestamp: '24:29',
    audioFile: '/audio/11-automation.mp3'
  },
  {
    id: 'future',
    number: 12,
    title: 'The Future',
    subtitle: 'Scaling Closed-Loop Refining',
    description: 'By fabricating acid-proof FRP/FRV reactors and molds in-house, capacity can scale toward 1,00,000 metric tons with minimal external equipment reliance.',
    timestamp: '30:44',
    audioFile: '/audio/12-future.mp3'
  }
];

export { chapters };
export default chapters;
