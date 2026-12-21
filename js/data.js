/* ============================================================
   Scratch Lab course content
   One Lab > many Levels. Every Level = Lesson (study) + Practice.
   Lesson slides:  { title, emoji, text, script?, run?, tip? }
   Practice tasks:
     quiz  - pick the right answer
     order - tap the blocks in the right order
     fill  - type the missing number/word into a block
     build - make it for real in Scratch, tick each step
   ============================================================ */

const LAB = {
  name: "Scratch Lab",
  emoji: "🐱",
  blurb: "Snap colourful blocks together to make games, art, music and stories. Many levels, from your very first script to lists and word games.",
  levels: [
    /* ======================================================= 1 */
    {
      id: 1,
      name: "Hello, Scratch!",
      emoji: "👋",
      color: "#ffbf00",
      topic: "The Scratch screen, sprites, scripts and maths blocks",
      badge: { name: "Scratch Explorer", emoji: "🧭", text: "You know your way around Scratch!" },
      lesson: [
        {
          title: "What is Scratch?",
          emoji: "🧩",
          text: `<p>Scratch is a way to write programs by <b>snapping blocks together</b>, like building with LEGO. You don't type long code, so you can't make spelling mistakes!</p>
                 <p>With Scratch you can make <b>games</b>, <b>cartoons</b>, <b>music</b> and <b>science experiments</b>. It is free and runs in your web browser at <b>scratch.mit.edu</b>.</p>`,
          tip: "A program is just a list of instructions that a computer follows, one after another.",
        },
        {
          title: "The Stage and the sprites",
          emoji: "🎭",
          text: `<p>The <b>Stage</b> is the big white rectangle where everything happens. Think of it like a theatre stage.</p>
                 <p>The characters on the stage are called <b>sprites</b>. The cat is the first sprite you get. A sprite can move, talk, change how it looks and play sounds.</p>
                 <p>The Stage also has <b>backdrops</b>: the pictures behind the sprites, like scenery.</p>`,
          tip: "You can have lots of sprites in one project. Each one has its own scripts.",
        },
        {
          title: "Blocks and scripts",
          emoji: "🎨",
          text: `<p>On the left are the <b>blocks</b>. They come in colours, and each colour is a family: <span class="chip" style="--c:#4c97ff">Motion</span> <span class="chip" style="--c:#9966ff">Looks</span> <span class="chip" style="--c:#cf63cf">Sound</span> <span class="chip" style="--c:#ffbf00">Events</span> <span class="chip" style="--c:#ffab19">Control</span> <span class="chip" style="--c:#59c059">Operators</span> <span class="chip" style="--c:#ff8c1a">Variables</span>.</p>
                 <p>Drag blocks into the middle area and snap them together. A stack of blocks is called a <b>script</b>. Scratch runs it from <b>top to bottom</b>.</p>`,
          script: `ev when 🏁 clicked
lo say [Hello!] for (2) seconds
mo move (100) steps`,
          tip: "Click the green flag 🏁 above the Stage to start every script that begins with “when 🏁 clicked”.",
        },
        {
          title: "Try it: your first script",
          emoji: "🏁",
          text: `<p>Press <b>🏁 Run</b> on the mini stage below. The cat says hello, then walks 100 steps to the right.</p>
                 <p>The <b>yellow hat block</b> on top waits for the green flag. The blocks under it run in order.</p>`,
          run: { script: `ev when 🏁 clicked
lo say [Hello!] for (2) seconds
mo move (100) steps` },
        },
        {
          title: "Costumes, sounds and the paint editor",
          emoji: "👗",
          text: `<p>Every sprite has three tabs:</p>
                 <ul><li><b>Code</b>: its scripts.</li><li><b>Costumes</b>: different pictures of the sprite. Switching costumes quickly makes animation.</li><li><b>Sounds</b>: noises and music it can play.</li></ul>
                 <p>You can draw your own sprites and backdrops in the <b>paint editor</b>, or pick one from the library.</p>`,
        },
        {
          title: "Scratch can do maths",
          emoji: "🧮",
          text: `<p>The green <b>Operators</b> blocks are a calculator. They give back an answer you can drop into other blocks.</p>
                 <ul><li><code>+ − * /</code> add, take away, times and divide.</li>
                 <li><b>mod</b> gives the <b>remainder</b>: 10 mod 3 = 1. If a number mod 2 is 0, the number is even!</li>
                 <li><b>round</b> rounds to the nearest whole number: round 3.6 = 4.</li>
                 <li><b>pick random 1 to 10</b> gives a surprise number each time. Great for games!</li></ul>`,
          script: `lo say (op (6) * (7))
lo say (op pick random (1) to (10))
lo say (op (10) mod (3))`,
          tip: "Rounded blocks give back a value. They fit inside the round holes of other blocks.",
        },
      ],
      practice: [
        { type: "quiz", q: "What do we call a character on the Stage, like the cat?", options: ["A backdrop", "A sprite", "A script", "A costume"], answer: 1, why: "Characters and objects that act on the Stage are sprites." },
        { type: "quiz", q: "Which button starts scripts that begin with “when 🏁 clicked”?", options: ["The red stop sign", "The green flag", "The paint brush", "The cat"], answer: 1, why: "The green flag is Scratch's big “Go!” button." },
        { type: "fill", q: "What number will the cat say? Type the answer.", script: `lo say (op (12) mod (5))`, answer: "2", why: "12 ÷ 5 = 2 with 2 left over. mod gives the left-over part: 2." },
        { type: "order", q: "Put the blocks in order so the cat says hi <b>first</b> and then walks.", blocks: ["ev when 🏁 clicked", "lo say [Hi!] for (2) seconds", "mo move (120) steps"], run: true },
        { type: "build", q: "Open Scratch (scratch.mit.edu → Create) and make your first project.", steps: ["Pick a new backdrop from the library", "Add a second sprite", "Give the cat a “when 🏁 clicked” script that says something", "Click the green flag and watch it work"] },
      ],
    },
    /* ======================================================= 2 */
    {
      id: 2,
      name: "Move It!",
      emoji: "🏃",
      color: "#4c97ff",
      topic: "x and y, moving, turning and gliding",
      badge: { name: "Map Master", emoji: "🗺️", text: "You can send a sprite anywhere on the Stage!" },
      lesson: [
        {
          title: "The Stage is a map",
          emoji: "📍",
          text: `<p>Every spot on the Stage has an address made of two numbers: <b>x</b> and <b>y</b>.</p>
                 <ul><li><b>x</b> goes left ↔ right, from <b>-240</b> to <b>240</b>.</li>
                 <li><b>y</b> goes down ↕ up, from <b>-180</b> to <b>180</b>.</li>
                 <li>The very middle is <b>x: 0, y: 0</b>.</li></ul>
                 <p>Bigger x means further right. Bigger y means higher up.</p>`,
          run: { script: `ev when 🏁 clicked
mo go to x: (160) y: (100)
lo say [Top right!] for (1) seconds
mo go to x: (-160) y: (-100)
lo say [Bottom left!] for (1) seconds`, grid: true },
        },
        {
          title: "Jumping to a spot",
          emoji: "🎯",
          text: `<p>Some blocks send the sprite to an <b>exact address</b>, no matter where it is now:</p>
                 <ul><li><b>go to x: y:</b> jumps straight there.</li><li><b>glide … secs to x: y:</b> slides there smoothly.</li><li><b>set x to</b> / <b>set y to</b> change just one number.</li></ul>`,
          script: `mo go to x: (0) y: (0)
mo glide (1) secs to x: (150) y: (50)
mo set y to (-100)`,
        },
        {
          title: "Moving and turning",
          emoji: "🔄",
          text: `<p>Other blocks move the sprite <b>from where it is now</b>, in the way it is facing:</p>
                 <ul><li><b>move 10 steps</b> walks forward.</li><li><b>turn ↻ 15 degrees</b> spins right, <b>turn ↺</b> spins left.</li><li><b>change x by 10</b> nudges right (use -10 for left).</li></ul>
                 <p>Directions: <b>90</b> = right, <b>-90</b> = left, <b>0</b> = up, <b>180</b> = down.</p>`,
          run: { script: `ev when 🏁 clicked
mo move (100) steps
mo turn ↺ (90) degrees
mo move (80) steps
mo point in direction (-90)
mo move (150) steps`, grid: true },
          tip: "A full spin is 360 degrees. A quarter turn, like the corner of a square, is 90.",
        },
        {
          title: "Staying on the Stage",
          emoji: "🏓",
          text: `<p>If a sprite keeps walking it will reach the edge. The <b>if on edge, bounce</b> block turns it around so it comes back, like a ball hitting a wall.</p>
                 <p>Put it in a <b>forever</b> loop with a move block and the sprite will bounce from side to side all by itself.</p>`,
          script: `ev when 🏁 clicked
ctl forever
  mo move (10) steps
  mo if on edge, bounce`,
        },
      ],
      practice: [
        { type: "quiz", q: "Where is the point x: 0, y: 0?", options: ["Top left corner", "Bottom of the Stage", "The very middle", "Off the Stage"], answer: 2, why: "0, 0 is the centre of the Stage." },
        { type: "quiz", q: "A sprite is at x: 50. It runs <b>change x by -20</b>. Where is it now?", options: ["x: 70", "x: 30", "x: -20", "x: 50"], answer: 1, why: "Changing by -20 moves 20 to the left: 50 − 20 = 30." },
        { type: "quiz", q: "Which direction makes a sprite face <b>up</b>?", options: ["90", "0", "180", "-90"], answer: 1, why: "0 points up, 90 right, 180 down, -90 left." },
        { type: "fill", q: "Type the y number that sends the cat to the <b>top edge</b> of the Stage, then press Run.", script: `ev when 🏁 clicked
mo go to x: (0) y: (__)`, answer: "180", run: true, grid: true, why: "The top edge of the Stage is y = 180." },
        { type: "order", q: "Walk the cat in an <b>L shape</b>: forward, turn left, forward.", blocks: ["ev when 🏁 clicked", "mo move (120) steps", "mo turn ↺ (90) degrees", "mo move (90) steps"], run: true, grid: true, sameOk: [[1, 3]] },
        { type: "build", q: "In Scratch, make a sprite that bounces back and forth forever.", steps: ["Use “when 🏁 clicked”", "Add a forever loop", "Inside it: move 10 steps and if on edge, bounce", "Set rotation style to left-right so it doesn't flip upside down"] },
      ],
    },
    /* ======================================================= 3 */
    {
      id: 3,
      name: "Draw with the Pen",
      emoji: "✏️",
      color: "#0fbd8c",
      topic: "Pen down, repeat loops, shapes and stamps",
      badge: { name: "Shape Artist", emoji: "🎨", text: "You draw shapes with loops like a real coder-artist!" },
      lesson: [
        {
          title: "Sprites can draw!",
          emoji: "🖍️",
          text: `<p>Add the <b>Pen</b> extension (the button at the bottom-left of Scratch). Now your sprite holds a pen.</p>
                 <ul><li><b>pen down</b>: the sprite draws a line wherever it moves.</li><li><b>pen up</b>: it moves without drawing.</li><li><b>set pen color</b> and <b>set pen size</b> change the line.</li><li><b>erase all</b> cleans the Stage.</li></ul>`,
          run: { script: `ev when 🏁 clicked
pen erase all
pen set pen color to [#ff6b9a]
pen set pen size to (5)
pen pen down
mo move (150) steps
pen pen up
mo move (40) steps` },
        },
        {
          title: "A square, the long way",
          emoji: "⬛",
          text: `<p>A square is 4 sides and 4 corners. So we can just say it 4 times: move, turn, move, turn…</p>
                 <p>It works, but it's a lot of copying. Programmers hate copying!</p>`,
          script: `pen pen down
mo move (100) steps
mo turn ↻ (90) degrees
mo move (100) steps
mo turn ↻ (90) degrees
mo move (100) steps
mo turn ↻ (90) degrees
mo move (100) steps
mo turn ↻ (90) degrees`,
        },
        {
          title: "The power of repeat",
          emoji: "🔁",
          text: `<p>The <b>repeat</b> block runs the blocks inside it again and again. Same square, but only 2 blocks inside!</p>
                 <p>This is called a <b>loop</b>. Loops make scripts short and easy to change.</p>`,
          run: { script: `ev when 🏁 clicked
pen pen down
ctl repeat (4)
  mo move (100) steps
  mo turn ↻ (90) degrees` },
        },
        {
          title: "The magic shape rule",
          emoji: "🔺",
          text: `<p>To draw <b>any</b> shape with equal sides:</p>
                 <p class="bigrule">repeat <b>sides</b> times → move, then turn <b>360 ÷ sides</b></p>
                 <ul><li>Triangle: 3 sides, turn 120</li><li>Square: 4 sides, turn 90</li><li>Hexagon: 6 sides, turn 60</li></ul>`,
          run: { script: `ev when 🏁 clicked
pen set pen color to [#8b5cf6]
pen pen down
ctl repeat (6)
  mo move (80) steps
  mo turn ↻ (60) degrees` },
          tip: "The sprite always turns a full 360 degrees in total to get back to where it started.",
        },
        {
          title: "Loops inside loops",
          emoji: "🌸",
          text: `<p>Draw a square, turn a little, draw another square… Repeat that 12 times and you get a flower!</p>
                 <p>A loop inside a loop is called a <b>nested loop</b>.</p>`,
          run: { script: `ev when 🏁 clicked
pen set pen color to [#ff8a3d]
pen pen down
ctl repeat (12)
  ctl repeat (4)
    mo move (70) steps
    mo turn ↻ (90) degrees
  mo turn ↻ (30) degrees` },
        },
        {
          title: "Stamp and clones",
          emoji: "🐾",
          text: `<p><b>stamp</b> prints a picture of the sprite onto the Stage, like a rubber stamp. Stamp inside a loop to make patterns.</p>
                 <p><b>create clone of myself</b> makes a real copy of the sprite that can move on its own. A clone starts with <b>when I start as a clone</b>. Games use clones for things like falling apples or flying coins.</p>`,
          run: { script: `ev when 🏁 clicked
mo go to x: (-180) y: (0)
ctl repeat (7)
  pen stamp
  mo move (60) steps` },
        },
      ],
      practice: [
        { type: "fill", q: "How many times should we repeat to draw a <b>triangle</b>? Type it and press Run.", script: `ev when 🏁 clicked
pen pen down
ctl repeat (__)
  mo move (120) steps
  mo turn ↻ (120) degrees`, answer: "3", run: true, why: "A triangle has 3 sides, so repeat 3." },
        { type: "fill", q: "A <b>pentagon</b> has 5 sides. How many degrees should it turn? (Hint: 360 ÷ 5)", script: `ev when 🏁 clicked
pen pen down
ctl repeat (5)
  mo move (90) steps
  mo turn ↻ (__) degrees`, answer: "72", run: true, why: "360 ÷ 5 = 72." },
        { type: "quiz", q: "What happens if you move a sprite after <b>pen up</b>?", options: ["It draws a thick line", "It moves without drawing", "It erases the Stage", "It stops moving"], answer: 1, why: "Pen up lifts the pen so nothing is drawn." },
        { type: "quiz", q: "Why do we use <b>repeat</b> instead of copying the same blocks again and again?", options: ["It makes the sprite bigger", "Scripts are shorter and easier to change", "It plays music", "Scratch needs it to start"], answer: 1, why: "Loops save copying. Change one number and the whole shape changes." },
        { type: "order", q: "Build a script that draws a <b>square</b>. One block is a trap, leave it out!", blocks: ["ev when 🏁 clicked", "pen pen down", "ctl repeat (4)\n  mo move (100) steps\n  mo turn ↻ (90) degrees"], extras: ["pen pen up"], run: true },
        { type: "build", q: "In Scratch, draw a colourful flower with a nested loop.", steps: ["Add the Pen extension", "Put a repeat 4 (square) inside a repeat 12", "Turn 30 degrees after each square", "Bonus: add “change pen color by 10” in the outer loop"] },
      ],
    },
    /* ======================================================= 4 */
    {
      id: 4,
      name: "Looks & Sounds",
      emoji: "🎵",
      color: "#9966ff",
      topic: "Costumes, talking, effects, layers and music",
      badge: { name: "Show Star", emoji: "🌟", text: "Your sprites can dance, talk and sing!" },
      lesson: [
        {
          title: "Animate with costumes",
          emoji: "🎞️",
          text: `<p>A cartoon is just pictures shown quickly one after another. In Scratch, <b>next costume</b> switches to the sprite's next picture.</p>
                 <p>Switch costumes in a loop with a tiny <b>wait</b>, and the sprite looks like it's walking!</p>`,
          run: { script: `ev when 🏁 clicked
mo go to x: (-180) y: (0)
ctl repeat (12)
  mo move (25) steps
  lo next costume
  ctl wait (0.15) seconds` },
        },
        {
          title: "Talking and thinking",
          emoji: "💬",
          text: `<p><b>say</b> shows a speech bubble. <b>think</b> shows a cloud bubble.</p>
                 <p>The <b>for … seconds</b> versions wait before the next block runs. That's how you make two sprites take turns in a conversation.</p>`,
          script: `ev when 🏁 clicked
lo say [Hi, I'm Pixel!] for (2) seconds
lo think [Hmm, what should I draw?] for (2) seconds`,
        },
        {
          title: "Size, effects and hiding",
          emoji: "✨",
          text: `<ul><li><b>change size by 10</b> grows the sprite; use a negative number to shrink.</li>
                 <li><b>change [color] effect by 25</b> changes its colour. The <b>ghost</b> effect makes it see-through.</li>
                 <li><b>show</b> and <b>hide</b> make it appear and disappear.</li></ul>`,
          run: { script: `ev when 🏁 clicked
ctl repeat (10)
  lo change size by (15)
  ctl wait (0.1) seconds
lo hide
ctl wait (0.5) seconds
lo show` },
        },
        {
          title: "Layers: who's in front?",
          emoji: "🥞",
          text: `<p>When sprites overlap, one is in front of the other, like stickers on a page.</p>
                 <p><b>go to [front] layer</b> brings a sprite to the top. <b>go [backward] 1 layers</b> sends it behind another.</p>`,
          script: `lo go to [front v] layer
lo go [backward v] (1) layers`,
        },
        {
          title: "Sounds and music",
          emoji: "🥁",
          text: `<ul><li><b>start sound</b> plays a sound and moves on straight away.</li>
                 <li><b>play sound until done</b> waits for it to finish first.</li>
                 <li>With the <b>Music</b> extension you can play drums and notes. Note 60 is middle C.</li>
                 <li><b>set volume</b> and <b>set tempo</b> make music louder or faster.</li></ul>`,
          script: `ev when 🏁 clicked
so play sound [Meow v] until done
ctl repeat (4)
  so play drum [(1) Snare Drum v] for (0.25) beats
so set volume to (50) %`,
        },
      ],
      practice: [
        { type: "quiz", q: "How do you make a sprite look like it's walking?", options: ["Use pen down", "Switch costumes in a loop", "Change the backdrop", "Use a bigger stage"], answer: 1, why: "Quickly changing costumes is how animation works." },
        { type: "quiz", q: "Which sound block waits for the sound to finish before the next block?", options: ["start sound", "play sound until done", "set volume", "stop all sounds"], answer: 1, why: "“until done” means the script waits." },
        { type: "quiz", q: "Which effect makes a sprite see-through?", options: ["ghost", "color", "whirl", "pixelate"], answer: 0, why: "Ghost 100 is invisible, ghost 50 is half see-through." },
        { type: "fill", q: "The cat starts at size 100. How much should it grow each time so it reaches 200 after 5 repeats?", script: `ev when 🏁 clicked
ctl repeat (5)
  lo change size by (__)`, answer: "20", run: true, why: "5 × 20 = 100 extra, so 100 + 100 = 200." },
        { type: "order", q: "Make the cat walk across the Stage with animation.", blocks: ["ev when 🏁 clicked", "mo go to x: (-180) y: (0)", "ctl repeat (12)\n  mo move (25) steps\n  lo next costume\n  ctl wait (0.15) seconds"], run: true },
        { type: "build", q: "Make a dance party in Scratch!", steps: ["Pick a sprite with several costumes (like a dancer)", "Loop: next costume + wait 0.3", "Add a music loop or drum beat", "Change the colour effect of the backdrop to flash"] },
      ],
    },
    /* ======================================================= 5 */
    {
      id: 5,
      name: "Messages & My Blocks",
      emoji: "📣",
      color: "#ff6680",
      topic: "Broadcasts, making your own blocks, inputs",
      badge: { name: "Team Captain", emoji: "📣", text: "Your sprites work together and you build your own blocks!" },
      lesson: [
        {
          title: "Sprites can send messages",
          emoji: "📨",
          text: `<p>Sprites can't see each other's scripts. To work together, they shout <b>messages</b>.</p>
                 <ul><li><b>broadcast [message]</b> shouts to everyone.</li><li><b>when I receive [message]</b> scripts start when they hear it.</li></ul>
                 <p>It's like a referee blowing a whistle: every player who's listening starts to run.</p>`,
          script: `ev when 🏁 clicked
lo say [Ready, set...] for (2) seconds
ev broadcast [go! v]`,
        },
        {
          title: "Hearing the message",
          emoji: "👂",
          text: `<p>Any sprite (or the Stage) can have a <b>when I receive</b> script. All of them start at the same time.</p>
                 <p><b>broadcast and wait</b> waits until every listener has finished before moving on. Great for telling a story in order.</p>`,
          script: `ev when I receive [go! v]
ctl repeat (10)
  mo move (15) steps`,
        },
        {
          title: "Big jobs in small pieces",
          emoji: "🧱",
          text: `<p>Big programs get messy. Good coders split a big job into small named pieces called <b>procedures</b>.</p>
                 <p>Drawing a house? Make one piece for the <b>walls</b>, one for the <b>roof</b> and one for the <b>door</b>. Then the main script is easy to read.</p>`,
          script: `ev when 🏁 clicked
my draw walls
my draw roof
my draw door`,
        },
        {
          title: "Make a Block",
          emoji: "🛠️",
          text: `<p>In the pink <b>My Blocks</b> family, click <b>Make a Block</b> and give it a name. A <b>define</b> hat appears. Put the steps under it.</p>
                 <p>Now you can use your new block anywhere, as many times as you like!</p>`,
          script: `my define square
pen pen down
ctl repeat (4)
  mo move (60) steps
  mo turn ↻ (90) degrees
pen pen up`,
        },
        {
          title: "Blocks with inputs",
          emoji: "🎛️",
          text: `<p>You can give your block an <b>input</b>, like a hole for a number. Then one block can draw a small square <b>or</b> a big one.</p>
                 <p>Inside the define script, drag the round <b>size</b> input wherever you need the number.</p>`,
          script: `my define square (my size)
ctl repeat (4)
  mo move (my size) steps
  mo turn ↻ (90) degrees`,
          tip: "Inputs make your blocks flexible. One block, lots of different results.",
        },
      ],
      practice: [
        { type: "quiz", q: "Sprite A does <b>broadcast [jump]</b>. Which scripts start?", options: ["Only Sprite A's scripts", "Every “when I receive [jump]” script", "Every script in the project", "Nothing, until you click the flag"], answer: 1, why: "All listeners for that message start, in every sprite and the Stage." },
        { type: "quiz", q: "What is the difference between <b>broadcast</b> and <b>broadcast and wait</b>?", options: ["No difference", "“and wait” waits until the listeners finish", "“and wait” sends it twice", "“and wait” only works on the Stage"], answer: 1, why: "“and wait” pauses until every receiving script is done." },
        { type: "quiz", q: "Why split a big program into My Blocks (procedures)?", options: ["It runs faster", "It is easier to read, fix and reuse", "Scratch makes you", "To use more colours"], answer: 1, why: "Small named pieces are easier to understand and reuse." },
        { type: "fill", q: "Draw a triangle with sides <b>150 steps</b> long. Type the missing number and Run.", script: `ev when 🏁 clicked
pen pen down
ctl repeat (3)
  mo move (__) steps
  mo turn ↻ (120) degrees`, answer: "150", run: true, why: "Each side should be the size we want: 150." },
        { type: "order", q: "Put the story in order: the cat says the line, then tells the dog to answer.", blocks: ["ev when 🏁 clicked", "lo say [Knock knock!] for (2) seconds", "ev broadcast and wait [dog talks v]", "lo say [Ha ha!] for (2) seconds"] },
        { type: "build", q: "In Scratch, make your own block with an input.", steps: ["My Blocks → Make a Block, name it “square”", "Add a number input called “size”", "Use size inside move", "Call square with 30, 60 and 90 to draw three squares"] },
      ],
    },
    /* ======================================================= 6 */
    {
      id: 6,
      name: "Variables: Memory Boxes",
      emoji: "📦",
      color: "#ff8c1a",
      topic: "Storing numbers and words, score, asking questions",
      badge: { name: "Memory Keeper", emoji: "📦", text: "You can make your programs remember things!" },
      lesson: [
        {
          title: "What is a variable?",
          emoji: "📦",
          text: `<p>A <b>variable</b> is a box with a name label on it. Your program can put something in the box and look at it later.</p>
                 <p>A game's <b>score</b>, <b>lives</b> and <b>timer</b> are all variables.</p>`,
          script: `va set [score v] to (0)
va change [score v] by (1)
lo say (va score)`,
          tip: "“set” puts a new value in the box. “change” adds to what's already there.",
        },
        {
          title: "Kinds of data",
          emoji: "🔷",
          text: `<p>Scratch has three kinds of values. You can tell them apart by the <b>shape</b>:</p>
                 <ul><li><b>Numbers</b> like 7 or 3.5: round holes.</li><li><b>Text</b> (also called a <b>string</b>) like “banana”: rectangle holes.</li><li><b>True / false</b> (called <b>Boolean</b>): pointy hexagon shapes.</li></ul>`,
          script: `(op (3) + (4))
(op join [ban] [ana])
{op (5) > (2)}`,
        },
        {
          title: "Making a variable",
          emoji: "➕",
          text: `<p>In the orange <b>Variables</b> family, click <b>Make a Variable</b> and give it a good name, like <b>score</b>.</p>
                 <ul><li><b>For all sprites</b>: every sprite can use it (a shared box).</li><li><b>For this sprite only</b>: a private box just for that sprite.</li></ul>
                 <p>Tick the box next to it to show a <b>monitor</b> on the Stage. A monitor can even be a <b>slider</b> you drag!</p>`,
        },
        {
          title: "Counting with a variable",
          emoji: "🔢",
          text: `<p>Watch the box change. Each time round the loop we add 1, and the cat says the new number.</p>`,
          script: `ev when 🏁 clicked
va set [count v] to (0)
ctl repeat (5)
  va change [count v] by (1)
  lo say (va count) for (0.5) seconds`,
          tip: "After this script, count is 5.",
        },
        {
          title: "Asking questions",
          emoji: "❓",
          text: `<p>The <b>ask [] and wait</b> block shows a question and a box for the player to type in. What they type is stored in the blue <b>answer</b> block.</p>
                 <p>Use <b>join</b> to stick words together into one sentence.</p>`,
          script: `ev when 🏁 clicked
se ask [What's your name?] and wait
va set [name v] to (se answer)
lo say (op join [Hello, ] (va name))`,
        },
      ],
      practice: [
        { type: "quiz", q: "In a game, what would you use a variable for?", options: ["Drawing a backdrop", "Keeping the score", "Picking a costume picture", "Adding the Pen extension"], answer: 1, why: "The score changes and must be remembered: perfect for a variable." },
        { type: "fill", q: "What is <b>score</b> after this script? Type the number.", script: `va set [score v] to (10)
va change [score v] by (5)
va change [score v] by (-3)`, answer: "12", why: "10 + 5 − 3 = 12." },
        { type: "fill", q: "What is <b>stars</b> at the end?", script: `va set [stars v] to (0)
ctl repeat (4)
  va change [stars v] by (3)`, answer: "12", why: "The loop adds 3 four times: 3 × 4 = 12." },
        { type: "quiz", q: "Which shape holds a <b>true/false</b> value?", options: ["Round", "Rectangle", "Pointy hexagon", "Hat"], answer: 2, why: "Boolean blocks are pointy at the ends." },
        { type: "order", q: "Ask the player's name and greet them.", blocks: ["ev when 🏁 clicked", "se ask [What's your name?] and wait", "lo say (op join [Hi ] (se answer))"] },
        { type: "build", q: "Make a click-counter in Scratch.", steps: ["Make a variable called “clicks” and show its monitor", "when 🏁 clicked: set clicks to 0", "when this sprite clicked: change clicks by 1", "Click the sprite fast. How high can you go in 10 seconds?"] },
      ],
    },
    /* ======================================================= 7 */
    {
      id: 7,
      name: "Making Decisions",
      emoji: "🤔",
      color: "#ffab19",
      topic: "Comparing, if, if/else, and, or, not",
      badge: { name: "Decision Maker", emoji: "🚦", text: "Your programs can think and choose!" },
      lesson: [
        {
          title: "True or false?",
          emoji: "⚖️",
          text: `<p>The green comparison blocks ask a question and answer <b>true</b> or <b>false</b>:</p>
                 <ul><li><b>&lt;</b> less than: 3 &lt; 5 is true</li><li><b>=</b> equal: 4 = 4 is true</li><li><b>&gt;</b> greater than: 2 &gt; 9 is false</li></ul>
                 <p>They can compare words too. “apple” &lt; “banana” is true, because a comes before b in the alphabet.</p>`,
          script: `{op (3) < (5)}
{op [cat] = [cat]}`,
        },
        {
          title: "The if block",
          emoji: "🚪",
          text: `<p><b>if</b> is a door. The blocks inside only run when the question is <b>true</b>. If it's false, Scratch skips them.</p>`,
          script: `ev when 🏁 clicked
se ask [How old are you?] and wait
ctl if {op (se answer) > (10)} then
  lo say [Wow, double digits!]`,
        },
        {
          title: "if / else: two paths",
          emoji: "🔀",
          text: `<p><b>if … else</b> chooses between two paths. True goes into the top part, false goes into the <b>else</b> part. One of them always runs, never both.</p>`,
          script: `ctl if {op (va score) > (50)} then
  lo say [You win! 🏆]
ctl else
  lo say [Try again!]`,
          tip: "Put an if inside another if (nesting) to check more than two choices, like a menu.",
        },
        {
          title: "and, or, not",
          emoji: "🔗",
          text: `<ul><li><b>and</b>: true only when <b>both</b> sides are true.</li><li><b>or</b>: true when <b>at least one</b> side is true.</li><li><b>not</b>: flips true into false and false into true.</li></ul>
                 <p>Checking a range? A number is between 1 and 10 when it is <b>&gt; 0 and &lt; 11</b>.</p>`,
          script: `ctl if {op {op (va age) > (5)} and {op (va age) < (13)}} then
  lo say [Welcome to CIY Club!]`,
        },
        {
          title: "Decisions in games",
          emoji: "🎮",
          text: `<p>Games check things all the time inside a <b>forever</b> loop:</p>
                 <ul><li><b>touching [edge]?</b></li><li><b>key [space] pressed?</b></li><li><b>touching color …?</b></li></ul>
                 <p>Each check is a light-blue <b>Sensing</b> block, and it fits in the if's pointy hole.</p>`,
          script: `ev when 🏁 clicked
ctl forever
  ctl if {se key [right arrow v] pressed?} then
    mo change x by (5)
  ctl if {se touching [Apple v] ?} then
    va change [score v] by (1)`,
        },
      ],
      practice: [
        { type: "quiz", q: "Is <b>7 &gt; 12</b> true or false?", options: ["true", "false"], answer: 1, why: "7 is smaller than 12, so it is false." },
        { type: "quiz", q: "score is 30. What does the cat say?", script: `ctl if {op (va score) > (50)} then
  lo say [Winner!]
ctl else
  lo say [Keep going!]`, options: ["Winner!", "Keep going!", "Both", "Nothing"], answer: 1, why: "30 > 50 is false, so the else part runs." },
        { type: "quiz", q: "When is <b>(A and B)</b> true?", options: ["When A is true", "When B is true", "Only when A and B are both true", "Always"], answer: 2, why: "and needs both sides to be true." },
        { type: "quiz", q: "<b>not (5 = 5)</b> is…", options: ["true", "false"], answer: 1, why: "5 = 5 is true, and not flips it to false." },
        { type: "fill", q: "Finish the check so the cat says “Even!” for even numbers. (Hint: even numbers have no remainder when divided by 2.)", script: `ctl if {op (op (va number) mod (2)) = (__)} then
  lo say [Even!]`, answer: "0", why: "An even number mod 2 has remainder 0." },
        { type: "build", q: "Make a number-guessing game in Scratch.", steps: ["set secret to pick random 1 to 10", "ask “Guess my number” and wait", "if answer = secret say “Yes!” else say “Nope!”", "Bonus: say “too high” or “too low” with another if"] },
      ],
    },
    /* ======================================================= 8 */
    {
      id: 8,
      name: "Loop-de-Loops",
      emoji: "🎢",
      color: "#ffab19",
      topic: "repeat until, forever, stop, counters, nested loops",
      badge: { name: "Loop Hero", emoji: "🎢", text: "You can make any loop do your bidding!" },
      lesson: [
        {
          title: "Three kinds of loops",
          emoji: "🔁",
          text: `<ul><li><b>repeat 10</b>: you know <b>how many times</b> before you start (a counting loop).</li>
                 <li><b>repeat until &lt;…&gt;</b>: keeps going until something becomes <b>true</b>.</li>
                 <li><b>forever</b>: never stops on its own. Perfect for games.</li></ul>`,
          script: `ctl repeat until {se touching [edge v] ?}
  mo move (5) steps`,
        },
        {
          title: "repeat until",
          emoji: "🏁",
          text: `<p>Use it when you <b>don't know</b> how many times you'll need. “Keep walking until you reach the wall.” “Keep asking until the answer is right.”</p>
                 <p>Scratch checks the question <b>before each turn</b>. As soon as it's true, the loop ends.</p>`,
          script: `ev when 🏁 clicked
se ask [What is 3 + 4?] and wait
ctl repeat until {op (se answer) = (7)}
  se ask [Not quite! Try again:] and wait
lo say [Correct! 🎉]`,
          tip: "Checking the player typed a sensible answer like this is called input validation.",
        },
        {
          title: "forever + if, and stopping",
          emoji: "🛑",
          text: `<p>Put an <b>if</b> inside a <b>forever</b> to keep checking something the whole game.</p>
                 <p>To end things, use <b>stop [all]</b>, <b>stop [this script]</b> or <b>stop [other scripts in sprite]</b>.</p>`,
          script: `ev when 🏁 clicked
ctl forever
  ctl if {op (va lives) = (0)} then
    lo say [Game over!]
    ctl stop all`,
        },
        {
          title: "Counters",
          emoji: "🔢",
          text: `<p>A <b>counter</b> is a variable that goes up by 1 each time round a loop. It tells you which turn you're on.</p>
                 <p>This script makes the cat say the 10 times table: 10, 20, 30 … all the way to 100.</p>`,
          script: `ev when 🏁 clicked
va set [n v] to (1)
ctl repeat (10)
  lo say (op (va n) * (10)) for (0.5) seconds
  va change [n v] by (1)`,
        },
        {
          title: "Nested loops make grids",
          emoji: "▦",
          text: `<p>One loop draws a <b>row</b>. Put it in another loop to get <b>many rows</b>: a grid! The inner loop finishes completely every time the outer loop goes round once.</p>`,
          run: { script: `ev when 🏁 clicked
mo go to x: (-150) y: (120)
ctl repeat (4)
  ctl repeat (6)
    pen stamp
    mo change x by (60)
  mo change x by (-360)
  mo change y by (-70)` },
          tip: "A procedure that calls itself is called recursion. It's another way to repeat, and it can draw amazing trees and spirals!",
        },
      ],
      practice: [
        { type: "quiz", q: "You want a ball to fall <b>until it touches the ground</b>. Which loop fits best?", options: ["repeat 10", "repeat until", "No loop", "when I receive"], answer: 1, why: "We don't know how many steps, we just stop when it touches the ground." },
        { type: "fill", q: "An outer loop repeats <b>3</b> times and the inner loop repeats <b>4</b> times. How many stamps?", script: `ctl repeat (3)
  ctl repeat (4)
    pen stamp`, answer: "12", why: "3 rows × 4 stamps = 12." },
        { type: "quiz", q: "Which block ends <b>every</b> script in the whole project?", options: ["stop [this script]", "stop [all]", "wait 1 seconds", "forever"], answer: 1, why: "stop all is like the red stop sign." },
        { type: "fill", q: "Make 5 rows of 5 stamps. Type the inner repeat number and Run.", script: `ev when 🏁 clicked
mo go to x: (-160) y: (130)
ctl repeat (5)
  ctl repeat (__)
    pen stamp
    mo change x by (70)
  mo change x by (-350)
  mo change y by (-60)`, answer: "5", run: true, why: "5 stamps per row." },
        { type: "order", q: "Walk the cat to the right until it reaches x = 150.", blocks: ["ev when 🏁 clicked", "mo go to x: (-150) y: (0)", "ctl repeat until {op (mo x position) > (150)}\n  mo change x by (10)", "lo say [Made it!] for (2) seconds"] },
        { type: "build", q: "In Scratch, make a quiz question that won't let you go until you get it right.", steps: ["ask a maths question and wait", "repeat until answer = the right number", "inside: ask again with “Try again!”", "after the loop: say “Correct!” and play a sound"] },
      ],
    },
    /* ======================================================= 9 */
    {
      id: 9,
      name: "Word Wizard",
      emoji: "🔤",
      color: "#59c059",
      topic: "Strings: join, letters, length and word games",
      badge: { name: "Word Wizard", emoji: "🧙", text: "You can slice, count and twist words!" },
      lesson: [
        {
          title: "Words are rows of letters",
          emoji: "🔡",
          text: `<p>In coding, a piece of text is called a <b>string</b>, like letters on a string of beads. Each letter has a <b>position</b> number starting at 1.</p>
                 <div class="beads"><span>H<small>1</small></span><span>E<small>2</small></span><span>L<small>3</small></span><span>L<small>4</small></span><span>O<small>5</small></span></div>`,
          script: `(op letter (1) of [HELLO])
(op length of [HELLO])`,
          tip: "letter 1 of HELLO is H. length of HELLO is 5. Spaces count as letters too!",
        },
        {
          title: "join, letter, length",
          emoji: "🧵",
          text: `<ul><li><b>join [ab] [cd]</b> gives <b>abcd</b>: it glues strings together.</li>
                 <li><b>letter (2) of [cat]</b> gives <b>a</b>.</li>
                 <li><b>length of [cat]</b> gives <b>3</b>.</li>
                 <li><b>[banana] contains [nan]?</b> is true.</li></ul>`,
          script: `lo say (op join [Super] [star])
lo say (op letter (2) of [cat])`,
        },
        {
          title: "Visit every letter",
          emoji: "🚶",
          text: `<p>Use a <b>counter</b> from 1 to the length of the word. Each turn, look at <b>letter (counter)</b>. This is the secret of almost every word game!</p>
                 <p>This script says each letter of a word one at a time.</p>`,
          script: `va set [i v] to (1)
ctl repeat (op length of (va word))
  lo say (op letter (va i) of (va word)) for (0.5) seconds
  va change [i v] by (1)`,
        },
        {
          title: "Count the vowels",
          emoji: "🅰️",
          text: `<p>Walk through each letter. If it's a vowel, add 1 to a counter. At the end, say the total.</p>`,
          script: `va set [vowels v] to (0)
va set [i v] to (1)
ctl repeat (op length of (va word))
  ctl if {op [aeiou] contains (op letter (va i) of (va word)) ?} then
    va change [vowels v] by (1)
  va change [i v] by (1)
lo say (va vowels)`,
        },
        {
          title: "Build a new word",
          emoji: "🔄",
          text: `<p>Start with an empty variable, then <b>join</b> letters on one by one. If you take letters from the <b>end</b> to the <b>start</b>, you get the word backwards! “star” becomes “rats”.</p>
                 <p>With these tricks you can make <b>hangman</b>, secret codes, and spelling quizzes.</p>`,
          script: `va set [result v] to []
va set [i v] to (op length of (va word))
ctl repeat (op length of (va word))
  va set [result v] to (op join (va result) (op letter (va i) of (va word)))
  va change [i v] by (-1)`,
        },
      ],
      practice: [
        { type: "quiz", q: "What does <b>join [rain] [bow]</b> give?", options: ["rain bow", "rainbow", "bowrain", "rain+bow"], answer: 1, why: "join sticks them with no space in between." },
        { type: "fill", q: "What is the <b>length</b> of this word? Type the number.", script: `(op length of [Scratch])`, answer: "7", why: "S-c-r-a-t-c-h is 7 letters." },
        { type: "fill", q: "Which letter is <b>letter 4 of [PIXEL]</b>? Type it.", script: `(op letter (4) of [PIXEL])`, answer: "E", why: "P1 I2 X3 E4 L5.", text: true },
        { type: "quiz", q: "Is <b>[elephant] contains [ant]?</b> true or false?", options: ["true", "false"], answer: 0, why: "eleph-ANT: the word has “ant” at the end." },
        { type: "quiz", q: "If you join the letters of “stop” from last to first, you get…", options: ["stop", "pots", "tops", "spot"], answer: 1, why: "p-o-t-s: reversed!" },
        { type: "build", q: "Make a word-reverser in Scratch.", steps: ["ask “Type a word” and wait", "set result to empty, set i to length of answer", "repeat length of answer: join letter i onto result, change i by -1", "say result. Try “racecar”!"] },
      ],
    },
    /* ======================================================= 10 */
    {
      id: 10,
      name: "Lists & Collections",
      emoji: "📋",
      color: "#ff661a",
      topic: "Making lists, adding, finding, biggest and average",
      badge: { name: "Scratch Master", emoji: "👑", text: "You finished the whole Scratch Lab. Amazing!" },
      lesson: [
        {
          title: "What is a list?",
          emoji: "📋",
          text: `<p>A variable holds <b>one</b> thing. A <b>list</b> holds <b>lots</b> of things in order, like a shopping list.</p>
                 <p>Each item has a number, starting at 1. Make one with <b>Make a List</b> in the Variables family. List blocks are dark orange.</p>
                 <div class="listbox"><b>fruits</b><span>1 apple</span><span>2 banana</span><span>3 mango</span></div>`,
        },
        {
          title: "Changing a list",
          emoji: "✍️",
          text: `<ul><li><b>add [x] to list</b>: put at the end.</li><li><b>delete (1) of list</b>: remove item 1.</li><li><b>insert [x] at (2)</b>: squeeze it in.</li><li><b>replace item (2) with [x]</b>: swap it.</li><li><b>delete all</b>: empty the list.</li></ul>`,
          script: `li delete all of [fruits v]
li add [apple] to [fruits v]
li add [banana] to [fruits v]
li insert [kiwi] at (1) of [fruits v]`,
          tip: "After this script the list is: kiwi, apple, banana.",
        },
        {
          title: "Reading a list",
          emoji: "🔍",
          text: `<ul><li><b>item (2) of list</b>: what's at position 2.</li><li><b>length of list</b>: how many items.</li><li><b>list contains [x]?</b>: is it in there?</li><li><b>item # of [x] in list</b>: which position it's at.</li></ul>`,
          script: `lo say (li item (2) of [fruits v])
lo say (li length of [fruits v])
ctl if {li [fruits v] contains [mango] ?} then
  lo say [Yum!]`,
        },
        {
          title: "Filling a list from the player",
          emoji: "🙋",
          text: `<p>Ask again and again and add each answer. Stop when the player types nothing (an empty answer).</p>`,
          script: `ev when 🏁 clicked
li delete all of [friends v]
se ask [Name a friend (or leave empty to stop)] and wait
ctl repeat until {op (se answer) = []}
  li add (se answer) to [friends v]
  se ask [Another one?] and wait`,
        },
        {
          title: "Biggest and average",
          emoji: "📊",
          text: `<p>Number lists are great for scores. To find the <b>biggest</b>: start with item 1, then look at each item and keep it if it's bigger.</p>
                 <p>For the <b>average</b>: add up every item, then divide by the length of the list.</p>`,
          script: `va set [best v] to (li item (1) of [scores v])
va set [i v] to (2)
ctl repeat (op (li length of [scores v]) - (1))
  ctl if {op (li item (va i) of [scores v]) > (va best)} then
    va set [best v] to (li item (va i) of [scores v])
  va change [i v] by (1)`,
          tip: "Lists can also be searched and sorted. That's how high-score tables and quiz games work.",
        },
      ],
      practice: [
        { type: "quiz", q: "What's the main difference between a variable and a list?", options: ["Lists are faster", "A list can hold many items", "Variables can only hold words", "There's no difference"], answer: 1, why: "A variable is one box, a list is a whole row of boxes." },
        { type: "fill", q: "The list is: cat, dog, fish. What is <b>item 2</b>? Type it.", script: `(li item (2) of [pets v])`, answer: "dog", text: true, why: "1 cat, 2 dog, 3 fish." },
        { type: "fill", q: "Start with an empty list and run this. How long is the list?", script: `li delete all of [stars v]
ctl repeat (3)
  li add [⭐] to [stars v]
li delete (1) of [stars v]`, answer: "2", why: "Added 3, deleted 1: 3 − 1 = 2." },
        { type: "fill", q: "Scores are 4, 6 and 8. What is the <b>average</b>?", script: `lo say (op (va total) / (li length of [scores v]))`, answer: "6", why: "4 + 6 + 8 = 18, and 18 ÷ 3 = 6." },
        { type: "order", q: "Make a list of three colours, then say how many there are.", blocks: ["li delete all of [colours v]", "li add [red] to [colours v]", "li add [green] to [colours v]", "li add [blue] to [colours v]", "lo say (li length of [colours v])"], sameOk: [[1, 2, 3]] },
        { type: "build", q: "Make a mini quiz game with two lists in Scratch.", steps: ["Make a list “questions” and a list “answers”", "Add 3 questions and their answers in the same positions", "Loop i from 1 to 3: ask item i of questions", "If answer = item i of answers, change score by 1. Say the score at the end!"] },
      ],
    },
  ],
};
