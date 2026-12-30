// The emergency course: a short route through the points most often lost in the examiner reports, in an order that builds up.
// Each stop: id (saved progress uses it, so keep it), name, why it goes wrong, need = what it relies on, lose = notes text,
// from = [topic id, [section ids]] to show from the full notes. Its quick check uses that topic's quiz questions on the same spec points.
const EMERGENCY=[
{id:'explain',name:'Turning facts into marks',why:'Most lost marks come from stopping after the first fact. This stop helps with every other one.',
 need:`- “Explain” means a **chain**: a property, what it does **for this product**, and why that helps the **user**.
- 2 marks need two links. 3 marks need three.
- “Explain **two**” means two separate chains.
- Full version: [Exam guide](#guide).`,
 lose:`- Writing **strong, cheap, eco-friendly** or **good quality** without saying why.
- Repeating the question, such as “it is suitable because it is suited to children”.
- Giving a second reason that is really the **same** as the first.`,
 from:[['choosing',['how']]]},
{id:'nine',name:'The 9 mark question',why:'Lists of facts stay in the bottom level. You need both sides, facts from the table, and a decision.',
 need:`- Choose **three or four** things that matter for this product.
- For each one, say what is good **and** what is not so good.
- Use the **facts you are given**, and say what each one means for the user.`,
 lose:`- Describing the product without **judging** it.
- Only good points.
- No **conclusion**. Finish with “Overall…” and the reason that matters most.`,
 from:[['analysis',['write']],['choosing',['match']]]},
{id:'design',name:'The design question',why:'Neat drawings with no notes, or notes that only repeat the question, lose easy marks.',
 need:`- Give each thing the design must do its **own sketch** and its **own note**.
- In the note, name the **part, material or fixing**, and say how it works.`,
 lose:`- Copying the product you were given.
- Writing “add a lock” instead of “steel hasp and staple, screwed on, for a padlock”.
- Missing out one of the points in the list.`,
 from:[['design-question',['what','toolkit']]]},
{id:'maths',name:'The 15 maths marks',why:'These come up every year in the same forms, and marks go on units and on stopping one step early.',
 need:`- Write the sum down **before** you use the calculator. Working scores even when the answer is wrong.
- Change mm to m, or kg to g, **first**.`,
 lose:`- Finding 80% when the question asked for the 20% that is left.
- Dividing by the **new** number in a percentage change. Use the original.
- Forgetting to multiply by the **number of parts**.`,
 from:[['numbers',['percent','units']]]},
{id:'sheet',name:'Areas, circles and sheets',why:'Mixing up radius and diameter, and dividing areas to see how many parts fit.',
 need:`- Circle: area = π × radius², circumference = π × diameter.
- Parts on a sheet: divide the **lengths**, and round **down**.`,
 lose:`- Using the diameter in the area formula. **Halve it first**.
- Rounding up the number of parts.
- Forgetting to try the parts the other way round.`,
 from:[['shapes',['area','fit']]]},
{id:'speed',name:'Gears, pulleys and levers',why:'The answer often comes out upside down, because the wrong number was divided.',
 need:`- Velocity ratio = **driven ÷ driver**. Output speed = input speed ÷ velocity ratio.
- Mechanical advantage = **load ÷ effort**.`,
 lose:`- Not checking the answer. Small driving large must come out **slower**.
- Saying that an idler changes the speed. It changes the **direction**.
- Adding the ratios of a compound train. **Multiply** them.`,
 from:[['gears',['rule','gears']],['levers',['sums']]]},
{id:'timber',name:'Woods: names and reasons',why:'Answers say “it is strong”, or name the wrong kind of wood.',
 need:`- **Hardwoods** come from deciduous trees and **softwoods** from coniferous trees. The names are not about how hard they are. Balsa is a hardwood.
- Open **Materials** at the top to compare any two.`,
 lose:`- Naming a board when the question asks for a **hardwood** or a **softwood**.
- Saying “cheap” for pine without the reason: it **grows quickly**, so there is plenty of it.
- Saying “waterproof” for oak. It is **durable**, but it still needs a finish.`,
 from:[['woods',['types','words']]]},
{id:'boards',name:'Plywood, MDF and chipboard',why:'Boards come up nearly every year, and answers mix them up.',
 need:`- **Plywood:** layers with the grain at **90°**, so it is strong in both directions.
- **MDF:** fine fibres and glue, so it is smooth with no grain.
- **Chipboard:** chips and glue. Cheapest, and weakest when wet.`,
 lose:`- Saying that MDF is waterproof. Its edges **soak up** water.
- Forgetting that MDF dust is harmful, so you need a mask and extraction.`,
 from:[['timbers',['man']]]},
{id:'joints',name:'Joints and fixings',why:'“It is stronger” is not a reason. The marks are for gluing area and for parts that lock together.',
 need:`- Two reasons cover almost every joint: a **larger gluing area**, and parts that **lock** together.`,
 lose:`- Offering glue when the question asks for a **temporary** or **semi-permanent** joint. Use screws, bolts or knock-down fittings.
- Mixing up **laminating** (many layers, for strength) and **veneering** (one layer, for looks).`,
 from:[['joints',['seven','layers']]]},
{id:'tools',name:'Describing how to make it',why:'Vague tool names score nothing, and many answers describe steps that were not asked for.',
 need:`- Say how the wood is **held**, which **tool** you use, how you **steer** it, and how you keep it **accurate or safe**.
- Curves need a **coping saw**. Straight cuts need a **tenon saw**.`,
 lose:`- “Saw” or “sander” with no exact name.
- Describing marking out and sanding when the question is about **cutting**.`,
 from:[['shaping',['cutting','smooth']]]},
{id:'quantity',name:'Jigs, tolerance and checks',why:'Students define the word but never apply it to the product.',
 need:`- A **jig** guides the tool and holds the work, so every part is the same.
- **Tolerance** is how far from the exact size a part may be.`,
 lose:`- Confusing a jig with a jig**saw**.
- Giving only the definition of tolerance. Say **which part has to fit**, and what goes wrong if it is too tight or too loose.`,
 from:[['quantity',['aids','quality']]]},
{id:'finish',name:'Finishes',why:'The reason given often belongs to a different finish.',
 need:`- **Varnish** and **paint** protect. **Stain** only colours. **Shellac** and **wax** are mainly for looks.`,
 lose:`- Saying that stain or shellac makes wood waterproof.
- Writing “protects it” without saying **from what**.`,
 from:[['finishes',['seven']]]},
{id:'planet',name:'The environment',why:'“Bad for the environment” scores nothing, and life cycle questions want the results to be used.',
 need:`- Choose an exact effect, say **how** it happens and **who or what** suffers.`,
 lose:`- Saying that biofuel or solar causes “no pollution”.
- Explaining what a life cycle analysis **is**, when the question asks how it **helps**.
- Writing about animals when the question says **people**.`,
 from:[['footprint',['eco']],['evaluating',['environment']]]},
{id:'smart',name:'Smart materials and systems',why:'Answers say “it moves” or “it changes” without saying what, or what sets it off.',
 need:`- Learn a **trigger** and a **change** for each material.
- In a flowchart: the right shape, **Yes and No** on each decision, and a **loop** back.`,
 lose:`- Saying that conductive ink changes colour. It **carries electricity**.
- Forgetting to say **which part** the shape-memory alloy moves.`,
 from:[['smart',['six']],['programming',['flow']]]}
];
