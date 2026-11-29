// Complete recycling process flow (enriched with real-world safety & pre-treatment stages)
const processSteps = [
  {
    id: 'collection',
    step: 1,
    title: 'Collection & Safe Discharge',
    description: 'End-of-life packs are collected, sorted, and safely discharged to neutralize electrical energy.',
    detail: 'Over 100 types of lithium batteries arrive from phones, laptops, two-wheelers, EVs, and buses. Before any cutting or shredding, packs are safely discharged so residual energy cannot cause sparks or thermal runaway.',
    inputs: ['Used mobile & laptop packs', 'EV & bus battery modules', 'Manufacturing cell scrap'],
    outputs: ['Neutralized, sorted battery inventory'],
  },
  {
    id: 'testing',
    step: 2,
    title: 'State of Health (SOH) Testing',
    description: 'Each battery is tested for remaining capacity — deciding second-life reuse vs. recycling.',
    detail: 'Testing stations measure capacity, voltage, and internal resistance. Packs holding 60–80% health are routed for second-life storage, while packs below threshold move into material recovery.',
    inputs: ['Discharged/sorted packs'],
    outputs: ['60–80% SOH → Second Life', '<60% SOH → Recycling Line'],
  },
  {
    id: 'dismantling',
    step: 3,
    title: 'Module Dismantling',
    description: 'Large EV and bus battery packs are disassembled into individual cells, casings, and wiring.',
    detail: 'Outer structural frames, metal busbars, plastic housings, and electronic BMS boards are cleanly removed so individual cells enter shredding safely.',
    inputs: ['Battery packs'],
    outputs: ['Individual cells', 'Casing & busbar scrap', 'Electronics / BMS'],
  },
  {
    id: 'shredding',
    step: 4,
    title: 'Inert Shredding & Crushing',
    description: 'Cells are shredded in an inert (nitrogen or liquid-immersed) chamber with vapor capture.',
    detail: 'To prevent sparks and capture volatile electrolyte gases, cells are shredded under controlled inert conditions. Crushing separates copper foil, aluminium foil, and plastic separators from the active electrode powders.',
    inputs: ['Discharged cells'],
    outputs: ['Shredded fragments', 'Captured electrolyte vapors', 'Cu / Al foil & plastic scrap'],
  },
  {
    id: 'black-mass',
    step: 5,
    title: 'Black Mass Production (40–50% of Weight)',
    description: 'Mechanical sieving produces Black Mass — a coal-like powder holding the critical metals.',
    detail: 'Accounting for roughly 40–50% of a cell’s weight, Black Mass concentrates Lithium, Nickel, Cobalt, Manganese, and Graphite. At the refinery it is fed into a wet slurry tank to prevent dust before acid leaching.',
    inputs: ['Shredded & sieved active powder'],
    outputs: ['Black mass concentrate', 'Clean Copper & Aluminium scrap'],
    capacity: '5,000 tons/year'
  },
  {
    id: 'leaching',
    step: 6,
    title: 'Leaching',
    description: 'Black mass is dissolved in heated acid reactors to turn solid metals into liquid.',
    detail: 'Black mass enters via slurry tanks into 6 kL boiler-heated reactors where acid and temperature dissolve all target metals into a single leach liquor.',
    inputs: ['Black mass slurry', 'Acid solution'],
    outputs: ['Metal-rich leach liquor', 'Residue'],
  },
  {
    id: 'filtration-1',
    step: 7,
    title: 'Primary Filtration',
    description: 'Graphite is filtered out on top as the very first recovered product.',
    detail: 'Filter presses separate solid organic graphite carbon on top while allowing clear metal-rich liquid (Li, Ni, Co, Mn) to flow forward.',
    inputs: ['Metal-rich leach liquor'],
    outputs: ['Graphite (Product #1)', 'Filtered metal liquor'],
  },
  {
    id: 'solvent-extraction',
    step: 8,
    title: 'Solvent Extraction',
    description: 'Metals are separated one-by-one using oil/water density differences.',
    detail: 'Counter-current mixer-settlers blend selective organic extractants with the aqueous liquor to pull out copper/sodium traces, manganese, cobalt blue, and nickel sequentially.',
    inputs: ['Filtered liquor'],
    outputs: ['Cobalt stream', 'Nickel stream', 'Manganese stream', 'Lithium raffinate'],
  },
  {
    id: 'precipitation',
    step: 9,
    title: 'Precipitation & Electro-Winning',
    description: 'Purified liquids become battery-grade crystals or electro-won metal plates.',
    detail: 'Precipitation turns separated streams into Cobalt Sulfate, Lithium Carbonate, Nickel Sulfate, and Manganese Sulfate — plus electro-winning plates solid cobalt metal.',
    inputs: ['Individual metal solutions'],
    outputs: ['Cobalt Sulfate', 'Lithium Carbonate', 'Nickel Sulfate', 'Manganese Sulfate'],
  },
  {
    id: 'quality-check',
    step: 10,
    title: 'Purity Verification & Reuse',
    description: 'Recovered materials (94–95% recovery, 99%+ purity) return directly to new batteries.',
    detail: 'Compared to virgin mining or high-heat smelting, low-temperature hydrometallurgy preserves lithium and graphite with minimal carbon footprint.',
    inputs: ['Recovered salts & powders'],
    outputs: ['Battery-grade cathode & anode precursors'],
    purity: '99%+'
  }
];

export { processSteps };
export default processSteps;
