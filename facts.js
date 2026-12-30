// The "Learn by heart" pages: short facts that simply have to be memorised, each with a self-test.
// fact() makes one group of pages, such as Units. Inside it, every "# Title" starts a page of its own, so each page holds one list.
//   "# + Title" adds a second list to the page above instead. Use it only when both lists are about the same thing.
// "# Title | heading 1 | heading 2 ..." then one fact per line, with columns split by " | ". The first column is the question and the rest is hidden when testing.
//   "# Title | order" makes a numbered list to learn in order. Its lines are "Name", or "- Name | note" for something that marks a place but is not numbered.
//   "> text" is a sentence under the title.  "= first | last" labels the two ends of an ordered list.
// Saved scores use the group id, the page title and the first column. After renaming a page write "# New title ~ Old title", so cards marked as missed are kept.
const FACTS=[], FPAGES=[];
const fact=(id,name,why,lead,src,o={})=>{
 const x={id,name,why,lead,groups:[],pages:[],...o};
 for(const part of src.trim().split(/^# /m).filter(p=>p.trim())){ const L=part.trim().split('\n').map(l=>l.trim()).filter(Boolean); let [t,...heads]=L[0].split(' | '); const add=t.startsWith('+ '); if(add) t=t.slice(2); const p2=t[0]==='*'; if(p2) t=t.slice(1).trim(); const [title,was]=t.split(' ~ '), lines=L.slice(1).filter(l=>l[0]!=='>'&&l.slice(0,2)!=='= '), ends=(L.find(l=>l.startsWith('= '))||'').slice(2).split(' | ');
  const g={t:title,was:was||title,p2,heads,say:L.filter(l=>l[0]==='>').map(l=>l.slice(2))};
  if(heads[0]==='order'){ g.ends=ends; g.order=lines.map(l=>{ const [n,note]=l.replace(/^- /,'').split(' | '); return {n,note,mark:l.startsWith('- ')}; }); g.heads=['What comes next after this?','Answer']; const o=g.order; g.rows=o.slice(1).map((y,i)=>({two:p2,c:[o[i].n,y.n]})); }
  else g.rows=lines.map(l=>{ const two=l.startsWith('* '), c=(two?l.slice(2):l).split(' | '); if(c.length!==heads.length) throw Error(id+': '+l); return {two:two||p2,c}; });
  x.groups.push(g); if(add) x.pages.at(-1).groups.push(g); else { const y={id:id+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),name:title,set:x,groups:[g],flip:o.flip}; x.pages.push(y); FPAGES.push(y); } }
 FACTS.push(x); };

fact('timber','Timbers','Names and reasons come up in nearly every Section B question.','One list per page. Hide the answers, then test yourself.',`
# Hardwood or softwood | Timber | Type
Oak | Hardwood
Mahogany | Hardwood
Beech | Hardwood
Balsa | Hardwood
Jelutong | Hardwood
Birch | Hardwood
Ash | Hardwood
Pine | Softwood
Cedar | Softwood
Larch | Softwood
> Hardwoods come from deciduous trees and softwoods from coniferous trees.
# What it looks like | Timber | Appearance
Oak | Light brown, open grain
Mahogany | Deep reddish brown
Beech | Pale pinkish brown, close grain
Birch | Creamy white, close grain
Ash | Pale, with a bold open grain
Jelutong | Pale and even, no knots
Pine | Pale yellow, with knots
# Best for | Timber | Use and reason
Oak | Outdoor benches: durable
Beech | Toys: tough, does not splinter
Balsa | Models: very light
Jelutong | Carving: soft, even grain
Birch | Plywood and toys: smooth
Ash | Tool handles: absorbs shock
Cedar | Cladding and sheds: natural oils
Larch | Fences and cladding: resin
Pine | Indoor furniture: grows quickly, so low cost
# Boards | Board | Made from
Plywood | Thin layers with the grain at 90°
MDF | Fine wood fibres and resin
Chipboard | Wood chips and resin
# Good and bad of boards | Board | Good and bad
Plywood | Strong in both directions, but costs more
MDF | Smooth and flat, but swells when wet
Chipboard | Cheapest, but weak with crumbly edges
# Which forest | Forest | Timbers
Alpine | Pine, cedar, larch
European | Oak, beech, ash, birch
Amazonian | Mahogany
`);
fact('words','Property words','A property only scores when you use the right word.','The word on the left, its meaning on the right.',`
# Working properties | Word | Meaning
Hardness | Resists scratches and wear
Toughness | Absorbs a knock without breaking
Durability | Lasts without rotting or wearing out
Elasticity | Bends, then returns to its shape
Tensile strength | Resists being pulled apart
Compressive strength | Resists being squashed
# What wood looks like | Characteristic | What to describe
Knots | Where branches grew
Colour | From creamy white to reddish brown
Grain | Close and smooth, or open and bold
Density | How heavy it is for its size
# Metal, plastic and paper words | Word | Meaning
Ductile | Can be drawn into wire
Malleable | Can be pressed into shape
Electrical insulator | Does not let current through
Heat insulator | Does not let heat through easily
Flexible | Bends without breaking
Biodegradable | Breaks down naturally
Resilient | Springs back after being squashed
# Forces | Force | What it does
Compression | Squashes
Tension | Pulls apart
Shear | Slides in opposite directions
`);
fact('materials','Other materials','Section A can ask about any of these.','Each one with its best reason.',`
# Metals | Metal | Family and key fact
Mild steel | Ferrous: tough and cheap, but rusts
Stainless steel | Ferrous: does not rust, because of chromium
Cast iron | Ferrous: holds heat, but brittle
Aluminium | Non-ferrous: light, does not rust
Copper | Non-ferrous: best conductor
Brass | Non-ferrous: copper and zinc, gold colour
# Polymers | Polymer | Family and key fact
Acrylic | Thermoforming: clear or coloured, scratches
HIPS | Thermoforming: tough, good for toys
Biopol | Thermoforming: biodegradable
Polyester resin | Thermosetting: used with glass fibre
Urea formaldehyde | Thermosetting: plugs and sockets
# Papers and boards | Name | Used for, and why
Copier paper | Printing: smooth
Cartridge paper | Sketching: thicker, absorbent
Tracing paper | Copying drawings: translucent
Folding boxboard | Cereal boxes: folds without splitting
Corrugated board | Delivery boxes: absorbs knocks
Solid white board | Book covers: stiff, best printing
# Fibres | Fibre | Source and key fact
Wool | Sheep: warm, springs back
Cotton | Plant: absorbent, soft
Polyester | Oil: strong, dries quickly
Acrylic | Oil: like wool, but cheaper
# Fabrics | Fabric | How it is made
Calico | Plain weave: over one, under one
Denim | Twill weave: diagonal lines
Felted wool | Heat, moisture and movement
Bonded web | Glue, heat or stitching
Weft knit | Loops run across, can unravel
Warp knit | Loops run up and down, does not unravel
# Smart materials | Material | Trigger and change
Shape-memory alloy | Heat: returns to its set shape
Reactive glass | Light or electricity: darkens
Piezoelectric material | Squeezing: makes a voltage
Temperature-responsive polymer | Temperature: swells, shrinks or gels
Conductive ink | No trigger: carries electricity
Nanomaterials | No trigger: tiny particles change a surface
# Composites | Composite | Made from
Concrete | Cement, sand, stones and water
GRP | Glass fibre and polyester resin
CRP | Carbon fibre and resin
Plywood | Wood veneers and glue
# Technical textiles | Type | Used for
Agro-textile | Crop covers and netting
Geotextile | Holding soil, under roads
Construction textile | Stadium roofs, scaffold nets
Protective textile | Stab vests, firefighter suits
Sports textile | Sweat-wicking tops
Domestic textile | Flame-resistant sofa covers
`);
fact('making','Making','Exact names win the marks here.','Tools, joints, finishes and fittings.',`
# Which tool? | Job | Tool
Straight cut in small wood | Tenon saw
Curved cut by hand | Coping saw
Curved cut by machine | Band saw or scroll saw
Flat, smooth edge | Plane
Slots and corners | Chisel and mallet
Rough curves | Rasp or surform
Round parts | Wood lathe
Grooves and shaped edges | Router
Square slots | Mortiser
# Joints | Joint | Best for
Butt | Quick, simple boxes
Mitre | Picture frames
Housing | Shelves
Dovetail | Drawers
Mortise and tenon | Table and chair legs
Dowel | Flat-pack furniture
Lap | Simple frames
# Finishes | Finish | What it does
Paint | Hides the grain, adds colour
Stain | Changes colour, does not protect
Varnish | Clear, hard, waterproof
Wax | Soft sheen, helps parts slide
Oil | Soaks in, food-safe types
Shellac | High gloss, damaged by water
Veneer | Thin layer of attractive wood
# Fittings | Fitting | Used for
Cam lock | Flat-pack panels
Corner block | Quick, strong corners
Barrel nut and bolt | Bed frames and tables
Butt hinge | Doors and boxes
Concealed hinge | Kitchen cupboards
Piano hinge | Long lids
Tee hinge | Gates and shed doors
# Making many the same | Aid | What it does
Template | Is drawn round
Jig | Holds the work and guides the tool
Fixture | Holds the work still
Pattern | Is used to make a mould
# Cutting with a tenon saw | order
- Hold the wood on a bench hook
- Start with short, backward strokes
- Saw with long, even strokes
- Slow down near the end
= First | Last
# Laminating a curve | order
- Make a former
- Spread PVA on each thin layer
- Bend the layers round the former
- Clamp and leave to dry
- Trim and sand the edges
= First | Last
`);
fact('numbersfacts','Numbers and formulas','Knowing these by heart saves time in every calculation.','Sizes to remember, and the sums that use them.',`
# Sizes | What | Size
Full sheet | 2440 × 1220 mm
Quarter sheet | 1220 × 610 mm
1 inch | 25.4 mm
Copier paper | 80 gsm
# Area and volume | To find | Formula
Triangle area | ½ × base × height
Circle area | π × radius²
Circumference | π × diameter
Volume | Area of the end × length
Density | Mass ÷ volume
# Percentages | To find | Formula
Percentage change | Change ÷ original × 100
Percentage of the whole | Part ÷ whole × 100
Pie chart angle | Part ÷ whole × 360
# Mechanisms | To find | Formula
Mechanical advantage | Load ÷ effort
Velocity ratio of a lever | Effort distance ÷ load distance
Velocity ratio of gears | Driven ÷ driver
Output speed | Input speed ÷ velocity ratio
Efficiency | MA ÷ VR × 100
Slider travel | 2 × crank length
`);
fact('systems','Mechanisms and electronics','Short questions that are quick to answer if you know the names.','Movements, cams, components and flowchart shapes.',`
# Movement | Type | Meaning
Linear | One way in a straight line
Reciprocating | There and back in a straight line
Rotary | Round in a circle
Oscillating | Swinging in a curve
# Levers | Class | Middle, and example
Class 1 | Fulcrum: scissors
Class 2 | Load: wheelbarrow
Class 3 | Effort: tweezers
# Cams and followers | Name | Key fact
Pear cam | Follower stays still, then rises and falls
Eccentric cam | Smooth rise and fall
Drop (snail) cam | Slow rise, sudden drop, turns one way only
Roller follower | Least friction
Knife follower | Accurate, but wears
Flat follower | Carries heavier loads
# Changing movement | Mechanism | What it does
Cam | Rotary to reciprocating
Rack and pinion | Rotary to linear
Bevel gears | Turns rotation through 90°
Bell crank | Turns movement through 90°
Reverse motion linkage | Opposite direction
Idler gear | Input and output turn the same way
# Components | Component | Job
LDR | Senses light
Thermistor | Senses temperature
Transistor | Electronic switch
Resistor | Limits current
LED | Gives light
Buzzer | Makes sound
# Flowchart shapes | Shape | Meaning
Rounded ends | Start or stop
Parallelogram | Input or output
Rectangle | Process or delay
Diamond | Decision
`);
fact('people','Designers','Recognise the design, then say what makes it typical.','The eight names in the specification.',`
# Styles | Name | Known for
Alessi | Playful kitchenware
Apple | Simple, clean technology
Heatherwick Studio | Surprising buildings and objects
Joe Casely-Hayford | Tailoring mixed with street style
Pixar | Computer-animated films
Raymond Loewy | Streamlining and logos
Tesla | Electric cars and batteries
Zaha Hadid | Curved, flowing buildings
# Famous designs | Design | Name
Juicy Salif lemon squeezer | Alessi (Philippe Starck)
iMac and iPhone | Apple
2012 Olympic cauldron | Heatherwick Studio
Toy Story | Pixar
Shell logo | Raymond Loewy
Powerwall | Tesla
London Aquatics Centre | Zaha Hadid
`);
fact('ideas','Production and the planet','Words that turn a vague answer into a precise one.','Meanings to use in longer answers.',`
# Scales of production | Scale | How many
One-off | One
Batch | A set number, then the line changes
Mass | Thousands
Continuous | Never stops
# Production words | Word | Meaning
Just-in-time | Materials arrive just before they are needed
Lean | Removing every kind of waste
Standard component | A part made to an agreed size
Sub-assembly | A part built separately, then added
Tolerance | How far from the exact size is allowed
Quality control | Checking parts while they are made
# The 6 Rs | R | Meaning
Reduce | Use less
Reuse | Use again as it is
Recycle | Turn into something new
Repair | Mend it
Refuse | Do not buy what you do not need
Rethink | Find a better way
# Life cycle stages | order
- Raw materials
- Making
- Transport
- Use
- Disposal
= First | Last
# Green words | Word | Meaning
Life cycle analysis | Measures harm at every stage
Carbon footprint | Total greenhouse gas caused
Carbon offsetting | Paying to remove CO₂, such as planting trees
Fair trade | Paying makers a fair price
FSC | Timber from a well-managed forest
Built-in obsolescence | Designed to fail or date
Upcycling | Turning waste into something better
# Design strategies | Strategy | Meaning
Collaboration | Working with other people
User-centred design | Testing with the user at every stage
Systems thinking | Seeing how the parts work together
Design fixation | Getting stuck on one idea
`);
