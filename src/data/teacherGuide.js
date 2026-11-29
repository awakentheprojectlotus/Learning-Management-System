export const TEACHER_GUIDE = {
  source: 'padma-framework.pdf',
  rhythm: [
    { label: 'Warm-up (unplugged)', minutes: 5, note: 'Form the concept before students touch a device.' },
    { label: 'Guided instruction', minutes: 10, note: 'Teacher demonstrates; students read the plan aloud.' },
    { label: 'Independent practice', minutes: 20, note: 'Studio task with roles and a visible success test.' },
    { label: 'Debugging & discussion', minutes: 5, note: 'Name the fault, isolate it, and issue the exit ticket.' }
  ],
  rules: [
    'Do not open devices before minute 15. The unplugged segment is where the concept is formed.',
    'If you are running long, cut the guided demo — never the debugging segment.'
  ],
  roles: [
    { name: 'Pilot', duty: 'Holds the device and drags the blocks.' },
    { name: 'Navigator', duty: 'Reads the challenge card and checks the plan.' },
    { name: 'Recorder', duty: 'Writes the notebook page and the bug log.' },
    { name: 'Reporter', duty: 'Presents at the end and answers the teacher’s questions.' }
  ],
  safety: [
    'Robot stays on the mat or in the taped driving area — never on a desk edge.',
    'Power off before touching wheels or wires.',
    'Charge batteries attended; never charge overnight. Replace AA cells rather than recharging.',
    'Servos get hot and strip gears. Never hold a wheel while it drives.',
    'Cap speed at 40 for Term 1 remote control.'
  ],
  faults: [
    ['Spins in place', 'Left/right motor commands swapped', 'Swap the two pins'],
    ['Curves constantly', 'Servo mismatch', 'Trim calibration'],
    ['Follows for 2 s then stops', 'Battery sag', 'Fit fresh cells'],
    ['Ignores the line entirely', 'IR logic inverted', 'Read both sensors'],
    ['Loses the line on curves', 'Loop too slow', 'Run without screen refresh'],
    ['Wobbles violently', 'Speed too high for loop rate', 'Reduce speed, re-tune'],
    ['Stops at the gap', 'Expected — no coast logic yet', 'Teach coast logic (Term 3 W10)'],
    ['One wheel dead', 'Servo lead or stripped gear', 'Swap from spares'],
    ['Works on the desk, not the mat', 'Surface reflectivity', 'Use matte tape, no gloss']
  ]
};
