// Teaching plans extracted from courses/padma-term1.pdf, padma-term2.pdf, padma-term3.pdf and bridge-lessons.pdf
export const lessonCourses = [
  {
    "id": "padma-t1",
    "title": "Padma Robotics — Term 1",
    "titleMm": "ပဒ်မာ ရိုဘော့တစ် — ပထမနှစ်ဝက်",
    "subtitle": "Signals — “You drive it.”",
    "ages": "Grades 6–8",
    "weeks": 10,
    "source": "padma-term1.pdf",
    "accent": "#146b4a"
  },
  {
    "id": "padma-t2",
    "title": "Padma Robotics — Term 2",
    "titleMm": "ပဒ်မာ ရိုဘော့တစ် — ဒုတိယနှစ်ဝက်",
    "subtitle": "Rules — “You teach it to decide.”",
    "ages": "Grades 6–8",
    "weeks": 10,
    "source": "padma-term2.pdf",
    "accent": "#3c6f9e"
  },
  {
    "id": "padma-t3",
    "title": "Padma Robotics — Term 3",
    "titleMm": "ပဒ်မာ ရိုဘော့တစ် — တတိယနှစ်ဝက်",
    "subtitle": "Autonomy — “It drives itself.”",
    "ages": "Grades 6–8",
    "weeks": 10,
    "source": "padma-term3.pdf",
    "accent": "#b0761a"
  },
  {
    "id": "bridge",
    "title": "Bridge to Text",
    "titleMm": "ဘရစ်ဂျ် သို့ စာသား",
    "subtitle": "Python after Padma — ready for iGCSE Computer Science",
    "ages": "Ages 13–15",
    "weeks": 12,
    "source": "bridge-lessons.pdf",
    "accent": "#8a6bb0"
  }
];

export const lessonPlans = [
  {
    "id": "padma-t1-w1",
    "courseId": "padma-t1",
    "week": 1,
    "title": "Meet Padma, Meet the Robot",
    "duration": "40 minutes",
    "topic": "What a program is; the four zones of Padma; the first script",
    "keywords": [
      "program",
      "instruction",
      "algorithm",
      "event",
      "sprite",
      "stage",
      "trigger"
    ],
    "mastery": "I can make something on screen respond to what I do.",
    "materials": [
      "Devices (1:4)",
      "Padma open to a blank project",
      "8 challenge cards",
      "the robot, boxed, on your desk",
      "1 marker (for the warm-up)",
      "exit tickets",
      "notebooks"
    ],
    "materialsText": "Devices (1:4) · Padma open to a blank project · 8 challenge cards · the robot, boxed, on your desk · 1 marker (for the warm-up) · exit tickets · notebooks",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Launch Padma on the oldest device you own, in airplane mode. Drag one block, run, close, reopen."
      },
      {
        "id": "prep-3",
        "text": "Confirm Padma opens a blank project by default, or pre-load P1_00_Blank ."
      },
      {
        "id": "prep-4",
        "text": "Display brightness to maximum; disable auto-lock for 45 minutes."
      },
      {
        "id": "prep-5",
        "text": "Put the robot's box on your desk, lid visible, label facing the class. Do not open it. Do not explain it yet."
      },
      {
        "id": "prep-6",
        "text": "Write on the board: \"A computer does exactly what you say. Not what you mean.\""
      },
      {
        "id": "prep-7",
        "text": "Arrange tables in 4 clusters; one debug card each; role sticky notes prepared."
      },
      {
        "id": "prep-8",
        "text": "Write on the board: precise → predictable."
      },
      {
        "id": "prep-9",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"I AM THE ROBOT\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Hold a marker, stand at the front.",
          "Take instructions literally and wrongly. \"Pick up the marker\" → mime grabbing it with your elbow. \"Move your hand to the marker\" → move to the wrong side.",
          "After two or three attempts someone will say \"move your right hand forward ten centimetres, close your fingers, lift.\" Do it.",
          "Launch Padma on the oldest device you own, in airplane mode. Drag one block, run, close, reopen.",
          "If it fails here it fails in class.",
          "Confirm Padma opens a blank project by default, or pre-load P1_00_Blank .",
          "Display brightness to maximum; disable auto-lock for 45 minutes.",
          "Put the robot's box on your desk, lid visible, label facing the class. Do not open it. Do not explain it yet.",
          "Write on the board: \"A computer does exactly what you say. Not what you mean.\"",
          "Arrange tables in 4 clusters; one debug card each; role sticky notes prepared.",
          "Write on the board: precise → predictable.",
          "Then tap the robot box once."
        ],
        "scripts": [
          "Script: \"For five minutes I am not a teacher. I am a machine. I only do exactly what you tell me. Nothing more. Who can get this marker into my hand?\"",
          "Script: \"Why did that work? Because it was precise. The machine wasn't being difficult. It has no idea what you mean. It only knows what you said. Every day this term, that is the bug you will be fixing.\"",
          "Script: \"That box stays shut for seven weeks. By the time we open it, you'll be able to make it do what you tell it. Not what you mean. What you tell it.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — FOUR ZONES, ONE HAT (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 — name the zones (2 min). Point and say, students repeat: stage (where things happen), sprites",
          "(the cast), palette (the toolbox, grouped by colour), scripts (the workbench).",
          "Step 2 — the hat rule (3 min). Drag when this sprite clicked into the script area. It has a curved top.",
          "Attach say [Hello, Padma] for [2] seconds . Run. Tap.",
          "Step 3 — break it on purpose (3 min). Drag a bare say [I am broken] onto empty space. Tap the sprite.",
          "Nothing.",
          "Step 4 — second event (2 min). Add when [space] key pressed → say [Signal received] ."
        ],
        "scripts": [
          "Script: \"The curved top means it's a hat. A hat is a trigger — it waits for something to happen. Blocks only run when a hat tells them to. No hat, no program. This is the most common reason nothing happens.\"",
          "Script: \"Why nothing? … No hat. No trigger. Write it down: hat = trigger = nothing runs without one.\"",
          "Script: \"One sprite. Two triggers. Different response to each. That is already a real program.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: GREETING PROTOCOL (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Task A (6 min). Make the sprite say its own name and mission for 2 seconds when tapped.",
          "Task B (6 min). Press space → say \"Signal received.\"",
          "Task C (8 min). Add a second sprite. Each has its own tap event and says something different. Tapping one",
          "must not wake the other.",
          "Save as P1_01_FirstScript .",
          "Circulate constantly. At minute 10, every team must have at least one working hat block. Any team without one gets your full attention for 60 seconds — everything downstream depends on it.",
          "Extension on the card back: three sprites, keys 1/2/3, each reports in sequence."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHERE IS THE TRIGGER?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project a student's non-working project (ask permission) or your prepared broken example.",
          "Run two questions:",
          "1. \"What did you expect?\" → \"It should talk when I tap.\"",
          "2. \"Where is the trigger?\" → silence, then hands."
        ],
        "scripts": [
          "Script: \"Three failures you will meet this term. One: no hat — nothing runs. Two: wrong sprite — you wrote it on the satellite but you're tapping the rover. Three: the app isn't in run mode — you're still in edit mode.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Pre-place the hat block in P1_01_Starter so their first success comes within 60 seconds.",
      "Provide a phrase bank of four pre-written lines on the card.",
      "Make them Navigator rather than Pilot in Week 1 — reading the card aloud is a real, assessable contribution.",
      "Accept a spoken explanation in place of a written notebook entry.",
      "If a student freezes, give one instruction, not a question: \"Drag the gold hat block to the left edge.\""
    ],
    "extension": [
      "Crew roll call: three sprites, three keys, sequential reports — the sequence must be enforced by the student, not the app.",
      "Mission clock: a countdown using wait between lines.",
      "Costume response: the sprite changes appearance on tap as well as speaking — this previews state in Week 5.",
      "Write the card: design a challenge card for an absent partner that works without verbal help."
    ],
    "exitTicket": "\"A hat block is…\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w2",
    "courseId": "padma-t1",
    "week": 2,
    "title": "Precision Drawing: Sequence and Parameters",
    "duration": "40 minutes",
    "topic": "Sequence, order, parameters, angles — and the first flowchart",
    "keywords": [
      "sequence",
      "order",
      "parameter",
      "step",
      "degree",
      "turn",
      "pen",
      "closed shape",
      "flowchart",
      "terminator",
      "decision"
    ],
    "mastery": "The shape is decided by the numbers — and I can draw it before I build it.",
    "materials": [
      "Devices",
      "printed studio task",
      "8 instruction card sets (6 cards each, cut, one per table; two sets deliberately wrong)",
      "angle reference strips",
      "flowchart symbol poster (A3, wall)",
      "exit tickets"
    ],
    "materialsText": "Devices · printed studio task · 8 instruction card sets (6 cards each, cut, one per table; two sets deliberately wrong) · angle reference strips · flowchart symbol poster (A3, wall) · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print and cut 8 six-card sets. Two must be wrong ( turn 45 instead of turn 90 ) — mark the back with a pencil dot so you know."
      },
      {
        "id": "prep-3",
        "text": "Print the flowchart symbol poster — oval, rectangle, diamond, parallelogram, arrow — and tape it to the wall. It stays there for three terms."
      },
      {
        "id": "prep-4",
        "text": "Test pen down in Padma on your demo device. Some builds require enabling the pen category first. Do this before class."
      },
      {
        "id": "prep-5",
        "text": "Prepare P1_DEMO_2 with a correct square and a square with a gap at the last corner."
      },
      {
        "id": "prep-6",
        "text": "Print angle reference strips: 90° / 60° / 120° / 45°."
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"INSTRUCTION SHUFFLE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Hand each team a sealed card set, face down. Do not let them look until \"go.\"",
          "Two teams will produce a shape that doesn't close. Do not correct them.",
          "Print and cut 8 six-card sets. Two must be wrong ( turn 45 instead of turn 90 ) — mark the back with a pencil dot so you know.",
          "Print the flowchart symbol poster — oval, rectangle, diamond, parallelogram, arrow — and tape it to the wall. It stays there for three terms.",
          "Test pen down in Padma on your demo device. Some builds require enabling the pen category first. Do this before class.",
          "Prepare P1_DEMO_2 with a correct square and a square with a gap at the last corner.",
          "Draw a large square on the board with one corner open and \"90°\" at each turn.",
          "Print angle reference strips: 90° / 60° / 120° / 45°."
        ],
        "scripts": [
          "Script: \"Six cards describing how to draw a shape. Ninety seconds to order them — on the desk, not the device. Then one person follows your order exactly, on the board, and we see what appears.\"",
          "Script: \"Team 4's shape has a gap. Team 6's doesn't. Same cards, same order. The only difference is one number on one card. The shape is decided by the numbers.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — BUILD A SQUARE, THEN BREAK IT (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Build live: pen down → move [100] → turn [90] → repeat three times manually.",
          "Step 2 (2 min). Change 100 to 40 . Run.",
          "Step 3 (2 min). Change every 90 to 80 . Run. The square fails to close.",
          "Step 4 — the flowchart (3 min). Draw on the board, using the four shapes:",
          "SHAPE MEANING Oval Start / stop Rectangle A step — one block Diamond A decision — if / else Parallelogram Input or output — ask / say Arrow What happens next Draw the square as a flowchart: oval \"start\" → rectangle pen down → rectangle move 100 → rectangle turn 90 → four boxes back to the move → oval \"stop\".",
          "Point at the four shaded shapes on the wall (print them; they stay up all year)."
        ],
        "scripts": [
          "Script: \"Four sides, four turns. Watch the turn — it does not move the sprite. It only changes which way it faces. Say that back to me.\"",
          "Script: \"Smaller. Still a square. The size changed, the shape didn't. That number is a parameter — the dial on the block.\"",
          "Script: \"Four turns of 80 is 320. A full circle is 360. It's 40 degrees short. Nothing went wrong — the machine did exactly what we said, and what we said was 40 degrees short.\"",
          "Script: \"This is the same program, drawn without a computer. Nobody can argue about which app you used. A flowchart is a program that works everywhere. In eleven weeks you'll write this in Python, and this picture will still be right.\"",
          "Script: \"Notice what's missing. There is no diamond. No decision. This program can only go one way — that's what a sequence looks like as a picture.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: SHAPE LADDER (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Students climb five rungs. No skipping, but fast teams move quickly.",
          "RUNG TASK TIME",
          "0 Draw the flowchart of your square, before you build anything 3 min 1 Square, 100-step sides — build it from your flowchart 3 min 2 Square, 50-step sides, different colour 2 min 3 Triangle with equal sides — flowchart it first 6 min 4 A letter of your name, straight lines only 4 min 5 Hexagon 2 min",
          "Rung 0 is not optional and it is not decoration. A student who can draw the flowchart can rebuild the",
          "program on any machine, in any language, in five years.",
          "Rung 3 is the discovery moment. Most will try 60° and get an open zigzag. Let them. When a team closes",
          "it, ask them to explain why 120 works and 60 doesn't.",
          "Circulate with questions only: \"How many sides?\" → \"How many turns?\" → \"How many degrees in a full circle?\" → \"So how much per turn?\"",
          "Save as P1_02_Shapes ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE GAP\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show your open square.",
          "1. Predict: \"Will it close?\"",
          "2. Observe: run it.",
          "3. Isolate: \"Which block is wrong — move or turn?\" Change one turn to 90; two sides get longer. Narrow it",
          "to the turns.",
          "Second failure: a stray pen up leaves a line across the shape, or a missing pen down hides the first side."
        ],
        "scripts": [
          "Script: \"This is isolating the fault — change one thing, watch what changes. In Week 9 you'll do it properly. For now: don't change five numbers hoping one is the answer.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Give the angle strip and a printed trace page showing a square with arrows.",
      "Reduce the ladder to rungs 1 and 4.",
      "Sit with them for the first 90 seconds of rung 1 and have them read the blocks aloud.",
      "Permitting copying for rung 1 is fine; require rung 2 from memory."
    ],
    "extension": [
      "Star: five points using turn 144 — work it out from \"five points, two full turns.\"",
      "House: square plus triangle roof without lifting the pen between them.",
      "Angle detective: given an irregular shape drawn on paper, compute the turns from the picture.",
      "Same letter, two sizes using the same block sequence, and explain in writing which number changed."
    ],
    "exitTicket": "\"A triangle needs three turns of ____ degrees because…\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w3",
    "courseId": "padma-t1",
    "week": 3,
    "title": "The Stage as a Map: Coordinates and Heading",
    "duration": "40 minutes",
    "topic": "Position on a plane: x/y, heading, route planning",
    "keywords": [
      "coordinate",
      "axis",
      "origin",
      "heading",
      "waypoint",
      "route",
      "tolerance"
    ],
    "mastery": "I can tell something exactly where to go.",
    "materials": [
      "Devices",
      "printed studio task",
      "masking tape 6×6 floor grid (set up the day before)",
      "route cards (3- waypoint and 5-waypoint)",
      "exit tickets"
    ],
    "materialsText": "Devices · printed studio task · masking tape 6×6 floor grid (set up the day before) · route cards (3- waypoint and 5-waypoint) · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Pre-load P1_03_GridTemplate with a grid backdrop so coordinates are visible."
      },
      {
        "id": "prep-3",
        "text": "Prepare P1_DEMO_3 with go to and glide side by side."
      },
      {
        "id": "prep-4",
        "text": "Print route cards: A (3 waypoints), B (5 waypoints, no obstacles), C (5 waypoints plus two blocked squares)."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"HUMAN ROVER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Call one student to the floor grid, standing at (0,0) facing up.",
          "Let them overshoot."
        ],
        "scripts": [
          "Script: \"This is our robot, and it cannot see. It only obeys. The target is at (4,2). You are the navigation team. Every instruction must be either move forward N squares or turn N degrees.\"",
          "Script: \"Mission failed. Not because the robot is stupid — because the route was wrong. Notice something: 'go to (4,2)' is much easier to say than 'forward 4, turn 90, forward 2.' Today you get both. The second is more powerful; the first is easier to plan.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — TWO WAYS TO MOVE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 — coordinates (4 min). Point at (0,0).",
          "Place the sprite at (0,0); then go to x: 3 y: 2 , then -3 y: 2 , then -3 y: -2 .",
          "Step 2 — heading (3 min). Use point in direction [90] . State your build's convention out loud — this",
          "differs between builds and is a genuine source of confusion.",
          "Step 3 — go to vs glide (3 min). Run both."
        ],
        "scripts": [
          "Script: \"This is the origin. Its name is (0,0). Every other point has a name — two numbers. The first is how far right. The second is how far up. Left of centre is minus. Below centre is minus.\"",
          "Script: \"Direction is not position. Position is where. Direction is which way you face. You can be in one place facing four ways.\"",
          "Script: \" go to teleports. glide travels. For a simulation, either is fine. For a robot, there is no teleporting — the machine has to physically get there. Remember that next term.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: ROUTE TO THE TARGET · CARD 2 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Rules on the card:",
          "Print route cards: A (3 waypoints), B (5 waypoints, no obstacles), C (5 waypoints plus two blocked squares).",
          "Write the four quadrant signs on the board: (+,+) · (−,+) · (−,−) · (+,−).",
          "Start at (0,0)",
          "Visit every waypoint in order May not pass through a blocked square End within one square of the target (name this: tolerance)",
          "Must run from one tap — no manual steering Route B (core): (0,0) → (2,3) → (5,3) → (5,-1) → (-1,-2) , target at (2,0) ; blocked at (3,1) and (4,-2) .",
          "Students should:",
          "1. Draw the route on paper first — the card has a blank mini-grid. Five minutes that save fifteen.",
          "2. Mark blocked squares their straight line crosses.",
          "3. Add waypoints to go around.",
          "4. Build and run.",
          "Save as P1_03_Route .",
          "The same failure repeats: a straight line between two waypoints crosses a blocked square. The fix is not code — it is an extra waypoint. Ask: \"Is there a point you could stop at that would prevent this?\""
        ],
        "scripts": [
          "Script: \"This is decomposition. The task is not reach the target — that is one impossible instruction. The task is four small journeys, in order, and each one is easy. You are not writing one big program. You are writing four short ones and joining them.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHERE DID IT GO?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project a route that ends in the wrong place. Find it on the board grid.",
          "Three errors to name:",
          "1. Sign error — x: -3 typed as x: 3 . \"One character.\"",
          "2. Y-axis confusion — screen coordinates often go down. State your build's convention and post it.",
          "3. Sprite centre — the position is the centre, not the corner. An off-centre costume lies about where it is."
        ],
        "scripts": [],
        "order": 4
      }
    ],
    "support": [
      "Use Route A (3 waypoints, no obstacles).",
      "Provide a printed grid with every square's coordinates already written in.",
      "Teach the one-axis-at-a-time method: fix x in one go to , then y in another.",
      "Pair with a strong Navigator who traces the route with a finger."
    ],
    "extension": [
      "Efficient route: fewest go to blocks for all five waypoints — then argue in writing why fewer blocks isn't always better.",
      "Return to base after a key press.",
      "Two sprites, different routes, both avoiding obstacles.",
      "Smooth motion with glide , then explain the trade-off in one sentence.",
      "Write a route card that is solvable but not obvious."
    ],
    "exitTicket": "\"At (2,3), want (-1,3). Which number changes, and to what?\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w4",
    "courseId": "padma-t1",
    "week": 4,
    "title": "Mission Control: Events and Messages",
    "duration": "40 minutes",
    "topic": "Multiple events on one sprite; broadcasting between sprites; first contact with KanKaung",
    "keywords": [
      "event",
      "trigger",
      "key press",
      "broadcast",
      "receiver",
      "message name",
      "control panel",
      "remote",
      "hardware"
    ],
    "mastery": "Two sprites can talk to each other — and one of them can move a robot.",
    "materials": [
      "Devices",
      "printed studio task",
      "paper \"remote\" (4 labelled buttons per team)",
      "P1_04_ButtonKit pre- loaded",
      "4 KanKaung robots, paired and charged (half the tables)",
      "masking tape for the driving area",
      "exit tickets Robot week (first of two)."
    ],
    "materialsText": "Devices · printed studio task · paper \"remote\" (4 labelled buttons per team) · P1_04_ButtonKit pre- loaded · 4 KanKaung robots, paired and charged (half the tables) · masking tape for the driving area · exit tickets Robot week (first of two). Half the tables drive KanKaung today; the other half in Week 6. Every student drives it once this term. See the rotation note below.",
    "notes": "Half the tables drive KanKaung today; the other half in Week 6. Every student drives it once this term. See the rotation note below.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P1_DEMO_4 before class: a rover sprite plus a status-text sprite wired with one working broadcast."
      },
      {
        "id": "prep-3",
        "text": "Confirm the broadcast block wording in Padma ( broadcast [__] + when I receive [__] )."
      },
      {
        "id": "prep-4",
        "text": "Pre-load P1_04_ButtonKit — four button sprites, named UP , DOWN , LEFT , RIGHT , positioned in"
      },
      {
        "id": "prep-5",
        "text": "Print 8 paper remotes for the warm-up."
      },
      {
        "id": "prep-6",
        "text": "Prepare one deliberately broken broadcast (message name spelled differently in sender and receiver)."
      },
      {
        "id": "prep-7",
        "text": "Tape a driving area at the front or side: 1.5 m × 1 m, bounded by books or tape. The robot drives inside it and nowhere else."
      },
      {
        "id": "prep-8",
        "text": "Confirm the watchdog is active — the robot must stop within half a second of losing its command stream. Test it by switching off the device while the robot drives."
      },
      {
        "id": "prep-9",
        "text": "Have one spare robot in the room. If pairing fails, swap and move on; do not debug for more than 60 seconds."
      },
      {
        "id": "prep-10",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE PAPER REMOTE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Give each team a paper remote; appoint one student as \"the robot.\"",
          "Press random buttons for 30 seconds."
        ],
        "scripts": [
          "Script: \"I press ▲, the robot stands. ▼ sits. ◀ faces left. ▶ faces right. Ready?\"",
          "Script: \"What did the remote do? … It didn't move the person. It sent a signal, and the person responded. Every button is an event: something happens, something else reacts. That's what you're building today.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — FOUR KEYS, THEN ONE MESSAGE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Build when [UP] clicked → move [20] steps . Add three more.",
          "Step 2 (2 min). Drive it off the stage edge.",
          "Prepare one deliberately broken broadcast (message name spelled differently in sender and receiver).",
          "Pair all four robots to their devices before students arrive. Never pair in front of a class.",
          "Tape a driving area at the front or side: 1.5 m × 1 m, bounded by books or tape. The robot drives inside it and nowhere else.",
          "Write the rotation on the board: Tables 1–4 drive today; tables 5–8 drive in Week 6.",
          "Cap the robot's speed for this lesson at 40. Remote control at full speed ends in stripped servo gears.",
          "Confirm the watchdog is active — the robot must stop within half a second of losing its command stream. Test it by switching off the device while the robot drives.",
          "Have one spare robot in the room. If pairing fails, swap and move on; do not debug for more than 60 seconds.",
          "Step 3 — broadcast (4 min). On the rover: when I receive [arrived] → say [Checkpoint reached] for",
          "[2] . On the status sprite: when [space] key pressed → broadcast [arrived] .",
          "Emphasise exact spelling: the name in broadcast and when I receive must match character for character."
        ],
        "scripts": [
          "Script: \"How many hats does this sprite have? Four. A sprite can have as many triggers as you want. Each is a separate little program sharing one character.\"",
          "Script: \"The buttons work. The sprite is gone. Buttons only send signals — they don't know anything about the world. That's next week's problem.\"",
          "Script: \"Did the rover receive a key press? No. It received a message. A message goes to everyone. This is how a real control room works — one signal, many systems responding.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: BUILD MISSION CONTROL (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Four buttons move the sprite up/down/left/right by 20 steps 6 min",
          "B A fifth key broadcasts status ; a separate sprite updates its text 6 min",
          "C Robot tables: swap your sprite for KanKaung — four buttons drive the real machine 8 min",
          "C′ Non-robot tables: pressing E broadcasts emergency ; two sprites respond 8 min Save as P1_04_ControlPanel .",
          "The conceptual leap in B: the status sprite must know something the rover knows. Students will try to put everything on one sprite. Push toward separate sprites — that is where messaging earns its place.",
          "Running the robot table (8 minutes, strictly timed)",
          "1. (1 min) Navigator reads the four button names aloud. Pilot takes the device. Recorder holds the",
          "stopwatch.",
          "2. (5 min) Drive. Direction, stop, direction. Nothing else.",
          "3. (2 min) The test: hand the device to another team's Navigator and say nothing. If they can drive it",
          "without asking, the interface works.",
          "Script (before they start): \"This is the same program you just built. Four hats, four messages, one receiver. The only thing that changed is where the commands go. Your buttons now move four kilos of robot instead of a sprite.\"",
          "Script (after): \"Put your hand up if it went somewhere you didn't expect. … That's not a broken robot. That's a robot that has been listening to you exactly. It has no idea where the walls are.\"",
          "The line to leave with them: next term you'll write the rule that stops it going into the wall.",
          "Rotation note. Tables 1–4 drive today and do task C′ as homework or in Week 5's warm-up. Tables 5–8 do the reverse. Every team drives once before Week 8."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"NOBODY HEARD THE MESSAGE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show broadcast [Arrived] but when I receive [arrived] .",
          "Second failure: two hats on the same key. \"Ask: how many things listened?\"",
          "Third, only if a robot table ran: the robot kept going after the tablet slept. Point at the watchdog."
        ],
        "scripts": [
          "Script: \"Nothing happens. Nothing is broken. So where do we look? Not at the blocks that work — at the join between them. Capital A, capital A. One character apart and the whole system is silent.\"",
          "Script: \"It stopped. Why? Because we told the firmware: if you stop hearing commands, stop the motors. That is a machine that knows how to fail safely. Remember that — you'll build it yourself in Term 3, and it will be worth more marks than speed.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two buttons only (left/right); status sprite changes costume instead of text.",
      "P1_04_ControlPanel_Starter with all four button sprites placed and one script complete.",
      "Write the exact message names on a sticky note on their device — spelling is the dominant failure here and it isn't a computational-thinking failure.",
      "Let them dictate the direction logic to the Navigator."
    ],
    "extension": [
      "Emergency stop that actually stops plus a way to restart without reloading.",
      "Six-key panel with diagonal movement.",
      "Message cascade: one key triggers a broadcast that triggers a second.",
      "HUD with three status sprites, each subscribed to its own message.",
      "Name the pattern: two sentences on why \"a signal everyone can hear\" helps when four people build one project.",
      "Robot tables only: add a fifth button that broadcasts slow , and wire it to a lower speed. Two messages, one robot, no new concepts.",
      "Robot-table adjustments One student drives at a time, seated, device held with two hands. Standing drivers turn too sharply.",
      "Keep the robot on the taped area. If it leaves, switch it off, put it back, continue — do not chase it.",
      "If a robot will not pair within 60 seconds, swap to the spare and note it. Do not let a pairing failure",
      "become the lesson."
    ],
    "exitTicket": "\"Why is a broadcast better than a button press? One sentence.\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w5",
    "courseId": "padma-t1",
    "week": 5,
    "title": "Start, Stop, and State",
    "duration": "40 minutes",
    "topic": "Events that begin vs end; representing state with costumes",
    "keywords": [
      "state",
      "mode",
      "start",
      "halt",
      "resume",
      "indicator",
      "simultaneous scripts"
    ],
    "mastery": "A program can be in different conditions, and I can show which one.",
    "materials": [
      "Devices",
      "printed studio task",
      "P1_05_PatrolKit pre-loaded (sprite with three costumes: grey IDLE / green ACTIVE / red HALT)",
      "exit tickets"
    ],
    "materialsText": "Devices · printed studio task · P1_05_PatrolKit pre-loaded (sprite with three costumes: grey IDLE / green ACTIVE / red HALT) · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P1_05_PatrolKit : one sprite, three costumes named exactly idle , active , halt . Write those words on the board."
      },
      {
        "id": "prep-3",
        "text": "Prepare a broken demo: a patrol that cannot be stopped."
      },
      {
        "id": "prep-4",
        "text": "Print the studio task with the state diagram pre-drawn and three arrows to complete."
      },
      {
        "id": "prep-5",
        "text": "Write on the board: IDLE → (tap) → ACTIVE → (S) → HALT → (G) → ACTIVE"
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"FREEZE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Fifteen seconds. \"Freeze!\" Five counts. \"Dance!\"",
          "Build P1_05_PatrolKit : one sprite, three costumes named exactly idle , active , halt . Write those words on the board.",
          "Verify stop other scripts in sprite exists in Padma. If not, use the broadcast-and-costume substitute and note it.",
          "Prepare a broken demo: a patrol that cannot be stopped.",
          "Print the studio task with the state diagram pre-drawn and three arrows to complete.",
          "Write on the board: IDLE → (tap) → ACTIVE → (S) → HALT → (G) → ACTIVE",
          "Then: \"What if I said freeze and there was no instruction to unfreeze? You'd stand there forever. Today is about always leaving a way back.\""
        ],
        "scripts": [
          "Script: \"When I say dance, you dance. When I say freeze, you stop — completely, mid-move. Ready? … Dance!\"",
          "Script: \"Hands up if you knew you were frozen. … You knew because something remembered the last command. That's state — the condition you're in right now. A computer needs it too. Without it, 'stop' and 'go' are just noises.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THREE MODES, ONE SPRITE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). when [sprite] clicked → switch costume to [active] → forever [ move [5] steps, turn",
          "[3] degrees ] .",
          "Step 2 (4 min). when [s] key pressed → switch costume to [halt] → stop other scripts in sprite .",
          "Step 3 (3 min). Pressing G returns to base, turns green, patrols again. Build it on the board with the class",
          "contributing blocks.",
          "Draw the three-circle diagram; students copy it.",
          "Step 4 — the loop-back arrow (3 min). Under the state diagram, draw the flowchart of the patrol script:",
          "oval start → parallelogram switch to active → rectangle move 5 → rectangle turn 3 → arrow back to move 5 ."
        ],
        "scripts": [
          "Script: \"One tap and it does its job forever. Now I need to stop it — and I need to know whether it's running without looking at it. That's what the costume is for.\"",
          "Script: \"Read it carefully. Not stop all , not stop this script — stop **other** scripts in **this sprite** . With stop all it would kill the script I'm standing in and the costume change might not finish.\"",
          "Script: \"Three conditions: ready, working, stopped. Each has a name and a colour. That's a state machine — and it's exactly what the robot needs next term.\"",
          "Script: \"Two different pictures, two different questions. The circles tell you what can happen. The flowchart tells you what the program does, in order. One is a map of states; the other is a map of steps.\"",
          "Script: \"Look at that arrow going back up. That is your forever loop, drawn. In a flowchart a loop is not a special shape — it is simply an arrow that goes backwards. That's all a loop ever was.\"",
          "Script: \"Next week you'll need a loop inside a loop. You'll draw it, and the drawing will have an arrow going back inside a bigger arrow going back. Draw it first and you won't get lost in the blocks.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: PATROL PROTOCOL (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "1. Grey ( idle ) at start, stationary",
          "2. Tap → green ( active ) → patrols forever",
          "3. S → red ( halt ) → movement stops and it says \"Halted.\" for 1 second",
          "4. G → returns to base → green → patrols again",
          "5. The whole cycle must work three times without reloading",
          "Save as P1_05_Patrol .",
          "Task 0 (4 min, before you build): draw the flowchart of your patrol script. The teacher initials it.",
          "The test that matters: a student from another team starts, halts and restarts it without asking how. Write that on the card."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHY WON'T IT STOP?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show the broken demo (no halt script). Then the subtler failure:",
          "Second: restart leaves it in the wrong place. \"State isn't just the costume — it includes where and which way.\""
        ],
        "scripts": [
          "Script: \"The sprite stops moving but keeps sliding. Why? There were two scripts running on the same sprite, and stop other scripts only stopped the one in the same chain. Count the hats. Two forever-loops means two problems.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two states only: idle and active, toggled by one key. Halt is extension.",
      "P1_05_Starter with the start script complete and an empty when [s] hat waiting.",
      "Give a physical prompt card: three coloured squares matching the costumes, with the trigger written under each.",
      "Confirm at minute 20 that halt works; don't let them leave without it."
    ],
    "extension": [
      "Four-state machine with EMERGENCY requiring a two-tap reset.",
      "Random patrol — then argue whether randomness is good for a real robot.",
      "Two-sprite drill: the second halts when the first halts, via broadcast.",
      "Status panel reading the state as text, not costume.",
      "Write the test plan: three cases with expected results."
    ],
    "exitTicket": "\"Name the three states and one thing the sprite does in each.\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w6",
    "courseId": "padma-t1",
    "week": 6,
    "title": "Loops: The Copy-Paste Is a Symptom",
    "duration": "40 minutes",
    "topic": "Counted repetition; recognising and replacing duplication",
    "keywords": [
      "loop",
      "repetition",
      "count",
      "duplicate",
      "refactor",
      "efficiency"
    ],
    "mastery": "If something repeats, say it once.",
    "materials": [
      "Devices",
      "printed studio task",
      "A3 \"40-block square\" poster up before students enter",
      "5 large instruction cards for the human-loop demo",
      "4 KanKaung robots, paired and charged (the other half of the tables)",
      "exit tickets Robot week (second of two)."
    ],
    "materialsText": "Devices · printed studio task · A3 \"40-block square\" poster up before students enter · 5 large instruction cards for the human-loop demo · 4 KanKaung robots, paired and charged (the other half of the tables) · exit tickets Robot week (second of two). Tables 5–8 drive today. Tables 1–4 drove in Week 4.",
    "notes": "Tables 5–8 drive today. Tables 1–4 drove in Week 4.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Tape the 40-block poster up before the lesson. Do not explain it — let them look."
      },
      {
        "id": "prep-3",
        "text": "Print 5 large cards: four identical move 100 / turn 90 , one repeat 4 times ."
      },
      {
        "id": "prep-4",
        "text": "Prepare P1_DEMO_6 : 40-block program on one side, 2-block loop version on the other."
      },
      {
        "id": "prep-5",
        "text": "Pre-load P1_06_Starter for support: the long-form square, ready to be refactored."
      },
      {
        "id": "prep-6",
        "text": "Reserve a board section for: \"What is identical? How many times?\""
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE HUMAN LOOP\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Five students to the front. Four get identical move 100 / turn 90 cards; the fifth gets repeat 4 times .",
          "Point at the poster."
        ],
        "scripts": [
          "Script: \"You four, read your card when I point. … Move, turn. Move, turn. Move, turn. Move, turn. Now — you, with the big card.\"",
          "Script: \"How many people does the second version need? One. How many instructions do we hear? Two, instead of eight. Both draw exactly the same square. One is a program. The other is a transcript.\"",
          "Script: \"That is what happens when you never learn this. Forty blocks. It works. It's also unreadable, unfixable, and if I ask you to change the size you'll be editing forty numbers.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — FIND IT, WRAP IT (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (2 min). Write the question and have the class read it aloud:",
          "\"What is identical? How many times does it happen?\"",
          "Step 2 (5 min). Eight-block square: side one is move 100 / turn 90 ; side two is identical; four times.",
          "Drag repeat [4] and drop the two blocks inside it.",
          "Step 3 (3 min). repeat [36] with move [10] and turn [10] . A circle appears."
        ],
        "scripts": [
          "Script: \"Inside. Not above, not below. The indented blocks run four times. The rest run once. The indentation is the meaning.\"",
          "Script: \"A circle from two blocks. Every point is a straight line too short to see the corner. Now change 36 to 4 and 10 to 90 — you're back to the square. The loop count and the turn angle are the same idea.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: LOOP LADDER (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "RUNG TASK CONSTRAINT",
          "1 Rebuild the Week 2 square with exactly 3 blocks Identical output 2 Hexagon using one loop 6 sides 3 12-sided shape — circle or polygon? Discuss 4 Three separate squares using one loop Needs pen up inside or around 5 Eight small squares, each rotated 45° Loop inside a loop R Robot tables: drive KanKaung while a button is held, and stop the moment it is released repeat until Save as P1_06_Loops .",
          "Rung 4 discriminates. Students who only copy patterns draw three squares joined by a visible line; the fix —",
          "lifting the pen to travel — is a real insight.",
          "Rung 5 is deliberately hard. Say out loud: \"Struggling here is expected and correct.\"",
          "Rung R — the robot loop (8 minutes, tables 5–8 today)",
          "The program from Week 4 drives until you press stop. Now make it drive only while a button is held — a loop with an exit condition.",
          "The test: hold the button and walk away. The robot must stop when the finger lifts. If it keeps going, either the loop is wrong or the command is only being sent once. when FORWARD clicked repeat until < not < FORWARD pressed? > > set motor L to 40 set motor R to 40 stop motors Script (after): \"In Week 4 the robot ran until you told it to stop. Now it stops when you stop meaning it. That's the first time a loop in this course has been responsible for something physical.\"",
          "Rotation note. Tables 5–8 drive today; tables 1–4 did so in Week 4. Rungs 4 and 5 become the non-driving",
          "tables' task."
        ],
        "scripts": [
          "Script: \"Read the condition out loud. Repeat until the button is no longer pressed. The loop runs while it is held, and stops the instant it isn't. That's not a count — it's a condition. Next term you'll use the same shape for a sensor instead of a finger.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"LOOPS THAT DON'T LOOP\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Draw three broken loops on the board — faster and clearer than a device:",
          "1. repeat 4 containing only move 100 → a straight line. \"The loop repeats, but nothing changes between",
          "repetitions.\"",
          "2. turn 90 outside the repeat → one turn at the end. \"Inside means every time. Outside means once.\"",
          "3. repeat 0 → nothing, with no warning. \"Zero is legal. Check your counts.\""
        ],
        "scripts": [],
        "order": 4
      }
    ],
    "support": [
      "Rungs 1 and 2 with P1_06_Starter — refactoring is a reduction task, far less intimidating than",
      "construction.",
      "Physical loop card: a rectangle with a notch where two blocks slide in. Put cards in the notch before touching the screen.",
      "Drop the \"3 blocks\" constraint; accept \"fewer than before.\"",
      "One sentence only: \"What repeats? How many times?\""
    ],
    "extension": [
      "Loop budget: a 20-pointed star in under 8 blocks; compare with a partner.",
      "Nested flower with both loops named (\"petal loop\", \"flower loop\").",
      "Refactor audit: count blocks on the poster, count their own, write one sentence about what changed for",
      "a reader.",
      "Teach it: a 60-second explanation of loops for a Grade 3 class."
    ],
    "exitTicket": "\"Write the two blocks inside a loop that draws a hexagon.\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w7",
    "courseId": "padma-t1",
    "week": 7,
    "title": "Nested Loops: The Lotus Wall",
    "duration": "40 minutes",
    "topic": "A loop inside a loop; 2D patterns; pattern as cultural design source",
    "keywords": [
      "nested loop",
      "outer loop",
      "inner loop",
      "tile",
      "motif",
      "grid",
      "repetition of repetition"
    ],
    "mastery": "A loop can repeat a loop.",
    "materials": [
      "Devices",
      "printed studio task",
      "3-4 images of lotus motifs (woven, carved, painted)",
      "blank grid paper (4 per team)",
      "floor grid 3×3 with 9 identical objects",
      "exit tickets"
    ],
    "materialsText": "Devices · printed studio task · 3-4 images of lotus motifs (woven, carved, painted) · blank grid paper (4 per team) · floor grid 3×3 with 9 identical objects · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Bring a real cultural object if you can — a woven mat, a lacquerware piece, a carved panel. Physical artefacts beat photographs, and this lesson is Padma's namesake moment."
      },
      {
        "id": "prep-3",
        "text": "Print 3–4 lotus motif images, each with a clear repeating unit and a repeating arrangement."
      },
      {
        "id": "prep-4",
        "text": "Tape a 3×3 grid on the floor and place 9 identical objects in it — the physical nested loop, understood in one minute."
      },
      {
        "id": "prep-5",
        "text": "Prepare P1_DEMO_7 with a 3×3 grid from nested loops, plus a broken version missing the reset step."
      },
      {
        "id": "prep-6",
        "text": "Pre-load P1_07_TileTemplate for students who need the drawing done for them."
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"FIND THE UNIT\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Hold up the object or image.",
          "Then ask how the motifs are arranged — in a row, or in a grid.",
          "Walk to the floor grid.",
          "Bring a real cultural object if you can — a woven mat, a lacquerware piece, a carved panel. Physical artefacts beat photographs, and this lesson is Padma's namesake moment.",
          "Print 3–4 lotus motif images, each with a clear repeating unit and a repeating arrangement.",
          "Tape a 3×3 grid on the floor and place 9 identical objects in it — the physical nested loop, understood in one minute.",
          "Prepare P1_DEMO_7 with a 3×3 grid from nested loops, plus a broken version missing the reset step.",
          "Pre-load P1_07_TileTemplate for students who need the drawing done for them."
        ],
        "scripts": [
          "Script: \"Look at this. Complicated — dozens of shapes. But it isn't made of dozens of ideas. It's made of one idea, repeated. Who can find the smallest piece that repeats?\"",
          "Script: \"So there are two repetitions. The unit repeats inside a row. The row repeats down the cloth. Say it back: repetition of repetition. That's a nested loop, and humans have been programming cloth this way for two thousand years.\"",
          "Script: \"Nine objects. Did I place nine things? No. I placed one row three times. That's the outer loop. Each row is one thing three times. That's the inner loop.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — OUTER AND INNER (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). One tile: repeat 4 [ move 20, turn 90 ] .",
          "Step 2 (2 min). Copy it three times by hand. \"It works. And it's ugly. What repeats? The tile. How many",
          "times? Three, in a row.\"",
          "Step 3 (3 min). Wrap in repeat [3] with move [40] after each tile.",
          "Step 4 (2 min). Wrap the row in another repeat [3] , adding \"go back to the start and drop down.\""
        ],
        "scripts": [
          "Script: \"Now we have a row. But a wall is three rows. And here's the trick — the whole row repeats too. So we put a loop around the loop.\"",
          "Script: \"Outer loop: which row. Inner loop: which tile. Between rows I jump back to the left and move down. That jump is what most people forget — and it's the bug you'll meet in five minutes.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: DESIGN A LOTUS TILE · CARD 3 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Part 1 (6 min). On grid paper, design a motif of 4–9 cells. Recognisable, and yours.",
          "Part 2 (6 min). Draw it with the pen.",
          "Part 3 (8 min). Tile it 3×3 with a nested loop.",
          "Requirements: at least one loop inside another; equal gaps; fills ≥ 2/3 of the stage; one notebook sentence — \"My outer loop does ____ and my inner loop does ____.\"",
          "Save as P1_07_Lotus ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE DRIFTING WALL\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show the broken demo: no reset between rows, tiles march diagonally off-stage.",
          "Second: pen down left on during the jump, producing a diagonal smear."
        ],
        "scripts": [
          "Script: \"It's not random. It's drifting — one step wrong, three times. Whenever a pattern drifts instead of scattering, you're looking at a missing reset.\"",
          "Script: \"Two explanations, one picture. Is the pen down, or is the position wrong? Change one thing and re-run. That's how you tell.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "P1_07_TileTemplate : motif pre-drawn; they build only the nested loop. Isolates the new concept from drawing skill.",
      "Reduce to a 2×2 wall.",
      "Walk the floor grid: \"You are the sprite. Draw tile one. Now what do you do before tile two?\"",
      "Give the reset step as a printed card in words they translate.",
      "Accept a single row plus a written explanation of what the outer loop would do."
    ],
    "extension": [
      "Brick offset — shift every second row by half a tile.",
      "Two motifs alternating in a checkerboard.",
      "Border around the wall with a separate loop.",
      "5×5 with a colour change per row.",
      "Documentation challenge: instructions precise enough for another team to reproduce it with no picture."
    ],
    "exitTicket": "\"In a 3×3 wall, how many times does the inner loop run in total?\" (9)",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w8",
    "courseId": "padma-t1",
    "week": 8,
    "title": "Composition: Three Constructs at Once",
    "duration": "40 minutes",
    "topic": "Composing sequence, events and loops into one responsive system",
    "keywords": [
      "composition",
      "integration",
      "interruption",
      "simultaneous scripts",
      "conflict",
      "autonomy"
    ],
    "mastery": "A loop does the work; an event changes the plan.",
    "materials": [
      "Devices",
      "printed studio task",
      "3-colour sticky notes",
      "P1_08_PatrolKit",
      "exit tickets No hardware this week."
    ],
    "materialsText": "Devices · printed studio task · 3-colour sticky notes · P1_08_PatrolKit · exit tickets No hardware this week. The robot visited half the tables in Week 4 and the other half in Week 6. Every team has driven it once. Today they build the program it will eventually run itself.",
    "notes": "The robot visited half the tables in Week 4 and the other half in Week 6. Every team has driven it once. Today they build the program it will eventually run itself.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare P1_DEMO_8 with two scripts (patrol loop + edge reaction) and a broken variant missing one block."
      },
      {
        "id": "prep-3",
        "text": "Pre-load P1_08_Starter for support (patrol loop complete, reaction script empty)."
      },
      {
        "id": "prep-4",
        "text": "Print 8 sets of 3-colour sticky notes: red = event, yellow = sequence, green = loop."
      },
      {
        "id": "prep-5",
        "text": "Write on the board: KanKaung's job is this program, running without us."
      },
      {
        "id": "prep-6",
        "text": "Have the robot on your desk, switched off. Do not use it today — its presence is the point."
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"LABEL THE MACHINE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project a ~15-block program containing a hat, a short sequence and a loop.",
          "90 seconds. One team places their notes on the projected image."
        ],
        "scripts": [
          "Script: \"This program has three kinds of thing in it, and you know all three. Red goes on anything that starts something. Yellow on anything that runs once, in order. Green on anything that repeats.\"",
          "Script: \"Every program you build for the rest of the year is these three things, combined. You've built each one separately. Today you build the combination — because a machine that follows a line has to do all three at the same time.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE INTERRUPTION PROBLEM (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Build when [sprite] clicked → point in direction [90] → forever [ move [6] steps,",
          "wait [0.05] seconds ] . It patrols forever.",
          "Step 2 (4 min). Add a separate event on the same sprite: when [space] key pressed → say [Sample",
          "detected!] for [1] second .",
          "Let them work it out: the loop is in one script, the key press in another. Two separate programs sharing a sprite.",
          "Prepare P1_DEMO_8 with two scripts (patrol loop + edge reaction) and a broken variant missing one block.",
          "Pre-load P1_08_Starter for support (patrol loop complete, reaction script empty).",
          "Print 8 sets of 3-colour sticky notes: red = event, yellow = sequence, green = loop.",
          "Write on the board: KanKaung's job is this program, running without us.",
          "Have the robot on your desk, switched off. Do not use it today — its presence is the point.",
          "Step 3 (3 min). Point at the robot on your desk."
        ],
        "scripts": [
          "Script: \"The sprite is patrolling, inside a forever loop. I press space. Does it stop patrolling? … No! It does both. Why?\"",
          "Script: \"This is the biggest idea of the week. A script is a program. A sprite can run several at once. That's how you make something that keeps doing its job and responds to you.\"",
          "Script: \"That machine has to do exactly this, four hundred times a second, with nobody watching. One loop reading the sensors. One event answering the stop button. Both at once. Today's program is its skeleton — you'll give it a body in Term 3.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: REACTION PATROL (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "# REQUIREMENT CONCEPT 1 Sprite patrols continuously from one tap loop 2 When it touches the left or right edge it says \"Obstacle.\" and plays a sound event ↔ loop coexistence 3 Pressing space makes a separate status sprite report \"Nominal.\" broadcast 4 Pressing S halts the patrol and updates the status to \"Stopped.\" state 5 All four work simultaneously for 60 seconds without reloading integration Save as P1_08_ReactionPatrol .",
          "Requirement 5 is the assessment. Make them run a 60-second test with a visible timer and record the result."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"TWO SCRIPTS, ONE SPRITE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project the failure: a patrol loop and a key-press script both moving the sprite. It jitters.",
          "Then connect it forward:"
        ],
        "scripts": [
          "Script: \"Both scripts are telling the sprite where to be. Neither is wrong. They're both right at the same time. This is a conflict, and it's not a bug in a block — it's a design problem.\"",
          "Script: \"In Term 2 you'll write the rules that decide which script wins. In Term 3, on a machine that weighs four kilos, a conflict isn't a jitter — it's a crash.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "P1_08_Starter : patrol loop complete, reaction hat placed. They add three blocks.",
      "Requirements 1 and 2 only.",
      "Provide the exact text strings on a card so language isn't the barrier.",
      "If two scripts conflict, help them delete one and rebuild it separately — conflict resolution is Week 9."
    ],
    "extension": [
      "Three-state patrol: IDLE / ACTIVE / ALERT, with ALERT triggered by an edge touch.",
      "Sweep scan: an arc sweep reporting what it \"sees\" at each step.",
      "Sound design: three sounds for three events, plus a written justification of why sound matters on a machine with no screen.",
      "Draft KanKaung's first rule on paper: what should it do when a sensor sees nothing? Keep it — you'll check it in Term 3."
    ],
    "exitTicket": "\"Why does the sprite keep patrolling while it says 'Obstacle'?\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w9",
    "courseId": "padma-t1",
    "week": 9,
    "title": "Debugging Studio: The Six-Step Protocol",
    "duration": "40 minutes",
    "topic": "Systematic fault-finding: predict → run → observe → isolate → fix → re-test",
    "keywords": [
      "bug",
      "fault",
      "isolate",
      "reproduce",
      "hypothesis",
      "regression",
      "test case"
    ],
    "mastery": "I change one thing at a time, and I prove the fix.",
    "materials": [
      "Devices",
      "6 pre-loaded broken projects P1_Bug1 – P1_Bug6",
      "Bug Log worksheet",
      "hint cards (2 per bug, sealed)",
      "A3 poster for the Bug Wall",
      "exit tickets"
    ],
    "materialsText": "Devices · 6 pre-loaded broken projects P1_Bug1 – P1_Bug6 · Bug Log worksheet · hint cards (2 per bug, sealed) · A3 poster for the Bug Wall · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build and test all six broken projects yourself. A bug that won't reproduce wastes a team's whole lesson."
      },
      {
        "id": "prep-3",
        "text": "Print the six-step protocol large and tape it to the wall — it stays all year."
      },
      {
        "id": "prep-4",
        "text": "Arrange six stations, one device cluster each, so teams rotate."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"SPOT THE DIFFERENCE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project two nearly identical programs; one works, one doesn't. 60 seconds, countdown.",
          "Take answers without judgement.",
          "compared. You looked for what was different. That's the whole skill, and today you get a",
          "method so you don't need luck.\""
        ],
        "scripts": [
          "Script: \"Sixty seconds. Do not run them. Read them. Find the difference. Go.\"",
          "Script: \"Three guesses, one right. But notice what you did — you didn't guess randomly, you"
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE SIX STEPS, DEMONSTRATED (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Teach it by using it. Project Bug 4.",
          "STEP DO SAY",
          "1. Predict Say what should happen \"This should draw a closed square.\"",
          "Two hint cards per bug in sealed envelopes: hint 1 = \"look in this script\", hint 2 = \"the fault is this block\". Using a hint costs a rubric level, not a grade.",
          "Print the six-step protocol large and tape it to the wall — it stays all year.",
          "Arrange six stations, one device cluster each, so teams rotate.",
          "STEP DO SAY",
          "2. Run Run once \"Here's what actually happened.\"",
          "3. Observe Say exactly what's wrong \"The left side is missing. Everything else is right.\"",
          "4. Isolate Shrink the search \"Is it drawing, order, or pen? I'll add pen down at the top and re-run.\"",
          "5. Fix Change one thing \"One block. Nothing else.\"",
          "6. Re-test Run again, and twice \"Fixed. Now again — the second run is where most fixes fail.\"",
          "Then do Bug 1 with a student driving."
        ],
        "scripts": [
          "Script: \"Step 3 is the one you'll want to skip. 'It doesn't work' is not an observation. 'The third side is too short' is. You cannot find a fault you haven't described.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — THE SIX STATIONS (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Teams rotate every 3 minutes. They do not have to fix every bug — the goal is six completed rows in the log.",
          "Log columns: bug · prediction · what happened · how isolated · one-line fix · hint used?",
          "Rules: you may read the code; you may not delete everything and start over; open a hint only after two failed attempts; every fix must be re-tested twice."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — BUILD THE BUG WALL (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Each team writes its best insight on the wall poster under the six numbered boxes. Then name the three patterns:",
          "1. \"Nothing happens\" — missing trigger or mismatched name.",
          "2. \"It's almost right\" — parameter or order.",
          "3. \"It fights itself\" — two scripts doing the same job."
        ],
        "scripts": [
          "Script: \"These six bugs aren't school bugs. They're the six you'll meet in your project next week, and next term on the robot. The wall stays up all year.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Bugs 1, 3 and 4 only — trigger, nesting, sequence.",
      "Station 1 has a worked example printed beside the device.",
      "Hint cards are free for these students.",
      "Pair with a strong Recorder who writes the log while they hunt.",
      "Give the six steps as a checkbox strip they tick."
    ],
    "extension": [
      "Bug exchange: write a new deliberate bug into a copy of the Week 8 project and swap with another team.",
      "Intermittent bug: a fault that only appears on the second run (state not reset) — the hardest category, and a preview of Term 2.",
      "Time trial: all six in 12 minutes, then compare methods.",
      "Write the class debug card in their own words, for a later class to use."
    ],
    "exitTicket": "\"Write the six steps from memory.\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t1-w10",
    "courseId": "padma-t1",
    "week": 10,
    "title": "Build Sprint: The Mission Console",
    "duration": "40 minutes",
    "topic": "Independent construction of the Term 1 project",
    "keywords": [
      "plan",
      "decompose",
      "waypoint",
      "tolerance",
      "checkpoint",
      "definition of done"
    ],
    "mastery": "I can plan it, build it, and prove it runs alone.",
    "materials": [
      "Devices",
      "Mission Brief (one per team)",
      "Planning Sheet (one per team, mandatory)",
      "rubric extract (criteria A and B)",
      "visible timer",
      "spare device"
    ],
    "materialsText": "Devices · Mission Brief (one per team) · Planning Sheet (one per team, mandatory) · rubric extract (criteria A and B) · visible timer · spare device",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print Mission Brief and Planning Sheet — no device opens without a signed plan."
      },
      {
        "id": "prep-3",
        "text": "Print the rubric extract so students can read the standard they're judged against."
      },
      {
        "id": "prep-4",
        "text": "Set a visible countdown timer."
      },
      {
        "id": "prep-5",
        "text": "Prepare P1_10_Starter for support teams: sprite, background, start marker placed."
      },
      {
        "id": "prep-6",
        "text": "Collect two or three answers; write them as a list: a trigger · repeated travel · a way to stop · a report."
      },
      {
        "id": "prep-7",
        "text": "have a state bug.\""
      },
      {
        "id": "prep-8",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — READ THE MISSION (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Read the brief aloud, in role, once. Then stop.",
          "Brief: \"Your console must run a four-waypoint survey with no operator present. One tap starts it.",
          "Every waypoint is visited in order. When the route is complete, the console reports status and stops. If it stops before the end, it must say why.\""
        ],
        "scripts": [
          "Script: \"Nothing in that brief mentioned a loop or an event. But you already know what it needs. What does it need?\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "Collect two or three answers; write them as a list: a trigger · repeated travel · a way to stop · a report.",
        "minutes": null,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"That list is a decomposition. It's the plan. Today we don't start with blocks — we start with paper.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "GUIDED INSTRUCTION — MODEL THE PLAN, NOT THE CODE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Fill a Planning Sheet on the board for the first two waypoints, narrating the thinking.",
          "Step 2 (3 min). Write the definition of done with the class:",
          "Runs from one tap Visits all four waypoints in order Ends within one square of the target Reports status at the end Runs twice without reloading",
          "Step 3 (3 min). Show the rubric extract.",
          "debugging means it runs alone and you can name what you fixed. Neither is about how clever",
          "the code looks.\""
        ],
        "scripts": [
          "Script: \"Waypoint 1 is at (2,3). I could go across then up, or up then across. Which one misses the blocked square? Let me trace both with my finger. … Across then up crosses it. Decision made before any coding.\"",
          "Script: \"Point five is the one that catches people. Run it twice. If the second run differs, you have a state bug.\"",
          "Script: \"*Design and decomposition* means your plan and your code agree. Correctness and"
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "INDEPENDENT PRACTICE — SPRINT (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Rules: plan first, signed before the device opens; one tap to start; log every bug as you fix it; 60-second status check at minute 12 and minute 22.",
          "TIME CHECKPOINT IF RED 12 min Plan signed, first waypoint coded Switch to the 3-waypoint route 22 min Reaches waypoint 3 Drop the last two — a short route that works beats a long one that doesn't 36 min Complete, or blockage documented Document and continue next lesson Teacher circulation rule: question ladder only. No touching devices, no pointing at blocks.",
          "1. \"What did you expect?\" 2. \"What actually happened?\" 3. \"Which part of the plan does that?\" 4. \"What's",
          "the smallest test that would tell you?\" 5. \"What did you learn in the last two minutes?\"",
          "Save as P1_10_Console . Early finishers start the status report."
        ],
        "scripts": [],
        "order": 4
      },
      {
        "id": "x-5",
        "title": "DEBUGGING & DISCUSSION — \"THE BROKEN ATTEMPT\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Ask for one volunteer to demonstrate a route that does not work. Make this prestigious: \"Who has an interesting failure?\"",
          "Run it. The class diagnoses using the six steps — you only ask \"which step are we on?\""
        ],
        "scripts": [
          "Script: \"Ten weeks ago you couldn't make a sprite talk. Today you have a system that plans a route and reports on itself. Next lesson you finish it, and then — the robot.\""
        ],
        "order": 5
      }
    ],
    "support": [
      "Route A from the start — 3 waypoints, no obstacles. Present it as \"the short mission.\"",
      "P1_10_Starter with the sprite, background, start marker and first go to pre-filled.",
      "Drop \"runs twice\" from the definition of done.",
      "Pre-fill waypoint coordinates; the only decision is the order.",
      "Assign a strong Navigator to trace the route on paper."
    ],
    "extension": [
      "Obstacle reroute mid-run.",
      "Status report as a separate sprite using broadcast.",
      "Survey pattern drawn over the stage as the route runs (nested loop, reusing Week 7).",
      "Write the operator card in under 40 words.",
      "Mentor role: finished teams become \"mission control\" for a struggling team — may answer questions, may not touch the device.",
      "Term 1 at a glance WK LESSON NEW CONCEPT CUMULATIVE BUILD ROBOT 1 Meet Padma, Meet the Robot Hat blocks, events First script on the desk 2 Precision Drawing Sequence, parameters Closed shapes — 3 The Stage as a Map Coordinates, heading Planned route — 4 Mission Control Broadcast Remote control for KanKaung tables 1–4 5 Start, Stop, and State State machine Patrol protocol — 6 Loops repeat N , refactoring Hold-to-drive loop tables 5–8 7 Nested Loops Nested loops Lotus wall — 8 Composition Three constructs at once Reaction patrol — 9 Debugging Studio Six-step protocol Bug wall — 10 Build Sprint Decomposition Console, half built — Ten things every student must be able to do by Week 12",
      "1. Make a sprite respond to a tap and a key press.",
      "2. Draw a closed shape using exact angles.",
      "3. Place a sprite at a coordinate and explain the origin.",
      "6. Explain the difference between an event and a loop.",
      "7. Replace duplicated blocks with a loop and say why.",
      "8. Put a loop inside a loop and explain which does what.",
      "9. Follow a six-step debugging method.",
      "10. Plan a route on paper before building it.",
      "Before Term 2 begins Term 1 pack v1.0 · Padma Robotics Lab · Awaken Innovation Lab Every project saved under P1_NN_Name and copied to the class SD card.",
      "Bug Wall poster still up — Term 2 needs it.",
      "Notebooks collected, one page initialled per week.",
      "Robots charged, paired, and wheels tested — Term 2 Week 1 assumes working hardware.",
      "Exit tickets sorted into three piles; the \"confused\" pile drives Term 2 Week 1.",
      "One golden build of the Mission Console sealed as a moderation reference."
    ],
    "exitTicket": "\"One thing my console does well. One thing it doesn't do yet.\"",
    "source": "padma-term1.pdf"
  },
  {
    "id": "padma-t2-w1",
    "courseId": "padma-t2",
    "week": 1,
    "title": "The Decision Problem",
    "duration": "40 minutes",
    "topic": "What a condition is; statements a machine can test; combining two tests — AND, OR, NOT",
    "keywords": [
      "condition",
      "true",
      "false",
      "test",
      "measurable",
      "gate",
      "truth table",
      "input",
      "output",
      "trigger vs check"
    ],
    "mastery": "A machine can only decide about things it can measure.",
    "materials": [
      "Devices",
      "32 statement cards (4 sets of 8)",
      "sorting mats (TRUE / FALSE / CAN'T TELL)",
      "gate sheet (one per table)",
      "P2_01_Starter",
      "exit tickets"
    ],
    "materialsText": "Devices · 32 statement cards (4 sets of 8) · sorting mats (TRUE / FALSE / CAN'T TELL) · gate sheet (one per table) · P2_01_Starter · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Collect answers. Someone will say \"because you told it to.\""
      },
      {
        "id": "prep-3",
        "text": "Write on the board: CAN MEASURE / CANNOT MEASURE."
      },
      {
        "id": "prep-4",
        "text": "Print one gate sheet per table: the AND, OR and NOT symbols, and three blank four-row truth"
      },
      {
        "id": "prep-5",
        "text": "Prepare a demo that fails without a decision: a sprite that walks off the stage edge."
      },
      {
        "id": "prep-6",
        "text": "Put the robot on your desk. Do not switch it on."
      },
      {
        "id": "prep-7",
        "text": "TEST (is it touching?) → DECISION (true / false) → ACTION (turn, or don't)."
      },
      {
        "id": "prep-8",
        "text": "have a condition — you have a guess.\""
      },
      {
        "id": "prep-9",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"TRUE, FALSE, OR CAN'T TELL\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Hand each team eight cards and three labels.",
          "At the end, ask where two specific cards went."
        ],
        "scripts": [
          "Script: \"These are statements. Some are true right now. Some are false. Some — a machine could never work out. Sort them. Two minutes. Argue.\"",
          "Script: \"You couldn't place 'the crew is happy', could you? There's nothing to measure. But 'the battery is above 40%' — that has a number, and a number can be checked. A machine can only decide about things it can measure.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — WHY IT FELL OFF (14 MIN)",
        "minutes": 14,
        "session": null,
        "body": [
          "Step 1 (3 min). Run the demo. The sprite patrols and vanishes off the edge."
        ],
        "scripts": [
          "Script: \"It works perfectly. And it drives off the edge of the world. Why?\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "Collect answers. Someone will say \"because you told it to.\"",
        "minutes": null,
        "session": null,
        "body": [
          "Print and cut 32 statement cards, 4 sets of 8. Mix always-true, currently-true, currently-false, and undecidable:",
          "\"The door is shut.\" · \"It is Tuesday.\" · \"There are twelve chairs in this room.\"",
          "\"The crew is happy.\" · \"This room is beautiful.\" · \"The robot is broken.\"",
          "\"The battery is above 40%.\" · \"The wall is closer than two metres.\"",
          "Write on the board: CAN MEASURE / CANNOT MEASURE.",
          "Print one gate sheet per table: the AND, OR and NOT symbols, and three blank four-row truth",
          "tables.",
          "Prepare a demo that fails without a decision: a sprite that walks off the stage edge.",
          "Put the robot on your desk. Do not switch it on.",
          "Step 2 (4 min). Add one block inside the loop: if <touching edge?> then [ turn 180 degrees ] .",
          "Step 3 (3 min). The three parts, on the board:",
          "TEST (is it touching?) → DECISION (true / false) → ACTION (turn, or don't).",
          "Point at the robot.",
          "Step 4 — the gates (4 min). Draw the three symbols on the board:",
          "GATE SYMBOL OUTPUT TRUE WHEN SAY IT AS AND D-shape, two inputs both inputs are TRUE \"both\"",
          "OR curved back, two inputs at least one input is TRUE \"either\"",
          "NOT triangle with a dot its single input is FALSE \"not\"",
          "Fill the AND truth table with the class:",
          "A B A AND B",
          "TRUE TRUE TRUE TRUE FALSE FALSE FALSE TRUE FALSE FALSE FALSE FALSE",
          "60-second pair task. \"Copy the table, change the heading to OR, fill it in, then compare with your partner.\""
        ],
        "scripts": [
          "Script: \"Exactly. It has an instruction, not a decision. Look at every block and ask: does any of them ask a question? … None. This program is blind.\"",
          "Script: \"One block turned this from a machine that obeys into a machine that decides. Read it out loud. That's a condition: a test with two outcomes.\"",
          "Script: \"Every condition this term is those three parts. If you can't name the test, you don't have a condition — you have a guess.\"",
          "Script: \"In nine weeks that machine will be making four of these decisions, four hundred times a second, with nobody watching. Today you write your first one.\"",
          "Script: \"A gate takes TRUE or FALSE in, and gives TRUE or FALSE out. That is all it is. AND is strict — both must be true. OR is generous — one is enough. NOT flips one. Every if you write is one of these gates with an action bolted on.\"",
          "Script: \"The table has one row for every combination of inputs. Two inputs means four rows — always. You will meet this exact table in Week 3, when the inputs are KanKaung's two sensors.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: TERMINAL REFRESH (17 MIN)",
        "minutes": 17,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Sprite patrols and reverses at either edge 5 min",
          "B It says \"Obstacle.\" for one second at each reversal 4 min",
          "C Write five statements your robot could test, the sensor each needs, then combine two of them with",
          "AND and with OR — four-row truth table for each 6 min",
          "D Notebook: name the three parts of your condition 2 min",
          "Save as P2_01_Decide .",
          "Task C is the bridge to Term 3. Expect answers like \"is something in front of me?\" (ultrasonic), \"am I on the",
          "line?\" (IR), \"is it bright?\" (LDR)."
        ],
        "scripts": [],
        "order": 4
      },
      {
        "id": "x-5",
        "title": "DEBUGGING & DISCUSSION — \"CHECKED ONCE OR ALWAYS?\" (4 MIN)",
        "minutes": 4,
        "session": null,
        "body": [
          "Show the if placed outside the loop.",
          "Then the inverse."
        ],
        "scripts": [
          "Script: \"It checks once, at the start. At the start it isn't touching the edge, so it does nothing, ever. The program isn't wrong — it answered correctly. It just never asked again.\"",
          "Script: \"This is the difference between a guard who checks the door once at 6 a.m. and one who watches all night. Position inside the loop is the whole difference.\""
        ],
        "order": 5
      }
    ],
    "support": [
      "Give P2_01_Starter with the if block pre-placed and the action empty.",
      "Reduce Task C to two statements.",
      "Say the test out loud in English first, then hunt for the block."
    ],
    "extension": [
      "Two-condition patrol: reverse at an edge and react differently at a corner.",
      "Find five statements in the room a machine could test, and name the sensor for each.",
      "Write the manual paragraph for a system that does not exist yet."
    ],
    "exitTicket": "\"Write one statement a machine can test, and one it cannot.\" and \"Which gate is TRUE only when",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w2",
    "courseId": "padma-t2",
    "week": 2,
    "title": "If / Else",
    "duration": "40 minutes",
    "topic": "Branches and comparison operators; what happens when the test fails",
    "keywords": [
      "branch",
      "else",
      "comparison",
      "greater",
      "less",
      "equal",
      "test case"
    ],
    "mastery": "Every test has two outcomes, and I have to build a road for both.",
    "materials": [
      "Devices",
      "gatekeeper cards (6 valid, 4 invalid per team)",
      "yellow and red cards",
      "P2_02_Airlock",
      "exit tickets"
    ],
    "materialsText": "Devices · gatekeeper cards (6 valid, 4 invalid per team) · yellow and red cards · P2_02_Airlock · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print gatekeeper cards — 10 per team, 6 marked VALID (green dot on the back), 4 INVALID (red dot)."
      },
      {
        "id": "prep-3",
        "text": "Build P2_02_Airlock : a door sprite, a pressure display, two costumes, a warning sound."
      },
      {
        "id": "prep-4",
        "text": "Write on the board: IF the test passes → do this. IF it fails → then what?"
      },
      {
        "id": "prep-5",
        "text": "Prepare the broken demo: an if-else where both branches do the same thing."
      },
      {
        "id": "prep-6",
        "text": "TEST TRUE WHEN WATCH OUT pressure < 50 less than not true at exactly 50 TEST TRUE WHEN WATCH OUT pressure > 50 greater than not true at exactly 50"
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE GATEKEEPER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Stand at the door with the yellow and red cards.",
          "Students say \"don't open it.\" Press: \"Is doing nothing the right answer? What if someone is trying to break in?\" Someone says \"raise the alarm.\"",
          "Run four students through. For the invalid ones, do nothing the first time."
        ],
        "scripts": [
          "Script: \"I am the airlock. You have a badge. Show me. If it's valid I show yellow and you pass. If not — what do I do?\"",
          "Script: \"Two outcomes, and I must decide what happens to both. Most beginners only plan the happy path.\"",
          "Script: \"Did anything happen? No. Was that a decision? … Half a decision. The machine didn't say yes. It also didn't say no.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — IF VS IF-ELSE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Build if <(pressure) < 50> then [ say \"WARNING\" for 2 s ] . Run at 80, then 40.",
          "Step 2 (3 min). Open the else , add say \"NOMINAL\" .",
          "Name it: the silent failure. It returns in Term 3.",
          "Step 3 (4 min). Comparison operators, as a table:",
          "TEST TRUE WHEN WATCH OUT pressure < 50 less than not true at exactly 50 TEST TRUE WHEN WATCH OUT pressure > 50 greater than not true at exactly 50",
          "pressure = 50 exactly = here is a question, not an instruction",
          "pressure ≠ 50 anything else often the one you want"
        ],
        "scripts": [
          "Script: \"At 80, nothing. At 40, a warning. The test failed and the program did nothing at all. Acceptable here?\"",
          "Script: \"Read it as a sentence. If pressure is under 50, warn. Else, say nominal. Two outcomes. No gaps. This block is the difference between a system that reports and one that goes silent when something is wrong.\"",
          "Script: \"Same symbol, two jobs. set power to 50 does. if power = 50 asks. Say it: *set means do, equals means ask.*\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: AIRLOCK CONTROL (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Task A (5 min). Five-row test table, filled in before coding. Row 3 is exactly 50 — they must decide whether",
          "that is safe.",
          "Task B (10 min). Build the airlock: below 50 → closed, alarm, \"DEPRESSURISATION\" ; else → open, \"CLEAR\" .",
          "Task C (5 min). Run all five cases. PASS/FAIL recorded. A failing test gets fixed, not explained.",
          "Save as P2_02_Else ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE BRANCH THAT DOES NOTHING\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show the empty else .",
          "Then: the condition tests the wrong variable. Copy-pasted from last week, never renamed."
        ],
        "scripts": [
          "Script: \"Nothing is broken. It behaves. But there's a hole — a state where the machine makes no statement. Find the hole. It's the empty branch.\"",
          "Script: \"The code is perfect. The test is perfect. It's testing the wrong thing. This bug cannot be found by reading the block — only by asking what the block is meant to test. That's why you wrote the table first.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Build only the if half; add else after it works.",
      "Pre-place the comparison block with the variable inside — dragging a reporter into a slot is a motor-skill barrier, not a thinking one.",
      "Print the table with two rows done."
    ],
    "extension": [
      "Three-band alert (below 50 / 50–79 / 80+). Cannot be done with one if-else — they must nest.",
      "Badge check with a countdown on failure.",
      "Silent-failure audit of their Term 1 project.",
      "Boundary argument: < 50 or ≤ 50 ? Defend it, then check the code matches."
    ],
    "exitTicket": "\"What is the difference between if and if-else ? One sentence.\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w3",
    "courseId": "padma-t2",
    "week": 3,
    "title": "Compound Conditions — and the Table That Runs Later",
    "duration": "40 minutes",
    "topic": "and / or / not ; decision tables; writing KanKaung's four-state table",
    "keywords": [
      "compound",
      "decision table",
      "four states",
      "truth table",
      "priority"
    ],
    "mastery": "A big decision is several small tests joined together — and four small decisions make a machine behave.",
    "materials": [
      "Devices",
      "decision table A3 (one per table)",
      "four-state table A3 (one per table)",
      "P2_03_Launch",
      "exit tickets This is the most important lesson in the term."
    ],
    "materialsText": "Devices · decision table A3 (one per table) · four-state table A3 (one per table) · P2_03_Launch · exit tickets This is the most important lesson in the term. The four-state table students write today is the table they implement in Term 3, Week 4. Do not skip it, do not shorten it, and keep the originals.",
    "notes": "The four-state table students write today is the table they implement in Term 3, Week 4. Do not skip it, do not shorten it, and keep the originals.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print two A3 sheets per table: the decision table (launch criteria) and the four-state table (blank)."
      },
      {
        "id": "prep-3",
        "text": "Build P2_03_Launch with three indicator sprites."
      },
      {
        "id": "prep-4",
        "text": "Prepare the De Morgan trap for the last 3 minutes."
      },
      {
        "id": "prep-5",
        "text": "Have a folder labelled TERM 3 — KEEP for the completed four-state tables."
      },
      {
        "id": "prep-6",
        "text": "Print the flowchart symbol poster is still on the wall from Term 1 W2. If it has come down, put it back before this lesson."
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"LAUNCH OR NO-GO\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Four condition cards: PRESSURE OK · WIND OK · CREW READY · DAYLIGHT.",
          "Round 1 all green → launch. Round 2 pressure red → no-go. Round 3: three green, daylight red.",
          "The room splits. Let them argue for 60 seconds."
        ],
        "scripts": [
          "Script: \"Three of you said launch, three said wait, and neither is wrong — because we never agreed on the rule. A decision isn't a feeling. It's a rule you write down before the situation arrives.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — BUILD THE TABLE, THEN THE CODE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Fill the decision table with the class.",
          "Step 2 (3 min). Translate one row.",
          "Post on the wall: and = stricter · or = looser · not = flips",
          "Step 3 — the turn (3 min). Put up the blank four-state table."
        ],
        "scripts": [
          "Script: \"Look at the YES rows. What do they have in common? … Every test is green. That's and . and means all of them. It is the AND gate you drew in Week 1, with an action attached.\"",
          "Script: \"Every and makes the test stricter. More and s, fewer launches. or means at least one — a much looser test. not flips a single test.\"",
          "Script: \"Now something different. Every rule so far had one test. KanKaung has two sensors, and each can be on the line or off it. That's not one decision — that's four. Fill this in. You are writing the machine's brain nine weeks before it has a body.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: TWO TABLES (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Part A (8 min). Launch authority — decision table, then code. Test at least four combinations, including the one that split the warm-up.",
          "Part B (7 min). The four-state table. Fill in all four rows by hand:",
          "LEFT IR RIGHT IR MEANING LEFT WHEEL RIGHT WHEEL Part C (3 min). Turn the table into a flowchart. One decision diamond per row, chained:",
          "┌───────────┐ │ START │ └─────┬─────┘ ▼ ╱───────────╲ ╱ Left AND ╲──YES──► [ both forward ] ──┐ ╲ Right? ╱ │ ╲───────────╱ │ │ NO │ ▼ │ ╱───────────╲ │ ╱ Right only? ╲──YES──► [ swing right ] ────┤ ╲───────────╱ │ │ NO │ ▼ │ ╱───────────╲ │ ╱ Left only? ╲──YES──► [ swing left ] ─────┤ ╲───────────╱ │ │ NO │ ▼ │ [ stop — lost ] │ └──────────────► back to START ◄─────┘",
          "Part D (2 min). One sentence under the table: \"If both sensors see nothing, the robot should ___ because ___.\"",
          "Save the app as P2_03_Tables . Hand the four-state table AND the flowchart to the teacher — both go in the TERM 3 folder.",
          "Do not let them code the four-state table. Today it is paper only. The temptation to \"just try it\" spoils the Term 3 reveal and teaches nothing extra."
        ],
        "scripts": [
          "Script: \"Your table had four rows. This picture has three diamonds and one fall-through. Count the diamond exits: YES, YES, YES, and the last one has no NO — the bottom is 'none of the above'.\"",
          "Script: \"This is why order matters. Ask 'right only' first and 'left only' second, and a robot that is centred never reaches the third diamond — it was caught by the first. The picture shows you the order. The table can't.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"TWO WAYS TO SAY THE SAME THING\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project not <A and B> versus <not A> and <not B> . Run both. Different results.",
          "Then the four-state table:"
        ],
        "scripts": [
          "Script: \"These look like the same sentence. They are not. Not (A and B) means 'not both at once'. Not A and not B means 'neither one'. You will meet this again in Term 3, in a real machine, and it will cost you a run.\"",
          "Script: \"Look at your table. Row four says both sensors see nothing. Half of you wrote 'stop', half wrote 'keep going'. Both are defensible — and you'll find out which one is right when the robot meets a gap in the line.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two conditions only for the launch table.",
      "Give the four-state table with the \"centred\" row filled in; they complete three.",
      "Physical decision table: four cards laid out in a square, they place YES/NO cards."
    ],
    "extension": [
      "Priority conditions: \"if pressure is critical, ignore everything else.\"",
      "Operator audit for each condition — and , or , or nesting, with a written reason.",
      "Build a condition that looks right and fails exactly one row. Swap with another team."
    ],
    "exitTicket": "\"Give one example where or is right and and would be wrong.\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w4",
    "courseId": "padma-t2",
    "week": 4,
    "title": "Variables: The Labelled Box",
    "duration": "40 minutes",
    "topic": "Creating, setting, changing, displaying; clamping",
    "keywords": [
      "variable",
      "name",
      "value",
      "set",
      "change",
      "display",
      "clamp",
      "global"
    ],
    "mastery": "A variable is a labelled box, and the label belongs to me.",
    "materials": [
      "Devices",
      "one box and 100 tokens per team",
      "P2_04_Power",
      "exit tickets"
    ],
    "materialsText": "Devices · one box and 100 tokens per team · P2_04_Power · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the physical prop: a labelled box (\"POWER\") and 100 tokens per team."
      },
      {
        "id": "prep-3",
        "text": "Build P2_04_Power : four systems, four toggles, a large power display, a TICK button."
      },
      {
        "id": "prep-4",
        "text": "Prepare the broken demo: power reset to 100 inside the loop."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"KEEP THE TALLY\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Ring 7 times while they recite. Most lose count.",
          "Hold up the POWER box.",
          "Prepare the physical prop: a labelled box (\"POWER\") and 100 tokens per team.",
          "Build P2_04_Power : four systems, four toggles, a large power display, a TICK button.",
          "Post the variable names: power , minutes , mode . Lower case, one word, meaningful.",
          "Prepare the broken demo: power reset to 100 inside the loop."
        ],
        "scripts": [
          "Script: \"I'll ring this bell some number of times while you recite the four systems. Tell me the total at the end. Ready?\"",
          "Script: \"You dropped the number because your brain was doing two jobs. That's what a variable is for — a labelled box you can come back to.\"",
          "Script: \"Name, value, and it can change. Every score and battery bar in every game is one of these.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — CREATE, SET, CHANGE, SHOW (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Create power . Point at the naming dialog.",
          "Step 2 (2 min). show variable [power] .",
          "Step 3 (3 min). change [power] by [-4] with a low-power check.",
          "Step 4 (2 min). Click 30 times. power goes negative."
        ],
        "scripts": [
          "Script: \"One word, all lower case, no spaces, meaningful. power is good. p is bad — in three weeks you'll have three p's.\"",
          "Script: \"If you can't see it, you can't debug it. Show every variable you're working on, always.\"",
          "Script: \" change adds. set replaces. Set is a statement — 'power is 100'. Change is an event — 'power went down by 4'. Use the wrong one and the number never moves.\"",
          "Script: \"The number is impossible. The machine doesn't know that. It has no idea what 'power' means — only arithmetic. You have to teach it the rule.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: POWER GRID (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A power starts at 100, displayed 3 min",
          "B Four toggles, each spending its cost per tick 7 min",
          "C TICK advances a minute and deducts total cost 4 min",
          "D Clamp: never below 0; warn once at 0 4 min",
          "E minutes counts ticks and displays 2 min Save as P2_04_Power .",
          "Task D is the lesson: the first conditional written to protect a variable. Half the class will write it so the",
          "warning fires every tick forever. Ask: \"How do you make it warn once?\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE NUMBER THAT NEVER MOVES\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show set power to 100 inside the loop.",
          "Then local vs global:",
          "Board: same name ≠ same box."
        ],
        "scripts": [
          "Script: \"Every tick it resets. It never falls. And it looks like it's working — the display shows 100 and the display is telling the truth. The program is lying about the budget.\"",
          "Script: \"Two sprites, both with a variable called power . They are not the same variable. One goes down, the other doesn't. If you need one shared number, make it global.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Tasks A–C only.",
      "Keep the physical box on the desk; remove a token for each spend before clicking.",
      "Pre-create power in P2_04_Starter ."
    ],
    "extension": [
      "Clamp with a single warning that re-arms above 25 (hysteresis, arriving early).",
      "Auto-shed: lighting off below 30, comms below 15.",
      "Naming convention for the whole console, applied retroactively."
    ],
    "exitTicket": "\"Difference between set power to 0 and change power by -1 ?\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w5",
    "courseId": "padma-t2",
    "week": 5,
    "title": "Variables That Matter — The Trim Bench",
    "duration": "40 minutes",
    "topic": "Parameters as live dials; calibration by measurement",
    "keywords": [
      "parameter",
      "trim",
      "calibration",
      "offset",
      "drift",
      "tolerance",
      "measurement"
    ],
    "mastery": "I can change how a machine behaves without rewriting what it decides.",
    "materials": [
      "Devices",
      "4 KanKaung robots (tables 1–4)",
      "1 m taped corridor per table",
      "ruler",
      "P2_05_Trim",
      "exit tickets Robot session 1 of 2. Tables 1–4 today; tables 5–8 in Week 7."
    ],
    "materialsText": "Devices · 4 KanKaung robots (tables 1–4) · 1 m taped corridor per table · ruler · P2_05_Trim · exit tickets Robot session 1 of 2. Tables 1–4 today; tables 5–8 in Week 7.",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "set [baseSpeed] to 55 → drive (baseSpeed + trimL) (baseSpeed - trimR)"
      },
      {
        "id": "prep-3",
        "text": "Tape a 1 m corridor on the floor for every table — two parallel lines, 40 cm apart."
      },
      {
        "id": "prep-4",
        "text": "Prepare P2_05_Trim : baseSpeed , trimL , trimR at the top, plus a drive custom block."
      },
      {
        "id": "prep-5",
        "text": "Print the calibration worksheet: five runs, drift measured, adjustment made."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"WALK THE LINE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Two students walk side by side across the room, eyes forward, no talking. They drift apart."
        ],
        "scripts": [
          "Script: \"You both tried to walk straight and you ended apart. Why? Because you are different people. You didn't fail — you are not identical, and neither are these two servos.\"",
          "Script: \"One is about 4% faster. Over a metre that's four centimetres of curve. Over five metres the robot is in the wall. Today you measure that 4% and subtract it.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — ONE DIAL (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Replace four literals with variables.",
          "set [baseSpeed] to 55 → drive (baseSpeed + trimL) (baseSpeed - trimR)",
          "Step 2 (4 min). The corridor test. Run one metre, mark where it ends.",
          "Tape a 1 m corridor on the floor for every table — two parallel lines, 40 cm apart.",
          "Pair and charge all four robots before the lesson.",
          "Run each robot straight. Two will curve left, three right, two will be nearly straight, one will be terrible. Know which is which.",
          "Prepare P2_05_Trim : baseSpeed , trimL , trimR at the top, plus a drive custom block.",
          "Print the calibration worksheet: five runs, drift measured, adjustment made.",
          "Cap speed at 55 for this lesson.",
          "Adjust trimL to -8 . Run. Straighter.",
          "Step 3 (3 min). Clamping."
        ],
        "scripts": [
          "Script: \"The logic is fixed. The tuning is separate. That separation is the whole point — you'll change these numbers fifty times today and never touch the program.\"",
          "Script: \"It went forward. Did it go straight? Look at the start line and the end line. That's not a straight line — that's a curve with good manners.\"",
          "Script: \"Eight. Not seven, not nine — you measured, you tested, you adjusted. That is calibration, and in Term 3 you will do it again on a sensor.\"",
          "Script: \"The motor takes −100 to 100. Nothing stops you sending 150. Best case it ignores you; worst case it behaves strangely and you blame your code.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: STRAIGHT AND TRUE (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "RUN TRIML TRIMR DRIFT AT 1 M VERDICT 1 0 0 2 3 4 5 Target: drift under 3 cm over one metre.",
          "Rules: change one value per run; run the full metre every time; record the number before you run.",
          "Then: three consecutive runs with the final values, all three recorded. One good run means nothing.",
          "Save as P2_05_Trim ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT WAS STRAIGHT YESTERDAY\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Steer to: battery level, surface, a wheel pushed on crooked, a stripped gear."
        ],
        "scripts": [
          "Script: \"Yesterday it drove straight. Today it curves. Nothing in the code changed. What did?\"",
          "Script: \"Trim is not a permanent number. It's a snapshot. Write your values in the notebook and check them at the start of every lesson. Real robots are re-trimmed every session — that's maintenance, not a fault.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Give them the trim value you measured; they record and verify.",
      "Shorten the corridor to 50 cm.",
      "Accept \"much better\" plus three runs if measurement is unreliable."
    ],
    "extension": [
      "Trim at three speeds and explain why the value differs.",
      "Turn calibration: find the values that make a 90° turn actually 90°.",
      "Write the maintenance card — three lines any student can follow to re-trim.",
      "Robot-table adjustments One driver at a time, seated, on the taped corridor only.",
      "If a robot will not pair in 60 seconds, swap to the spare.",
      "Charged batteries matter more this week than any other — weak cells change servo timing and ruin the data."
    ],
    "exitTicket": "\"Your robot curves right. Which trim value changes, and which way?\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w6",
    "courseId": "padma-t2",
    "week": 6,
    "title": "Modes: One Variable Runs Everything",
    "duration": "40 minutes",
    "topic": "A mode variable driving all behaviour; legal transitions",
    "keywords": [
      "state",
      "mode",
      "transition",
      "diagram",
      "ownership",
      "illegal move"
    ],
    "mastery": "One variable can tell the whole system what to do.",
    "materials": [
      "Devices",
      "four A4 mode signs (IDLE / ACTIVE / CHARGING / EMERGENCY) in the corners",
      "mode diagram worksheet",
      "P2_06_Modes",
      "exit tickets"
    ],
    "materialsText": "Devices · four A4 mode signs (IDLE / ACTIVE / CHARGING / EMERGENCY) in the corners · mode diagram worksheet · P2_06_Modes · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Tape the four signs in the four corners before students enter."
      },
      {
        "id": "prep-3",
        "text": "Build P2_06_Modes : base sprite, four costumes, mode variable, four buttons."
      },
      {
        "id": "prep-4",
        "text": "Prepare the broken demo: two scripts writing to mode , causing flicker."
      },
      {
        "id": "prep-5",
        "text": "Write on the board: mode decides what happens. Events change the mode. Nothing else."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"FOUR CORNERS\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Add rules: \"ACTIVE → CHARGING → EMERGENCY → ACTIVE\" — the last transition is illegal. Students move anyway."
        ],
        "scripts": [
          "Script: \"IDLE there. ACTIVE there. CHARGING there. EMERGENCY there. When I call a mode, walk to it. When I call a transition, move once — only if the rule allows.\"",
          "Script: \"Three of you walked from EMERGENCY to ACTIVE. That transition doesn't exist. In a real machine, that's how a stop gets cancelled by accident. The rules about moving between states matter as much as the states.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — DIAGRAM FIRST (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Four circles on the board; fill the arrows with the class, each labelled with its trigger.",
          "Step 2 (3 min). The mode variable and a loop of if blocks.",
          "Step 3 (3 min). Ownership.",
          "Tape the four signs in the four corners before students enter.",
          "Build P2_06_Modes : base sprite, four costumes, mode variable, four buttons.",
          "Prepare the broken demo: two scripts writing to mode , causing flicker.",
          "Write on the board: mode decides what happens. Events change the mode. Nothing else."
        ],
        "scripts": [
          "Script: \"This picture is the design. Notice we already found a bug — there's no arrow out of EMERGENCY except this one.\"",
          "Script: \"Four checks, one loop, one variable. The loop asks 'what mode am I in?' sixty times a second and does the right thing. With events alone you'd need a script for every pair of transitions — that explodes.\"",
          "Script: \"Who owns the mode? If two scripts write to it, the last one wins, and which one is last is not something you control. One owner per variable. Write it in the diagram.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: BASE STATE MACHINE · CARD 7 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Mode diagram complete, every arrow labelled — teacher initials it 5 min",
          "B IDLE, ACTIVE, CHARGING implemented 10 min",
          "C EMERGENCY triggered by power < 20 , overrides everything, only RESET escapes 5 min",
          "Save as P2_06_Modes .",
          "The hard part of C: EMERGENCY is a transition, not a mode. Students put the power < 20 check in a button script and it never fires, because nothing presses a button when power drops."
        ],
        "scripts": [
          "Script: \"Where does the check live? In the same loop that reads the mode. That loop runs all the time. The button doesn't.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"TWO THINGS CHANGING THE MODE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show the flicker demo.",
          "Second: the mode never changes because the transition rule was never wired."
        ],
        "scripts": [
          "Script: \"Who owns it? Two writers, and you don't control which one wins.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two modes: IDLE and ACTIVE.",
      "P2_06_Starter with the loop and if blocks placed, actions empty.",
      "Walk them through the diagram physically before coding."
    ],
    "extension": [
      "Five states with SLEEP.",
      "Illegal-transition guard that refuses and logs.",
      "Automatic transitions after a timeout."
    ],
    "exitTicket": "\"Why is one mode variable better than four separate on/off switches?\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w7",
    "courseId": "padma-t2",
    "week": 7,
    "title": "Functions — and the Countdown",
    "duration": "40 minutes",
    "topic": "Custom blocks; naming and reusing a routine; first parameterised routine on the robot",
    "keywords": [
      "function",
      "custom block",
      "define",
      "call",
      "reuse",
      "abstraction",
      "parameter"
    ],
    "mastery": "I write it once and call it anywhere.",
    "materials": [
      "Devices",
      "4 KanKaung robots (tables 5–8)",
      "P2_07_Duplicate",
      "sticky notes",
      "exit tickets Robot session 2 of 2."
    ],
    "materialsText": "Devices · 4 KanKaung robots (tables 5–8) · P2_07_Duplicate · sticky notes · exit tickets Robot session 2 of 2. Tables 5–8 today. Tables 1–4 do the countdown as a sprite-only project and watch.",
    "notes": "Tables 5–8 today. Tables 1–4 do the countdown as a sprite-only project and watch.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P2_07_Duplicate : the same 12-block routine written out four times."
      },
      {
        "id": "prep-3",
        "text": "Confirm whether custom blocks can be called from other sprites."
      },
      {
        "id": "prep-4",
        "text": "Print the signature card format."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE INSTRUCTION READER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Four students each read the same six-step card aloud.",
          "Build P2_07_Duplicate : the same 12-block routine written out four times.",
          "Practise creating a custom block with a parameter — the dialog is where students stick.",
          "Confirm whether custom blocks can be called from other sprites.",
          "Print the signature card format."
        ],
        "scripts": [
          "Script: \"Four cards, same six steps, four times. Now — one card with a name on it. I say the name, you do the routine.\"",
          "Script: \"Four words instead of twenty-four. And when I change one line on the card, all four uses update at once. With four cards I'd change four things and forget one.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — MAKE A BLOCK (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Show the duplication. Count the blocks; count the ideas.",
          "Step 2 (4 min). Select, \"Make a Block\", name it reportStatus .",
          "Step 3 (3 min). Add a parameter: announce (message, seconds) ."
        ],
        "scripts": [
          "Script: \"Forty-eight blocks. One idea. That's duplication — the same thought copied instead of named.\"",
          "Script: \"A good name says what it does, not what it contains. If you can't name it in one word, it's probably doing two things.\"",
          "Script: \"This is abstraction. The name hides the forty blocks inside, so you can think about when to call it instead of what is in it. Every block you already use — move , say , wait — is exactly this: a name standing in front of code you did not write.\"",
          "Script: \"Now it's not about one message — it's about any message. Same routine, many cases.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: LIBRARY AND COUNTDOWN (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "All tables (10 min): refactor P2_07_Duplicate into custom blocks. Write a signature card for each.",
          "Robot tables (10 min): build announce (n) — say the number, wait a second, repeat down to zero — then drive forward for one second.",
          "Save as P2_07_Library . define announce n repeat n say n for 1 seconds change n by -1"
        ],
        "scripts": [
          "Script: \"Same block, different starting number. Call it with 3, with 5, with 1. One routine, three behaviours.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT'S PERFECT AND NOTHING HAPPENS\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show a beautiful custom block that is never called."
        ],
        "scripts": [
          "Script: \"Defining a block is writing the recipe. Calling it is cooking. You can have a perfect recipe and still be hungry.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Refactor two copies, not four.",
      "Give the exact block name.",
      "On the robot, use a fixed 3-second countdown — no parameter."
    ],
    "extension": [
      "Library audit of every custom block.",
      "Split one block that does two unrelated things.",
      "Interface-first: write the signature, then build to match it."
    ],
    "exitTicket": "\"Your program has 40 blocks and 1 idea. What should you do?\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w8",
    "courseId": "padma-t2",
    "week": 8,
    "title": "Parameters: One Block, Many Cases",
    "duration": "40 minutes",
    "topic": "Passing values into a routine; generalising vs hard-coding",
    "keywords": [
      "parameter",
      "argument",
      "generalise",
      "hard-coded",
      "interface",
      "reuse"
    ],
    "mastery": "One block, many cases.",
    "materials": [
      "Devices",
      "P2_08_Servo (four hard-coded routines)",
      "interface contract cards",
      "exit tickets"
    ],
    "materialsText": "Devices · P2_08_Servo (four hard-coded routines) · interface contract cards · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P2_08_Servo with four custom blocks: scan_left , scan_centre , scan_right , scan_hard_left — each hard-coded to a different angle. They work. That is the point."
      },
      {
        "id": "prep-3",
        "text": "Confirm parameter typing in Padma — numbers only, or text too?"
      },
      {
        "id": "prep-4",
        "text": "Prepare the broken demo: a routine with a parameter it never uses."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE VENDING MACHINE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Point at the slot."
        ],
        "scripts": [
          "Script: \"This machine gives you something. Press A.\" Mime handing over a fixed item. \"Now I want a different thing. What do I need? … Not a new machine. A choice.\"",
          "Script: \"That slot is the input. Same machine, different result. Today you build one block that works in ten places instead of ten blocks that work in one.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — FOUR BLOCKS TO ONE (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Show the four hard-coded blocks. The only difference is one number.",
          "Step 2 (4 min). Open one, add a parameter angle , delete the hard-coded value, drag the parameter into",
          "its place.",
          "Step 3 (3 min). Call it with 30, 90, 150."
        ],
        "scripts": [
          "Script: \"The parameter is a hole. Before, the number was welded in. Now it's a socket.\"",
          "Script: \"One block. Three behaviours. And a fourth costs nothing — you just call it with a different number.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: THE RADAR SWEEP (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Instead of refactoring four routines one at a time, build one block that sweeps a whole arc — and watch it draw.",
          "TASK REQUIREMENT TIME",
          "A Build scan (angle) : turn to the angle, wait, take the reading, draw a line from centre to that point 8 min",
          "B Call it in a loop from 0 to 180 in steps of 15 — a radar sweep 6 min",
          "C Write the signature in the manual, including the 0–180 range 3 min",
          "D Press a key to clear the stage and sweep again 3 min",
          "Confirm parameter typing in Padma — numbers only, or text too?",
          "Prepare the broken demo: a routine with a parameter it never uses.",
          "Task B produces the moment of the lesson. When the arc appears on the stage, the class will understand",
          "why parameters exist — not because you explained it, but because the picture required it.",
          "Signature format: scan (angle) — points to angle , draws to it, and records. Range 0–180. Outside that, the block does nothing and reports an error.",
          "Save as P2_08_Params ."
        ],
        "scripts": [
          "Script: \"Four hard-coded blocks became one. Now put it in a loop and it becomes something none of those four could do — a sweep. One block, thirteen angles, and you can see every one of them.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE SOCKET NOBODY USED\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Show a routine that takes a parameter and ignores it.",
          "Second: calling with an impossible value. scan 900 runs, does nothing, reports success.",
          "Look at the sweep on the stage."
        ],
        "scripts": [
          "Script: \"The parameter exists, it's connected, and it's completely ignored. Adding a parameter does not automatically use it.\"",
          "Script: \"That's a range bug. The machine has limits and your code doesn't know them. Write the range in the signature, and check it inside the block.\"",
          "Script: \"Who has a gap in their arc? … You called scan with 15, 30, 45 — but you forgot 0 or 180. A sweep shows you the parameters you skipped. A table wouldn't.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two routines instead of four.",
      "Give the parameter pre-created, empty.",
      "Numbers only; skip the text parameter."
    ],
    "extension": [
      "Multi-parameter routine: log (value, label, priority) .",
      "Defaults by hand: passing 0 means \"wait for a tap\".",
      "Parameter validation with an error report.",
      "Interface-first design: write the signature, then build to match."
    ],
    "exitTicket": "\" draw_square , draw_triangle , draw_hexagon — what single parameterised block replaces all",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w9",
    "courseId": "padma-t2",
    "week": 9,
    "title": "Integration: Two Teams, One Console",
    "duration": "40 minutes",
    "topic": "Merging independently built subsystems with agreed messages",
    "keywords": [
      "integration",
      "interface",
      "contract",
      "message bus",
      "ownership",
      "conflict"
    ],
    "mastery": "Agree the boundary before you build on both sides of it.",
    "materials": [
      "Devices",
      "interface contract sheets",
      "P2_09_Broken",
      "exit tickets"
    ],
    "materialsText": "Devices · interface contract sheets · P2_09_Broken · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P2_09_Broken : a mismatched message name plus two scripts resetting power ."
      },
      {
        "id": "prep-3",
        "text": "Print contract sheets with four boxes: WHO SENDS · WHAT · WHAT'S IN IT · WHO LISTENS."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"TWO TEAMS, ONE DOOR\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Split the room with tape.",
          "Decide the pairs before class and write them on the board.",
          "Build P2_09_Broken : a mismatched message name plus two scripts resetting power .",
          "Print contract sheets with four boxes: WHO SENDS · WHAT · WHAT'S IN IT · WHO LISTENS.",
          "Seat paired teams facing each other, not side by side.",
          "Chaos."
        ],
        "scripts": [
          "Script: \"Left, you control the door. Right, you control the alarm. You may not speak to each other. Sixty seconds: the alarm must ring when the door opens.\"",
          "Script: \"Why did that fail? You couldn't agree what 'door opened' means. Integration is a conversation, not a merge.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE CONTRACT (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Fill the sheet on the board for the door example. Then post the four rules:",
          "1. Every message has an owner.",
          "2. Every variable has an owner.",
          "3. Only the owner writes. Everyone else reads.",
          "4. Spelling is the contract."
        ],
        "scripts": [],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: MERGE THE CONSOLE (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Task A (6 min). Both teams complete and sign one contract. Teacher initials.",
          "Task B (10 min). Merge. No two scripts write the same variable.",
          "Task C (4 min). Three scenarios: normal, low power, and a message nobody listens for — must not crash.",
          "Save as P2_09_Console ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHO BROKE IT?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Walk the arbitration: is it sent, is the spelling identical, is anyone else listening, who writes the shared variable, does it work with half removed."
        ],
        "scripts": [
          "Script: \"Team A says B broke it, B says A broke it. How do we settle this without arguing?\"",
          "Script: \"What resolved it wasn't opinion — it was the contract and a bisection.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "One message and one variable.",
      "Pre-fill the contract; they implement the receiver."
    ],
    "extension": [
      "Three-way merge.",
      "Version the contract and show what renaming breaks.",
      "Fault tolerance: keep running if one subsystem stops responding."
    ],
    "exitTicket": "\"Difference between a message and a variable?\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t2-w10",
    "courseId": "padma-t2",
    "week": 10,
    "title": "Testing: Normal, Boundary, Hostile",
    "duration": "40 minutes",
    "topic": "Test design; boundary values; deliberate sabotage",
    "keywords": [
      "test case",
      "expected",
      "boundary",
      "edge case",
      "hostile",
      "regression"
    ],
    "mastery": "I test the values that will break it, not the ones that flatter it.",
    "materials": [
      "Devices",
      "test table template",
      "sabotage cards",
      "Term 1 Bug Wall poster",
      "exit tickets"
    ],
    "materialsText": "Devices · test table template · sabotage cards · Term 1 Bug Wall poster · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print the test table with NORMAL · BOUNDARY · HOSTILE bands."
      },
      {
        "id": "prep-3",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"BREAK MY PROGRAM\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project a working program.",
          "They press fast, press nothing, press during an alarm.",
          "Print the test table with NORMAL · BOUNDARY · HOSTILE bands.",
          "Print 8 sabotage cards, one fault each: set power to 0 · set power to 101 · rename a message listener · press RESTOCK when power is already 100 · hold EMERGENCY and press everything · hold TICK until power reaches 0, then tick again · set a variable to text · leave it running 3 minutes Decide the sabotage pairing — teams must sabotage a team they have not worked with."
        ],
        "scripts": [
          "Script: \"Two minutes to make it fail. You may not touch the code — only use it strangely.\"",
          "Script: \"Every failure you found, you found by doing something the programmer didn't imagine. That's hostile testing, and your users will do exactly what you just did — without trying to help.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE THREE BANDS (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Normal (2 min). The obvious case. \"The test that was already passing.\"",
          "Boundary (4 min).",
          "Board: for every < you wrote, test the value, the value − 1, and the value + 1.",
          "Hostile (4 min). Power of −5. Power of 500. Power as the word \"banana\". RESTOCK at 100."
        ],
        "scripts": [
          "Script: \"Your rule says below 20, warn. What happens at exactly 20? At 19? At 21? Three tests, one rule. Almost every real bug lives in that narrow band.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: THE TEST BENCH · CARD 8 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Task A (7 min). Eight rows minimum, three bands. Task B (5 min). Run your own suite. Fix what fails. Task C",
          "(8 min). Swap devices, draw a sabotage card, inject the fault, write a bug report.",
          "\"We set power to 0. Expected: CRITICAL. Actual: console froze. Severity: high.\"",
          "Save as P2_10_Test . Manual paragraph: \"Known limitations: …\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE BUG THAT ONLY APPEARS AT ZERO\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Project the most interesting failure. Praise it publicly.",
          "Then the term close:"
        ],
        "scripts": [
          "Script: \"This bug existed for six weeks. Every normal test passed. It only appears at zero. This is why testing isn't the last step — it's the step that tells you what you actually built.\"",
          "Script: \"Ten weeks ago you couldn't make a thing decide. Today you have resources, modes, reusable routines, contracts between subsystems, and a test suite that tells you the truth. Next term you put all of it on four wheels.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Six rows; boundary band only.",
      "Pre-match the sabotage card to their partner's known weakness.",
      "Pre-write the bug report format with blanks."
    ],
    "extension": [
      "Regression suite for Term 3's changes.",
      "Adversarial pairing: design a card for a team you have not seen.",
      "Failure-mode table: does each subsystem fail loudly or silently?",
      "Term 2 at a glance WK LESSON NEW CONCEPT BUILD 1 The Decision Problem Conditions, measurable facts Edge-aware patrol 2 If / Else Branches, comparisons Airlock 3 Compound Conditions and / or / not + four-state table Launch + KanKaung's brain on paper 4 Variables Set, change, clamp Power grid 5 Variables That Matter Trim, calibration Robot drives straight (tables 1–4)",
      "6 Modes State machine Four-mode console 7 Functions Custom blocks Countdown on the robot (tables 5–8)",
      "8 Parameters Generalising routines Shared scanner 9 Integration Contracts Merged console 10 Testing Boundary values Test suite Ten things every student must be able to do by Week 12",
      "1. Say which statements a machine can and cannot test.",
      "2. Write a condition and say what happens when it fails.",
      "3. Explain set versus = .",
      "6. Create, update, display and clamp a variable.",
      "7. Drive a whole system from one mode variable.",
      "8. Name a repeated routine and call it in more than one place.",
      "9. Pass a value into a routine so one block serves many cases.",
      "10. Write a test table that includes the boundary value.",
      "Before Term 3 begins Count them before you close the folder: one table and one flowchart per team. If a team has only one, that lesson failed somewhere in Week 3 — re-run Part C at the start of Term 3 Week 1 rather than discovering it in Week 4.",
      "Term 2 pack v2.0 · Padma Robotics Programme · rewritten to match the curriculum map (RULES term)",
      "Every project saved and copied to the class SD card.",
      "Four-state tables collected and filed in the TERM 3 folder. This is the Term 3 Week 4 lesson; losing them costs a week.",
      "Four-state flowcharts collected and filed with the tables. Term 3 Week 4 uses both — the table tells the team what to do, the flowchart tells them in what order. A team with only the table will build four if blocks and get the order wrong.",
      "Notebooks collected, one page initialled per week.",
      "Trim values recorded per robot in the teacher log.",
      "Robots charged, wheels checked, servos tested.",
      "Exit tickets sorted; the \"confused\" pile drives Term 3 Week 1."
    ],
    "exitTicket": "\"Write one boundary test for a rule using < 50 .\"",
    "source": "padma-term2.pdf"
  },
  {
    "id": "padma-t3-w1",
    "courseId": "padma-t3",
    "week": 1,
    "title": "Meet KanKaung",
    "duration": "40 minutes",
    "topic": "The robot's pin map; first motor command; trim as remembered knowledge",
    "keywords": [
      "pin",
      "GPIO",
      "motor",
      "command",
      "speed",
      "direction",
      "trim"
    ],
    "mastery": "I can make this machine move, and stop it, on purpose.",
    "materials": [
      "Devices",
      "4 robots",
      "fresh cells",
      "printed pin map",
      "1 m corridor per table",
      "P3_01_Start",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · fresh cells · printed pin map · 1 m corridor per table · P3_01_Start · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print the pin map: motors, IR left, IR right, ultrasonic trig/echo, and the 8 free pins."
      },
      {
        "id": "prep-3",
        "text": "Tape a 1 m corridor per table."
      },
      {
        "id": "prep-4",
        "text": "Test each robot: one wheel forward on command. Label the faulty ones."
      },
      {
        "id": "prep-5",
        "text": "Write on the board: this term, you are not in the loop."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"WHO'S DRIVING?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"In Week 4 of Term 1, who decided where this machine went? … You did. You pressed the button. In Week 7 of Term 2, who decided? … You did, but you wrote the rule first. Today — nobody. From now on the robot decides, and you'll be standing next to it with your hands in your pockets.\"",
          "Script: \"That's harder than it sounds. Every time it goes wrong you'll want to grab it. Don't. Fix the rule, not the robot.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — PINS AND FIRST MOTION (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Hand out the pin map. Name the occupied pins.",
          "Pair and charge every robot before the lesson. Do not spend lesson time here.",
          "Print the pin map: motors, IR left, IR right, ultrasonic trig/echo, and the 8 free pins.",
          "Tape a 1 m corridor per table.",
          "Test each robot: one wheel forward on command. Label the faulty ones.",
          "Write on the board: this term, you are not in the loop.",
          "Step 2 (4 min). set motor [L] to (50) … stop motors .",
          "Step 3 (3 min). drive (50) (50) and drive (50) (-50) ."
        ],
        "scripts": [
          "Script: \"Four pins for the motors, four for the sensors. Eight free. In this course you use none of the free ones — those are club work. Today: motors only.\"",
          "Script: \"One command, one wheel. Now notice — it doesn't stop. It runs until you tell it. The motor has no idea what you meant. That's the whole term in one sentence.\"",
          "Script: \"Two wheels, three behaviours: forward, turn, stop. Every movement this term is some combination of those. There is nothing else.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: WAKE IT UP (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Left wheel forward, 1 second, stop 4 min",
          "B drive (50) (50) forward, then stop 4 min",
          "C Spin in place with drive (60) (-60) 4 min",
          "D Check last term's trim values on the corridor 8 min",
          "Save as P3_01_Pins .",
          "Task D is revision: their trim values from Term 2 Week 5 should still work. Most will — the ones that don't are",
          "the first clue for next week."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT ONLY TURNS\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "SYMPTOM CAUSE One wheel turns Other block missing or zero Turns instead of straight Both signs the same but one wheel wired backwards Nothing at all Not paired, or not powered Moves, ignores commands Two commands at once; last wins"
        ],
        "scripts": [
          "Script: \"The second one is the interesting one. Both commands say forward and the robot turns. Nothing is broken — one wheel is wired backwards. Don't fix that in code.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Tasks A and B only.",
      "Label the robot physically: red dot left wheel, blue right, matching dots on screen.",
      "Pre-built project with numbers only editable."
    ],
    "extension": [
      "Ramp speed 0→100 over two seconds.",
      "Figure of eight on the floor with timed turns.",
      "Predict the distance for a 2-second run, then test.",
      "Robot-table adjustments One driver, seated, corridor only (Week 1–2).",
      "Swap to the spare on any pairing failure over 60 seconds."
    ],
    "exitTicket": "\"Why does the robot keep moving after one forward command?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w2",
    "courseId": "padma-t3",
    "week": 2,
    "title": "Trim, Properly",
    "duration": "40 minutes",
    "topic": "Why trim drifts — battery, heat, wear — and how to detect it",
    "keywords": [
      "trim",
      "drift",
      "battery sag",
      "thermal",
      "wear",
      "re-calibration"
    ],
    "mastery": "The number that was right in October is wrong now, and I can tell you why.",
    "materials": [
      "Devices",
      "4 robots",
      "one deliberately weak battery pack",
      "corridor",
      "P3_02_Drift",
      "exit tickets This is not \"what is trim\"."
    ],
    "materialsText": "Devices · 4 robots · one deliberately weak battery pack · corridor · P3_02_Drift · exit tickets This is not \"what is trim\". They learned that in Term 2. This is why the value they wrote down is no longer true.",
    "notes": "They learned that in Term 2. This is why the value they wrote down is no longer true.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Have one weak pack ready. Test that it produces visible drift."
      },
      {
        "id": "prep-3",
        "text": "Check each robot against its Term 2 trim values. Several will already have drifted."
      },
      {
        "id": "prep-4",
        "text": "Print a drift log: pack type, run, drift, trim used."
      },
      {
        "id": "prep-5",
        "text": "Prepare the closing demo: a robot driving straight at full charge, then curving badly at the end of the pack."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"SAME ROBOT, DIFFERENT DAY\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Half the class will report drift. Let them be annoyed for thirty seconds."
        ],
        "scripts": [
          "Script: \"Your trim value is in your notebook from Term 2 — Week 5. Read it out. Now run the corridor with that value. Write down what happens.\"",
          "Script: \"Nothing in your code changed. Your value is exactly what you measured. So what changed?\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE THREE CAUSES (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "CAUSE WHAT HAPPENS HOW YOU NOTICE Battery sag Voltage falls, servo timing shifts Drift grows through the lesson Heat Servos run faster when warm First runs differ from the fifth Wear A gear loses a tooth, a wheel slips Sudden step change, not gradual",
          "The demo (3 min). Full pack: straight. Swap to the weak pack: curves within two metres.",
          "Have one weak pack ready. Test that it produces visible drift.",
          "Check each robot against its Term 2 trim values. Several will already have drifted.",
          "Print a drift log: pack type, run, drift, trim used.",
          "Prepare the closing demo: a robot driving straight at full charge, then curving badly at the end of the pack."
        ],
        "scripts": [
          "Script: \"Three causes, one symptom. You can't tell them apart by looking. You tell them apart by changing one thing and re-running — which is the six-step protocol from Term 1, applied to a machine.\"",
          "Script: \"Same code. Same trim. Different battery. Trim is a snapshot of one moment's hardware, not a property of the robot.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: DRIFT LOG (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Run the corridor with Term 2 values. Record drift 5 min",
          "B Re-trim to under 3 cm 6 min",
          "C Run five times in a row. Does the drift change? 5 min",
          "D Swap to a weak pack and record the change 4 min",
          "Save as P3_02_Drift . One sentence in the notebook: \"The most likely cause of our drift today was ___ because ___.\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHICH CAUSE WAS IT?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [],
        "scripts": [],
        "order": 4
      },
      {
        "id": "x-5",
        "title": "Collect three teams' conclusions. Push on evidence:",
        "minutes": null,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"You said battery. What proved it? … You swapped the pack and the drift changed. That's evidence. 'I think it's the battery' is not.\"",
          "Script: \"Next week you stop steering with trim and start steering with a sensor. The sensor doesn't care about your battery — but it has its own problems.\""
        ],
        "order": 5
      }
    ],
    "support": [
      "Give the measured values; they run and record only."
    ],
    "extension": [
      "Plot drift against run number over ten runs.",
      "Build a \"check trim\" routine that runs at the start of every session.",
      "Write the maintenance card."
    ],
    "exitTicket": "\"Name two reasons a robot that drove straight yesterday curves today.\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w3",
    "courseId": "padma-t3",
    "week": 3,
    "title": "What the Sensors See",
    "duration": "40 minutes",
    "topic": "IR reflectance; both sensors read; the physical truth table",
    "keywords": [
      "sensor",
      "infrared",
      "reflectance",
      "boolean",
      "threshold",
      "surface"
    ],
    "mastery": "The robot can tell me which side of the line it is on.",
    "materials": [
      "Devices",
      "4 robots",
      "1 m straight line per table",
      "P3_03_Sensors (two large indicators)",
      "white paper and black tape scraps",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · 1 m straight line per table · P3_03_Sensors (two large indicators) · white paper and black tape scraps · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build P3_03_Sensors : two large on-stage shapes, green when \"sees line\", red when not."
      },
      {
        "id": "prep-3",
        "text": "Tape a straight 1 m line per table."
      },
      {
        "id": "prep-4",
        "text": "Check sensor height: 3–8 mm above the surface."
      },
      {
        "id": "prep-5",
        "text": "Have scraps of white paper, black tape, and something shiny."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"TORCH AND WALL\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Shine a torch on white paper, then on black paper."
        ],
        "scripts": [
          "Script: \"The sensor sends infrared — invisible light — and measures how much bounces back. That's it. Which means it doesn't see a line. It sees reflectivity. And it will be fooled by a shiny floor or a red line.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — READ BOTH (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Live readout of both sensors. Move a hand under one.",
          "Step 2 (4 min). Build the truth table on the board — the same four rows they wrote in Term 2 Week 3, now",
          "with a machine attached:",
          "Know what black reads as on your units. 1 or 0 ? Write it on the board before students enter.",
          "This flips every conditional in Week 4.",
          "Build P3_03_Sensors : two large on-stage shapes, green when \"sees line\", red when not.",
          "Tape a straight 1 m line per table.",
          "Check sensor height: 3–8 mm above the surface.",
          "Have scraps of white paper, black tape, and something shiny.",
          "LEFT RIGHT MEANING line line Centred — line Drifted right line — Drifted left — — Lost",
          "This is the moment the term pays off. Let them sit with it.",
          "Step 3 (3 min). Physically move the robot across the line by hand, motors off, watching indicators."
        ],
        "scripts": [
          "Script: \"You wrote this in Term 2, on paper, for a machine you hadn't met. Open your notebook. Compare. Is your table right?\"",
          "Script: \"We can read the robot's situation without it doing anything. That separation — read the world, then act on it — is the whole of Week 4.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: SENSOR TRUTH TABLE (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Two on-screen indicators, one per sensor 5 min",
          "B Place the robot in all four positions by hand; record 6 min",
          "C Compare with your Term 2 paper table; note any differences 4 min",
          "D Test a shiny surface and a red line; record 5 min",
          "Save as P3_03_Sensors ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"THE SENSOR IS BROKEN\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "It almost never is. Check order: close enough? surface matte? LED lit? black reading correct?"
        ],
        "scripts": [
          "Script: \"And the fourth check — is black 1 or 0 on this unit? I've written it on the board. Read it before you change your code.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Tasks A and B only.",
      "Use your hand instead of the line — faster and more visual."
    ],
    "extension": [
      "Sensor height experiment at 2/5/10 mm, graph reliability.",
      "What would a third, centre sensor change?",
      "Ambient light test."
    ],
    "exitTicket": "\"Both sensors read 'sees line'. Where is the robot?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w4",
    "courseId": "padma-t3",
    "week": 4,
    "title": "Four States, Four Branches",
    "duration": "40 minutes",
    "topic": "Implementing the table they wrote in Term 2 — selection on a real machine",
    "keywords": [
      "selection",
      "branch",
      "chain",
      "bang-bang control",
      "correction"
    ],
    "mastery": "The robot decides from what it senses.",
    "materials": [
      "Devices",
      "4 robots",
      "1 m line per table",
      "the Term 2 four-state tables",
      "P3_04_Follow",
      "exit tickets The lesson this term exists for."
    ],
    "materialsText": "Devices · 4 robots · 1 m line per table · the Term 2 four-state tables · P3_04_Follow · exit tickets The lesson this term exists for. Everything before it and after it supports this hour.",
    "notes": "Everything before it and after it supports this hour.",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Bring the Term 2 tables AND flowcharts. Hand each team its own two sheets. This is not optional."
      },
      {
        "id": "prep-3",
        "text": "Set speed to 40 for the first attempt. This single choice decides whether the lesson works."
      },
      {
        "id": "prep-4",
        "text": "Keep the line short and straight this week. Curves are Week 6."
      },
      {
        "id": "prep-5",
        "text": "Confirm the if / else if / else chain nests comfortably in your Padma build."
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"YOUR TABLE, YOUR MACHINE\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Hand out the Term 2 sheets — table and flowchart side by side."
        ],
        "scripts": [
          "Script: \"Two pieces of paper from nine weeks ago. The table says what the robot should do in each of four situations. The flowchart says in what order it checks them. Today you need both.\"",
          "Script: \"Nine weeks ago you filled this in for a machine you had never seen. Today that machine is on your table and this is the program. Read your own handwriting. Is it right?\"",
          "Script: \"If your table is wrong, your robot will be wrong — and you'll find out in four minutes, which is the best possible thing to happen to you today.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — FROM TABLE TO CHAIN (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Read row one aloud together, then write it:",
          "if <[IR left] sees line?> and <[IR right] sees line?> then [ drive 50 50 ]",
          "Step 2 (4 min). The shape of the whole thing:",
          "if L and R → both forward",
          "else if not L and R → swing right",
          "else if L and not R → swing left",
          "else → stop",
          "Step 3 (2 min). Wrap in forever ."
        ],
        "scripts": [
          "Script: \"One row, one branch. and because both must be true.\"",
          "Script: \"Four rows, four branches, one else for everything unexpected. The else is the robot saying I do not know.\"",
          "Script: \"The whole thing repeats, hundreds of times a second. Look, decide, correct. That's a control loop.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: FOLLOW THE LINE (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Compare your Term 2 table with the robot's actual behaviour 4 min",
          "B Build the four branches 10 min",
          "C Place it left of the line, then right, then on it — must recover from both 6 min",
          "Save as P3_04_Follow .",
          "The most common failure: students write if L and if R as two separate if blocks instead of a chain.",
          "Both fire in the same pass and the robot jerks. The chain is the lesson."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT TURNS THE WRONG WAY\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Answer: move it by hand. Which indicator turns red?"
        ],
        "scripts": [
          "Script: \"It drifts left and turns further left. Either your table is wrong or your sensor wiring is swapped. How do you tell?\"",
          "Script: \"You cannot debug a robot by reading the code. You debug it by asking what it sees and comparing with what you expected.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two branches: \"centred\" and \"lost\".",
      "Printed skeleton with conditions spelled in English above each branch.",
      "Speed 30."
    ],
    "extension": [
      "Proportional correction instead of two speeds.",
      "A fifth state: a wide line or a crossing.",
      "Recovery: when lost, reverse then turn back."
    ],
    "exitTicket": "\"Reads left = nothing, right = line. Which wheel speeds up?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w5",
    "courseId": "padma-t3",
    "week": 5,
    "title": "Variables and Loop Rate",
    "duration": "40 minutes",
    "topic": "Speed and correction as variables; run without screen refresh",
    "keywords": [
      "parameter",
      "clamp",
      "loop rate",
      "frame",
      "latency",
      "responsiveness"
    ],
    "mastery": "A fast robot needs a fast loop.",
    "materials": [
      "Devices",
      "4 robots",
      "line per table",
      "P3_05_Rate",
      "stopwatch",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · line per table · P3_05_Rate · stopwatch · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build two versions of the follower: one with a visible wait and no refresh toggle; one with the loop in a custom block with run without screen refresh on."
      },
      {
        "id": "prep-3",
        "text": "Confirm the toggle's location in your Padma build."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"SLOW-MOTION DRIVER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "A student drives another along a line, but may only correct once every two seconds."
        ],
        "scripts": [
          "Script: \"You were always correcting something that happened two seconds ago. That's your robot right now.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — TWO VERSIONS (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Run the slow version.",
          "Step 2 (4 min). Move the loop into a custom block, tick run without screen refresh .",
          "Build two versions of the follower: one with a visible wait and no refresh toggle; one with the loop in a custom block with run without screen refresh on.",
          "Time both yourself. You want real numbers.",
          "Confirm the toggle's location in your Padma build.",
          "Step 3 (2 min). Compare lap times."
        ],
        "scripts": [
          "Script: \"Watch the wheels. They don't spin, they start and stop. The robot looks like it's thinking. It isn't — it's waiting.\"",
          "Script: \"Same code. One checkbox. The block now runs to completion inside one frame instead of being sliced across frames.\"",
          "Script: \"Same logic, same sensors, same robot. Different loop rate. This is the first time this year the difference is measurable in seconds.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: FAST AND SMOOTH (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Time three runs with screen refresh on 5 min",
          "B Move the loop into a custom block, refresh off 6 min",
          "C Time three runs again, same speed 5 min",
          "D Raise speed until it fails. Record the speed and the failure mode 4 min",
          "Save as P3_05_Rate .",
          "Task D produces the second insight: at high speed the failure is oscillation — past the line, overcorrect, back."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT'S WORSE NOW\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Second: the screen stops updating. Indicators freeze. That's normal."
        ],
        "scripts": [
          "Script: \"Sometimes the toggle makes it worse. A long loop with no exit can lock the frame. If your custom block contains a forever , the whole project freezes.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Both versions pre-built; they only time and record."
    ],
    "extension": [
      "Count loop iterations per second.",
      "Throttle deliberately and show stability improving.",
      "Split sensing and acting into two loops."
    ],
    "exitTicket": "\"Why does a faster robot need a faster loop?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w6",
    "courseId": "padma-t3",
    "week": 6,
    "title": "Tuning",
    "duration": "40 minutes",
    "topic": "Overshoot, oscillation, the speed/stability trade-off",
    "keywords": [
      "tuning",
      "overshoot",
      "oscillation",
      "damping",
      "stability",
      "trade-off"
    ],
    "mastery": "There is no best speed — there is a trade-off, and I can choose it.",
    "materials": [
      "Devices",
      "4 robots",
      "curved mats (add two 90° curves)",
      "stopwatch",
      "P3_06_Tune",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · curved mats (add two 90° curves) · stopwatch · P3_06_Tune · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print the three-speed test sheet: speed, lap time, success out of 5."
      },
      {
        "id": "prep-3",
        "text": "Mark the point where each robot leaves the line with tape during testing."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"TOO FAST TO TURN\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "A student runs a chair slalom at walking pace, then sprinting."
        ],
        "scripts": [
          "Script: \"Walking: every turn. Sprint: two chairs hit. Did your legs get worse? No — your reaction time stayed the same while your speed increased.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THREE SPEEDS (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Speed 40 on the curved mat. Note lap time and failures. Step 2 (4 min). Speed 70. Watch it",
          "swing wide.",
          "Step 3 (3 min). correction as the damping dial.",
          "Add curves to the mats — 90°, 15 cm radius. Keep the straight.",
          "Fresh batteries; tuning data on weak cells is worthless.",
          "Print the three-speed test sheet: speed, lap time, success out of 5.",
          "Mark the point where each robot leaves the line with tape during testing."
        ],
        "scripts": [
          "Script: \"It sees the line late, corrects hard, goes past, corrects back. Each correction is correct. Together they're a disaster.\"",
          "Script: \"Oscillates? Correction too strong. Drifts off? Too weak. There is one right value for this speed on this mat — and it won't be right for the next speed.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: TUNING TABLE · CARD 11 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "SPEED CORRECTION LAP TIME SUCCESS /5 FAILURE MODE 40 55 70 85 Rule: find the best correction per speed, then record.",
          "Target: fastest speed with 4/5 success.",
          "Save as P3_06_Tune . One sentence: \"Our fastest reliable speed is ___ because ___.\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHY ONLY ON THE CURVE?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"Straight lines are easy — barely correcting. Curves are where correction matters and where a slow loop shows up. If it only fails on curves, the problem is latency, not logic.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two speeds instead of four.",
      "Pre-tuned robot; they record only."
    ],
    "extension": [
      "Speed scheduling: slow automatically on a turn.",
      "Plot speed against success rate.",
      "Explain damping to a non-engineer in three sentences."
    ],
    "exitTicket": "\"Your robot oscillates. Which variable changes, up or down?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w7",
    "courseId": "padma-t3",
    "week": 7,
    "title": "The Second Sense",
    "duration": "40 minutes",
    "topic": "Ultrasonic distance; thresholds and hysteresis",
    "keywords": [
      "ultrasonic",
      "distance",
      "threshold",
      "hysteresis",
      "deadband",
      "chatter"
    ],
    "mastery": "Two thresholds, not one, or it will fight itself.",
    "materials": [
      "Devices",
      "4 robots",
      "cardboard target",
      "P3_07_Threshold",
      "hysteresis worksheet",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · cardboard target · P3_07_Threshold · hysteresis worksheet · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Test distance (cm) on each robot at 10/30/60/100 cm. Note the bad ones."
      },
      {
        "id": "prep-3",
        "text": "Print the hysteresis worksheet: a number line with two marks to place."
      },
      {
        "id": "prep-4",
        "text": "Tape a 1 m measuring strip per table."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"THE DOOR GREETER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "approaches to exactly 2 m, steps back 10 cm, forward 10 cm — six hellos.",
          "Change it: hello at 2 m, quiet until 3 m."
        ],
        "scripts": [
          "Script: \"You are the greeter. When someone comes within two metres, say hello.\" A student",
          "Script: \"The person barely moved. You greeted six times. The rule was correct every time, and unusable.\"",
          "Script: \"Two marks instead of one. One hello. That's hysteresis.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — ONE LINE, THEN TWO (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Single threshold. Target at exactly 25 cm → the display flickers.",
          "Test distance (cm) on each robot at 10/30/60/100 cm. Note the bad ones.",
          "Know the reading with nothing in front — usually a fixed high number.",
          "Rehearse the chatter demo until it is uncomfortable to watch.",
          "Print the hysteresis worksheet: a number line with two marks to place.",
          "Tape a 1 m measuring strip per table.",
          "Step 2 (4 min). The number line:",
          "400 ------- 40 ------- 25 ------- 2 far resume stop near",
          "Step 3 (3 min). Code with a state variable."
        ],
        "scripts": [
          "Script: \"The distance wobbles by two centimetres. My threshold sits in the middle of the wobble. A hundred correct decisions a second, and it looks broken.\"",
          "Script: \"Stop below 25. Resume above 40. Between them — do nothing. Keep the current state.\"",
          "Script: \"The third line doesn't ask about distance. It asks what we already decided. In the gap, the answer comes from memory.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: RELIABLE OBSTACLE STOP · CARD 13 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Two marks on the worksheet, deadband shaded 5 min",
          "B Two-threshold stop, robot stops at 25 and resumes at 40 8 min",
          "C Hold the target in the deadband for 15 seconds. No flicker 4 min",
          "D Justify the gap width in one sentence 3 min",
          "Save as P3_07_Threshold ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT STILL CHATTERS\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Four causes: state variable reset each loop; both if s firing in one pass; deadband narrower than sensor noise; target soft or angled."
        ],
        "scripts": [
          "Script: \"Cause three is the one to teach. How much does your sensor wobble? Watch it thirty seconds and write the highest and lowest. That's measurement, and it's how you choose a gap instead of guessing one.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Two branches: near and far. No deadband."
    ],
    "extension": [
      "Three zones with hysteresis on both boundaries.",
      "Adaptive deadband measured at startup.",
      "Time-based guard: ignore readings shorter than 100 ms."
    ],
    "exitTicket": "\"Why does it stay stopped when the target is between the thresholds?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w8",
    "courseId": "padma-t3",
    "week": 8,
    "title": "Priority and Fail-Safe",
    "duration": "40 minutes",
    "topic": "Combining behaviours; override > obstacle > line; the \"I don't know\" state",
    "keywords": [
      "priority",
      "arbitration",
      "fail safe",
      "unknown",
      "sanity check",
      "latched"
    ],
    "mastery": "The obstacle wins, and the machine can say it doesn't know.",
    "materials": [
      "Devices",
      "4 robots",
      "line mats",
      "a block to place on the line",
      "P3_08_Safe",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · line mats · a block to place on the line · P3_08_Safe · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare P3_08_Naive : obstacle check inside the line branches. It half-works."
      },
      {
        "id": "prep-3",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"TWO RULES, ONE DRIVER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "A student drives a finger along a taped line; a second holds a hand at the far end.",
          "Place a block on each line — book or box, 10 cm wide.",
          "Prepare P3_08_Naive : obstacle check inside the line branches. It half-works.",
          "Decide the priority order with the class before coding: override > obstacle > line.",
          "Know the impossible-value test: unplug a sensor and see what it reports."
        ],
        "scripts": [
          "Script: \"Rule one: follow the line. Rule two: stop before the hand. Which wins if the line goes through the hand?\"",
          "Script: \"Because hitting something is irreversible. Getting off the line is not. When two rules conflict, the one whose failure is worse wins.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — PRIORITY IS STRUCTURAL (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (3 min). Show the naive version — obstacle check inside the branches. It drives past sometimes.",
          "Step 2 (4 min).",
          "if blocked → stop, signal",
          "else → the four line branches",
          "Step 3 (3 min). The unknown state."
        ],
        "scripts": [
          "Script: \"The four line branches all set motor speeds. One of them overwrites your stop.\"",
          "Script: \"The obstacle check goes first and everything else goes inside the else . Not tidier — the line logic cannot run while blocked. Priority is structural.\"",
          "Script: \"What does the sensor report when it's unplugged? Zero, forever. Zero might mean 'touching' or 'not connected'. Your code cannot tell. So it gets a third state: I don't know. Stop, signal, wait for a human.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: GUARDIAN BEHAVIOUR · CARD 14 (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "TASK REQUIREMENT TIME",
          "A Restructure: obstacle first, line logic inside else 6 min",
          "B Stops at 25 cm, resumes at 40 cm when the block is removed 6 min",
          "C UNKNOWN state on an impossible reading: stop, signal, no motion 5 min",
          "D Write the priority ladder from memory 3 min",
          "Save as P3_08_Safe ."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"IT STOPPED FOREVER\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"It stopped at the block. You removed the block. It's still stopped. blocked was set to 1 and nothing sets it back. The robot is latched.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Wrap the whole follower in if not blocked . One change, genuinely correct.",
      "UNKNOWN for the ultrasonic only."
    ],
    "extension": [
      "Three-way priority including a manual override button.",
      "Recovery: back up 10 cm before resuming.",
      "Count and display obstacles encountered.",
      "Write the safety case in five sentences a parent could read."
    ],
    "exitTicket": "\"What should a robot do when two sensors contradict each other?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w9",
    "courseId": "padma-t3",
    "week": 9,
    "title": "Debugging a Physical System",
    "duration": "40 minutes",
    "topic": "The four fault categories — code, wiring, power, surface",
    "keywords": [
      "fault",
      "category",
      "isolate",
      "swap",
      "reproduce",
      "log"
    ],
    "mastery": "Most robot faults are not code faults, and I can tell which is which — and the robot keeps its own record.",
    "materials": [
      "Devices",
      "4 robots",
      "one injected fault per robot",
      "P3_09_Log starter with the faults list pre- created",
      "spare servo, batteries, robot",
      "exit tickets"
    ],
    "materialsText": "Devices · 4 robots · one injected fault per robot · P3_09_Log starter with the faults list pre- created · spare servo, batteries, robot · exit tickets",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Pre-create the faults list in P3_09_Log and leave it empty. Make it global so the whole project can write to it."
      },
      {
        "id": "prep-3",
        "text": "Test that show list [faults] displays clearly on the stage at projector distance. If not, print the list larger or use a text sprite bound to item 1 of , item 2 of ."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — \"FOUR BUCKETS\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Board: CODE · WIRING · POWER · SURFACE.",
          "Sort three examples."
        ],
        "scripts": [
          "Script: \"Every failure goes in one of these. Your first job is to pick the bucket before you touch anything.\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE ISOLATION LADDER (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "RUNG QUESTION",
          "1 Does it work on a straight line?",
          "2 Do both sensors read correctly by hand?",
          "3 Does the other robot work on this mat?",
          "4 Does your robot work on another mat?",
          "5 Do the wheels turn when commanded directly?",
          "Pre-create the faults list in P3_09_Log and leave it empty. Make it global so the whole project can write to it.",
          "Test that show list [faults] displays clearly on the stage at projector distance. If not, print the list larger or use a text sprite bound to item 1 of , item 2 of ."
        ],
        "scripts": [
          "Script: \"Rung three is the important one. Swap the robot, not the code. If the other one works, the problem is physical. One swap, half the search space gone.\" swap one motor lead disconnect one IR sensor fit a weak pack shiny tape across the line raise one IR sensor 2 cm set a trim value to +40 Have the spares box ready."
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — STUDIO TASK: FIND THE FAULT (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Task 0 — build the black box (6 min, before you touch the robot). A robot that fails at minute nine leaves",
          "no evidence. So make it keep its own record.",
          "Then the fault hunt:",
          "1. Observe and record the symptom — into the list, not onto paper (4 min)",
          "2. Name the category and add it to the list (2 min)",
          "3. Run the isolation ladder (6 min)",
          "4. Fix it, or make it fail safely (2 min)",
          "At the end, show list [faults] on the stage and read it aloud as a team.",
          "Save as P3_09_Log ."
        ],
        "scripts": [
          "Script: \"A list is a row of boxes with one name. Every time something happens you add one box. At the end you read the row and the story is there — in order, with timestamps. You cannot count what you did not store.\"",
          "Script: \"Read your list. How many wiring faults? How many power? … Nobody counted. You just read the row. That is what a list is for — it holds the history so you don't have to remember it.\""
        ],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"WHAT DID YOU SWAP FIRST?\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Point at a team's list on the stage. when flag clicked delete all of faults show list faults // every time something goes wrong: add join (timer join [ — ] (join (symptom join [ → ] (category )))) to faults"
        ],
        "scripts": [
          "Script: \"Who swapped the servo first? Who swapped the battery? Who re-read the code? … Notice the fastest teams all did the same thing: they tested the cheapest hypothesis first.\"",
          "Script: \"Battery takes five seconds. Code takes five minutes. Always check power before you read code.\"",
          "Script: \"One more thing about that list. It has an order. Item one happened before item five. When you read it next week, the order will tell you which fault caused which — and a bag of sticky notes never does that.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "A visible fault — a disconnected lead.",
      "Category given as a hint after two minutes."
    ],
    "extension": [
      "Intermittent fault that only appears when turning.",
      "Design a fault for another team.",
      "Fail-safe redesign so a disconnected sensor stops rather than drives blind."
    ],
    "exitTicket": "\"Why did we put the faults in a list instead of on paper?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "padma-t3-w10",
    "courseId": "padma-t3",
    "week": 10,
    "title": "Build Sprint: The Line Runner",
    "duration": "40 minutes",
    "topic": "Completing the full course; reliability",
    "keywords": [
      "course",
      "checkpoint",
      "reliability",
      "coasting",
      "stop box",
      "done"
    ],
    "mastery": "It finishes the course, and it finishes it more than once.",
    "materials": [
      "Devices",
      "4 robots",
      "full course mats",
      "planning sheet",
      "stopwatch",
      "rubric extract",
      "spare everything"
    ],
    "materialsText": "Devices · 4 robots · full course mats · planning sheet · stopwatch · rubric extract · spare everything",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Build the full course per table: 40 cm straight · 90° curve · 30 cm straight · 8 cm gap · stop box."
      },
      {
        "id": "prep-3",
        "text": "Build a demonstration course at the front."
      },
      {
        "id": "prep-4",
        "text": "Print the definition of done as a checklist."
      },
      {
        "id": "prep-5",
        "text": "Prepare P3_10_Starter (Week 8 build) for teams that lost work."
      },
      {
        "id": "prep-6",
        "text": "have no reading at all for half a second. Stop box — where you must stop without a sensor telling you to.\""
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "x-1",
        "title": "WARM-UP — READ THE COURSE (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [],
        "scripts": [
          "Script: \"Four features. Straight — easy. Curve — where correction matters. Gap — where you have no reading at all for half a second. Stop box — where you must stop without a sensor telling you to.\"",
          "Script: \"What does the robot do when it can't see anything?\""
        ],
        "order": 1
      },
      {
        "id": "x-2",
        "title": "GUIDED INSTRUCTION — THE GAP (10 MIN)",
        "minutes": 10,
        "session": null,
        "body": [
          "Step 1 (4 min). Manual run: it stops dead at the gap.",
          "Step 2 (4 min). The blind timer.",
          "if both off → change [blind] by 1 … if blind < 20 → keep last speeds … else → stop",
          "Step 3 (2 min)."
        ],
        "scripts": [
          "Script: \"Your else says 'stop'. Right for 'I'm lost', wrong for 'I'm briefly blind'. Two different situations, one branch.\"",
          "Script: \"Now the robot has a memory of being blind. Short — carry on. Long — stop. That's the first time it has had a sense of duration.\"",
          "Script: \"Come out of the gap slowly. It doesn't know where it landed.\""
        ],
        "order": 2
      },
      {
        "id": "x-3",
        "title": "INDEPENDENT PRACTICE — SPRINT (20 MIN)",
        "minutes": 20,
        "session": null,
        "body": [
          "Required:",
          "Save as P3_10_Runner .",
          "Completes the course Survives the gap Stops inside the stop box 8 out of 10 attempts Explains the four-state table without notes States trim values and why Circulate with the isolation ladder, not answers. When a team is stuck on the gap: \"what did it last see?\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "x-4",
        "title": "DEBUGGING & DISCUSSION — \"RUN IT AGAIN\" (5 MIN)",
        "minutes": 5,
        "session": null,
        "body": [
          "Five consecutive runs; class counts successes."
        ],
        "scripts": [
          "Script: \"Four out of five. Which one failed, and why? … If you don't know which one failed, you don't have a robot — you have a lucky robot.\"",
          "Script: \"Next lesson is reliability. Ten runs. A robot that works eight times in ten is not eighty percent done — it's a robot with a fault you haven't found.\""
        ],
        "order": 4
      }
    ],
    "support": [
      "Course A: no gap, wider curves.",
      "P3_10_Starter provided.",
      "One success criterion: finishes without help."
    ],
    "extension": [
      "Recovery after the gap when landing off-axis.",
      "Two laps — does the failure rate rise?",
      "Speed scheduling on curves.",
      "Operator card in under 40 words.",
      "Term 3 at a glance WK LESSON BUILDS ON BUILD 1 Meet KanKaung T1 W4 Motor moves, trim checked 2 Trim, Properly T2 W5 Drift explained 3 What the Sensors See T2 W1–2 Truth table verified physically 4 Four States T2 W3 Their own table, running 5 Variables and Loop Rate T2 W4–6 Smooth follower WK LESSON BUILDS ON BUILD 6 Tuning T2 W10 Fast reliable follower 7 The Second Sense T2 W2 Obstacle stop with hysteresis 8 Priority and Fail-Safe T2 W6 Guardian behaviour 9 Debugging a Physical System T1 W9 Fault log 10 Build Sprint everything Course completed 8/10 Ten things every student must be able to do by Week 12",
      "1. Read a pin map and name which pins the motors use.",
      "2. Explain why a robot that drove straight yesterday curves today.",
      "3. Put the robot in all four sensor states by hand and say what each means.",
      "6. Choose a speed based on evidence, not preference.",
      "7. Set two thresholds and explain why one chatters.",
      "8. Name the priority ladder and defend the order.",
      "9. Categorise a fault before touching the robot.",
      "10. Complete the course eight times out of ten.",
      "After Term 3 Term 3 pack v2.0 · Padma Robotics Programme · rewritten to assume Term 2 All projects archived; one video per team of a successful course run.",
      "Four-state tables returned to students — they are now a personal record of a design that worked.",
      "Fault cards kept for next year.",
      "Robots serviced: servos checked, cells replaced, wheels true.",
      "Club rosters drawn from students who finished early.",
      "Bridge to Text recommendation written for each student who should continue."
    ],
    "exitTicket": "\"What does your robot do in the gap, and why?\"",
    "source": "padma-term3.pdf"
  },
  {
    "id": "bridge-w1",
    "courseId": "bridge",
    "week": 1,
    "title": "Blocks Become Text",
    "duration": "2 × 40 minutes",
    "topic": "The editor, print() , running a file, indentation",
    "keywords": [
      "statement",
      "print",
      "string",
      "indentation",
      "run",
      "output"
    ],
    "mastery": "I can make a computer say something, in text.",
    "materials": [
      "One computer per student",
      "Python + editor installed",
      "transfer table on the wall",
      "printed \"first program\" card"
    ],
    "materialsText": "One computer per student · Python + editor installed · transfer table on the wall · printed \"first program\" card",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Test the Python installation on the oldest machine. Run a one-line file."
      },
      {
        "id": "prep-3",
        "text": "Confirm every student can create, save and run a .py file before the lesson ends. This is the whole week."
      },
      {
        "id": "prep-4",
        "text": "Print the transfer table at A3."
      },
      {
        "id": "prep-5",
        "text": "Have one deliberately broken file ready: a print with a missing bracket."
      },
      {
        "id": "prep-6",
        "text": "Write on the board: indentation is meaning."
      },
      {
        "id": "prep-7",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Project the Week 1 Padma script — a hat block and say \"Hello\" ."
        ],
        "scripts": [
          "Script: \"In Padma that took two blocks and a green flag. Here it takes one line, and there is no flag. The file runs when you run it. That is the first difference and the biggest one.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "Type, do not paste:",
          "print(\"Hello, KanKaung\")",
          "Run it.",
          "Delete one quote, run, show the SyntaxError . Undo."
        ],
        "scripts": [
          "Script: \"Read it left to right. print is the verb. The brackets hold what to print. The quotes mean this is text, not a command. Remove a quote and see what happens.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "From the transfer table, closed book on Python:",
          "TASK REQUIREMENT",
          "A Print your own name",
          "B Print three lines: name, term, one thing you built",
          "C Print a line containing quotation marks inside the text",
          "D Print your name on one line and your school on the next, with no blank lines"
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "One student's screen on the projector.",
          "Confirm every student can create, save and run a .py file before the lesson ends. This is the whole week.",
          "Print the transfer table at A3.",
          "Have one deliberately broken file ready: a print with a missing bracket.",
          "Write on the board: indentation is meaning."
        ],
        "scripts": [
          "Script: \"Two people wrote this four different ways. All correct. Python does not care how it looks to you — it cares about the brackets and the quotes.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What did the error message say when I deleted the quote?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "Indentation. Show. In the first block, · marks a space and is not typed:",
          "print(\"start\")",
          "····print(\"indented\") ← 4 spaces",
          "print(\"end\")",
          "Show the working version — no leading spaces on any line:",
          "print(\"start\")",
          "print(\"indented\")",
          "print(\"end\")"
        ],
        "scripts": [
          "Script: \"This is a SyntaxError and it looks harmless. In Padma, indentation was cosmetic. Here it is structure. Whitespace tells Python what belongs to what.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "They cannot do loops yet, so the extension is output control:",
          "Print a framed banner of your name, using * characters, three lines Print a blank line between two paragraphs ( print() )",
          "Print a line of exactly 40 = characters"
        ],
        "scripts": [],
        "order": 7
      }
    ],
    "support": [
      "Pre-create the file with the first line typed; they add two more.",
      "Sit with them for the first 60 seconds of the port — the editor, not the code, is the barrier.",
      "Accept three working lines instead of four tasks."
    ],
    "extension": [
      "Print a 3-line ASCII box using only print .",
      "Explain in one sentence why print(\"5\" + \"5\") gives 55 and print(5 + 5) gives 10 — do not fix it, just notice it.",
      "Write the shortest program that prints a blank line."
    ],
    "exitTicket": "\"What are two things that can go wrong on your very first line of Python?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w2",
    "courseId": "bridge",
    "week": 2,
    "title": "Variables and Input",
    "duration": "2 × 40 minutes",
    "topic": "Assignment, input() , int() , f-strings, types",
    "keywords": [
      "variable",
      "assignment",
      "input",
      "type",
      "int",
      "string",
      "f-string"
    ],
    "mastery": "I can store a value, change it, and ask the user for one.",
    "materials": [
      "Computers",
      "the power-grid script from Padma Term 2 W4 on the projector"
    ],
    "materialsText": "Computers · the power-grid script from Padma Term 2 W4 on the projector",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the type-error demo: \"5\" + 5 ."
      },
      {
        "id": "prep-3",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "The Padma version: set power to 100 , change power by -4 , show variable ."
        ],
        "scripts": [],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "power = 100",
          "power = power - 4",
          "print(power)",
          "Add power += 10 beside it and show it is the same as power = power + 10 ."
        ],
        "scripts": [
          "Script: \" set power to 100 became power = 100 . Read the second line — it is not maths, it is 'work out the right side, then put the answer in the box on the left'. That is why the same name appears twice.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "Port the power grid, output only:",
          "Project the Padma power-grid script side by side with its Python version.",
          "Prepare the type-error demo: \"5\" + 5 .",
          "Know the three errors you will see: NameError , TypeError , ValueError .",
          "Write on the board: input() always gives you text.",
          "TASK REQUIREMENT",
          "A Start at 100, subtract 4, print the result",
          "B Subtract four times in a row; print after each",
          "C Add a minutes variable that counts how many times you subtracted",
          "D Print both values on one line"
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Show two solutions to D — print(power, minutes) and print(f\"{power} units, {minutes} min\") ."
        ],
        "scripts": [
          "Script: \"The f before the quote means fill in the blanks. Everything in curly braces is code. Everything else is text.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"Why does power = power - 4 not mean power equals power minus four?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "input() and types.",
          "name = input(\"Your name? \")",
          "print(\"Hello, \" + name)",
          "Then the failure:",
          "speed = input(\"Speed? \")",
          "print(speed + 10)",
          "Fix it:",
          "speed = int(input(\"Speed? \"))",
          "print(speed + 10)"
        ],
        "scripts": [
          "Script: \"Input is always text. Even if they type 50, you get the characters 5 and 0 . Python will not add a number to text — and it tells you so.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Make the power grid interactive:",
          "Ask for a starting power, convert it with int()",
          "Ask how many minutes to simulate Print the final power and a warning if it is below 20 (they do not have if yet — print \"LOW\" or \"OK\" using a trick: print(\"LOW\" if power < 20 else \"OK\") is allowed as a preview)"
        ],
        "scripts": [],
        "order": 7
      }
    ],
    "support": [
      "Give the f-string pre-written; they fill in the variable names.",
      "Skip Task D; two separate prints are fine."
    ],
    "extension": [
      "Ask for two numbers and print their sum, on one line.",
      "Print a value to two decimal places ( :.2f ).",
      "Explain the difference between 5 , 5.0 and \"5\" in one sentence each."
    ],
    "exitTicket": "\"What does input() always give you, and what do you do about it?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w3",
    "courseId": "bridge",
    "week": 3,
    "title": "Selection",
    "duration": "2 × 40 minutes",
    "topic": "if / elif / else , comparison, and / or / not",
    "keywords": [
      "selection",
      "condition",
      "branch",
      "elif",
      "comparison",
      "boolean"
    ],
    "mastery": "I can make a program take a different path.",
    "materials": [
      "Computers",
      "Padma airlock script",
      "the four-state table from Term 2 W3"
    ],
    "materialsText": "Computers · Padma airlock script · the four-state table from Term 2 W3",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Have the four-state table ready — it becomes an if / elif chain this week."
      },
      {
        "id": "prep-3",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "The airlock: a C-shaped if , an else below it."
        ],
        "scripts": [],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "pressure = 40",
          "if pressure < 50:",
          "print(\"WARNING\")",
          "else:",
          "print(\"NOMINAL\")"
        ],
        "scripts": [
          "Script: \"Three things to notice. The colon at the end of the if . The four spaces on the next line. And there is no end — the indentation is the end. Delete the spaces and the program breaks.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "TASK REQUIREMENT",
          "A Port the airlock exactly",
          "B Add a second test: below 20 is \"CRITICAL\" (needs elif )",
          "C Ask for the pressure with input() and int()",
          "D Test at 80, 51, 50, 49, 20, 0 and record what happens at exactly 50"
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Task D is the point."
        ],
        "scripts": [
          "Script: \"Who tested 50? What did you get? The boundary is where bugs live. In Padma you discovered this with a sprite; here you discover it with a number.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What does the colon do? What happens if you delete the indentation?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "== versus = .",
          "mode = \"PATROL\" # assign",
          "if mode == \"PATROL\": # ask",
          "print(\"patrolling\")",
          "Show the failure: if mode = \"PATROL\": → SyntaxError ."
        ],
        "scripts": [
          "Script: \"Same symbol in Padma, two meanings. In Python they are different symbols, and the machine will not let you confuse them. That is a gift.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Port the four-state table. This is the week's real work.",
          "left = True",
          "right = False",
          "if left and right:",
          "print(\"centred: both forward\")",
          "elif right and not left:",
          "print(\"drifted right: slow left\")",
          "elif left and not right:",
          "print(\"drifted left: slow right\")",
          "else:",
          "print(\"lost: stop\")",
          "Then they test all four combinations by editing the two booleans."
        ],
        "scripts": [
          "Script: \"This is the table you wrote in Term 2, week 3. Four rows. Four branches. It is the same program you ran on KanKaung — just without wheels.\""
        ],
        "order": 7
      }
    ],
    "support": [
      "Two branches only (open/closed), then add elif with help.",
      "Give the four-state if chain with the first branch complete."
    ],
    "extension": [
      "Compound conditions with not (a and b) versus not a and not b — show they differ.",
      "Add a fifth state for \"on a crossing\" (both sensors see a wider line)."
    ],
    "exitTicket": "\"Why elif rather than four separate if s?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w4",
    "courseId": "bridge",
    "week": 4,
    "title": "Iteration",
    "duration": "2 × 40 minutes",
    "topic": "for , range() , while , nesting",
    "keywords": [
      "iteration",
      "for",
      "while",
      "range",
      "nesting",
      "loop variable"
    ],
    "mastery": "I can repeat something a set number of times, or until something changes.",
    "materials": [
      "Computers",
      "the loop ladder from Term 1 W6"
    ],
    "materialsText": "Computers · the loop ladder from Term 1 W6",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Have the Padma square ( repeat 4 [move, turn] ) on the projector."
      },
      {
        "id": "prep-3",
        "text": "Prepare the infinite-loop demo — and know how to stop it ( Ctrl+C )."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "The square, with repeat 4 ."
        ],
        "scripts": [],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "for i in range(4):",
          "print(\"side\", i + 1)",
          "Show range variants."
        ],
        "scripts": [
          "Script: \" repeat 4 became for i in range(4) . i is a counter Python makes for you — it starts at 0 and goes to 3. That is why i + 1 prints 1 to 4.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "TASK REQUIREMENT",
          "A Print \"side 1\" to \"side 4\" with a loop",
          "B Print the numbers 1 to 10",
          "C Print the even numbers from 0 to 20",
          "Have the Padma square ( repeat 4 [move, turn] ) on the projector.",
          "Prepare the infinite-loop demo — and know how to stop it ( Ctrl+C ).",
          "Print a range() reference strip: range(4) , range(1,5) , range(0,10,2) .",
          "TASK REQUIREMENT",
          "D Print a 3×3 grid of # using a loop inside a loop"
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Task D."
        ],
        "scripts": [
          "Script: \"How many print statements would this need without loops? Nine. With loops? Two. That is the same lesson you learned in Term 1 with the lotus wall.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What does range(4) actually produce?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "while — the conditional loop.",
          "power = 100",
          "while power > 20:",
          "power -= 15",
          "print(power)",
          "print(\"done\")",
          "The infinite loop demo (3 min). Write while True: pass , run it, let it hang, then Ctrl+C ."
        ],
        "scripts": [
          "Script: \" for is 'do this N times'. while is 'keep going while this is true'. In Padma these were repeat N and repeat until — same two ideas.\"",
          "Script: \"This is the one mistake that locks the machine. Ctrl+C in the console stops it. Every programmer has done this; most have done it today.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Simulate the power grid: start at 100, subtract 4 per minute, stop when below 20, print how many minutes that took Then do it with for and compare which was clearer Then nest: for each of three systems, drain to zero and report"
        ],
        "scripts": [],
        "order": 7
      }
    ],
    "support": [
      "for only this week; introduce while in Week 5.",
      "Give the grid task as two separate loops rather than nested."
    ],
    "extension": [
      "FizzBuzz 1–20.",
      "A countdown with while , printing one line per second using time.sleep(1) .",
      "Explain why while can fail where for cannot."
    ],
    "exitTicket": "\"Give one situation where while is right and for would be wrong.\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w5",
    "courseId": "bridge",
    "week": 5,
    "title": "Functions",
    "duration": "2 × 40 minutes",
    "topic": "def , parameters, return",
    "keywords": [
      "function",
      "define",
      "call",
      "parameter",
      "return",
      "scope"
    ],
    "mastery": "I write it once, name it, and call it anywhere.",
    "materials": [
      "Computers",
      "the routine library from Padma Term 2 W7–8"
    ],
    "materialsText": "Computers · the routine library from Padma Term 2 W7–8",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the \"defined but never called\" demo — the same bug as Term 2."
      },
      {
        "id": "prep-3",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "The four duplicated scan routines."
        ],
        "scripts": [],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "def scan(angle):",
          "print(f\"scanning {angle} degrees\")",
          "scan(30) scan(90) scan(150)",
          "Project the Padma cloned-routine workshop (48 blocks, one idea).",
          "Prepare the \"defined but never called\" demo — the same bug as Term 2.",
          "Know the difference you will need to explain: print shows a value, return hands it back."
        ],
        "scripts": [
          "Script: \" define scan (angle) became def scan(angle): . The parameter is inside the brackets. Calling it is the name with a value — and note the value can change each time.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "TASK REQUIREMENT",
          "A Define scan(angle) and call it three ways",
          "B Define announce(message) and call it twice",
          "C Define report(name, value) and call it three times",
          "D Define a function, then forget to call it — run and observe",
          "Task D on purpose."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [],
        "scripts": [
          "Script: \"Whose program printed nothing? Why? Defining is not calling. You wrote a recipe and never cooked. Same bug you met in Term 2 — and it is the most common function bug in every language there is.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What is the difference between a definition and a call?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "return .",
          "def add_power(power, amount):",
          "new_power = power + amount",
          "return new_power",
          "result = add_power(80, 15)",
          "print(result)",
          "Show the trap:",
          "def add_power(power, amount):",
          "power + amount # no return",
          "result = add_power(80, 15)",
          "print(result) # None"
        ],
        "scripts": [
          "Script: \" print shows a value to a human. return hands it back to the program. A function that only prints cannot be used in a calculation — and that is the difference between a demonstration and a tool.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Write clamp(value, low, high) that returns the value limited to a range Write low_power(power) that returns True or False Use both in a small program that reads three power values and reports which are low"
        ],
        "scripts": [],
        "order": 7
      }
    ],
    "support": [
      "print -only functions; introduce return in Week 6.",
      "Give the clamp body and let them write the calls."
    ],
    "extension": [
      "A function that returns two values.",
      "Explain scope: why a variable inside a function is invisible outside.",
      "Rewrite Week 4's nested grid as a function taking a size."
    ],
    "exitTicket": "\"What does a function return if you forget the return ?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w6",
    "courseId": "bridge",
    "week": 6,
    "title": "Lists",
    "duration": "2 × 40 minutes",
    "topic": "Creating a list, index, append , len , looping",
    "keywords": [
      "list",
      "index",
      "element",
      "append",
      "length",
      "zero-index"
    ],
    "mastery": "I can hold many values under one name.",
    "materials": [
      "Computers",
      "a physical row of 5 boxes or cards per table"
    ],
    "materialsText": "Computers · a physical row of 5 boxes or cards per table",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the physical demo: five cards in a row, numbered 0–4."
      },
      {
        "id": "prep-3",
        "text": "Write on the board: counting starts at 0."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Lesson flow",
        "minutes": null,
        "session": "A",
        "body": [
          "Show the translation (5 min). Put the Padma list blocks on the projector next to Python.",
          "PADMA PYTHON add (x) to (faults) faults.append(x) item (1) of (faults) faults[0] delete (1) of (faults) del faults[0] length of (faults) len(faults)",
          "(faults) contains (x)? x in faults",
          "The three differences (say them now, before the demo):",
          "1. Counting starts at 0. Not 1. Padma's list monitor shows 1, 2, 3 ; Python's first item is [0] .",
          "2. A list is a value. You can pass it into a function, return it, and put one list inside another.",
          "3. Two names can point at the same list. This one will surprise you in a minute.",
          "The first is convention and will cost you a month of debugging. The other two are genuinely new.",
          "Live demo (10 min).",
          "readings = [12, 30, 8, 44]",
          "print(readings[0]) # 12",
          "print(readings[3]) # 44",
          "print(len(readings)) # 4",
          "readings.append(19)",
          "print(len(readings)) # 5",
          "You are not introducing lists. You are introducing what Python does differently. They used lists in Padma from Term 3, Week 9.",
          "Prepare the physical demo: five cards in a row, numbered 0–4.",
          "Know the two errors they will hit: IndexError and appending to an undefined name.",
          "Write on the board: counting starts at 0.",
          "Show readings[4] → IndexError .",
          "Student practice (20 min).",
          "TASK REQUIREMENT",
          "A Create a list of four sensor readings and print the first and last",
          "B Print the length",
          "C Append two more; print the length again",
          "D Print every reading with a for loop",
          "Task D is where loops and lists meet:",
          "for r in readings:",
          "print(r)"
        ],
        "scripts": [
          "Script: \"You have built lists before. In Term 3 you kept a fault log — every failure appended to a list, with a timestamp, so the robot could tell you what happened at minute nine. Same idea. Three things are different, and none of them is the idea.\"",
          "Script: \"Four values, one name. The position is called an index, and the first one is zero. Not one. Zero. That is the single thing everyone gets wrong.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Ask three students for their Task D."
        ],
        "scripts": [
          "Script: \"Notice the loop knows nothing about how many there are. Add ten readings and the loop still works. That is why lists matter.\""
        ],
        "order": 2
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What index is the last item in a list of length 4?\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "b-2",
        "title": "One new element — aliasing (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "The one thing Padma could never have taught you.",
          "a = [1, 2, 3]",
          "b = a # NOT a copy — a second name for the same list",
          "b.append(4)",
          "print(a) # [1, 2, 3, 4] ← and they will not believe it",
          "Then:",
          "b = a.copy()",
          "b.append(5)",
          "print(a) # [1, 2, 3, 4] ← copy left a alone"
        ],
        "scripts": [
          "Script: \"Two names, one list. In Padma a list had exactly one name, so this could never happen to you. Here it happens every week, and the bug is invisible — you change b and a changes. If you are going to remember one thing from this week, it is copy() .\"",
          "Script: \"And the tell: a function takes your list, does something to it, and your list comes back changed. That is not a function misbehaving. That is the function holding the same list you are holding.\""
        ],
        "order": 4
      },
      {
        "id": "b-3",
        "title": "One new element — nesting (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "Put a list inside a list.",
          "grid = [[0, 0, 0],",
          "[0, 0, 0], [0, 0, 0]] grid[1][1] = 1",
          "print(grid)"
        ],
        "scripts": [
          "Script: \"Three rows, three columns. You built this shape in Term 1 — the lotus wall was a loop inside a loop, drawing a 3×3 grid. This is the same grid, stored instead of drawn. Padma lists were flat, so this is genuinely new.\""
        ],
        "order": 5
      },
      {
        "id": "b-4",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Rebuild the Term 3 fault log in Python:",
          "Start with an empty list faults = [] Ask for three faults with input()",
          "Append each, with a number: f\"1 — {entry}\"",
          "Print the whole list Print how many had the word wiring in them Guard division by zero where relevant: if len(faults) > 0:"
        ],
        "scripts": [],
        "order": 6
      }
    ],
    "support": [
      "Tasks A–C only; the loop comes next lesson.",
      "Physical cards first: point at index 0, 1, 2.",
      "Pre-write the loop line; they fill in the list name."
    ],
    "extension": [
      "Find the largest value without using max() .",
      "Reverse the list without reverse() .",
      "Count how many readings are above 20."
    ],
    "exitTicket": "\"Why does readings[4] fail on a list of four items?\" and \"what does b = a actually do?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w7",
    "courseId": "bridge",
    "week": 7,
    "title": "Port the Follower",
    "duration": "2 × 40 minutes",
    "topic": "Bringing Term 3's four-state logic into Python as a simulation",
    "keywords": [
      "simulation",
      "state",
      "function",
      "list",
      "return"
    ],
    "mastery": "I can take a program that ran on a robot and run it in text.",
    "materials": [
      "Computers",
      "the four-state table from Term 2",
      "the Term 3 follower code on the projector"
    ],
    "materialsText": "Computers · the four-state table from Term 2 · the Term 3 follower code on the projector",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Bring the students' original four-state tables. This is the second time they matter."
      },
      {
        "id": "prep-3",
        "text": "Prepare the target program (below) and test it."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Show the blocks (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "The Padma follower, with drive and the four branches."
        ],
        "scripts": [],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Live port (10 min).",
        "minutes": 10,
        "session": "A",
        "body": [
          "The shape first:",
          "def step(left, right):",
          "if left and right:",
          "return (50, 50)",
          "elif right and not left:",
          "return (50, 20)",
          "elif left and not right:",
          "return (20, 50)",
          "else:",
          "return (0, 0)",
          "Bring the students' original four-state tables. This is the second time they matter.",
          "Prepare the target program (below) and test it.",
          "Decide: do you inject a fault for Session B, or let them find their own?",
          "print(step(True, False))"
        ],
        "scripts": [
          "Script: \"This function takes the two sensor readings and returns two wheel speeds. No motors — it just reports what the robot would do. That is a simulation, and it is how you test logic without a robot.\""
        ],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Student port (20 min).",
        "minutes": 20,
        "session": "A",
        "body": [
          "TASK REQUIREMENT",
          "A Type the function above and run it for all four inputs",
          "B Compare the four outputs with your Term 2 table",
          "C Change speed 50 to 70 and explain what changed",
          "D Add a fifth case: (None, None) meaning \"sensor failed\"",
          "Task B is the moment: their own handwriting, now executable."
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "a-4",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [],
        "scripts": [
          "Script: \"Anyone whose outputs disagree with their Term 2 table? … You found a bug in a program from two terms ago, using text. That is what this course is for.\""
        ],
        "order": 4
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"What is a simulation, and why is it easier to test than a robot?\""
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "Driving the simulation from a list of states.",
          "states = [(True, True), (True, False), (False, True), (False, False)]",
          "for left, right in states:",
          "speeds = step(left, right)",
          "print(f\"L={left} R={right} → {speeds}\")"
        ],
        "scripts": [
          "Script: \"One line per state. Four states, four lines of output, in order. Now you can test a whole run without touching anything.\""
        ],
        "order": 6
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "They write:",
          "def run(states):",
          "corrections = 0",
          "lost = 0",
          "for left, right in states:",
          "if left and right:",
          "pass # centred, no correction",
          "elif left or right:",
          "corrections += 1",
          "else:",
          "lost += 1 return corrections, lost",
          "course = [(True, True), (True, False), (False, True), (True, True), (False, False)]",
          "print(run(course))"
        ],
        "scripts": [
          "Script: \"This is the first program in the course that does something the Padma version could not: it counts its own behaviour and reports it. A robot cannot tell you how many times it corrected. A simulation can.\""
        ],
        "order": 7
      }
    ],
    "support": [
      "Give step() complete; they write only the list and the loop.",
      "Allow if chains instead of tuple unpacking."
    ],
    "extension": [
      "Add a speed parameter and recompute corrections at three speeds.",
      "Return the average correction rate as a percentage.",
      "Explain why a simulation cannot prove the robot works."
    ],
    "exitTicket": "\"What can this simulation do that KanKaung cannot?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w8",
    "courseId": "bridge",
    "week": 8,
    "title": "Read the Error",
    "duration": "2 × 40 minutes",
    "topic": "Tracebacks, exception types, isolating a fault in text",
    "keywords": [
      "traceback",
      "exception",
      "TypeError",
      "SyntaxError",
      "isolate",
      "hypothesis"
    ],
    "mastery": "The error message tells me what is wrong. I just have to read it.",
    "materials": [
      "Computers",
      "six deliberately broken programs, pre-typed and saved"
    ],
    "materialsText": "Computers · six deliberately broken programs, pre-typed and saved",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare six broken files. Test each one — it must produce the intended error."
      },
      {
        "id": "prep-3",
        "text": "Print the error card (below) at A5, one per desk."
      },
      {
        "id": "prep-4",
        "text": "Write on the board: last line first."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Lesson flow",
        "minutes": null,
        "session": "A",
        "body": [
          "Show the problem (5 min).",
          "Live demo (10 min). Deliberately break a program and read the traceback aloud, bottom to top.",
          "power = \"100\"",
          "power = power - 4",
          "TypeError: unsupported operand type(s) for -: 'str' and 'int'",
          "The six broken programs (20 min). Teams of two, one file each, rotate every three minutes.",
          "Prepare six broken files. Test each one — it must produce the intended error.",
          "Print the error card (below) at A5, one per desk.",
          "Write on the board: last line first.",
          "Accept that this lesson feels slow and that is correct.",
          "# FILE ERROR WHAT IT TEACHES 1 Missing closing bracket SyntaxError The error is before where you think 2 if x = 5: SyntaxError = vs == 3 print(\"Speed: \" + 50) TypeError Text + number 4 input() used without int() TypeError Input is text 5 readings[5] on 4 items IndexError Zero-index and bounds 6 Function called with 1 argument, defined with 2 TypeError Signatures"
        ],
        "scripts": [
          "Script: \"Up to now, when something broke, you asked me. From today, you ask the machine. It always answers. Most people never read the answer.\"",
          "Script: \"Read the last line first — it names the error. Then find the line number above it. Then ask: what did I expect that line to be? The message told me everything.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [],
        "scripts": [
          "Script: \"Which error took the longest? Number one, usually — because the message points at the next line, not the broken one. Python found the problem when it reached the end of the statement.\""
        ],
        "order": 2
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"Which line of a traceback do you read first?\""
        ],
        "scripts": [],
        "order": 3
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "The six-step protocol in text.",
          "STEP PADMA PYTHON",
          "1 Predict Say what should happen Same 2 Run Click the flag Run the file 3 Observe Say exactly what is wrong Read the last line 4 Isolate Delete a block Comment out a line with # 5 Fix Change one block Change one line 6 Re-test Run again Run again"
        ],
        "scripts": [
          "Script: \" # at the start of a line makes Python ignore it. That is how you remove something without deleting it — and it is how you find out which half is broken.\""
        ],
        "order": 4
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Each pair writes one new broken program that produces a specific error They swap with another pair, who must name the error type and the fix without running it Then they run it and check"
        ],
        "scripts": [],
        "order": 5
      }
    ],
    "support": [
      "Three files instead of six.",
      "Give the error card with the six types listed.",
      "Let them read the traceback aloud to a partner before writing anything."
    ],
    "extension": [
      "Write a try / except around the input conversion so a bad value does not crash the program.",
      "Explain why a SyntaxError has no line number in the same place as a TypeError ."
    ],
    "exitTicket": "\"What are the three things you look at in a traceback?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w9",
    "courseId": "bridge",
    "week": 9,
    "title": "Algorithms",
    "duration": "2 × 40 minutes",
    "topic": "Linear search, bubble sort, writing pseudocode",
    "keywords": [
      "algorithm",
      "search",
      "sort",
      "pseudocode",
      "trace"
    ],
    "mastery": "I can describe a procedure precisely enough to follow it by hand.",
    "materials": [
      "Computers",
      "a set of 8 number cards per pair",
      "pseudocode reference sheet"
    ],
    "materialsText": "Computers · a set of 8 number cards per pair · pseudocode reference sheet",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the card sort: eight cards, unsorted."
      },
      {
        "id": "prep-3",
        "text": "Print the pseudocode reference (below)."
      },
      {
        "id": "prep-4",
        "text": "Have the bubble sort trace ready on paper — you will do it by hand first."
      },
      {
        "id": "prep-5",
        "text": "number to the end. Now repeat — and you can shorten each pass, because the end is already sorted.\""
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Lesson flow",
        "minutes": null,
        "session": "A",
        "body": [
          "Unplugged first (5 min). Eight cards face down in a row.",
          "Prepare the card sort: eight cards, unsorted.",
          "Print the pseudocode reference (below).",
          "Have the bubble sort trace ready on paper — you will do it by hand first.",
          "Live code (10 min).",
          "def linear_search(items, target):",
          "for i in range(len(items)):",
          "if items[i] == target:",
          "return i return -1",
          "print(linear_search([4, 9, 2, 7, 5], 7))",
          "Bubble sort by hand (10 min). On the board with six numbers. One pass only.",
          "Student practice (15 min).",
          "def bubble(nums):",
          "n = len(nums)",
          "for i in range(n - 1):",
          "for j in range(n - 1 - i):",
          "if nums[j] > nums[j + 1]:",
          "nums[j], nums[j + 1] = nums[j + 1], nums[j] return nums",
          "print(bubble([5, 2, 9, 1, 7]))",
          "Tasks: run it; add a print inside the outer loop to show the list after each pass; count the comparisons."
        ],
        "scripts": [
          "Script: \"Find the number 7. Turn cards over one at a time. How many did you turn? That is a linear search, and now you know its cost.\"",
          "Script: \"Notice the return -1 at the end — outside the loop. If it were inside, it would give up after one item. Position of the return is the algorithm.\"",
          "Script: \"Compare neighbours. Swap if out of order. Move right. One pass moves the biggest number to the end. Now repeat — and you can shorten each pass, because the end is already sorted.\""
        ],
        "order": 1
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"Why is the inner loop's range shorter each time?\""
        ],
        "scripts": [],
        "order": 2
      },
      {
        "id": "b-2",
        "title": "One new element (10 min).",
        "minutes": 10,
        "session": "B",
        "body": [
          "The same algorithm in three notations — flowchart, pseudocode, Python.",
          "Put all three on the board side by side for linear_search :",
          "FLOWCHART PSEUDOCODE PYTHON ┌──────────┐ FUNCTION search(items,t) def search(items, t):",
          "│ START │ FOR i FROM 0 TO for i in range(len(items)):",
          "└────┬─────┘ LENGTH(items)-1 if items[i] == t:",
          "▼ IF items[i] = t THEN return i ◇ any items? ◇ ──NO──► stop RETURN i return -1 │ YES ENDIF ▼ NEXT i [ get next ] RETURN -1 │ ENDFUNCTION └──► back to ◇"
        ],
        "scripts": [
          "Script: \"Three pictures of one idea. The flowchart is for thinking. The pseudocode is for marks. The Python is for running. Same algorithm, three costumes.\"",
          "Script: \"Notice which one has no syntax errors. The flowchart. You can be wrong about a lot of things in Python and the flowchart will never care. That is why you draw before you type.\""
        ],
        "order": 3
      },
      {
        "id": "b-3",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Pick one of these and do all three notations:",
          "Find the largest value in a list Count how many items are above 20 Reverse the list into a new list Then: write the flowchart, write the pseudocode, write the Python, run the Python, and check all three agree."
        ],
        "scripts": [],
        "order": 4
      }
    ],
    "support": [
      "Linear search only; bubble sort next term.",
      "Give the pseudocode skeleton with keywords filled in."
    ],
    "extension": [
      "Count comparisons for a list of 5 versus 10 — what is the pattern?",
      "Explain why bubble sort is slow.",
      "Write pseudocode for a binary search on a sorted list."
    ],
    "exitTicket": "\"Which notation would you use to explain an algorithm to a marker, and why?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w10",
    "courseId": "bridge",
    "week": 10,
    "title": "Data Representation",
    "duration": "2 × 40 minutes",
    "topic": "Binary, denary, hexadecimal, characters, sound and images",
    "keywords": [
      "binary",
      "bit",
      "byte",
      "denary",
      "hexadecimal",
      "ASCII",
      "sampling"
    ],
    "mastery": "I can convert between number systems and explain how a computer stores text, sound and pictures.",
    "materials": [
      "Computers",
      "8 cards marked 128, 64, 32, 16, 8, 4, 2, 1",
      "hex reference"
    ],
    "materialsText": "Computers · 8 cards marked 128, 64, 32, 16, 8, 4, 2, 1 · hex reference",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "have? … Now make 173. Which cards must be face up?\""
      },
      {
        "id": "prep-3",
        "text": "Make the eight binary cards. Physical cards beat a diagram, every time."
      },
      {
        "id": "prep-4",
        "text": "Prepare three conversion examples at three difficulties."
      },
      {
        "id": "prep-5",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Lesson flow",
        "minutes": null,
        "session": "A",
        "body": [
          "The cards (5 min). Eight students hold 128, 64, 32, 16, 8, 4, 2, 1. Face up or down.",
          "Answer: 128 + 32 + 8 + 4 + 1 = 173 → 10101101 .",
          "Live demo (10 min).",
          "n = 173",
          "print(bin(n)) # 0b10101101",
          "print(hex(n)) # 0xad",
          "Make the eight binary cards. Physical cards beat a diagram, every time.",
          "Practise 173 → binary until you can do it in your sleep: 10101101.",
          "Prepare three conversion examples at three difficulties.",
          "Note: this week has no ported Padma program. It is new subject matter, and students who expect code will be thrown.",
          "Student practice (20 min).",
          "TASK REQUIREMENT",
          "A Convert 173, 60 and 255 to binary by hand; check with bin()",
          "B Convert 10110100 to denary",
          "C Add two 4-bit binary numbers",
          "D Convert 173 to hex by hand: split into two nibbles"
        ],
        "scripts": [
          "Script: \"Face down means 0, face up means 1. Add up whoever is face up. What number do we have? … Now make 173. Which cards must be face up?\"",
          "Script: \"Python will do it for you — and you must be able to do it by hand, because the exam will not give you Python. The 0b and 0x are labels, not part of the number.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Task D."
        ],
        "scripts": [
          "Script: \"Eight bits is one byte. Split it in half: four bits, four bits. 1010 is A, 1101 is D. So 173 is AD. Hex is not a new number system — it is a way of writing bytes short.\""
        ],
        "order": 2
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"How many bits in a byte? How many different values can a byte hold?\"",
          "Characters and sound (10 min).",
          "print(ord(\"A\")) # 65",
          "print(chr(97)) # a",
          "Then the two ideas that earn marks: resolution (how many samples) and bit depth (how precise each sample)."
        ],
        "scripts": [
          "Script: \"Text is numbers with an agreed mapping. A is 65. Not because A is 65th — because someone decided, and everyone agreed. Sound and images are the same trick: numbers, sampled finely enough that our eyes and ears are fooled.\""
        ],
        "order": 3
      },
      {
        "id": "b-2",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Convert your own name to ASCII values by hand (use ord to check)",
          "Explain why a 44,100 Hz sample rate is enough for human hearing Explain why a 100×100 image at 8-bit colour is smaller than 1000×1000 at 24-bit"
        ],
        "scripts": [],
        "order": 4
      }
    ],
    "support": [
      "Four bits only (0–15) this week.",
      "Give the conversion table 0–15 pre-filled."
    ],
    "extension": [
      "Two's complement: why −1 is 11111111 .",
      "Calculate the file size of a 3-minute stereo recording.",
      "Explain lossy vs lossless in one sentence."
    ],
    "exitTicket": "\"Why can a computer store a photograph as numbers?\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w11",
    "courseId": "bridge",
    "week": 11,
    "title": "Networks and Security",
    "duration": "2 × 40 minutes",
    "topic": "Topologies, protocols, threats, mitigation",
    "keywords": [
      "network",
      "LAN",
      "topologies",
      "protocol",
      "IP",
      "encryption",
      "firewall"
    ],
    "mastery": "I can describe how machines talk, and how that conversation is attacked.",
    "materials": [
      "Computers",
      "string or rope for a topology demo",
      "a stack of cards for the packet game"
    ],
    "materialsText": "Computers · string or rope for a topology demo · a stack of cards for the packet game",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Prepare the topology demo with string: four students in a ring, then in a star."
      },
      {
        "id": "prep-3",
        "text": "Prepare one real-world story from your own country — local relevance beats any textbook."
      },
      {
        "id": "prep-4",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Lesson flow",
        "minutes": null,
        "session": "A",
        "body": [
          "Topology with string (10 min). Four students hold string in a ring, then re-form into a star around one.",
          "This week is mostly discussion. Warn the class in advance; some will be disappointed.",
          "Prepare the topology demo with string: four students in a ring, then in a star.",
          "Know the four threats you will teach: phishing, malware, weak passwords, unpatched software.",
          "Prepare one real-world story from your own country — local relevance beats any textbook.",
          "Discussion (10 min). LAN vs WAN. What is in the room, what is not.",
          "Then protocols, briefly: IP is the address, TCP is the delivery, HTTP is the language.",
          "Student task (15 min).",
          "Draw your school's network on paper: devices, switch, router, the connection out Label what is a LAN and what is not Mark the single point of failure"
        ],
        "scripts": [
          "Script: \"Ring: one cut breaks everything. Star: one cable breaks, three people keep working — but if the centre dies, nobody works. Every topology is a trade-off between resilience and cost.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "Compare (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "Two drawings on the board."
        ],
        "scripts": [],
        "order": 2
      },
      {
        "id": "b-1",
        "title": "Recap (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [
          "\"Where is the weakest point in your school's network?\"",
          "Discussion (10 min). The four threats, each with a mitigation:",
          "THREAT HOW IT WORKS MITIGATION Phishing Pretends to be someone you trust Verify the sender; never click a link to log in Malware Arrives with something you wanted Updates; no unofficial installers Weak passwords Guessed or reused Length over complexity; a password manager Unpatched software A known hole left open Automatic updates"
        ],
        "scripts": [
          "Script: \"Notice that three of the four are people problems, not technical ones. That is why security is a lesson in a computing course and not just a job for the IT department.\""
        ],
        "order": 3
      },
      {
        "id": "b-2",
        "title": "Change the requirement (20 min).",
        "minutes": 20,
        "session": "B",
        "body": [
          "Write a five-point security policy for the school computer room Justify each point in one sentence, naming the threat it addresses Rank them by how likely a student is to break them"
        ],
        "scripts": [],
        "order": 4
      }
    ],
    "support": [
      "Three threats instead of four.",
      "Give the policy as sentence starters."
    ],
    "extension": [
      "Explain encryption to a 10-year-old in three sentences.",
      "Why is public Wi-Fi risky even with a password?",
      "What does a firewall actually inspect?"
    ],
    "exitTicket": "\"Name one threat and its mitigation, in one sentence.\"",
    "source": "bridge-lessons.pdf"
  },
  {
    "id": "bridge-w12",
    "courseId": "bridge",
    "week": 12,
    "title": "Mock and Practical",
    "duration": "2 × 40 minutes",
    "topic": "A timed theory paper and a timed programming task",
    "keywords": [
      "assessment",
      "trace",
      "practical",
      "time management",
      "readiness"
    ],
    "mastery": "I can work under time, alone, without help.",
    "materials": [
      "Printed theory paper (30 marks)",
      "practical task sheet",
      "computers",
      "a visible timer"
    ],
    "materialsText": "Printed theory paper (30 marks) · practical task sheet · computers · a visible timer",
    "notes": "",
    "prep": [
      {
        "id": "prep-1",
        "text": "Read this lesson plan and rehearse the teacher scripts before the class."
      },
      {
        "id": "prep-2",
        "text": "Print the theory paper and the practical sheet, one per student."
      },
      {
        "id": "prep-3",
        "text": "Mark both papers before the next session; return with the readiness statement."
      },
      {
        "id": "prep-4",
        "text": "Prepare the readiness statement template (below)."
      },
      {
        "id": "prep-5",
        "text": "test it on three inputs, then finish the rest. A program that runs on three cases beats a program that is beautiful and runs on none.\""
      },
      {
        "id": "prep-6",
        "text": "Check the room, devices and safety rules are ready before students arrive."
      }
    ],
    "segments": [
      {
        "id": "a-1",
        "title": "Instructions (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [
          "30 minutes, 30 marks, no notes, no help."
        ],
        "scripts": [
          "Script: \"This is not a test of you. It is a test of the course. If half the class fails a question, I taught it badly — and I will look at that before I look at your mark.\""
        ],
        "order": 1
      },
      {
        "id": "a-2",
        "title": "The paper (30 min).",
        "minutes": 30,
        "session": "A",
        "body": [
          "Print the theory paper and the practical sheet, one per student.",
          "Do not teach this week. Assess it.",
          "Mark both papers before the next session; return with the readiness statement.",
          "Prepare the readiness statement template (below).",
          "Q TOPIC MARKS",
          "1 Convert 173 to binary and to hex 4 2 Convert 10110100 to denary 2 3 Explain why \"5\" + 5 is an error 3 4 Trace a 10-line program and state the output 5 5 Write pseudocode for finding the largest value in a list 6 6 Name three network topologies and one advantage of each 3 7 Name two threats and a mitigation for each 4 8 Explain why a byte can hold 256 values 3"
        ],
        "scripts": [],
        "order": 2
      },
      {
        "id": "a-3",
        "title": "Collect (5 min).",
        "minutes": 5,
        "session": "A",
        "body": [],
        "scripts": [],
        "order": 3
      },
      {
        "id": "b-1",
        "title": "Instructions (5 min).",
        "minutes": 5,
        "session": "B",
        "body": [],
        "scripts": [
          "Script: \"Forty-five minutes is not enough if you plan to type it twice. Write the function first, test it on three inputs, then finish the rest. A program that runs on three cases beats a program that is beautiful and runs on none.\""
        ],
        "order": 4
      },
      {
        "id": "b-2",
        "title": "The task (35 min).",
        "minutes": 35,
        "session": "B",
        "body": [
          "Specification. The greenhouse sensors report a sequence of readings, each a pair of booleans:",
          "(left, right) , where True means that sensor saw the line.",
          "Write a program that:",
          "1. takes a list of readings,",
          "2. counts how many times the robot was centred (both true),",
          "3. counts how many times it had to correct (exactly one true),",
          "4. counts how many times it was lost (both false),",
          "5. prints all three counts and a one-line verdict.",
          "A run is good if it was lost fewer than 3 times."
        ],
        "scripts": [],
        "order": 5
      },
      {
        "id": "b-3",
        "title": "Marking: function structure (4) · correct counting (6) · verdict (2) · runs without error (3). 15 marks.",
        "minutes": null,
        "session": "B",
        "body": [],
        "scripts": [],
        "order": 6
      },
      {
        "id": "x-1",
        "title": "Return and readiness",
        "minutes": null,
        "session": null,
        "body": [
          "Next session, return both papers with a readiness statement, one page per student:",
          "Trace and explain ___ / 5 Write pseudocode ___ / 6 Theory ___ / 19 Practical ___ / 15 Recommendation ☐ Ready for iGCSE ☐ One more term of practice ☐ Not yet Say this out loud, to the class: \"A 'not yet' is not a judgement of you. It means you would struggle in a two-year course right now, and I would rather tell you that here than have you find out in month six.\""
        ],
        "scripts": [],
        "order": 7
      }
    ],
    "support": [],
    "extension": [],
    "exitTicket": "",
    "source": "bridge-lessons.pdf"
  }
];
