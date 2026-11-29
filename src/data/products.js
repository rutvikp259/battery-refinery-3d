// Products data for recovered materials and second-life energy systems
const products = {
  recoveredMaterials: [
    {
      id: 'cobalt-sulfate',
      name: 'Cobalt Sulfate',
      formula: 'CoSO₄·7H₂O',
      color: '#0066ff',
      glowColor: '#0044cc',
      appearance: 'Blue crystalline powder',
      use: 'NMC cathode manufacturing',
      value: 'High',
      description: 'Deep blue crystalline compound recovered from the cobalt extraction line — ready for new EV battery cathodes.',
      funFact: 'Its distinctive blue color appears naturally in solution as cobalt loads into the organic phase.'
    },
    {
      id: 'lithium-carbonate',
      name: 'Lithium Carbonate',
      formula: 'Li₂CO₃',
      color: '#f0f0f0',
      glowColor: '#ffffff',
      appearance: 'White fine powder',
      use: 'All lithium battery cathodes',
      value: 'Very High',
      description: 'Precipitated from the final purified lithium raffinate after all transition metals are separated out.',
      funFact: 'Lithium is the lightest solid metal on Earth and essential to every lithium-ion cell chemistry.'
    },
    {
      id: 'nickel-sulfate',
      name: 'Nickel Sulfate',
      formula: 'NiSO₄·6H₂O',
      color: '#00cc66',
      glowColor: '#00aa44',
      appearance: 'Green crystalline compound',
      use: 'High-energy NMC cathodes',
      value: 'High',
      description: 'Green crystalline salt used in high-nickel cathode recipes that extend electric vehicle driving range.',
      funFact: 'Higher nickel ratios store more energy per kilogram in modern EV battery packs.'
    },
    {
      id: 'manganese-sulfate',
      name: 'Manganese Sulfate',
      formula: 'MnSO₄·H₂O',
      color: '#cc66ff',
      glowColor: '#aa44dd',
      appearance: 'Pink-white powder',
      use: 'NMC and LMO cathodes',
      value: 'Moderate',
      description: 'Separated on the manganese solvent extraction line to provide structural stability for new cathodes.',
      funFact: 'Battery-grade manganese sulfate requires over 99% purity before re-entering cell production.'
    },
    {
      id: 'graphite',
      name: 'Graphite',
      formula: 'C',
      color: '#333333',
      glowColor: '#555555',
      appearance: 'Black fine powder',
      use: 'Battery anode material',
      value: 'Moderate',
      description: 'The very first material recovered during primary filtration after leaching, reused to coat copper anode foils.',
      funFact: 'Graphite’s layered carbon sheets let lithium ions slide in and out cleanly across thousands of cycles.'
    }
  ],

  energyProducts: [
    {
      id: 'solar-ev-charger',
      name: 'Solar EV Charging Station',
      power: '20 kW',
      deployment: 'Campus & Public EV Hubs',
      features: [
        'Integrated solar panel charging',
        'Battery storage from second-life cells',
        'No grid upgrade required',
        'Day: solar charges storage',
        'Night: storage charges EV',
        'IoT monitoring system',
        'Can also power a home when idle'
      ],
      description: 'An off-grid EV charging station: solar panels charge second-life battery storage during the day so vehicles can charge cleanly at night — or power a home.'
    },
    {
      id: 'home-inverter',
      name: 'Home Inverter',
      power: '1 kW',
      deployment: 'In-House Facility & Partners',
      features: [
        'Wall-mounted design',
        'Replaces lead-acid inverters',
        'Powers cameras, Wi-Fi & lights',
        'Uses graded second-life cells',
        'Compact single-unit system',
        'Built for partner & facility backup'
      ],
      description: 'A compact wall-mounted lithium inverter using second-life cells to run facility security cameras, Wi-Fi, and auxiliary loads.'
    },
    {
      id: 'generator',
      name: 'Electrical Generator',
      power: '50–100 KVA',
      deployment: 'Banks, Hospitals & Schools',
      features: [
        'Replaces diesel generators',
        '6-hour continuous backup',
        'Zero fuel cost',
        'Zero emissions',
        'For banks, hospitals & schools',
        'Up to 50–100 KVA capacity',
        'In-house designed electronics'
      ],
      description: 'A clean alternative to polluting diesel generators providing 6 hours of continuous backup power for commercial buildings.'
    },
    {
      id: 'highway-charger',
      name: 'Highway Mobile Charger',
      power: '30 kW',
      deployment: 'Highway Assistance Network',
      features: [
        'Battery-to-battery charging',
        '30 kW fast charging',
        '50–60 km range in 10–15 minutes',
        'Transported on truck to stranded EVs',
        'Eliminates need for towing',
        'Reduces risk of deep 0% discharge',
        'Cost-effective roadside rescue'
      ],
      description: 'A portable fast-charging unit carried on rescue trucks to charge stranded EVs directly on highways without towing.'
    }
  ]
};

export { products };
export default products;
