// Battery type data for the interactive gallery
const batteryTypes = {
  byApplication: [
    {
      id: 'mobile',
      name: 'Mobile Phone',
      cellType: 'Pouch Cell',
      chemistry: 'LCO',
      description: 'Thin, flat pouch cells designed for compact handheld devices. High cobalt oxide cathode.',
      cobaltPercent: 30,
      capacity: '3,000–5,000 mAh',
      color: '#ff6b6b'
    },
    {
      id: 'laptop',
      name: 'Laptop',
      cellType: 'Cylindrical (18650)',
      chemistry: 'NMC / LCO',
      description: 'Round cylindrical cells arranged in packs. The classic 18650 format used across laptops and electronics.',
      cobaltPercent: 20,
      capacity: '2,500–3,500 mAh / cell',
      color: '#4ecdc4'
    },
    {
      id: 'two-wheeler',
      name: 'Electric Two-Wheeler',
      cellType: 'Cylindrical / Prismatic',
      chemistry: 'NMC',
      description: 'Medium-format cells arranged in modules for commuter scooters and high-speed electric two-wheelers.',
      cobaltPercent: 10,
      capacity: '2–4 kWh pack',
      color: '#45b7d1'
    },
    {
      id: 'four-wheeler',
      name: 'Electric Car',
      cellType: 'Prismatic / Cylindrical',
      chemistry: 'NMC / LFP',
      description: 'Large prismatic or cylindrical cell packs powering modern four-wheeler electric vehicles.',
      cobaltPercent: 2.5,
      capacity: '30–80 kWh pack',
      color: '#96ceb4'
    },
    {
      id: 'bus',
      name: 'Electric Bus',
      cellType: 'Large Format Cells',
      chemistry: 'LFP / LTO',
      description: 'Heavy-duty, high-capacity cells combined into multi-module packs for public transit buses and trucks.',
      cobaltPercent: 1,
      capacity: '200–400 kWh pack',
      color: '#ffeead'
    }
  ],

  byChemistry: [
    {
      id: 'lco',
      abbreviation: 'LCO',
      fullName: 'Lithium Cobalt Oxide',
      formula: 'LiCoO₂',
      cathode: 'Cobalt-based',
      primaryUse: 'Mobile phones, watches, earphones',
      energyDensity: 'High',
      safety: 'Moderate',
      cost: 'High (cobalt-rich)',
      lifespan: '500–1,000 cycles',
      color: '#ff6b6b',
      cobaltContent: '~60% of cathode'
    },
    {
      id: 'nmc',
      abbreviation: 'NMC',
      fullName: 'Nickel Manganese Cobalt Oxide',
      formula: 'LiNiₓMnᵧCoᵤO₂',
      cathode: 'Nickel-Manganese-Cobalt blend',
      primaryUse: 'Electric cars & two-wheelers',
      energyDensity: 'High',
      safety: 'Good',
      cost: 'Moderate',
      lifespan: '1,000–2,000 cycles',
      color: '#4ecdc4',
      cobaltContent: '~10–20% of cathode'
    },
    {
      id: 'lfp',
      abbreviation: 'LFP',
      fullName: 'Lithium Iron Phosphate',
      formula: 'LiFePO₄',
      cathode: 'Iron-phosphate based',
      primaryUse: 'EVs & stationary energy storage',
      energyDensity: 'Moderate',
      safety: 'Excellent',
      cost: 'Low (cobalt-free)',
      lifespan: '2,000–5,000 cycles',
      color: '#45b7d1',
      cobaltContent: '0% (cobalt-free)'
    },
    {
      id: 'lto',
      abbreviation: 'LTO',
      fullName: 'Lithium Titanate Oxide',
      formula: 'Li₄Ti₅O₁₂',
      cathode: 'Titanate-based anode',
      primaryUse: 'Heavy trucks, buses & fast charge',
      energyDensity: 'Lower',
      safety: 'Excellent',
      cost: 'High',
      lifespan: '5,000–20,000 cycles',
      color: '#96ceb4',
      cobaltContent: 'Varies'
    }
  ]
};

export { batteryTypes };
export default batteryTypes;
