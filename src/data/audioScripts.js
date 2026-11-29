// Clean universal narration scripts (zero third-party company/location names)
const audioScripts = [
  {
    id: 'intro',
    sectionId: 'intro',
    filename: '01-intro.mp3',
    duration: 30,
    script: `Welcome to this interactive walkthrough of a modern lithium-ion battery recycling and refining factory. Before any battery enters the big chemical plant, it begins inside the testing and radiation labs — where scientists inspect safety and measure exact metal percentages. Recovering 94 to 95 percent of these metals reduces mining stress and builds a closed-loop battery supply.`
  },
  {
    id: 'battery-types',
    sectionId: 'battery-types',
    filename: '02-battery-types.mp3',
    duration: 45,
    script: `Lithium batteries are not just one kind — there are over 100 varieties. Phones use thin flat pouch cells. Laptops use round cylindrical 18650 cells. Electric scooters and high-speed two-wheelers use compact modules, while electric cars pack large prismatic or cylindrical cells. Electric buses combine giant multi-cell packs. Broadly, they fall into four chemistries: LCO for phones, NMC and LFP for cars, and LTO for heavy buses and trucks.`
  },
  {
    id: 'architecture',
    sectionId: 'battery-architecture',
    filename: '03-architecture.mp3',
    duration: 40,
    script: `Every lithium battery — even inside your earphone or smartwatch — shares the exact same internal architecture. Outside is a protective metal casing. Inside are two foils coated on both sides: aluminium foil coated with lithium, nickel, and cobalt powder, and copper foil coated with graphite. Between them sits a thin plastic separator, soaked in liquid electrolyte. Same structure everywhere, just cut to different sizes.`
  },
  {
    id: 'degradation',
    sectionId: 'degradation',
    filename: '04-degradation.mp3',
    duration: 55,
    script: `Here is how batteries lose capacity. Imagine millions of tiny balls crossing a lake to sit in empty chairs on the other side when you charge. When you use the device, they swim back. Over 8 to 9 months, some balls get stuck and never return. Once 20 percent stop returning, the battery is retired for mobility. And during fast charging, millions of ions rush across in 5 minutes — needing smooth lanes so dendrites do not form. That is also why EVs charge to 80 percent in 30 minutes, while the final 20 percent slows down as late ions search for empty chairs.`
  },
  {
    id: 'recycling',
    sectionId: 'recycling-process',
    filename: '05-recycling.mp3',
    duration: 35,
    script: `Even when a battery dies, all the valuable metals inside are still completely intact. At a 5,000 ton per year scale, batteries are first shredded and crushed in a pre-processing facility to remove casings and metal foils. The dark coal-like powder left behind is called black mass — rich in lithium, nickel, cobalt, manganese, and graphite, ready for chemical refining.`
  },
  {
    id: 'extraction',
    sectionId: 'chemical-extraction',
    filename: '06-extraction.mp3',
    duration: 50,
    script: `Inside the hydrometallurgy plant, black mass is mixed into a slurry tank and dissolved in heated reactors. First, large filter presses capture graphite on top as the very first recovered product. Next comes counter-current solvent extraction — mixing two liquids of different density, just like oil and water. One by one, copper and sodium traces, manganese, distinctive blue cobalt, and nickel are pulled into the top layer, leaving pure lithium in the final liquid. Everything is controlled by temperature, pH, molarity, and dosing.`
  },
  {
    id: 'products',
    sectionId: 'material-recovery',
    filename: '07-products.mp3',
    duration: 35,
    script: `After precipitation and final drying, five pure battery-grade materials come out ready for brand-new batteries: blue cobalt sulfate crystals, white lithium carbonate powder, green nickel sulfate, manganese sulfate, and black graphite anode powder. Using electric current across electro-winning plates, solid pure cobalt metal can also be plated directly.`
  },
  {
    id: 'second-life',
    sectionId: 'second-life',
    filename: '08-second-life.mp3',
    duration: 40,
    script: `Not every retired battery needs to be shredded right away. Packs taken out of electric cars often still hold 60 to 80 percent health. Dismantling the packs, testing every single cell, and sorting them into 100, 80, 70, and 60 percent boxes gives them 3 to 5 extra years of life — powering toys, street lights, stationary storage, and IoT-tracked campus EV charging stations.`
  },
  {
    id: 'energy-products',
    sectionId: 'energy-products',
    filename: '09-energy-products.mp3',
    duration: 45,
    script: `Using graded second-life cells and custom in-house electronics, complete energy systems can be built: a 20 kilowatt solar-battery EV station that stores daylight power to charge cars at night or run a home; a 1 kilowatt wall inverter powering factory cameras and Wi-Fi; a 50 to 100 KVA clean backup generator replacing diesel generators for 6 hours in hospitals and schools; and a 30 kilowatt highway rescue charger on a truck giving stranded EVs 50 to 60 kilometers of range in 10 to 15 minutes.`
  },
  {
    id: 'journey',
    sectionId: 'pilot-plant',
    filename: '10-journey.mp3',
    duration: 35,
    script: `Building a refinery like this happens in three careful stages: two years of laboratory research at gram scale, one full year running a 50 kilogram per day pilot plant built in-house with magnetic pumps and fiberglass tanks, and then scaling into a 5,000 ton per year commercial plant.`
  },
  {
    id: 'automation',
    sectionId: 'automation',
    filename: '11-automation.mp3',
    duration: 38,
    script: `Because daily black mass varies between phone batteries and EV packs, the plant runs on chemistry-agnostic automation. Lab test data is fetched automatically by the control panel, which generates the batch recipe — setting temperature, water, and acid dosing across six-kiloliter boiler reactors and lower-level recovery tanks. Even the acid-proof fiberglass tanks, mixer-settlers, and blue pipes are molded on site.`
  },
  {
    id: 'future',
    sectionId: 'future',
    filename: '12-future.mp3',
    duration: 30,
    script: `From gram-scale lab benches to a commercial refinery in four years — fabricating core fiberglass molds and process reactors locally means capacity can scale from 5,000 tons toward 1,00,000 metric tons per year, recovering lithium, cobalt, nickel, manganese, and graphite cleanly for decades to come.`
  }
];

export { audioScripts };
export default audioScripts;
