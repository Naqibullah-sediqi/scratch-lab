/* ============================================================
   Scratch Lab - extra project levels (based on the book's project sections).
   Each entry has `after` = the name of the level it follows.
   The levels are merged into LAB.levels and renumbered at load time.
   ============================================================ */
(function () {
  const extra = [
  {
    after: "Hello, Scratch!", name: "Your First Game", emoji: "🏓", color: "#ff8c1a",
    topic: "Backdrop, paddle, ball, bouncing and sound effects",
    badge: { name: "Game Starter", emoji: "🎮", text: "You planned and built your very first game!" },
    lesson: [
      { title: "Big games, small steps", emoji: "🪜", text: `<p>Every game, even a huge one, is made by adding <b>one small piece at a time</b>. Professional game makers do the same thing!</p><p>Our first game is a <b>paddle and ball</b> game. The plan has four steps:</p><ol><li>Choose a backdrop.</li><li>Add a paddle and a ball sprite.</li><li>Make the ball move and bounce.</li><li>Add sounds to make it fun.</li></ol><p>After each step, click the green flag and <b>test</b>. Testing often means you find mistakes while they are still tiny.</p>`, tip: "Write your plan on paper before you open Scratch. A plan is the first block of every project." },
      { title: "Step 1: the backdrop", emoji: "🖼️", text: `<p>The <b>backdrop</b> is the picture behind everything. Use the <b>Backdrops tab</b> to paint one or pick one from the library.</p><p>A game backdrop should be <b>simple</b>. If it is too busy, you will not see the ball! Use a calm colour, and maybe a line near the bottom to show where the ground is.</p><p>Remember: backdrops cannot move or run scripts of their own. They only sit at the back and look pretty.</p>` },
      { title: "Step 2: paddle and ball", emoji: "🏏", text: `<p>Add two sprites: a long thin <b>Paddle</b> and a round <b>Ball</b>. You can paint them yourself in the Paint Editor.</p><p>The Paint Editor has a hidden trick: the <b>center point</b> of a costume is where the sprite spins and where "go to x y" places it. If your sprite turns in a strange way, set its center with the crosshair tool.</p><p>Give each sprite a clear name in the sprite info box, like <b>Paddle</b> and <b>Ball</b>. Good names make big projects easy to read.</p>` },
      { title: "Step 3: get the paddle moving", emoji: "⌨️", text: `<p>The paddle should follow the keyboard. We put the key check inside a <b>forever</b> loop so it keeps looking while the game runs.</p>`, script: `ev when 🏁 clicked
mo go to x: (0) y: (-150)
ctl forever
  ctl if {se key [right arrow v] pressed?} then
    mo change x by (10)
  ctl if {se key [left arrow v] pressed?} then
    mo change x by (-10)`, tip: "Changing x by a negative number moves left. Try 15 instead of 10 to make the paddle faster." },
      { title: "Step 3 again: a bouncing ball", emoji: "⚽", text: `<p>The ball needs three ideas: <b>start</b> pointing somewhere, <b>move</b> a little each time, and <b>bounce</b> off the walls. Scratch has a block for the last one: <b>if on edge, bounce</b>.</p><p>To bounce off the paddle, we use a sensing block that asks <b>touching Paddle?</b> and then turns the ball around.</p>`, script: `ev when 🏁 clicked
mo go to x: (0) y: (100)
mo point in direction (45)
ctl forever
  mo move (6) steps
  mo if on edge, bounce
  ctl if {se touching [Paddle v] ?} then
    mo point in direction (op pick random (-45) to (45))`, run: { script: `ev when 🏁 clicked
mo go to x: (0) y: (0)
mo point in direction (45)
ctl repeat (10)
  mo move (20) steps
  mo turn ↻ (15) degrees` } },
      { title: "Step 4: sounds and polish", emoji: "🔊", text: `<p>Sound turns a plain game into one that <b>feels</b> alive. Add a <b>start sound</b> block when the ball hits the paddle, and another one when it touches the bottom.</p><p>Polish ideas to try next: a score counter, a game-over message, a faster ball as time passes. You will learn variables in a later level, so come back and add a score!</p><p>Congratulations: you just used <b>events</b>, <b>motion</b>, <b>control</b>, <b>sensing</b> and <b>sound</b> in one project.</p>` },
    ],
    practice: [
      { type: "quiz", q: "Why do we put the key checks inside a <b>forever</b> loop?", options: ["To make the sprite bigger", "So the game keeps checking the keys while it runs", "To change the backdrop", "To save the project"], answer: 1, why: "Without the loop, Scratch would check the keys only once and then stop." },
      { type: "quiz", q: "Which block makes the ball turn around when it reaches the Stage border?", options: ["move 10 steps", "if on edge, bounce", "go to x: y:", "hide"], answer: 1, why: "“if on edge, bounce” flips the direction at the border." },
      { type: "quiz", q: "Which key press should move the paddle left?", script: `ctl if {se key [left arrow v] pressed?} then
  mo change x by (__)`, options: ["10", "-10", "0", "180"], answer: 1, why: "A negative change in x moves the sprite to the left." },
      { type: "fill", q: "The ball starts at x = 0 and moves 6 steps right, three times. What is its x now?", script: `mo go to x: (0) y: (0)
mo point in direction (90)
ctl repeat (3)
  mo move (6) steps`, answer: "18", why: "6 × 3 = 18 steps to the right." },
      { type: "order", q: "Put the blocks in the right order to start the ball moving and bouncing.", blocks: ["ev when 🏁 clicked", "mo go to x: (0) y: (0)", "ctl forever", "  mo move (6) steps", "  mo if on edge, bounce"] },
      { type: "build", q: "Build the paddle and ball game in real Scratch.", steps: ["Choose or paint a simple backdrop", "Add a Paddle sprite and a Ball sprite", "Make the paddle move with the arrow keys", "Make the ball move and bounce off the edge and the paddle", "Add a sound when the ball hits the paddle"] },
    ],
  },
  {
    after: "Draw with the Pen", name: "Clones & Catching Games", emoji: "🍎", color: "#e64d4d",
    topic: "Clones, falling objects, collecting and catching",
    badge: { name: "Clone Commander", emoji: "👯", text: "You can make one sprite into a whole crowd!" },
    lesson: [
      { title: "One sprite, many copies", emoji: "👯", text: `<p>Imagine a game with 50 falling apples. Would you draw 50 sprites? No way! Scratch lets one sprite make <b>clones</b>, which are copies that appear on the Stage while the game runs.</p><p>Clones are great for rain, coins, bullets, stars, and enemies. All clones share the same costumes and scripts as the original sprite.</p>` },
      { title: "The three clone blocks", emoji: "🧬", text: `<p>Only three blocks are needed:</p><ul><li><b>create clone of myself</b> makes a copy.</li><li><b>when I start as a clone</b> is a hat block: the script under it runs for each new clone.</li><li><b>delete this clone</b> removes a clone when it is no longer needed.</li></ul><p>Always delete clones you do not need. Too many clones make your project slow.</p>`, script: `ev when 🏁 clicked
ctl forever
  ctl create clone of [myself v]
  ctl wait (1) seconds

ctl when I start as a clone
  mo go to x: (op pick random (-200) to (200)) y: (170)` },
      { title: "Make the apples fall", emoji: "🍏", text: `<p>Each clone starts at the top at a random x position, and then falls by changing y a little at a time. When it reaches the bottom, it deletes itself.</p><p>The <b>repeat until</b> loop is perfect here: keep falling <b>until</b> something happens.</p>`, script: `ctl when I start as a clone
mo go to x: (op pick random (-200) to (200)) y: (170)
ctl repeat until {op (mo y position) < (-160)}
  mo change y by (-5)
ctl delete this clone` },
      { title: "Catching: touching the basket", emoji: "🧺", text: `<p>To catch an apple, the clone checks if it is <b>touching the Basket</b>. If it is, the player earns a point, and the clone disappears.</p><p>You will use a <b>variable</b> called score. You already know how: <b>set score to 0</b> at the start, and <b>change score by 1</b> for every catch.</p>`, script: `ctl when I start as a clone
ctl repeat until {op {se touching [Basket v] ?} or {op (mo y position) < (-160)}}
  mo change y by (-5)
ctl if {se touching [Basket v] ?} then
  va change [score v] by (1)
ctl delete this clone` },
      { title: "Get the money", emoji: "💰", text: `<p>Another classic: a coin sprite sits at a random place. When the player touches it, it jumps to a new place and the score goes up.</p><p>This uses only what you know: <b>forever</b>, <b>if touching</b>, <b>go to random position</b> and <b>change score by 1</b>. Many games are just a few simple ideas mixed together!</p>`, script: `ev when 🏁 clicked
ctl forever
  ctl if {se touching [Player v] ?} then
    va change [score v] by (1)
    mo go to x: (op pick random (-200) to (200)) y: (op pick random (-150) to (150))` },
    ],
    practice: [
      { type: "quiz", q: "Which block copies a sprite while the game is running?", options: ["create clone of myself", "duplicate costume", "next costume", "broadcast clone"], answer: 0, why: "“create clone of myself” makes a new copy on the Stage." },
      { type: "quiz", q: "Which hat block runs a script for every new clone?", options: ["when 🏁 clicked", "when I start as a clone", "when I receive clone", "when this sprite clicked"], answer: 1, why: "Each clone starts its own copy of the script under that hat." },
      { type: "quiz", q: "Why should a falling apple <b>delete this clone</b> at the bottom?", options: ["To make the apple red", "Too many leftover clones slow the game down", "Because Scratch forbids clones at the bottom", "To change the backdrop"], answer: 1, why: "Cleaning up unused clones keeps the project fast." },
      { type: "fill", q: "An apple starts at y = 170 and falls 5 steps per loop. After 10 loops, what is y?", script: `mo go to x: (0) y: (170)
ctl repeat (10)
  mo change y by (-5)`, answer: "120", why: "10 × 5 = 50, and 170 − 50 = 120." },
      { type: "order", q: "Order the blocks so a clone falls and then disappears.", blocks: ["ctl when I start as a clone", "mo go to x: (0) y: (170)", "ctl repeat until {op (mo y position) < (-160)}", "  mo change y by (-5)", "ctl delete this clone"] },
      { type: "build", q: "Make a Catch the Apples game in real Scratch.", steps: ["Add a Basket sprite that moves with the left and right arrows", "Add an Apple sprite that creates a clone every second", "Make each clone fall from a random place", "Add 1 to score when a clone touches the Basket", "Delete clones at the bottom"] },
    ],
  },
  {
    after: "Looks & Sounds", name: "Stage Show Projects", emoji: "🎆", color: "#b84dff",
    topic: "Dancing sprites, music beats and fireworks",
    badge: { name: "Show Director", emoji: "🎬", text: "You can direct a full stage show with sound and light!" },
    lesson: [
      { title: "Be the director", emoji: "🎬", text: `<p>In this level we put <b>Looks</b>, <b>Sound</b>, and <b>Control</b> blocks together to make two shows: a <b>dance party</b> and a <b>fireworks display</b>.</p><p>The big idea is <b>timing</b>. Things must happen at the right moment, and sound and movement must stay in step.</p>` },
      { title: "Dancing with costumes", emoji: "💃", text: `<p>A dancer sprite usually has several costumes, each with the body in a different pose. Switching quickly between them looks like movement, just like a flip book.</p>`, script: `ev when 🏁 clicked
ctl forever
  lo next costume
  ctl wait (0.3) seconds`, tip: "A shorter wait makes the dance faster. Try 0.1!" },
      { title: "Drums and beats", emoji: "🥁", text: `<p>The sound blocks include <b>play drum for beats</b>, <b>play note for beats</b>, and <b>set tempo</b>. A <b>beat</b> is a unit of musical time. At a higher tempo, beats pass faster.</p><p>Put a drum in the same loop as the costume change, and the dancer moves to the rhythm.</p>`, script: `ev when 🏁 clicked
so set tempo to (120)
ctl forever
  so play drum [1 v] for (0.5) beats
  lo next costume` },
      { title: "Sending the same message to all dancers", emoji: "📢", text: `<p>With several dancers, you want them to start together. A <b>broadcast</b> is like a shout across the Stage that every sprite hears.</p>`, script: `ev when [space v] key pressed
ev broadcast [dance v]

ev when I receive [dance v]
ctl repeat (8)
  lo next costume
  ctl wait (0.25) seconds` },
      { title: "Fireworks", emoji: "🎇", text: `<p>Fireworks use clones, random numbers and effects together. Each clone flies up to a random height, grows, changes colour and fades away.</p><p>The <b>change effect</b> block with <b>ghost</b> makes a sprite more see-through every time, so it fades out smoothly.</p>`, script: `ctl when I start as a clone
mo go to x: (op pick random (-180) to (180)) y: (-170)
ctl repeat (30)
  mo change y by (8)
ctl repeat (20)
  lo change [ghost v] effect by (5)
  lo change size by (4)
ctl delete this clone` },
    ],
    practice: [
      { type: "quiz", q: "How does a sprite look like it is dancing?", options: ["It deletes itself", "It switches between costumes quickly", "It changes the backdrop", "It plays a drum"], answer: 1, why: "Quick costume changes are like the pages of a flip book." },
      { type: "quiz", q: "What does a higher <b>tempo</b> do?", options: ["Makes beats pass faster", "Makes the sprite bigger", "Makes the sound quieter", "Stops the music"], answer: 0, why: "Tempo is the speed of the beat." },
      { type: "quiz", q: "Which effect makes a sprite fade away?", options: ["color", "ghost", "whirl", "fisheye"], answer: 1, why: "The ghost effect adds transparency." },
      { type: "fill", q: "Tempo is 60 beats per minute. How many seconds does <b>1 beat</b> last?", script: `so set tempo to (60)
so play drum [1 v] for (1) beats`, answer: "1", why: "60 beats in 60 seconds means one beat per second." },
      { type: "order", q: "Make all dancers start together when you press space.", blocks: ["ev when [space v] key pressed", "ev broadcast [dance v]"] },
      { type: "build", q: "Make a dance party in real Scratch.", steps: ["Add a dancer sprite with at least two costumes", "Make it change costume in a forever loop", "Add a drum beat in the same loop", "Add a second dancer that starts when it receives “dance”"] },
    ],
  },
  {
    after: "Variables: Memory Boxes", name: "Science with Variables", emoji: "🔬", color: "#2fb2a3",
    topic: "Monitors, simulations, flowers and circles",
    badge: { name: "Young Scientist", emoji: "🧪", text: "You turned variables into science simulations!" },
    lesson: [
      { title: "Variables show things", emoji: "📺", text: `<p>A variable can show itself on the Stage with a <b>monitor</b>. Tick the box next to the variable, and a little display shows its value live. You can choose a <b>normal readout</b>, a <b>large readout</b>, or a <b>slider</b>.</p><p>With a slider, the player can change the number just by dragging, and the project reacts at once.</p>` },
      { title: "A circuit simulation", emoji: "⚡", text: `<p>Electricity follows a simple rule called <b>Ohm's law</b>: voltage = current × resistance. If you know two numbers, you can calculate the third.</p><p>Make two slider variables, <b>current</b> and <b>resistance</b>, and a third variable that is calculated. Move the sliders, and watch the answer change!</p>`, script: `ev when 🏁 clicked
ctl forever
  va set [voltage v] to (op (va current) * (va resistance))` },
      { title: "Volume of a sphere", emoji: "🔵", text: `<p>The volume of a sphere is <b>4/3 × 3.14 × radius × radius × radius</b>. In Scratch you can build this formula from operator blocks, then draw a circle whose size follows the radius slider.</p><p>Seeing the number and the picture change together helps your brain understand the formula.</p>`, script: `va set [volume v] to (op (op (4) / (3)) * (op (3.14) * (op (va radius) * (op (va radius) * (va radius)))))` },
      { title: "Drawing a flower", emoji: "🌸", text: `<p>Remember turning and repeating from the pen levels? A flower with <b>petals</b> is a pen drawing where we change one number: the angle.</p><p>Make a variable <b>petals</b>. The sprite draws a petal, then turns by <b>360 ÷ petals</b> degrees. More petals means a fuller flower.</p>`, script: `ev when 🏁 clicked
pen pen down
ctl repeat (va petals)
  ctl repeat (2)
    mo move (60) steps
    mo turn ↻ (60) degrees
    mo move (60) steps
    mo turn ↻ (120) degrees
  mo turn ↻ (op (360) / (va petals)) degrees` },
      { title: "Sunflower seeds", emoji: "🌻", text: `<p>Look at the middle of a sunflower: the seeds are arranged in a spiral. Nature uses a special turning angle of about <b>137.5 degrees</b> for each new seed.</p><p>A loop that moves a little further out each time while turning 137.5 degrees draws the same pattern. It is a lovely example of maths hiding in nature.</p>`, script: `ev when 🏁 clicked
va set [n v] to (1)
ctl repeat (200)
  mo move (op (va n) / (4)) steps
  pen stamp
  mo turn ↻ (137.5) degrees
  va change [n v] by (1)` },
    ],
    practice: [
      { type: "quiz", q: "What does ticking the box next to a variable do?", options: ["Deletes it", "Shows a monitor on the Stage", "Makes it a list", "Resets it to 0"], answer: 1, why: "The monitor displays the live value on the Stage." },
      { type: "fill", q: "Current is 2 and resistance is 5. What is voltage?", script: `va set [voltage v] to (op (2) * (5))`, answer: "10", why: "Voltage = current × resistance = 2 × 5 = 10." },
      { type: "fill", q: "A flower has 6 petals. How many degrees does the sprite turn between petals? (360 ÷ petals)", answer: "60", why: "360 ÷ 6 = 60." },
      { type: "quiz", q: "Which control is best when the player should drag a number up and down?", options: ["Large readout", "Normal readout", "Slider", "Delete"], answer: 2, why: "A slider lets the player change the value by dragging." },
      { type: "order", q: "Draw a spiral of dots: put the blocks in order.", blocks: ["ev when 🏁 clicked", "va set [n v] to (1)", "ctl repeat (200)", "  mo move (va n) steps", "  pen stamp", "  mo turn ↻ (137.5) degrees", "  va change [n v] by (1)"] },
      { type: "build", q: "Build an Ohm's law simulator in real Scratch.", steps: ["Make variables current, resistance and voltage", "Show current and resistance as sliders", "Calculate voltage in a forever loop", "Add a lamp sprite that gets bigger when voltage is higher"] },
    ],
  },
  {
    after: "Making Decisions", name: "Decision Games", emoji: "🎯", color: "#e5568f",
    topic: "Guessing, classifying, line following and equations",
    badge: { name: "Game Brain", emoji: "🧠", text: "You made games that decide for themselves!" },
    lesson: [
      { title: "Games that think", emoji: "🤔", text: `<p>You know <b>if</b>, <b>if/else</b>, <b>and</b>, <b>or</b>, and <b>not</b>. In this level we use them in four mini projects. In every one, the computer <b>compares</b> something and then <b>chooses</b> what to do.</p>` },
      { title: "Guess my coordinates", emoji: "📍", text: `<p>The computer hides a point by picking random x and y. You click on the Stage to guess. If your guess is close in both x and y, you win.</p><p>The key is checking a <b>range</b>: your x is within 20 of the secret x. That means <b>x > secret − 20 and x < secret + 20</b>.</p>`, script: `ctl if {op {op (se mouse x) > (op (va secretX) - (20))} and {op (se mouse x) < (op (va secretX) + (20))}} then
  lo say [Hot!]
ctl else
  lo say [Cold!]` },
      { title: "Triangle classification", emoji: "🔺", text: `<p>A triangle with three equal sides is <b>equilateral</b>. With two equal sides it is <b>isosceles</b>. With none equal it is <b>scalene</b>.</p><p>Ask for three side lengths and use <b>nested if/else</b> blocks: check the biggest group first, then the next.</p>`, script: `ctl if {op {op (va a) = (va b)} and {op (va b) = (va c)}} then
  lo say [Equilateral]
ctl else
  ctl if {op {op (va a) = (va b)} or {op (va b) = (va c)}} then
    lo say [Isosceles]
  ctl else
    lo say [Scalene]` },
      { title: "Line follower", emoji: "🚗", text: `<p>A line-following car senses the colour under it. If it sees the line, it goes straight. If not, it turns to look for the line.</p><p>It is the same idea real robots use!</p>`, script: `ev when 🏁 clicked
ctl forever
  mo move (3) steps
  ctl if {se touching color [#000000] ?} then
    mo turn ↻ (3) degrees
  ctl else
    mo turn ↺ (3) degrees` },
      { title: "Equation of a line", emoji: "📈", text: `<p>The equation <b>y = m × x + b</b> describes a straight line. Let the player choose <b>m</b> and <b>b</b>, then draw the line by moving x from left to right and calculating y each time.</p><p>If the player is asked to guess the equation of a drawn line, <b>if/else</b> can tell them if they were right.</p>`, script: `ev when 🏁 clicked
pen pen down
va set [x v] to (-240)
ctl repeat (480)
  mo go to x: (va x) y: (op (op (va m) * (va x)) + (va b))
  va change [x v] by (1)` },
    ],
    practice: [
      { type: "quiz", q: "A triangle has sides 5, 5, 8. What kind is it?", options: ["Equilateral", "Isosceles", "Scalene"], answer: 1, why: "Exactly two sides match, so it is isosceles." },
      { type: "quiz", q: "Which check says x is between 10 and 20?", options: ["x > 10 or x < 20", "x > 10 and x < 20", "not (x > 10)", "x = 15"], answer: 1, why: "Both conditions must be true, so use and." },
      { type: "fill", q: "m = 2, b = 1 and x = 3. What is y in y = m × x + b?", answer: "7", why: "2 × 3 + 1 = 7." },
      { type: "fill", q: "The secret x is 100 and the allowed gap is 20. What is the smallest whole x that counts as a win? (x must be bigger than secret − 20)", answer: "81", why: "100 − 20 = 80, and x must be bigger than 80, so 81." },
      { type: "order", q: "Order the blocks for a car that goes straight on black and turns when not.", blocks: ["ev when 🏁 clicked", "ctl forever", "  mo move (3) steps", "  ctl if {se touching color [#000000] ?} then", "    mo turn ↻ (3) degrees"] },
      { type: "build", q: "Make a hot-and-cold guessing game in real Scratch.", steps: ["Pick a random secret x and y", "Ask the player to click a place", "Say Hot if both x and y are close", "Say Cold otherwise", "Count the number of guesses"] },
    ],
  },
  {
    after: "Loop-de-Loops", name: "Recursion & Simulations", emoji: "⏰", color: "#3a86ff",
    topic: "Recursion, clocks, shooting and physics",
    badge: { name: "Simulation Star", emoji: "🌠", text: "You simulated clocks, falling objects and flying balls!" },
    lesson: [
      { title: "A block that calls itself", emoji: "🪞", text: `<p>Stand between two mirrors and you see yourself again and again. A <b>recursive</b> procedure works the same way: it <b>calls itself</b>.</p><p>There must always be a <b>stopping rule</b>. Otherwise, it would go on forever. Recursion with a stop rule is a different way of repeating.</p>`, script: `my define countdown (n)
ctl if {op (n) > (0)} then
  lo say (n) for (1) seconds
  my countdown (op (n) - (1))` },
      { title: "Drawing a tree", emoji: "🌳", text: `<p>A tree is a trunk with two smaller trees on top. That sentence describes <b>recursion</b>! Each branch is drawn by the same procedure, but a bit shorter.</p>`, script: `my define tree (size)
ctl if {op (size) > (8)} then
  mo move (size) steps
  mo turn ↻ (25) degrees
  my tree (op (size) * (0.7))
  mo turn ↺ (50) degrees
  my tree (op (size) * (0.7))
  mo turn ↻ (25) degrees
  mo move (op (0) - (size)) steps` },
      { title: "An analog clock", emoji: "🕒", text: `<p>Sensing blocks can tell you the current <b>hour</b>, <b>minute</b>, and <b>second</b>. A clock hand is a sprite that points in a direction. A full circle is 360 degrees, so:</p><ul><li>second hand: <b>seconds × 6</b> degrees</li><li>minute hand: <b>minutes × 6</b></li><li>hour hand: <b>hours × 30</b></li></ul>`, script: `ev when 🏁 clicked
ctl forever
  mo point in direction (op (se current [second v]) * (6))` },
      { title: "Bird shooter", emoji: "🐦", text: `<p>A shooter game mixes ideas you already know: a bird sprite flies across using a loop, a target follows the mouse, and when you click on the bird, the score goes up and the bird goes away.</p>`, script: `ev when 🏁 clicked
ctl forever
  mo go to x: (-230) y: (op pick random (-100) to (150))
  ctl repeat until {se touching [edge v] ?}
    mo change x by (6)
    ctl if {op {se mouse down?} and {se touching [mouse-pointer v] ?}} then
      va change [score v] by (1)
      mo go to x: (-230) y: (op pick random (-100) to (150))` },
      { title: "Free fall and projectiles", emoji: "☄️", text: `<p>When you drop a ball it goes faster and faster. The speed increases by gravity every moment. In Scratch: keep a <b>speed</b> variable, and every loop <b>change speed by -1</b> and then <b>change y by speed</b>.</p><p>For a thrown ball, we keep two speeds: <b>across</b> that never changes, and <b>up</b> that gradually becomes negative. The path is a beautiful curve!</p>`, script: `ev when 🏁 clicked
va set [vy v] to (15)
va set [vx v] to (4)
ctl repeat until {op (mo y position) < (-170)}
  mo change x by (va vx)
  mo change y by (va vy)
  va change [vy v] by (-1)` },
    ],
    practice: [
      { type: "quiz", q: "What must every recursive procedure have?", options: ["A sound", "A stopping rule", "A big sprite", "A random number"], answer: 1, why: "Without a stopping rule it would call itself forever." },
      { type: "fill", q: "The second hand is at 15 seconds. What direction (degrees) should it point? (seconds × 6)", answer: "90", why: "15 × 6 = 90, pointing right." },
      { type: "fill", q: "The hour is 4. What direction should the hour hand point? (hours × 30)", answer: "120", why: "4 × 30 = 120 degrees." },
      { type: "fill", q: "vy starts at 15 and drops by 1 each loop. What is vy after 5 loops?", script: `va set [vy v] to (15)
ctl repeat (5)
  va change [vy v] by (-1)`, answer: "10", why: "15 − 5 = 10." },
      { type: "order", q: "Make a ball that falls faster and faster.", blocks: ["ev when 🏁 clicked", "va set [speed v] to (0)", "ctl repeat until {op (mo y position) < (-170)}", "  va change [speed v] by (-1)", "  mo change y by (va speed)"] },
      { type: "build", q: "Build a working analog clock in real Scratch.", steps: ["Make a Second hand sprite with its center at one end", "Point it using seconds × 6", "Add a Minute hand using minutes × 6", "Add an Hour hand using hours × 30"] },
    ],
  },
  {
    after: "Word Wizard", name: "Word Game Projects", emoji: "🔤", color: "#f2a900",
    topic: "Pig Latin, spell fixing, unscrambling and binary numbers",
    badge: { name: "Word Master", emoji: "📝", text: "You can pull words apart and put them back together!" },
    lesson: [
      { title: "Taking words apart", emoji: "🧵", text: `<p>A word is a <b>string</b>, a row of letters. Scratch lets you look at <b>letter n of word</b> and ask for the <b>length of word</b>. With a loop and a counter, you can visit every letter.</p>`, script: `va set [i v] to (1)
ctl repeat (op length of (va word))
  lo say (op letter (va i) of (va word)) for (0.5) seconds
  va change [i v] by (1)` },
      { title: "Pig Latin", emoji: "🐷", text: `<p>Pig Latin is a silly secret language. A simple version: move the first letter to the end and add <b>ay</b>. So <b>cat</b> becomes <b>atcay</b>.</p><p>To get the rest of the word without its first letter, loop through letters from 2 to the end and <b>join</b> them together.</p>`, script: `va set [result v] to []
va set [i v] to (2)
ctl repeat (op (op length of (va word)) - (1))
  va set [result v] to (op join (va result) (op letter (va i) of (va word)))
  va change [i v] by (1)
va set [result v] to (op join (va result) (op join (op letter (1) of (va word)) [ay]))` },
      { title: "Fix my spelling", emoji: "🧐", text: `<p>A spell fixer looks at every letter of the sentence and swaps the wrong ones. For example, it can turn every <b>k</b> into a <b>c</b>. Build the answer string one letter at a time, using if/else to decide what to add.</p>`, script: `ctl repeat (op length of (va text))
  ctl if {op (op letter (va i) of (va text)) = [k]} then
    va set [out v] to (op join (va out) [c])
  ctl else
    va set [out v] to (op join (va out) (op letter (va i) of (va text)))
  va change [i v] by (1)` },
      { title: "Unscramble", emoji: "🔀", text: `<p>In an unscramble game, the computer shows a word with the letters mixed up and the player types the real word. Mixing letters means choosing a <b>random letter position</b> over and over.</p><p>Compare the player's answer with the real word using <b>=</b>. Scratch ignores capital letters when comparing, which is handy.</p>` },
      { title: "Binary to decimal", emoji: "💻", text: `<p>Computers write numbers using only <b>0 and 1</b>, called <b>binary</b>. Each digit position is worth double the one to its right: 1, 2, 4, 8, 16…</p><p>For <b>1011</b>: 8 + 0 + 2 + 1 = <b>11</b>. A loop can go through each digit and add its value.</p>`, script: `va set [total v] to (0)
ctl repeat (op length of (va bits))
  va set [total v] to (op (op (va total) * (2)) + (op letter (va i) of (va bits)))
  va change [i v] by (1)` },
    ],
    practice: [
      { type: "fill", q: "What is <b>cat</b> in our simple Pig Latin?", answer: "atcay", why: "Move c to the end and add ay: a-t-c-a-y." },
      { type: "fill", q: "What is binary <b>101</b> in ordinary numbers?", answer: "5", why: "4 + 0 + 1 = 5." },
      { type: "fill", q: "What is binary <b>1111</b> in ordinary numbers?", answer: "15", why: "8 + 4 + 2 + 1 = 15." },
      { type: "quiz", q: "Which block tells you how many letters a word has?", options: ["join", "length of", "letter of", "pick random"], answer: 1, why: "“length of” counts the letters." },
      { type: "order", q: "Make the sprite say each letter of a word in turn.", blocks: ["va set [i v] to (1)", "ctl repeat (op length of (va word))", "  lo say (op letter (va i) of (va word)) for (0.5) seconds", "  va change [i v] by (1)"] },
      { type: "build", q: "Make a Pig Latin translator in real Scratch.", steps: ["Ask the player for a word", "Take the first letter and keep it aside", "Join the rest of the letters", "Add the first letter and “ay” to the end", "Say the result"] },
    ],
  },
  {
    after: "Lists & Collections", name: "List Projects & Sharing", emoji: "🌍", color: "#17a589",
    topic: "Lists in real programs, and sharing your work",
    badge: { name: "Project Pro", emoji: "🏆", text: "You can use lists in projects and share them with the world!" },
    lesson: [
      { title: "Lists in the real world", emoji: "📚", text: `<p>Where do lists appear in everyday apps? Music playlists, shopping carts, contact books, and high-score tables are all <b>lists</b>.</p><p>In Scratch, a list can keep words or numbers, and you can show it as a box on the Stage.</p>` },
      { title: "Walking through a list", emoji: "🚶", text: `<p>To visit each item, use a counter and <b>item i of list</b>. This pattern, set i to 1, repeat length times, then change i by 1, is one of the most common patterns in programming.</p>`, script: `va set [i v] to (1)
ctl repeat (li length of [names v])
  lo say (li item (va i) of [names v]) for (1) seconds
  va change [i v] by (1)` },
      { title: "A quiz that reads from lists", emoji: "❓", text: `<p>Keep questions in one list and answers in another. Question number 3 always matches answer number 3. Then one short script can ask <b>any</b> number of questions.</p>`, script: `va set [i v] to (1)
va set [score v] to (0)
ctl repeat (li length of [questions v])
  se ask (li item (va i) of [questions v]) and wait
  ctl if {op (se answer) = (li item (va i) of [answers v])} then
    va change [score v] by (1)
  va change [i v] by (1)` },
      { title: "Finding the biggest", emoji: "🥇", text: `<p>To find the biggest number, remember the best so far. Start with the first item, check each other item, and replace the best whenever you find something bigger.</p>` },
      { title: "Share your work", emoji: "🌐", text: `<p>When your project works, you can <b>share</b> it. Make a free Scratch account, click <b>Share</b>, and add a title, instructions and notes. Other kids can play and even <b>remix</b> it.</p><p>Be kind in comments, never share private information like your address or school, and always give credit when you use somebody else's ideas. Sharing safely is part of being a good coder.</p>` },
    ],
    practice: [
      { type: "quiz", q: "Which of these is a list in real life?", options: ["A high-score table", "A single score", "The Stage", "A costume"], answer: 0, why: "A high-score table holds many items in order." },
      { type: "fill", q: "Questions list has 4 items. How many times does the loop repeat?", script: `ctl repeat (li length of [questions v])`, answer: "4", why: "Length of the list is 4." },
      { type: "fill", q: "The list is 3, 9, 4. What is the biggest?", answer: "9", why: "9 is bigger than 3 and 4." },
      { type: "quiz", q: "What should you NOT put in a shared project?", options: ["Your project title", "Instructions", "Your home address", "Credit to a friend"], answer: 2, why: "Never share private information online." },
      { type: "order", q: "Walk through a list and say each item.", blocks: ["va set [i v] to (1)", "ctl repeat (li length of [names v])", "  lo say (li item (va i) of [names v]) for (1) seconds", "  va change [i v] by (1)"] },
      { type: "build", q: "Make a quiz game and share it.", steps: ["Make lists questions and answers with 3 items each", "Loop through the questions and ask each one", "Count the score for correct answers", "Say the final score", "Share your project with a title and instructions"] },
    ],
  },
  ];
  extra.forEach((lv) => lv.practice.forEach((t) => {
    if (t.type !== "order") return;
    const out = [];
    t.blocks.forEach((b) => { if (/^\s/.test(b) && out.length) out[out.length - 1] += "\n" + b; else out.push(b); });
    t.blocks = out;
  }));
  const more = {
    "Hello, Scratch!": [{ title: "A tour of the tabs", emoji: "🗂️", text: `<p>Above the script area are three tabs. <b>Code</b> holds your blocks. <b>Costumes</b> holds the pictures of your sprite, which you can paint or edit in the Paint Editor. <b>Sounds</b> holds recordings and music clips you can trim and play.</p><p>The <b>Sprite list</b> under the Stage shows every character, and the <b>Backdrops</b> area manages the scenery. The <b>Toolbar</b> at the top lets you save, load, and choose a language. Click around and see what each one does!</p>` }],
    "Draw with the Pen": [{ title: "Rotated squares", emoji: "🔷", text: `<p>Draw a square, turn a little, and draw another. Repeat, and the squares form a beautiful ring! This is a <b>nested loop</b>: an outer loop turns a little, and an inner loop draws the square.</p><p>Turning 10 degrees 36 times makes a complete circle of squares. Add <b>stamp</b> or change the pen colour each round for a stunning result.</p>`, script: `ev when 🏁 clicked
pen pen down
ctl repeat (36)
  ctl repeat (4)
    mo move (80) steps
    mo turn ↻ (90) degrees
  mo turn ↻ (10) degrees` }],
    "Variables: Memory Boxes": [
      { title: "Data types and automatic conversion", emoji: "🔢", text: `<p>Scratch values come in a few kinds: <b>numbers</b>, <b>text</b> (called strings), and <b>true/false</b>. The block shape tells you which: round blocks hold numbers or text, and pointy blocks hold true or false.</p><p>Scratch converts for you when it can. The text "5" is treated as the number 5 in a sum, and a number can be joined into a sentence. But "hello" + 1 makes no sense as a sum, so it counts as 0. Watch out for this when your answer looks odd!</p>`, tip: "If a calculation gives a strange result, check whether one of your values is really text." },
      { title: "Scope: who can see a variable?", emoji: "🔭", text: `<p>When you create a variable you choose <b>For all sprites</b> or <b>For this sprite only</b>. A global variable like <b>score</b> can be used by every sprite. A private one, like an enemy's <b>health</b>, belongs to one sprite only.</p><p>Clones of a sprite each get their own copy of a private variable. That is how 20 coins can each remember their own value. This is called <b>scope</b>: where a variable can be seen.</p>` },
      { title: "Getting input from the user", emoji: "⌨️", text: `<p>The <b>ask and wait</b> block shows a question and a typing box. What the player types is stored in <b>answer</b>. Read it right away, since the next ask replaces it! Save it in your own variable first.</p>`, script: `se ask [What is your number?] and wait
va set [n v] to (se answer)
lo say (op (va n) * (va n)) for (2) seconds` }],
    "Loop-de-Loops": [{ title: "Passwords, counters and stopping", emoji: "🔐", text: `<p>A <b>forever if</b> pattern (a forever loop with an if inside) keeps watching for something. A <b>password check</b> asks again <b>until</b> the answer is right, and a counter limits the number of tries. The <b>stop</b> block ends a loop or the whole project when the job is done.</p><p>This also helps with <b>validating input</b>: keep asking until the player types something sensible, like a number above zero.</p>`, script: `va set [tries v] to (0)
ctl repeat until {op {op (se answer) = [open sesame]} or {op (va tries) = (3)}}
  se ask [Password?] and wait
  va change [tries v] by (1)` }],
  };
  Object.keys(more).forEach((name) => { const lv = LAB.levels.find((l) => l.name === name); if (lv) lv.lesson.push(...more[name]); });
  const moreLessons = {
    "Word Game Projects": [{ title: "Shoot: a typing game", emoji: "🎯", text: `<p>In <b>Shoot</b>, letters fall from the top and the player must press the matching key before they land. Each falling letter is a clone showing a random letter. When the player presses the key, the game compares it with the clone's letter using <b>=</b>. A match removes the clone and adds a point.</p><p>It joins three ideas you know: <b>clones</b>, <b>random letters</b>, and <b>comparing strings</b>.</p>`, script: `ctl when I start as a clone
va set [letter v] to (op letter (op pick random (1) to (26)) of [abcdefghijklmnopqrstuvwxyz])
mo go to x: (op pick random (-200) to (200)) y: (170)
ctl repeat until {op (mo y position) < (-160)}
  mo change y by (-3)
  ctl if {se key (va letter) pressed?} then
    va change [score v] by (1)
    ctl delete this clone
ctl delete this clone` }],
  };
  Object.keys(moreLessons).forEach((n) => { const lv = LAB.levels.find((l) => l.name === n); if (lv) lv.lesson.push(...moreLessons[n]); });
  const problems = {
    "Hello, Scratch!": [{ type: "fill", q: "<b>Chapter problem:</b> What does 17 mod 5 give?", answer: "2", why: "17 = 3 × 5 + 2, so the remainder is 2." }],
    "Move It!": [{ type: "fill", q: "<b>Chapter problem:</b> A sprite goes to x: 50 y: 20, then changes x by -80. What is x?", answer: "-30", why: "50 − 80 = −30." }],
    "Draw with the Pen": [{ type: "fill", q: "<b>Chapter problem:</b> A regular shape has 5 sides. How many degrees should the pen turn at each corner? (360 ÷ sides)", answer: "72", why: "360 ÷ 5 = 72." }],
    "Looks & Sounds": [{ type: "quiz", q: "<b>Chapter problem:</b> Which block puts a sprite in front of all the others?", options: ["go to front layer", "go to back layer", "hide", "next costume"], answer: 0, why: "Front layer draws the sprite on top." }],
    "Messages & My Blocks": [{ type: "quiz", q: "<b>Chapter problem:</b> Why make your own block with an input, like <b>square (size)</b>?", options: ["It deletes sprites", "You can reuse it with different numbers", "It plays sound", "It speeds up the computer"], answer: 1, why: "An input lets one block do many jobs." }],
    "Variables: Memory Boxes": [{ type: "fill", q: "<b>Chapter problem:</b> score is 4. After <b>change score by 3</b> then <b>set score to (score × 2)</b>, what is score?", answer: "14", why: "4 + 3 = 7, and 7 × 2 = 14." }],
    "Making Decisions": [{ type: "quiz", q: "<b>Chapter problem:</b> Which is true when age = 12?", options: ["age > 12", "age < 12", "age > 10 and age < 15", "age = 13"], answer: 2, why: "12 is between 10 and 15." }],
    "Loop-de-Loops": [{ type: "fill", q: "<b>Chapter problem:</b> count starts at 0 and the loop does <b>change count by 5</b> six times. What is count?", answer: "30", why: "5 × 6 = 30." }],
    "Word Wizard": [{ type: "fill", q: "<b>Chapter problem:</b> What is the length of the word “scratch”?", answer: "7", why: "s-c-r-a-t-c-h is 7 letters." }],
    "Lists & Collections": [{ type: "fill", q: "<b>Chapter problem:</b> The list is 2, 4, 6, 8. What is the average?", answer: "5", why: "Sum 20 ÷ 4 items = 5." }],
  };
  Object.keys(problems).forEach((n) => { const lv = LAB.levels.find((l) => l.name === n); if (lv) lv.practice.splice(lv.practice.length - 1, 0, ...problems[n]); });
  extra.push({
    after: "List Projects & Sharing", name: "Bonus Challenge Arcade", emoji: "🕹️", color: "#6c5ce7",
    topic: "Bonus project ideas that mix everything you learned",
    badge: { name: "Scratch Champion", emoji: "👑", text: "You finished the whole course and built bonus projects!" },
    lesson: [
      { title: "Plan like a pro", emoji: "📝", text: `<p>These bonus projects have no step-by-step recipe. You will <b>plan</b> and <b>build</b> them yourself, as real programmers do. Start every project by listing: what the player sees, what the player does, what the score is, and how the game ends.</p><p>Build in small steps, test after each one, and use your own <b>custom blocks</b> to keep scripts short.</p>` },
      { title: "Project ideas", emoji: "💡", text: `<ul><li><b>Maze runner:</b> the player steers with arrow keys and must not touch the walls.</li><li><b>Quiz show:</b> questions and answers in lists with a final score.</li><li><b>Space dodger:</b> clones of rocks fall while a ship moves left and right.</li><li><b>Art machine:</b> a pen program with sliders for size, angle, and colour.</li><li><b>Pet simulator:</b> variables for hunger and happiness that change over time.</li></ul>` },
      { title: "Debugging tips", emoji: "🐞", text: `<p>A <b>bug</b> is a mistake in a program. Find it like a detective: click a single script to run it alone, show variable monitors to watch values change, and add <b>say</b> blocks to print what is happening. Fix one thing at a time and test again.</p>` },
    ],
    practice: [
      { type: "quiz", q: "What is a bug?", options: ["A sprite costume", "A mistake in a program", "A sound effect", "A kind of loop"], answer: 1, why: "Finding and fixing bugs is called debugging." },
      { type: "quiz", q: "What is a good way to find a bug?", options: ["Delete everything", "Show variable monitors and test one script at a time", "Close Scratch", "Add more sprites"], answer: 1, why: "Watching values change shows you where things go wrong." },
      { type: "build", q: "Build one bonus project from the ideas list.", steps: ["Write your plan: what the player sees, does, and how it ends", "Build the main sprite and its movement", "Add scoring with a variable", "Add a game-over message", "Test it and share it"] },
    ],
  });
  extra.push({
    after: "List Projects & Sharing", name: "Coder's Toolkit", emoji: "🧰", color: "#00a8a8",
    topic: "Algorithms, parallel scripts, wait until, buttons, timers, flags and gates",
    badge: { name: "Toolkit Master", emoji: "🛠️", text: "You know the big ideas that real programmers use every day!" },
    lesson: [
      { title: "Algorithms: plan before you build", emoji: "🗺️", text: `<p>An <b>algorithm</b> is a list of steps that solves a job, written in plain words. For example, a rainfall: 1) hide the drop, 2) go to a random spot at the top, 3) show, 4) fall until the bottom, 5) repeat.</p><p>Once the words are clear, turning them into blocks is easy. Smart coders write the algorithm first!</p>`, script: `ctl forever
  mo go to x: (op pick random (-200) to (200)) y: (170)
  ctl repeat until {op (mo y position) < (-160)}
    mo change y by (-6)` },
      { title: "Two scripts at once", emoji: "🔀", text: `<p>Scratch can run many scripts <b>at the same time</b>. If two scripts both start with the green flag, one can make the sprite walk while the other changes costumes. That is called <b>concurrency</b>, just like you walking and listening to music together.</p><p>Careful! The scripts really take tiny turns, very quickly. If two sprites both check "am I touching you?", one may hide first and the other will miss it. The fix: let <b>one</b> sprite do the checking and <b>broadcast</b> a message to the other.</p>`, script: `ev when 🏁 clicked
ctl forever
  mo move (5) steps
  mo if on edge, bounce

ev when 🏁 clicked
ctl forever
  lo next costume
  ctl wait (0.2) seconds` },
      { title: "Wait until", emoji: "⏳", text: `<p>The <b>wait until</b> block pauses a script until its condition becomes true. It is perfect for a prize that waits quietly until a player touches it.</p>`, script: `ev when 🏁 clicked
ctl wait until {se touching [Pacman v] ?}
lo hide` },
      { title: "Click buttons", emoji: "🔘", text: `<p>A button is just a sprite that you click. Make a sprite that looks like a button and give it a <b>when this sprite clicked</b> script. Add <b>Faster</b> and <b>Slower</b> buttons, and a variable called <b>speed</b>. The variable becomes a <b>remote control</b>: the wheel's turn block uses <b>speed</b>, so changing it changes the wheel at once.</p>`, script: `ev when this sprite clicked
va change [speed v] by (1)

ev when 🏁 clicked
ctl forever
  mo turn ↻ (va speed) degrees` },
      { title: "Timers, flags and gates", emoji: "🚦", text: `<p><b>Timer:</b> set a variable to 30, wait one second, subtract one, and repeat. When it reaches 0, time is up!</p><p><b>Gate:</b> use a variable like <b>setupdone</b> that is 0 at first and 1 when the player finishes setup. The game waits until it is 1.</p><p><b>Picking from a set:</b> to choose a random colour from four, pick a random number from 1 to 4 and match each number to a colour.</p>`, script: `va set [time v] to (30)
ctl repeat (30)
  ctl wait (1) seconds
  va change [time v] by (-1)
lo say [Time is up!]` },
      { title: "More tools: backdrops and your own blocks", emoji: "🎬", text: `<p><b>Backdrops:</b> a project can have many. <b>switch backdrop to</b> changes the scene, like a new level or a game-over screen. Any sprite or the Stage can use it.</p><p><b>Reuse:</b> if a set of blocks appears again and again, make it a custom block with a clear name and call it wherever needed. Short scripts are easier to fix!</p>` },
    ],
    practice: [
      { type: "quiz", q: "What is an algorithm?", options: ["A kind of sprite", "A list of steps that solves a job", "A sound effect", "A backdrop"], answer: 1, why: "It is a step-by-step plan, written before the blocks." },
      { type: "quiz", q: "Two scripts both start with the green flag. What happens?", options: ["Only one runs", "They both run at the same time", "Scratch crashes", "They run once each, forever apart"], answer: 1, why: "That is concurrency: the scripts take quick turns, so it looks simultaneous." },
      { type: "quiz", q: "How do you avoid a race when two sprites sense touching each other?", options: ["Hide both", "Let one sprite check and broadcast a message", "Use more clones", "Make them bigger"], answer: 1, why: "A single checker means nothing is missed." },
      { type: "fill", q: "time is 30. After 12 seconds of the timer loop, what is time?", answer: "18", why: "30 − 12 = 18." },
      { type: "order", q: "Make a prize that waits until it is touched and then disappears.", blocks: ["ev when 🏁 clicked", "ctl wait until {se touching [Pacman v] ?}", "lo hide"] },
      { type: "build", q: "Make a spinning wheel with remote-control buttons.", steps: ["Make a variable called speed", "Make a wheel that turns by speed in a forever loop", "Add a Faster button that adds 1 to speed", "Add a Slower button that subtracts 1 from speed"] },
    ],
  });
  const levels = LAB.levels;
  extra.forEach((lv) => {
    const idx = levels.findIndex((l) => l.name === lv.after);
    delete lv.after;
    levels.splice(idx + 1, 0, lv);
  });
  levels.forEach((l, i) => { l.id = i + 1; });
  LAB.blurb = "Snap colourful blocks together to make games, art, music and stories. " + levels.length + " levels, from your very first script to clones, simulations, word games and lists.";
})();
