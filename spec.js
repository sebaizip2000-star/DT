// The 1DT0 specification for paper 1F (Timbers), reworded. The numbers are Pearson's own: 1.x is core content, 7.x is Timbers.
// Maths has no numbers of its own in the content list, so M.1 to M.6 are ours.
const SPEC=[
 {n:1,key:'world',name:'Technology and the world',full:'How new technology changes industry, people and the planet. Core, Section A.',subs:[
  {id:'industry',sym:'1.1',name:'Industry, business and jobs',pts:[
   ['1.1.1','Effects of new technology on industry: unemployment, workforce skills, demographic movement, science and technology parks'],
   ['1.1.2','Effects on enterprise: privately owned businesses, crowdfunding, government funding for start-ups, not-for-profit organisations'],
   ['1.1.4','Effects on people: workforce, consumers, children, people with disabilities, wages, highly skilled workers, apprenticeships']]},
  {id:'society',sym:'1.1',name:'Culture, society and the environment',pts:[
   ['1.1.3','Effects on sustainability: transport costs, pollution, demand on natural resources, waste'],
   ['1.1.5','Effects on culture: people moving between countries, and separate communities'],
   ['1.1.6','Effects on society: working hours and shifts, Internet of Things, remote working, video conferencing'],
   ['1.1.7','Effects on the environment: pollution, waste disposal, separating materials, transporting goods, packaging']]},
  {id:'production',sym:'1.1',name:'Production and scale',pts:[
   ['1.1.8','Production techniques: standardised design and components, just-in-time, lean, and one-off, batch, mass and continuous production']]},
  {id:'evaluating',sym:'1.2',name:'Evaluating new technology',pts:[
   ['1.2.1','Criteria for judging a technology: budget, timescale, who it is for, materials, manufacturing capability'],
   ['1.2.2','Using them in real situations: natural disasters, medical advances, travel, global warming, communication'],
   ['1.2.3','Ethics: where it was made, who made it, who benefits, fair trade'],
   ['1.2.4','Environment: use of materials, carbon footprint, energy use, life cycle analysis']]},
  {id:'responsible',sym:'1.14',name:'Responsible design',pts:[
   ['1.14.1','Respecting different social, ethnic and economic groups'],
   ['1.14.2','Fair trade, carbon offsetting, and product disassembly and disposal'],
   ['1.14.3','What makes a green design'],
   ['1.14.4','Recycling and reusing materials and products'],
   ['1.14.5','Human capability'],
   ['1.14.6','Cost of materials'],
   ['1.14.7','Manufacturing capability'],
   ['1.14.8','Environmental impact and life cycle analysis']]}]},
 {n:2,key:'systems',name:'Energy and systems',full:'Energy, mechanisms, electronics and programming. Core, Section A.',subs:[
  {id:'energy',sym:'1.3',name:'Energy sources and storage',pts:[
   ['1.3.1','Energy sources: fossil fuels, biofuels, tidal, wind, solar, hydroelectric'],
   ['1.3.2','Ways to power products: batteries and cells, solar cells, mains, wind power'],
   ['1.3.3','Choosing a power source: portability, environmental impact, power output, connections, cost']]},
  {id:'levers',sym:'1.5',name:'Movement, levers and linkages',pts:[
   ['1.5.1','The four types of movement: linear, reciprocating, rotary, oscillating'],
   ['1.5.2','Classes of lever, and calculating mechanical advantage, velocity ratio and efficiency'],
   ['1.5.3','Linkages: bell crank and reverse motion']]},
  {id:'cams',sym:'1.5',name:'Cams, followers and cranks',pts:[
   ['1.5.4','Cams: pear-shaped, eccentric (circular), drop (snail)'],
   ['1.5.5','Followers: roller, knife, flat'],
   ['1.5.7','Cranks and sliders']]},
  {id:'gears',sym:'1.5',name:'Pulleys, belts and gears',pts:[
   ['1.5.6','Pulleys and belts: V-belts, velocity ratio, input and output speeds'],
   ['1.5.8','Gears: simple and compound trains, idler gears, rpm calculations, bevel gears, rack and pinion']]},
  {id:'electronics',sym:'1.6',name:'Electronic systems',pts:[
   ['1.6.1','Sensors: light-dependent resistors and thermistors'],
   ['1.6.2','Control components: switches, transistors, resistors'],
   ['1.6.3','Outputs: buzzers and LEDs']]},
  {id:'programming',sym:'1.7',name:'Programmable components',pts:[
   ['1.7.1','Flowcharts for programs'],
   ['1.7.2','Switching outputs on and off in response to inputs and decisions'],
   ['1.7.3','Responding to analogue inputs'],
   ['1.7.4','Simple routines with delays, loops and counts']]}]},
 {n:3,key:'materials',name:'Materials',full:'The families of material that everyone must know. Core, Section A.',subs:[
  {id:'smart',sym:'1.4',name:'Modern and smart materials',pts:[
   ['1.4.1','Shape-memory alloys, nanomaterials, reactive glass, piezoelectric materials, temperature-responsive polymers, conductive inks']]},
  {id:'composites',sym:'1.4',name:'Composites and technical textiles',pts:[
   ['1.4.2','Composites: concrete, plywood, carbon and glass fibre, reinforced polymers, robotic materials'],
   ['1.4.3','Technical textiles: agro, construction, geo, domestic, environmentally friendly, protective, sports']]},
  {id:'metals',sym:'1.8',name:'Metals',pts:[
   ['1.8.1','Ferrous metals: mild steel, stainless steel, cast iron'],
   ['1.8.2','Non-ferrous metals: aluminium, copper, brass'],
   ['1.8.3','Properties: ductility, malleability, hardness']]},
  {id:'papers',sym:'1.9',name:'Papers and boards',pts:[
   ['1.9.1','Papers: copier, cartridge, tracing'],
   ['1.9.2','Boards: folding boxboard, corrugated, solid white'],
   ['1.9.3','Properties: flexibility, printability, biodegradability']]},
  {id:'polymers',sym:'1.10',name:'Polymers',pts:[
   ['1.10.1','Thermoforming: acrylic, high impact polystyrene, Biopol'],
   ['1.10.2','Thermosetting: polyester resin, urea formaldehyde'],
   ['1.10.3','Properties: insulator of heat, insulator of electricity, toughness']]},
  {id:'textiles',sym:'1.11',name:'Textiles',pts:[
   ['1.11.1','Natural fibres: wool, cotton'],
   ['1.11.2','Synthetic fibres: polyester, acrylic'],
   ['1.11.3','Woven fabrics: calico (plain), denim (twill)'],
   ['1.11.4','Non-woven fabrics: felted wool, bonded fibres'],
   ['1.11.5','Knitted fabrics: weft and warp'],
   ['1.11.6','Properties: elasticity, resilience, durability']]},
  {id:'woods',sym:'1.12',name:'Timbers: the core list',pts:[
   ['1.12.1','Hardwoods: oak, mahogany, beech, balsa'],
   ['1.12.2','Softwoods: pine, cedar'],
   ['1.12.3','Manufactured boards: plywood, MDF'],
   ['1.12.4','Properties: hardness, toughness, durability']]},
  {id:'choosing',sym:'1.13',name:'Choosing the right material',pts:[
   ['1.13.1','Choosing materials, components and processes for a context, and justifying the choice']]}]},
 {n:4,key:'design',name:'Design and communication',full:'Designers, strategies and drawing. Core, Section A.',subs:[
  {id:'analysis',sym:'1.15',name:'Analysing a product',pts:[
   ['1.15.1','Form, function, user requirements, performance, materials, scale and cost, sustainability, aesthetics, marketability, innovation']]},
  {id:'designers',sym:'1.15',name:'Designers and companies',pts:[
   ['1.15.2','Alessi, Apple, Heatherwick Studio, Joe Casely-Hayford, Pixar, Raymond Loewy, Tesla, Zaha Hadid']]},
  {id:'strategies',sym:'1.16',name:'Design strategies',pts:[
   ['1.16.1','Collaboration, user-centred design and systems thinking']]},
  {id:'drawing',sym:'1.17',name:'Drawing and communicating',pts:[
   ['1.17.1','Sketches, models, isometric, oblique, perspective, orthographic, exploded and assembly drawings, system diagrams, CAD'],
   ['1.17.2','Recording and justifying design ideas in writing']]}]},
 {n:5,key:'timber',name:'Timbers: the material',full:'Your specialist material in depth. Section B.',subs:[
  {id:'timbers',sym:'7.2',name:'Every timber you need',pts:[
   ['7.2.1','Hardwoods, adding jelutong, birch and ash'],
   ['7.2.2','Softwoods, adding larch'],
   ['7.2.3','Manufactured boards, adding chipboard'],
   ['7.2.4','Where timbers come from: Alpine, European and Amazonian forests']]},
  {id:'properties',sym:'7.2',name:'Characteristics and properties',pts:[
   ['7.2.5','Physical characteristics: knots, colour, grain structure, density'],
   ['7.2.6','Working properties: hardness, toughness, durability, elasticity, tensile strength, compressive strength']]},
  {id:'footprint',sym:'7.2',name:'Social and ecological footprint',pts:[
   ['7.2.7','Social footprint: trend forecasting, effects of logging on communities, recycling and disposal'],
   ['7.2.8','Ecological footprint: sustainability, deforestation, habitat loss, processing, transport, waste, pollution']]},
  {id:'selecting',sym:'7.3',name:'Choosing timber',pts:[
   ['7.3.1','Aesthetic factors: form, colour, texture'],
   ['7.3.2','Environmental factors: sustainability, genetic engineering, seasoning, upcycling'],
   ['7.3.3','Availability: stock and specialist materials, and the effect of hurricanes, storms and disease'],
   ['7.3.4','Cost: quality of material, manufacturing processes, treatments'],
   ['7.3.5','Social factors: different groups, trends, popularity'],
   ['7.3.6','Cultural and ethical factors: avoiding offence, suitable markets, consumer society, mass production, built-in obsolescence']]},
  {id:'forces',sym:'7.4',name:'Forces and reinforcement',pts:[
   ['7.4.1','Compression, tension, shear, natural forces in growing timber, pre-stressed beams'],
   ['7.4.2','Reinforcing: frames, assembly methods, lamination, braces and tie bars, embedded composites']]},
  {id:'stock',sym:'7.5',name:'Stock forms and sizes',pts:[
   ['7.5.1','Stock forms: regular sections, mouldings, dowels, sheets'],
   ['7.5.2','Sizes: PAR and PSE, metric and imperial, cross-sectional area, diameter, board sizes']]}]},
 {n:6,key:'making',name:'Timbers: making',full:'Tools, processes, joints and finishes. Section B.',subs:[
  {id:'processes',sym:'7.6',name:'Processes and scales of production',pts:[
   ['7.6.1','Routing, sawing, mortising and bag pressing'],
   ['7.6.2','One-off, batch, mass and continuous production in timber']]},
  {id:'quantity',sym:'7.6',name:'Making in quantity',pts:[
   ['7.6.3','Marking out, jigs, fixtures, templates, patterns, sub-assembly, CAM, quality control, tolerance, efficient cutting']]},
  {id:'shaping',sym:'7.7',name:'Tools and shaping',pts:[
   ['7.7.1','Hand tools, machinery, digital design and manufacture'],
   ['7.7.2','Drilling, cutting, planing, chiselling, turning, abrading, carving, rasps and surforms']]},
  {id:'joints',sym:'7.7',name:'Joints',pts:[
   ['7.7.3','Fabricating: laminating, veneering, screws, nails, adhesives and joints, by wastage and addition']]},
  {id:'fixing',sym:'7.7',name:'Glues, screws and fittings',pts:[
   ['7.7.4','Assembling: knock-down fittings, hinges and ironmongery']]},
  {id:'finishes',sym:'7.8',name:'Finishes and treatments',pts:[
   ['7.8.1','Painting, staining, varnishing, wax, oil, shellac and veneering']]},
  {id:'design-question',sym:'7.1',name:'The design question',pts:[
   ['7.1.1','Using what you know to design or improve a product']]}]},
 {n:7,key:'maths',name:'Maths in DT',full:'15 of the 100 marks are calculations, spread through both sections.',subs:[
  {id:'numbers',sym:'M',name:'Percentages, ratio and cost',pts:[
   ['M.1','Percentages, fractions and ratios of amounts'],
   ['M.2','Converting units, and working out cost'],
   ['M.3','Reading and drawing charts and graphs']]},
  {id:'shapes',sym:'M',name:'Area, volume and cutting lists',pts:[
   ['M.4','Areas of rectangles, triangles and circles, surface area and volume'],
   ['M.5','Fitting parts onto a sheet or length, and percentage waste'],
   ['M.6','Tolerance, density and mass']]}]}
];
