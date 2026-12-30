topic('gears',{lead:'Changing speed, force and direction, with one rule for every sum.',learn:`
## rule | The one rule | 1.5.6, 1.5.8
# The one rule
**Small drives large: slower, with more turning force.** Large drives small: faster, with less force.
The part joined to the motor is the **driver** (input). The part it turns is the **driven** (output).
@sum Velocity ratio = driven ÷ driver | Use the diameters for pulleys, and the number of teeth for gears.
@sum Output speed = input speed ÷ velocity ratio | Speed is measured in rpm: revolutions per minute.
The velocity ratio of gears is also called the **gear ratio**.
!!! Check that it makes sense
If a small pulley drives a large one, the answer must be **slower** than the input. If it is not, you have divided the wrong way round.
!!!

## belts | Pulleys and belts | 1.5.6
# Pulleys and belts
@anim belt
- A **V-belt** has sloping sides that wedge into the groove, so it **grips** and rarely slips.
- A plain belt turns both pulleys the **same way**. A **crossed** belt turns them opposite ways.
- Belts are quiet and need no oil, but they can stretch and slip.
### Example
A 40 mm pulley on a motor drives a 160 mm pulley. The motor turns at 1200 rpm.
1. Velocity ratio: 160 ÷ 40 = **4**
2. Output speed: 1200 ÷ 4 = **300 rpm**
!!! How to answer: “Explain one benefit of a V-belt”
M. Its sides wedge into the groove of the pulley
M. so it does not slip, and all the force reaches the drill.
@src m24
!!!

## gears | Gears | 1.5.8
# Gears
Gears have teeth that lock together, so they **cannot slip**.
@anim gears
| Gears | What they do |
| **Simple train** | Two gears on two shafts. They turn in **opposite** directions |
| **Idler** | An extra gear between them, so input and output turn the **same way**. The speed does not change |
| **Compound train** | Two gears fixed on **one shaft**, for a big change of speed in a small space |
| **Bevel gears** | Turn the movement through **90°**, as in a hand drill |
| **Rack and pinion** | Change **rotary** to **linear** movement, as in a sliding gate |
### Simple train
A 15-tooth gear drives a 60-tooth gear. The input is 200 rpm.
1. Ratio: 60 ÷ 15 = **4**, written **4 : 1**
2. Output: 200 ÷ 4 = **50 rpm**
### Compound train
Work out each pair, then **multiply** the ratios.
1. First pair: 10 teeth drives 40. 40 ÷ 10 = 4
2. Second pair: 12 teeth drives 36. 36 ÷ 12 = 3
3. Total ratio: 4 × 3 = **12**
4. If the input is 1800 rpm, the output is 1800 ÷ 12 = **150 rpm**
`,recap:`
# The rule
- Small drives large: [[slower, more force]].
- Velocity ratio: [[driven ÷ driver]].
- Output speed: [[input speed ÷ velocity ratio]].
# Belts
- V-belts [[grip]], so they do not [[slip]].
- To reverse direction: [[cross the belt]].
# Gears
- Two meshing gears turn in [[opposite]] directions.
- An idler makes them turn the [[same]] way, and the speed [[does not change]].
- Compound train: [[multiply]] the ratios.
- Turn through 90°: [[bevel gears]].
- Rotary to linear: [[rack and pinion]].
`,quiz:`
? A 20-tooth gear drives an 80-tooth gear. What is the ratio? @1.5.8
= 4 : 1
- 1 : 4
- 60 : 1
- 100 : 1
> 80 ÷ 20 = 4.
? A 50 mm pulley drives a 100 mm pulley. The motor turns at 600 rpm. What is the output? @1.5.6
= 300 rpm
- 1200 rpm
- 600 rpm
- 150 rpm
> VR is 2, and 600 ÷ 2 = 300.
? What does an idler gear change? @1.5.8
= The direction of the output
- The speed of the output
- The size of the input
- The number of shafts driven
> Input and output then turn the same way.
? Which gears turn movement through 90°? @1.5.8
= Bevel
- Idler
- Compound
- Spur
> A hand drill uses them.
? What does a rack and pinion do? @1.5.8
= Changes rotary to linear movement
- Changes rotary to oscillating movement
- Turns rotary movement through 90°
- Makes two shafts turn the same way
> The round pinion moves the straight rack.
? Why does a V-belt rarely slip? @1.5.6
= It wedges into a groove
- It has teeth that lock in
- It is made from metal
- It is coated in oil
> The sloping sides grip.
? Two pairs of gears have ratios of 3 and 5. What is the total ratio? @1.5.8
= 15
- 8
- 2
- 1.67
> Multiply them.
? A 60-tooth gear at 50 rpm drives a 20-tooth gear. What is the output? @1.5.8
= 150 rpm
- 16.7 rpm
- 100 rpm
- 50 rpm
> Large drives small, so it is faster: 50 × 3.
`,exam:`
# A pillar drill @1.5.6
A drill is driven by a V-belt. The motor pulley is 60 mm in diameter and the drill pulley is 150 mm. The motor turns at 1500 rpm.
(q) Calculate the velocity ratio. Show your working.
(a) 150 ÷ 60 = **2.5**
- 150 ÷ 60
- 2.5
(q) Calculate the speed of the drill. Show your working.
(a) 1500 ÷ 2.5 = **600 rpm**
- 1500 ÷ 2.5
- 600 rpm
(q) Explain one advantage of a V-belt instead of a flat belt.
(a) The sides of a V-belt wedge into the pulley, so it grips and does not slip when the drill is cutting hard wood.
- Wedges in, or larger contact area
- So it does not slip under load
# A motorised toy crane @1.5.8
A motor turns at 2400 rpm. It drives a compound gear train. An 8-tooth gear drives a 48-tooth gear. On the same shaft as the 48-tooth gear, a 12-tooth gear drives a 60-tooth gear.
(q) Calculate the output speed. Show your working. (4)
(a) First ratio: 48 ÷ 8 = 6
(a) Second ratio: 60 ÷ 12 = 5
(a) Total ratio: 6 × 5 = 30
(a) Output speed: 2400 ÷ 30 = **80 rpm**
- 6
- 5
- 30
- 80 rpm
`});
