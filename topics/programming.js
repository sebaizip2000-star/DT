topic('programming',{lead:'Reading, drawing and correcting the flowcharts that control a product.',learn:`
## micro | Microcontrollers | 1.7.1, 1.7.2
# Microcontrollers
A **microcontroller** is a tiny computer on a chip. It reads the inputs, follows a **program**, and controls the outputs.
- One chip can do the work of many components, so the circuit is **smaller**.
- The program can be **changed** without building a new circuit.
- It needs a computer to program it, and someone who knows how.

## flow | Flowcharts | 1.7.1
# Flowcharts
A **flowchart** shows the steps in order. Each shape has its own meaning.
| Shape | Means | Example |
| **Rounded ends** | Start or stop | Start |
| **Sloping sides** (parallelogram) | Input or output | Turn LED on |
| **Rectangle** | Process, such as a delay | Wait 5 seconds |
| **Diamond** | Decision, with **Yes** and **No** exits | Is it dark? |
@fig flowchart
!!! How to answer: “Complete the flowchart” (up to 6 marks)
M. The correct **shape** for each step
M. A **question** in every diamond
M. **Yes** and **No** written on both exits
M. **Arrows** on every line
M. A line **looping back**, so that it checks again.
Forgetting the loop is easy to do. Without it, the product checks once and never again.
!!!

## routines | Inputs, delays, loops, counts | 1.7.2, 1.7.3, 1.7.4
# Building blocks of a program
### Digital and analogue inputs
A **digital** input has only two values: on or off. A push switch is digital.
An **analogue** input can have **any value** in a range. A light sensor is analogue, so the program compares the reading with a set number, called a **threshold**.
For example: is the light level below 40? If yes, turn the lamp on.
### Three routines
| Routine | What it does | Example |
| **Delay** (wait) | Pauses the program | Keep the light on for 30 seconds |
| **Loop** | Repeats steps, for ever or a set number of times | Flash until the switch is pressed |
| **Count** | Adds one each time something happens | Stop after 10 flashes |
### Example: flash an LED five times
1. Start. Set the **count** to 0.
2. Turn the LED **on**. **Wait** 1 second.
3. Turn the LED **off**. **Wait** 1 second.
4. Add **1** to the count.
5. Is the count equal to 5? **No**: go back to step 2. **Yes**: stop.
Each flash needs **two** delays. If you leave out the second, the LED comes straight back on and you never see it go off.
`,recap:`
# Shapes
- Start or stop: [[rounded ends]].
- Input or output: [[parallelogram]].
- Process or delay: [[rectangle]].
- Decision: [[diamond]], with [[Yes and No]] exits.
# Inputs
- On or off only: [[digital]].
- Any value in a range: [[analogue]].
- The set number it is compared with: [[threshold]].
# Routines
- Pause: [[delay]]. Repeat: [[loop]]. Add one each time: [[count]].
- Flashing needs [[two delays]].
`,quiz:`
? Which shape shows a decision? @1.7.1
= Diamond
- Rectangle
- Parallelogram
- Circle
> It has a Yes and a No exit.
? Which shape shows “Turn buzzer on”? @1.7.1
= Parallelogram
- Diamond
- Rectangle
- Rounded ends
> It is an output.
? Which input is analogue? @1.7.3
= Light sensor
- Push switch
- Toggle switch
- Tilt switch
> It can give any value in a range.
? What does a loop do? @1.7.4
= Repeats steps
- Stops the program
- Pauses the program
- Adds one to a number
> Pausing is a delay.
? Why does a night light program need to loop back? @1.7.2
= So it keeps checking the light level
- So the LED uses less electricity
- So the program starts more quickly
- So it needs only one component
> Without a loop it checks once only.
? What is a threshold? @1.7.3
= A set value the reading is compared with
- The time between two flashes
- The highest speed of the program
- The first box in a flowchart
> For example, “below 40 is dark”.
? What is an advantage of a microcontroller? @1.7.2
= The program can be changed
- It needs no power supply
- It works without inputs
- It never needs testing
> There is no need to build a new circuit.
? An LED must flash 10 times and then stop. Which routine is essential? @1.7.4
= A count
- A thermistor
- A second LED
- A longer wire
> The program must know when it reaches 10.
`,exam:`
# A hand dryer @1.7.1, 1.7.2, 1.7.4
A hand dryer has a sensor that detects hands. When hands are detected, a fan runs for 20 seconds and then stops. The dryer then waits for the next person.
(q) Describe or draw a flowchart that would control the dryer. (6)
(a) **Start** (rounded box). Then a diamond: **Hands detected?** The **No** exit goes back to just before the diamond.
(a) The **Yes** exit goes to a parallelogram, **Turn fan on**, then a rectangle, **Wait 20 seconds**, then a parallelogram, **Turn fan off**.
(a) A line then **loops back** to the diamond.
- Start, joined to a decision about hands
- No loops back to the decision
- Yes leads to fan on
- Delay of 20 seconds
- Fan off
- Loops back to check again, with arrows
# A greenhouse fan @1.7.3
A program turns on a fan when a greenhouse gets hotter than 28 °C.
(q) State whether the temperature sensor is an analogue or a digital input, and give a reason.
(a) It is analogue, because the temperature can have any value and not just on or off.
- Analogue
- Can have a range of values
`});
