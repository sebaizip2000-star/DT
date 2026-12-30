// The Materials catalogue: every material, finish, fixing, joint and tool, with what the exam wants you to know about it.
// "= id | Name | core, timbers or both | swatch" starts an entry (ids are saved when starred, so keep them). Swatches are drawn in catalogue.js.
// Then: "look" what it looks like, "prop" properties (from PROPS), "why" property -> reason, one line each, "use", "size", "from", "warn", "x" extra detail beyond the specification.
const CAT=[], GROUPS=[];
const cat=(id,name,fam,intro,src)=>{ GROUPS.push({id,name,fam,intro});
 for(const part of src.trim().split(/^= /m).filter(x=>x.trim())){ const [h,...L]=part.trim().split('\n').map(x=>x.trim()).filter(Boolean),[k,n,s,sw]=h.split(' | '), e={id:k,name:n,spec:s,sw,g:id,why:[],prop:[]};
  if(!sw||!['core','timbers','both'].includes(s)) throw Error('Catalogue: '+h);
  for(const l of L){ const i=l.indexOf(' '),f=l.slice(0,i),t=l.slice(i+1); if(f==='why'){const p=t.split(' -> ');if(p.length!==2)throw Error('Catalogue why: '+l);e.why.push(p);} else if(f==='prop') e.prop=t.split(', '); else if(['look','use','size','from','warn','x','how'].includes(f)) e[f]=t; else throw Error('Catalogue '+k+': '+l); }
  if(CAT.some(x=>x.id===k)) throw Error('Catalogue id twice: '+k); CAT.push(e); } };
const PROPS={hard:'Hard',tough:'Tough',durable:'Durable outdoors',strong:'Strong',light:'Lightweight',soft:'Soft and easy to cut',flexible:'Flexible',elastic:'Elastic',rigid:'Rigid',brittle:'Brittle',ductile:'Ductile',malleable:'Malleable',conductor:'Conducts heat and electricity',einsulator:'Electrical insulator',hinsulator:'Heat insulator',rustproof:'Resists corrosion',waterproof:'Resists water',smooth:'Smooth surface',absorbent:'Absorbent',transparent:'Transparent or translucent',printable:'Good printability',biodegradable:'Biodegradable',attractive:'Attractive grain or colour',stable:'Does not warp',cheap:'Low cost'};

cat('hard','Hardwoods (deciduous)','Woods','From **deciduous**, broad-leaved trees. They grow **slowly** (often 80 years or more†), so they cost more and usually have a closer grain.',`
= oak | Oak | both | wood #c79c63 #8f6636 ray
look Light brown, with an open, visible grain and pale flecks
prop hard, tough, durable, strong, attractive
why Hard -> resists scratches and dents from feet and furniture
why Durable -> survives rain and frost outdoors for many years
why Attractive grain -> can be left on show with a clear finish
use Flooring, garden gates, doors, quality furniture, beams
size Density about 600 to 900 kg/m^3
from European forests
warn Its **tannic acid** makes steel screws rust and stain the wood. Use **brass or stainless steel** screws.
= mahogany | Mahogany | both | wood #9a4f34 #6a2d1c fine
look Rich reddish brown, with a fine, even grain
prop attractive, durable, soft
why Rich red colour -> looks expensive, so it suits luxury products
why Easy to work -> can be cut and polished to a high finish
use Quality furniture, boats, jewellery boxes, veneers
size Density about 650 kg/m^3
from Amazonian (tropical) forests
warn Logging it has caused deforestation, and trade in it is now controlled. Say this in any **sustainability** answer.
= beech | Beech | both | wood #dcb48c #b98459 fleck
look Pale pinkish brown, with small dark flecks and a close, straight grain
prop hard, tough, smooth, strong
why Tough -> withstands knocks and being dropped
why Close grain -> does not splinter easily, so it is safe for children
why Hard -> does not wear down when it is used often
use Children’s toys, kitchen spoons, workbenches, tool handles, chairs
size Density about 700 to 900 kg/m^3
from European forests
warn It is **not** durable outdoors, and it is **not** a softwood.
= balsa | Balsa | both | wood #ead9b6 #d5bd8d plain
look Very pale cream, with an open grain
prop soft, light, hinsulator
why Low density -> floats, and needs little power to move
why Soft -> easy to cut and shape with a craft knife
use Model aircraft and boats, floats, the core inside lightweight panels
size Density about 110 to 140 kg/m^3
from Tropical South and Central America
warn It is a **hardwood** because of the tree it comes from, even though it is very soft. Never call it strong or durable.
= jelutong | Jelutong | timbers | wood #ecdcb0 #d8c088 plain
look Creamy white to pale yellow, with a straight, even grain
prop soft, light, smooth
why Soft and even -> easy to carve in any direction without splitting
why No knots, fine texture -> gives a smooth mould or model
use Models, carving, moulds for vacuum forming
size Density about 460 kg/m^3
from South-east Asia (Malaysia, Borneo, Sumatra)
warn A soft hardwood, like balsa. Not for outdoor use.
= birch | Birch | timbers | wood #ecd6b0 #d0ae7d fine
look Creamy white, with a fine, even, close grain
prop hard, tough, smooth, attractive
why Close, even grain -> sands smooth and does not splinter easily
why Pale colour -> contrasts with darker woods, and takes stain and paint well
use Plywood, toys, veneers, chopsticks
size Density about 510 to 770 kg/m^3
from European forests
warn Not durable outdoors.
= ash | Ash | timbers | wood #e3cba2 #b08d5b open
look Pale cream, with a bold, open, straight grain
prop tough, elastic, flexible, attractive, strong
why Elastic -> bends and springs back, so it absorbs shock
why Flexible -> can be laminated or steam bent into curves
use Tool handles, sports equipment, ladders, curved chairs
size Density about 710 kg/m^3
from European forests
warn A **disease**, ash dieback, has reduced the supply. Good for availability answers.`);

cat('softw','Softwoods (coniferous)','Woods','From **coniferous** trees, which have needles and cones. They grow **quickly** (about 30 years†), so they are cheaper and easier to replace.',`
= pine | Pine | both | wood #e8c07f #c08a45 knot
look Pale yellow, with clear growth rings and knots
prop soft, cheap, light, attractive
why Grows quickly -> cheaper, and easier to replace, so more sustainable
why Easy to cut -> saves time and does not blunt tools quickly
use Shelves, bedroom furniture, doors, house frames, skirting boards
size Density about 510 kg/m^3 (Scots pine)
from Alpine and northern European forests
warn **Knots** are hard and can fall out or leak resin. Cut round them, or seal them before painting.
= cedar | Cedar | both | wood #b9714a #8a4a2c fine
look Reddish brown, with a straight, fine grain
prop durable, light, soft, attractive
why Natural oils -> resist rot and insects, so it can be used outdoors without treatment
why Lightweight -> easy to lift and fix as cladding
use Outdoor cladding, sheds, fences, greenhouses, roof tiles
size Density about 380 kg/m^3 (western red cedar)
from Alpine forests, in Pearson’s list
x Western red cedar, the kind mostly sold in the UK, grows in North America.
= larch | Larch | timbers | wood #cf935c #9b5f32 knot
look Orange to reddish brown, with clear rings and some knots
prop hard, tough, durable
why Resin in the wood -> resists water and rot, so it suits outdoor use
why Hard for a softwood -> withstands knocks and weather
use Outdoor cladding, fencing, decking, small boats
size Density about 500 to 560 kg/m^3
from Alpine forests
warn Larch is a **conifer that loses its needles** in winter. It is still a **softwood**.`);

cat('board','Manufactured boards','Woods','Made in a factory from layers, fibres or chips of wood, glued under pressure. They come in **large flat sheets**, and they do not warp as solid wood does.',`
= plywood | Plywood | both | ply #e6c896 #b98d55
look Thin layers (veneers) visible at the edge
how An **odd number** of veneers, glued with each grain at **90°** to the next
prop strong, stable, flexible, tough
why Grain at 90° -> strong in both directions and resists splitting
why Thin sheets bend -> can be curved over a former
use Shelves, toys, seats, skateboards, boats (marine plywood)
size Sheets 2440 × 1220 mm. Common thicknesses 4 to 25 mm
warn Say **flexible**, not malleable. It is also a **composite**.
= mdf | MDF | both | mdf #c3a27c #a98660
look Plain light brown, with no grain
how Fine wood **fibres** mixed with resin glue, then heated and pressed. The name means medium density fibreboard
prop smooth, stable, cheap, absorbent
why Smooth, with no grain -> ideal for painting or veneering
why Large flat sheets -> a wide door can be made in one piece
why No grain or knots -> easy to cut and shape in any direction
use Flat-pack furniture, kitchen doors, shelves, speaker cases
size Sheets 2440 × 1220 mm. Common thicknesses 3 to 25 mm
warn It **swells** if it gets wet, blunts tools, and makes fine **dust**, so use extraction and a mask. The edges need sealing before paint.
= chipboard | Chipboard | timbers | chip #cdac7c #8c6a3e
look Visible chips of wood, usually hidden under a veneer or plastic surface
how Wood **chips** mixed with resin glue, then heated and pressed
prop cheap, stable
why Made from waste chips -> cheap, and uses wood that would be thrown away
why Large flat sheets -> quick to make into panels
use Kitchen worktops, cheap flat-pack furniture, floor panels
size Sheets 2440 × 1220 mm. Common thicknesses 12, 15, 18 and 25 mm
warn The weakest board. Screws pull out of the edges, and it swells and crumbles when wet.`);

cat('ferrous','Ferrous metals','Metals','Contain **iron**. Most are magnetic, and most **rust**.',`
= mild-steel | Mild steel | core | metal #8d969c #6d757b
look Grey, with a smooth surface
how Iron with a small amount of carbon
prop tough, ductile, malleable, strong
why Tough -> withstands impact without breaking
why Malleable -> can be pressed into shape, such as car panels
use Car bodies, nuts and bolts, screws, radiators, table frames
size Density about 7850 kg/m^3
warn It **rusts**, which can stain wood and weaken a joint. Paint it, or coat it with zinc.
= stainless | Stainless steel | core | metal #c3cace #9ea7ac
look Bright, shiny silver
how Iron with **chromium**, and often nickel
prop hard, tough, rustproof, strong
why Resists corrosion -> can be washed often without rusting
why Hard -> does not scratch or wear easily
use Cutlery, sinks, saucepans, medical tools
size Density about 7480 to 8000 kg/m^3
warn “Hygienic” scores better when you say why: the hard, smooth surface is easy to clean.
= cast-iron | Cast iron | core | metal #5c6165 #43484b
look Dark grey, with a slightly rough surface
how Iron with more carbon than steel, poured into moulds
prop hard, brittle, conductor, strong
why Holds heat well -> a pan stays hot for longer
why Heavy -> stays stable on a hob or bench
use Frying pans, manhole covers, vices, engine blocks
size Density about 6800 to 7800 kg/m^3
warn Hard on the outside but **brittle**, so it can crack if dropped. It also rusts.`);

cat('nonferrous','Non-ferrous metals','Metals','Contain **no iron**, so they **do not rust**.',`
= aluminium | Aluminium | core | metal #d5dadd #b3babe
look Light grey to silver
prop light, malleable, ductile, rustproof, conductor
why Lightweight -> easier to move or power, so a boat or bike goes faster
why No iron -> does not rust in water
use Drinks cans, foil, bike frames, window frames, aircraft
size Density about 2710 kg/m^3, a third of steel. Melts at 660 °C
warn Say “does not **rust** because it contains no iron”.
= copper | Copper | core | metal #c67b52 #9d5836
look Reddish brown. Goes green outdoors
prop conductor, ductile, malleable, rustproof
why Excellent electrical conductor -> carries current with little loss
why Ductile -> can be drawn into thin wire
use Electrical wire, water pipes, roofs, pan bases
size Density about 8940 kg/m^3
= brass | Brass | core | metal #d3b04f #a98828
look Yellow-gold
how An **alloy** (mixture) of copper and zinc
prop rustproof, hard, attractive, conductor
why Resists corrosion -> suits taps and outdoor fittings
why Gold colour -> looks decorative without costing as much as gold
use Taps, door handles, hinges, screws for oak, musical instruments
size Density about 8400 to 8730 kg/m^3`);

cat('thermoform','Thermoforming polymers','Polymers','**Soften when heated**, so they can be reshaped again and again, and recycled.',`
= acrylic | Acrylic | core | gloss #7cc4cf #4c9fae
look Glossy. Comes clear or in any colour
prop hard, rigid, transparent, waterproof, einsulator, hinsulator
why Transparent -> the user can see what is inside
why Any colour can be added -> does not need painting
use Shop signs, display stands, baths, light covers
size Sheets, often 3 mm or 5 mm thick
warn It **scratches** easily and can shatter if dropped. The acrylic **fibre** in jumpers has its own entry, under fabrics.
= hips | High impact polystyrene (HIPS) | core | gloss #e36f5c #bb4b39
look Smooth, in many colours
prop tough, light, rigid, einsulator, waterproof
why Impact resistant -> does not break if a child drops it
why Softens easily -> ideal for vacuum forming
use Toys, food packaging, fridge linings, casings
size Sheets, often 1 to 3 mm thick
= biopol | Biopol | core | gloss #a8c97c #7ea04f
look Smooth and often cream or coloured
how A biodegradable polymer made using bacteria, not oil
prop biodegradable, light, einsulator
why Biodegradable -> breaks down in soil, so less goes to landfill
why Not made from oil -> saves a finite resource
use Packaging, disposable cups and cutlery, surgical stitches
warn It costs more to make, and it is not suited to long-lasting products.`);

cat('thermoset','Thermosetting polymers','Polymers','**Set permanently**. Heating will not soften them again, so they cannot be reshaped and are hard to recycle.',`
= polyester-resin | Polyester resin | core | gloss #e3b65a #bb8a2c
look A clear or coloured liquid that sets hard when a hardener is added
prop rigid, hard, brittle, einsulator, waterproof
why Sets hard and rigid -> keeps its shape and resists scratches
why Starts as a liquid -> can be poured into detailed moulds
use With glass fibre for boat hulls and car bodies, castings, trophies, resin jewellery
warn Brittle by itself. Glass fibre makes it tough.
= uf | Urea formaldehyde (UF) | core | gloss #f1eee4 #c9c4b4
look Usually white, with a smooth, hard surface
prop hard, rigid, brittle, einsulator, hinsulator
why Electrical insulator -> protects the user from electric shock
why Does not soften with heat -> safe if a plug gets warm
use Plugs, sockets, light switches, the glue in MDF and chipboard`);

cat('paper','Papers','Papers and boards','Weight is measured in **gsm**, grams per square metre.',`
= copier | Copier paper | core | sheet #fdfdfa #dddccf
look Thin, smooth and bright white
prop printable, smooth, flexible, light, absorbent, biodegradable, cheap
why Smooth surface -> gives a sharp print
why Flexible -> folds easily
use Printing, photocopying, letters
size 80 gsm
= cartridge | Cartridge paper | core | sheet #f7f0dd #d9cda9
look Thicker, off-white, with a slight texture
prop absorbent, printable, flexible, biodegradable
why Opaque -> drawings do not show through from the other side
why Textured and absorbent -> holds pencil, ink and paint
use Sketching, painting, illustrations
size About 120 to 150 gsm
= tracing | Tracing paper | core | sheet #e6ebe8 #bcc8c3
look Thin, smooth and see-through
prop transparent, smooth, flexible, light
why Translucent -> you can copy the drawing underneath
use Copying drawings, overlays, working drawings
size About 60 to 90 gsm
warn The word is **translucent**: light passes through, but not a clear image.`);
cat('boards','Boards','Papers and boards','Paper becomes **board** above about 220 gsm. Thickness is measured in microns.',`
= boxboard | Folding boxboard | core | sheet #efe2c4 #cdb98a
look White on the outside, yellowish in the middle
prop printable, flexible, biodegradable, cheap
why Folds without splitting -> can be made into boxes from one flat net
why Bleached, smooth surface -> takes bright printing
use Cereal boxes, medicine boxes, food packaging
= corrugated | Corrugated board | core | flute #caa06c #a37a46
look Brown, with a wavy (fluted) layer between two flat liners
prop light, rigid, printable, biodegradable, tough, hinsulator
why Fluted layer absorbs impact -> protects a product in the post
why Lightweight -> costs less to transport
use Delivery boxes, pizza boxes, protective packaging
= swb | Solid white board | core | sheet #ffffff #d8d8d2
look White all the way through, smooth
prop rigid, printable, smooth, biodegradable
why Rigid -> protects the pages of a book
why High quality surface -> takes detailed, colourful print
use Book covers, cosmetics boxes, greetings cards`);

cat('fibre','Fibres and fabrics','Textiles','**Fibres** are spun into yarn. Yarn is then **woven** or **knitted** into fabric.',`
= wool | Wool | core | knit #d9cbb2 #b7a583
look Soft, slightly hairy, naturally cream
prop soft, hinsulator, absorbent, elastic, biodegradable
why Traps air -> keeps the wearer warm
why Elastic and resilient -> springs back and resists creasing
use Jumpers, blankets, carpets, suits
from Animal fibre, from sheep
warn The fibre is **wool**. “Sheep” is the source.
= cotton | Cotton | core | weave #f2ede0 #cfc7b2
look Smooth and matt
prop soft, absorbent, strong, biodegradable
why Absorbent -> soaks up sweat or water, so it suits towels and T-shirts
why Soft and breathable -> comfortable against the skin
use T-shirts, towels, bedding, jeans
from Vegetable fibre, from the cotton plant
= polyester | Polyester | core | weave #8fb2cc #6689a6
look Smooth, often slightly shiny
prop strong, durable, waterproof, light, elastic
why Absorbs little water -> dries quickly and protects what is inside
why Strong and hard-wearing -> lasts a long time in a bag or uniform
use Sportswear, laptop bags, tents, school uniform
from Synthetic fibre, from oil
warn It is **not** biodegradable.
= acrylic-fibre | Acrylic fibre | core | knit #c98aa4 #a3627d
look Soft and woolly
prop soft, light, hinsulator, cheap
why Feels like wool but costs less -> good for cheaper jumpers
why Takes dye well -> bright colours that last
use Jumpers, hats, fake fur, blankets
from Synthetic fibre, from oil
= calico | Calico | core | weave #eee4cb #cdbf9b
look Plain cream, unbleached
how Cotton in a **plain weave**: over one, under one
prop strong, cheap, biodegradable
why Tight, even weave -> strong and hard to pull apart
why Low cost -> good for test versions of clothes
use Test garments (toiles), tote bags, curtain linings
= denim | Denim | core | twill #4f6f94 #334f70
look Blue with diagonal lines on the surface
how Cotton in a **twill weave**, which makes the diagonal pattern
prop strong, tough, durable
why Twill weave -> very hard-wearing, so it suits work clothes
use Jeans, jackets, bags
= felt | Felted wool | core | felt #7fa06f #5f7f51
look Matted, with no weave or pattern
how Wool fibres tangled together by **heat, moisture and movement**
prop soft, hinsulator, absorbent
why Does not fray -> can be cut to any shape with a neat edge
why Soft -> will not scratch a table
use Hats, craft, bases for games, snooker tables
= bonded | Bonded webs | core | felt #dfe3e0 #b9c2bd
look Thin and papery
how Fibres held together with **glue, heat or stitching**, not woven
prop cheap, light, flexible
why Quick and cheap to make -> suits things that are thrown away
why Does not fray -> edges need no sewing
use Face masks, disposable cloths, interfacing, tea bags
warn Weaker than woven fabric, and it tears.
= weft-knit | Weft-knitted fabric | core | knit #d58f59 #ab683a
look Rows of loops running **across** the fabric
prop elastic, flexible, soft, hinsulator
why Loops stretch -> fits the body and is comfortable
use Jumpers, T-shirts, socks
warn It can **ladder** and unravel if a loop breaks.
= warp-knit | Warp-knitted fabric | core | knit #7d86c2 #5a639c
look Loops linked **up and down** the fabric
prop elastic, strong, flexible
why Loops interlock -> does not ladder or unravel
use Swimwear, tights, sportswear, lace`);

cat('smartm','Modern and smart materials','Modern materials','A **smart** material changes when its surroundings change (heat, light, electricity), then changes back. A **modern** material was developed recently.',`
= sma | Shape-memory alloy (SMA) | core | metal #a9b6bd #7f8d95
look A metal wire or strip. Nitinol (nickel and titanium) is the best known
prop elastic, rustproof, strong
why Returns to its set shape when heated -> can move a part with no motor
why Can be bent and spring back -> glasses frames that survive being sat on
use Glasses frames, dental braces, stents, moving parts in models
warn “It moves” is too vague. Say **what** moves, and that **heat or a current** starts it.
= nano | Nanomaterials | core | dots #6f7fae #4c5b89
look Too small to see: particles from 1 to 100 nanometres across
prop strong, light
why Tiny particles have a huge surface area -> a thin layer changes how a surface behaves
use Self-cleaning glass, sun cream, stain-resistant clothes, stronger sports equipment
= reactive-glass | Reactive glass | core | gloss #9fb0b8 #596a73
look Clear, but darkens in bright light or when a current is applied
prop transparent, hard
why Darkens in sunlight -> no need for separate sunglasses
why Turns opaque at the flick of a switch -> privacy without blinds
use Glasses, office windows, car mirrors
= piezo | Piezoelectric material | core | metal #cfa650 #a07c2c
look Thin crystal or ceramic disc
prop brittle, hard
why Makes a voltage when squeezed -> can be a sensor with no battery
why Changes shape when a voltage is applied -> vibrates to make sound
use Buzzers, gas lighters, microphones, pressure sensors
= trp | Temperature-responsive polymer | core | gloss #cf7ba0 #a14f76
look A plastic or gel that changes sharply at a set temperature
prop flexible
why Reacts at body temperature -> can release a medicine where it is needed
use Medicine gels, wound dressings, smart packaging
x Do not mix it up with **thermochromic** inks, which change colour with heat.
= conductive-ink | Conductive ink | core | ink #3b3f45 #22262b
look Dark or silver ink containing metal or carbon
prop conductor, flexible
why Draws a circuit straight onto a surface -> no wires or solder needed
why Bends without cracking -> works on paper and fabric
use Circuits drawn by pen or printer, repairs, car windscreen aerials, touch-sensitive posters
warn It carries **electricity**. It does not change colour.`);
cat('comp','Composites','Modern materials','Two or more materials joined to make one with **better properties** than either alone. You can still see or separate the parts.',`
= concrete | Concrete | core | chip #a7a7a2 #7b7b77
look Grey and rough
how Cement, sand, stones (aggregate) and water
prop hard, strong, durable, hinsulator
why Strong in **compression** -> supports heavy loads
why Heavy and fireproof -> a stable, safe base
use Buildings, bridges, paving, heavy bases
warn Weak in **tension**, so steel bars are added (reinforced concrete).
= grp | Glass-reinforced plastic (GRP) | core | cloth #b9cfc4 #8aa79a
look Smooth on one side, with fibres visible on the other
how **Glass fibre** matting in polyester resin. Also called fibreglass
prop tough, light, waterproof, rigid, strong
why Moulds into curves -> streamlined shapes in one piece
why Resists water -> no need to paint or varnish a boat
use Boats, canoes, car bodies, water slides
= crp | Carbon fibre reinforced plastic | core | cloth #40464b #23282c
look Black, with a woven pattern
how **Carbon fibre** cloth in resin
prop strong, light, rigid
why Strong for its weight -> a lighter, faster bike or car
use Racing cars, bike frames, tennis rackets, aircraft
warn Expensive, and hard to recycle.
= reinforced-polymer | Reinforced polymers | core | cloth #8d79ad #66548a
look A plastic with fibres mixed in
how A polymer with added glass, carbon or aramid (Kevlar) fibres
prop tough, strong, light
why Fibres stop cracks spreading -> thinner parts can take the same load
use Power tool cases, helmets, body armour
= robotic | Robotic materials | core | dots #4d9a94 #2f736d
look A material with sensors and tiny processors built in
how A composite that combines **sensing, computing and movement**
prop flexible
why Senses and reacts by itself -> no separate control system needed
use Artificial skin for robots, prosthetics, wings that change shape`);
cat('tech','Technical textiles','Modern materials','Fabrics made for what they **do**, not how they look.',`
= agro | Agro-textiles | core | weave #86a860 #5f7f3e
prop durable, light
why Lets in water but blocks weeds or pests -> less need for chemicals
use Crop covers, shade netting, weed mats, fishing nets
= constr | Construction textiles | core | weave #b0a08b #857660
prop strong, waterproof, light
why Light but strong -> covers a large space with little support
use Stadium roofs, scaffold nets, house wrap
= geo | Geotextiles | core | felt #8c8f77 #66694f
prop strong, durable
why Lets water drain but holds soil -> stops erosion
use Under roads, river banks, drainage
= domestic | Domestic textiles | core | weave #c9a5a0 #a07b76
prop durable, soft
why Flame-resistant or stain-resistant -> safer and longer lasting at home
use Curtains, carpets, sofa covers, cleaning cloths
= ecotex | Environmentally friendly textiles | core | weave #9dbb8e #73946a
prop biodegradable
why Made from organic, recycled or fast-growing fibres -> less waste and fewer chemicals
use Organic cotton, fleece from recycled bottles, bamboo fabric
= protective | Protective textiles | core | weave #e0a63f #b17c1d
prop tough, strong
why Resists cuts, heat or impact -> prevents injury
use Firefighter suits (Nomex), stab vests (Kevlar), motorbike clothing
= sportstex | Sports textiles | core | knit #5c9fc0 #3a7999
prop light, elastic
why Wicks sweat away -> keeps the athlete dry and comfortable
why Stretches -> does not restrict movement, and reduces drag
use Running tops, swimsuits, cycling shorts
warn Give the athlete’s benefit, not only the feature.`);

cat('finish','Finishes and treatments','Finishes','A finish does two jobs: it **protects** the wood and improves how it **looks**. Say which one the question needs.',`
= varnish | Varnish | timbers | gloss #c98b46 #9a6326
look Clear. Gloss, satin or matt
how Sand smooth, brush on thin coats, and rub down lightly between coats
prop waterproof, hard, transparent, attractive
why Seals the surface -> stops water getting in, so the wood does not rot or swell
why Clear -> the natural grain still shows
use Tables, floors, doors, toys
warn “Smooth” by itself does not earn the mark.
= paint | Paint | timbers | gloss #4f8f8a #2f6b66
look Any colour. Hides the grain
how Seal the knots, prime, undercoat, then top coat, sanding between coats
prop waterproof, attractive
why Any colour -> matches a brand or appeals to children
why Covers the surface -> hides poor or mixed timber, and protects it
use Toys, window frames, doors, MDF furniture
warn MDF soaks paint up, so it needs a **primer**. Toys need non-toxic paint.
= stain | Stain | timbers | wood #7d4a2a #4f2a14 fine
look Changes the colour but leaves the grain visible
how Wipe on with a cloth along the grain. Leave, then wipe off the extra
prop attractive
why Darkens a cheap wood -> pine can look like an expensive hardwood
use Furniture, fences, picture frames
warn Stain adds **colour, not protection**. It usually needs varnish on top.
= wax | Wax | timbers | gloss #d9b266 #ad8536
look Soft, natural sheen
how Rub on with a cloth, leave to dry, then buff
prop attractive, smooth
why Soft sheen -> brings out the natural look of the grain
why Slippery -> moving parts and drawers slide easily
use Indoor furniture, turned bowls, drawer runners
warn Little protection from water or heat, and it needs reapplying.
= oil | Oil | timbers | wood #b67a3f #83501f open
look Slightly darker, matt or soft sheen
how Wipe on, let it soak in, and wipe off the extra. Repeat
prop attractive, waterproof
why Soaks into the wood -> resists water without cracking or peeling
why Food-safe oils exist -> suits chopping boards and salad bowls
use Outdoor furniture, chopping boards, worktops
warn Needs a new coat from time to time.
= shellac | Shellac | timbers | gloss #d0803b #9f5518
look Clear, high gloss
how Dissolved in alcohol and rubbed on in many thin coats. This is **French polishing**
prop attractive, smooth, transparent
why Dries clear -> shows off the grain and colour
why Can be buffed to a high gloss -> reflects light
use Antique furniture, musical instruments, decorative boxes
from A natural resin made by the lac insect
warn Damaged by heat, water and alcohol. It is for looks, not for outdoors.
= veneer | Veneer | timbers | wood #a86f42 #774521 ray
look A very thin sheet of real, attractive wood
how Clean and sand the board, spread glue evenly, position the veneer, press or clamp until dry, then trim and sand
prop attractive
why Thin layer of expensive wood -> a cheap board looks like solid hardwood
why Uses little hardwood -> more sustainable
use Over MDF or chipboard: furniture, doors, dashboards
warn Do not mix it up with **varnish**, which is a liquid.
= tanalised | Tanalised (pressure treated) | timbers | wood #a3a66a #757844 knot
look Often a slight green tint
how Preservative is forced deep into the wood under **pressure**
prop durable, waterproof
why Preservative goes deep -> protects from rot and insects for years outdoors
use Fence posts, decking, sheds
warn Adds to the **cost**. Pearson spells it “tanilized”.
= fireproof | Fire-proofing | timbers | wood #c5a27a #93714a plain
look A clear coating or a treatment soaked into the wood
prop durable
why Slows the spread of flames -> gives people more time to escape
use Fire doors, public buildings, stage sets
warn Adds to the **cost**.`);

cat('glue','Glues','Joining','The surfaces must be **clean, dry and a close fit**, and glued joints are **permanent**.',`
= pva | PVA | timbers | gloss #fafaf7 #cfcfc8
look White liquid that dries clear
how Spread on, join, **clamp**, wipe off the extra, and leave to dry
prop strong, cheap
why Soaks into the fibres -> the joint can be stronger than the wood
use Wood to wood: joints, laminating, veneering
warn Ordinary PVA is not waterproof, and it needs clamping for hours.
= contact | Contact adhesive | timbers | gloss #d7a84f #a77a22
look Thick, yellowish
how Spread on **both** surfaces, wait until touch dry, then press together
prop strong, flexible
why Sticks at once -> no clamping needed
use Different materials together: plastic laminate, leather, fabric or metal to wood
warn You cannot move the parts once they touch. Use it with good ventilation.`);
cat('fix','Screws, nails and fittings','Joining','Screws and knock-down fittings are **temporary**: they can be taken apart. Nails are semi-permanent.',`
= countersunk | Countersunk screw | timbers | metal #c9b05a #9c8330
how Drill a clearance hole, a pilot hole and a countersink, then drive in the screw
prop strong
why Head sits level with the surface -> nothing sticks out to catch on
why Can be undone -> parts can be repaired or recycled
use Wood to wood, hinges
= roundhead | Round-head screw | timbers | metal #b8bfc4 #8a9298
prop strong
why Flat under the head -> holds thin sheet against wood
use Fixing metal brackets, thin sheet or plastic to wood
= nail | Nails and pins | timbers | metal #98a0a6 #6f777d
how Hammer in. A nail punch sends the head below the surface
prop strong, cheap
why Quick to use -> saves time on frames and fences
use Fences, crates. Oval nails split wood less. Panel pins fix thin backs
warn They can split wood near the end, and they are hard to remove.
= camlock | Cam lock fitting | timbers | metal #cfd4d7 #9aa2a7
how A metal peg screws into one panel. A disc in the other panel turns to pull them tight
prop strong
why Needs only a screwdriver -> customers can build it at home
why Packs flat -> cheaper to store and transport
use Flat-pack furniture
warn A **knock-down (KD) fitting**. Give that name if you are asked for the type.
= modesty | Corner block (modesty block) | timbers | gloss #e8e4d8 #bdb7a5
how A small plastic block screwed into both panels
prop cheap
why Simple and quick -> no skill or glue needed
use Cheap cabinets and shelves
= barrelnut | Barrel nut and bolt | timbers | metal #a9b0b5 #7b8389
how A bolt goes through one part into a round nut set in the other
prop strong
why Pulls tight and can be tightened again -> strong frames that come apart
use Beds, tables, cots
= butt-hinge | Butt hinge | timbers | metal #d3b04f #a98828
how Each leaf sits in a shallow recess in the door and the frame
prop strong
why Sits in a recess -> strong, neat, and the door closes flat
use Doors, boxes
= concealed-hinge | Concealed hinge | timbers | metal #bcc4c9 #8e979d
how Fits in a round hole inside the door
prop strong
why Hidden and adjustable -> clean look, and the door can be lined up after fitting
use Kitchen cupboards
= piano-hinge | Piano hinge | timbers | metal #cdb56a #a08a3f
how One long hinge along the whole edge
prop strong
why Spreads the load along the edge -> stops a long lid from twisting
use Piano lids, tool boxes, desk lids
= tee-hinge | Tee hinge | timbers | metal #55595d #36393c
how T-shaped, screwed onto the surface
prop strong
why Long arm -> supports a wide, heavy door
use Gates, shed doors
= ironmongery | Ironmongery | timbers | metal #8f8a7c #67624f
how The word for metal fittings: handles, knobs, locks, bolts, catches, brackets
prop strong
why Bought in as standard parts -> saves time, and quality is consistent
use Hasp and staple for a padlock, magnetic catch for a cupboard, brackets for a shelf`);
cat('joint','Wood joints','Joining','Two things make a joint strong: a **large gluing area**, and parts that **lock together**.',`
= butt | Butt joint | timbers | joint butt
how One flat end is glued against another piece
prop cheap
why Only straight cuts -> quickest and cheapest to make
use Simple boxes and frames, the backs of drawers
warn The **weakest** joint, because the gluing area is small. It often needs nails, screws or dowels.
= dowel | Dowel joint | timbers | joint dowel
how Wooden pegs fit into matching holes in both parts
prop strong
why Hidden pegs -> stronger than a butt joint, and neat
use Flat-pack furniture, frames, joining boards edge to edge
warn The holes must **line up exactly**, so use a dowelling jig.
= lap | Lap joint | timbers | joint lap
how Part of the thickness is cut from one or both pieces, so that they overlap
prop strong
why Larger gluing area -> stronger than a butt joint
use Frames, drawers, simple boxes
= housing | Housing joint | timbers | joint housing
how A slot across one piece holds the end of another
prop strong
why Shelf sits in a slot -> the wood itself supports the weight
use Bookcases, shelves, cupboard dividers
= mitre | Mitre joint | timbers | joint mitre
how Both ends are cut at **45°** to make a 90° corner
prop attractive
why No end grain on show -> neat corner, and a moulding carries on round it
use Picture frames, skirting boards
warn Weak, because the gluing area is small.
= mortise-tenon | Mortise and tenon | timbers | joint mt
how A tongue (**tenon**) fits into a slot (**mortise**)
prop strong
why Large gluing area on every side of the tenon -> very strong joint
why Parts lock together -> resists twisting, and turns as one piece
use Table and chair legs, doors, gates
= dovetail | Dovetail joint | timbers | joint dovetail
how Wedge-shaped **tails** lock between **pins**
prop strong, attractive
why Wedge shape -> cannot be pulled apart in one direction
why Looks skilled -> adds value to quality furniture
use Drawers, quality boxes
warn Takes time and skill by hand. A router and jig make it faster.`);

cat('stockf','Stock forms','Stock forms and tools','The standard shapes and sizes that suppliers sell. Using them **saves time and waste**, and they are **easy to get**.',`
= par | PAR: planed all round | timbers | wood #e8c07f #c08a45 plain
how All four sides are planed smooth
prop smooth
why Already smooth and straight -> less work before you can use it
size Sold by its **sawn** size, so it measures less. 25 × 50 mm is really about 20.5 × 44 mm
use Furniture, shelves, frames
= pse | PSE: planed square edge | timbers | wood #dcb274 #b17e3f plain
how Planed smooth, with accurate square edges
prop smooth
why Square edges -> parts fit together at a true 90°
size In shops, PSE and PAR usually mean the same thing
use Shelving, joinery
= rough-sawn | Rough sawn | timbers | wood #c99c66 #966a38 open
how Straight from the saw, not planed
prop cheap
why Not planed -> cheaper
size Close to its full stated size
use Building work and fences, where it will not be seen
= sheet | Sheets | timbers | ply #e6c896 #b98d55
how Manufactured boards
prop stable
why Large flat area -> one piece can cover a whole panel
size Full sheet **2440 × 1220 mm** (8 × 4 feet). Quarter sheet **1220 × 610 mm**
use Plywood, MDF, chipboard
= dowel-rod | Dowel | timbers | wood #e6cfa3 #bd9a62 plain
how Round rod
prop strong
why Matches standard drill bits -> fits first time with no shaping
size Sold by **diameter**, such as 6, 8, 10 or 12 mm
use Joints, pegs, rails, axles
= moulding | Mouldings | timbers | wood #dcb884 #ad8147 fine
how A long strip with a shaped cross-section
prop attractive
why Ready shaped -> decorative edges with no routing
size Sold by length
use Skirting board, architrave round doors, dado rail, picture frames
= regular | Regular sections | timbers | wood #d9ab6c #a9763a plain
how Square or rectangular strips
prop cheap
why Easy to get from any supplier -> no waiting, and a lower price
size Cross-sectional area = width × thickness
use Frames, legs, rails`);
cat('tool','Tools and machines','Stock forms and tools','Name the **exact** tool. “Hand saw” or “sander” is often too vague.',`
= tenon-saw | Tenon saw | timbers | tool saw
how Stiff metal strip along the back of the blade
why Stiff back -> cuts straight, so it is accurate
use Straight cuts in small pieces, and cutting joints
warn It cannot cut curves.
= coping-saw | Coping saw | timbers | tool coping
how Thin blade held in a U-shaped frame
why Thin blade turns -> cuts curves
use Curved shapes in thin wood
warn Turn the work and keep it **low in the vice**, or the wood shakes.
= bandsaw | Band saw | timbers | tool band
how A continuous looped blade
why Blade moves in one direction -> fast, for straight lines and gentle curves
use Cutting out shapes in thicker wood
= scroll-saw | Scroll saw (fret saw) | timbers | tool coping
how A fine blade that moves up and down
why Very thin blade -> cuts tight curves and small details
use Jigsaw puzzles, toys, thin sheet
= circular-saw | Circular saw | timbers | tool disc
how A spinning toothed disc
why Fast and straight -> cuts large sheets quickly
use Cutting sheets and planks to size
= plane | Plane | timbers | tool plane
how A sharp blade set in a flat base takes off thin shavings
why Takes off a little at a time -> leaves a flat, smooth edge
use Smoothing and trimming along the grain
= chisel | Chisel | timbers | tool chisel
how Pushed by hand or hit with a **mallet**
why Sharp, flat edge -> cleans out corners that a drill leaves round
use Cutting mortises, housings and hinge recesses
warn Keep **both hands behind** the cutting edge.
= surform | Rasps and surforms | timbers | tool file
how A rasp has raised teeth. A surform has a blade like a cheese grater
why Coarse teeth -> takes waste off curves quickly
use Rough shaping, before sanding
= glasspaper | Glass paper | timbers | tool paper
how Start with a low grit number (coarse) and finish with a high one (fine)
why Smaller grit each time -> removes scratches and leaves it ready for a finish
use Smoothing by hand
warn Sand **along the grain** with a cork block.
= pillar-drill | Pillar drill | timbers | tool drill
how The bit moves straight down when you pull the lever
why Fixed upright -> holes are at exactly 90°, and the depth can be set
use Accurate holes in small work
warn Clamp the work, use a scrap board underneath, and wear eye protection.
= forstner | Forstner bit | timbers | tool drill
why Cuts a flat bottom -> neat, wide holes that stop part-way through
use Holes for candles, cups and concealed hinges
= twist | Twist drill | timbers | tool drill
why Spiral lifts out the waste -> the hole stays clear
use Small round holes in wood, metal or plastic
= mortiser | Mortiser | timbers | tool mort
how A drill bit turns inside a square, hollow chisel
why Drills and squares the hole together -> faster and neater than a chisel
use Cutting mortises
= router | Router | timbers | tool router
how A shaped cutter spins at high speed
why Different cutters -> makes slots, grooves and shaped edges
use Housings, decorative edges, joints, chamfers
warn Take several **shallow passes**.
= lathe | Wood lathe | timbers | tool lathe
how The wood spins, and you hold a gouge against it on the tool rest
why Wood spins evenly -> perfectly round and smooth shapes
use **Between centres** for long shapes such as legs. **Faceplate** for wide shapes such as bowls
= disc-sander | Disc sander or band facer | timbers | tool disc
why Powered abrasive -> removes waste quickly up to a line
use Rounding corners, smoothing ends
warn Wear a mask and use dust extraction.
= laser | Laser cutter | timbers | tool laser
how Follows a CAD drawing
why Computer controlled -> every part is identical and very accurate
use Thin plywood, MDF and acrylic. It can also engrave
warn Leaves a dark, burnt edge. Not for thick wood.
= cnc | CNC router | timbers | tool router
how Cuts by following a CAD file
why Runs without a break -> fast, accurate and repeatable
use Kitchen doors, furniture parts, signs
= bench-hook | Bench hook | timbers | tool hook
how Hooks over the bench edge, or is held in a vice
why Holds small work still -> safer and straighter sawing
use Sawing with a tenon saw
= cramps | Clamps | timbers | tool clamp
how G-clamp for small work, sash clamp for wide frames
why Hold parts tight while glue dries -> no gaps, so a stronger joint
use Gluing, and holding work for drilling
warn Put scrap wood under the jaws, so that they do not dent the work.
= try-square | Try square | timbers | tool square
why Fixed at 90° -> marks a true right angle
use Marking lines across wood, and checking corners
= marking-gauge | Marking gauge | timbers | tool gauge
how A pin scratches a line a set distance from the edge
why Set once -> the same line on every piece. A **mortise gauge** has two pins
use Marking joints, along the grain`);
