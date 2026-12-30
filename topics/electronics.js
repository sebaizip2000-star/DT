topic('electronics',{lead:'Inputs sense, processes decide, outputs do. Seven components cover it all.',learn:`
## system | Input, process, output | 1.6.1, 1.6.2, 1.6.3
# Input, process, output
Every electronic system has three stages.
@flow Input: senses a change > Process: decides what to do > Output: does something
In a night light, a light sensor is the input, a transistor or microcontroller is the process, and an LED is the output.
| Component | Stage | Job |
| **LDR** | Input | Senses **light** |
| **Thermistor** | Input | Senses **temperature** |
| **Switch** | Input or control | Turns the circuit on or off |
| **Resistor** | Control | **Reduces the current** |
| **Transistor** | Process | An electronic switch, turned on by a small current |
| **Buzzer** | Output | Makes **sound** |
| **LED** | Output | Gives **light** |

## sensors | Sensors | 1.6.1
# Sensors
**Resistance** is how hard it is for current to flow. A sensor changes its resistance when its surroundings change.
@versus Light-dependent resistor (LDR) | Thermistor <<
< **Bright:** low resistance, more current
< **Dark:** high resistance, less current
< Used in street lights, night lights
> **Hot:** low resistance, more current
> **Cold:** high resistance, less current
> Used in ovens, fridges, fire alarms
>>
Both follow the same pattern: **more** light or heat means **less** resistance.
~ This is the most common kind of thermistor, called NTC. A few work the other way round.
!!! How to answer: “Explain how an LDR could turn on the bike light”
M. When it gets dark, the resistance of the LDR **increases**
M. The circuit senses this change, and switches on the **LED**
M. so the cyclist can be seen without having to press a switch.
!!!

## control | Control components | 1.6.2
# Control components
### Switches
- **Push-to-make:** on only while you hold it, as in a doorbell.
- **Toggle or rocker:** stays on until you change it, as in a light switch.
### Resistors
A **resistor** limits the current. An LED needs one in series with it, because too much current would burn it out.
### Transistors
A **transistor** is a switch with no moving parts. It has three legs: **base**, **collector** and **emitter**. A tiny current into the base lets a much larger current flow from the collector to the emitter. That is how a weak signal from a sensor can turn on a motor.

## outputs | Outputs | 1.6.3
# Outputs
| Output | Good | Bad |
| **LED** (light-emitting diode) | Uses little power, lasts a long time, stays cool | Works only **one way round**, and needs a resistor |
| **Buzzer** | Heard without looking, so it helps people with sight loss | No use to deaf users, and can annoy others |
Some products use **both**, so that everyone is warned.
`,recap:`
# Stages
- Input, [[process]], [[output]].
# Sensors
- LDR senses [[light]]. In the dark its resistance is [[high]].
- Thermistor senses [[temperature]]. When hot its resistance is [[low]].
# Control
- Limits the current: [[resistor]].
- Electronic switch: [[transistor]].
- Its legs: [[base, collector, emitter]].
# Outputs
- Light: [[LED]]. It works [[one way round]] and needs a [[resistor]].
- Sound: [[buzzer]].
`,quiz:`
? What happens to an LDR when it gets dark? @1.6.1
= Its resistance rises
- Its resistance falls
- It gives out light
- It gets hotter
> So less current flows.
? Which component senses temperature? @1.6.1
= Thermistor
- Transistor
- LDR
- Resistor
> Think “thermo” for heat.
? Why is a resistor used with an LED? @1.6.2
= To limit the current
- To make it brighter
- To change its colour
- To sense the light
> Too much current would burn it out.
? What does a transistor act as? @1.6.2
= An electronic switch
- A light sensor
- A small battery
- A sound output
> A small current controls a larger one.
? Which leg of a transistor receives the small control current? @1.6.2
= Base
- Collector
- Emitter
- Anode
> The base turns it on.
? Which of these is an output? @1.6.3
= Buzzer
- LDR
- Thermistor
- Push switch
> It makes sound.
? Why might an LED not light even though the circuit is complete? @1.6.3
= It is connected the wrong way round
- It has a resistor beside it
- It is placed in a dark room
- It is connected to a battery
> Current passes through a diode in one direction only.
? Which switch suits a doorbell? @1.6.2
= Push-to-make
- Rocker
- Toggle
- Slide
> It is on only while you press it.
`,exam:`
# A fridge alarm @1.6.1, 1.6.3
An alarm sounds if a fridge gets too warm.
(q) Name a suitable input component and a suitable output component.
(a) The input is a thermistor and the output is a buzzer.
- Thermistor
- Buzzer
(q) Explain how the input component senses that the fridge is too warm.
(a) As the temperature rises, the resistance of the thermistor falls, so more current flows and the circuit can detect the change.
- Resistance changes (falls) as temperature rises
- So the current or signal changes
# A cupboard light @1.6.2, 1.6.3
A small light inside a wooden cupboard uses an LED.
(q) Explain one reason why an LED is suitable.
(a) An LED uses very little power, so the battery lasts a long time before it needs changing.
- Low power, stays cool or small
- Linked to battery life or safety near wood
(q) State the purpose of the resistor in the circuit.
(a) It limits the current so that the LED is not damaged.
- Limits current, or protects the LED
`});
