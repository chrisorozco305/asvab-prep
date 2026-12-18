const lessons={TD:[
["Know what counts","The ASVAB helps determine enlistment eligibility and job qualifications. Four sections feed the Armed Forces Qualification Test (AFQT) percentile. Start with the two math and two verbal sections, then check which other scores matter for your job with your recruiter.","Imagine you got 16 of 20 practice questions right. That’s 80% accuracy. An official AFQT of 80 would mean you scored as well as or better than 80% of the reference group.","A practice percentage can’t tell you your official percentile.","Which set of sections feeds the AFQT?",["Arithmetic, math knowledge, vocabulary and reading","Science, electronics, auto and shop","Vocabulary, science, reading and mechanics","All ten sections equally"],"Arithmetic Reasoning, Mathematics Knowledge, Word Knowledge and Paragraph Comprehension supply the four scores. Look for AFQT in the guide."],
["Meet the computer test","The proctored CAT-ASVAB adjusts difficulty as you answer. The next problem may feel tougher. Focus on solving it. Calculators stay out, and each answer locks when submitted.","Our full test uses 135 scored questions in ten sections. On test day, two to four sections also include unscored tryout questions with extra time. You won’t know which ones they are.","The book’s older paper exams combine Auto and Shop. The computer test separates them. This simulator uses fixed sets and skips tryouts.","A hard question shows up halfway through. What can you conclude?",["One question can’t tell me my score.","I failed the last question.","This one must be unscored.","I can come back to it later."],"The computer chooses questions using your responses so far. Treat each one as scored and check your choice before submitting."],
["Beat the clock without rushing","Read the last line first on a long word problem. Name the unit you need, estimate the answer, then eliminate choices that don’t fit. Check your time and remaining questions together.","A van covers 120 miles in 3 hours. Asked for miles per hour? You need miles divided by hours. Cross off 360 before you calculate 120 ÷ 3 = 40.","On the CAT, keep making reasoned attempts if time runs low. Rapid random guesses can hurt. Paper tests allow a second pass within the current section.","You have 6 minutes and 4 questions left. How much time per question would divide that evenly?",["90 seconds","60 seconds","45 seconds","2 minutes"],"Six minutes is 360 seconds. Divide by four to get 90. Use that as a checkpoint and let faster questions buy time for tougher ones."],
["Turn a miss into a win","After a practice session, choose one miss. Write why it happened, solve it again with the answer covered, then change one number or word. Tomorrow, try the new version from memory.","You chose $8 for a $40 jacket marked 20% off. Your math found the savings. If the question asks what you pay, finish with $40 − $8 = $32.","The same answer letter can look familiar even when you’ve forgotten the method. The night before testing, confirm your route, arrival time and ID requirements, then get some rest.","Which follow-up best checks that you learned the discount method?",["Find the final price on a different sale.","Memorize the answer letter.","Read the same answer three times.","Skip all percentage problems."],"Changing the numbers tests the method. For a $50 jacket at 20% off, the savings are $10 and the final price is $40."]
]}
const guideRefs={TD:['1–2 · 24–39, 360','1, 3 · 24–33, 40–42','3, 24 · 42–44, 361–363','3, 24–25 · 44–46, 362–367']}
const guideTopics={
 TD:'Scoring, pacing, elimination and your study plan',
 WK:'Synonyms, word parts and clues in a sentence',
 PC:'Main ideas, supporting details and inference',
 AR:'Everyday problems with percentages, rates and ratios',
 MK:'Number operations, algebra and geometry',
 GS:'Life, physical, Earth and space science',
 AI:'Vehicle systems, engines and maintenance concepts',
 SI:'Tools, materials and shop processes',
 MC:'Forces, motion and simple machines',
 EI:'Electrical quantities, circuits and components',
 AO:'Connecting points and fitting rotated pieces'
}

Object.assign(lessons, {
  AR: [
    [
      "Beat the sale sign",
      "Circle the original price. That’s the number the discount acts on. For mental math, find 10% by moving the decimal one place left. Halve that to get 5%.",
      "A $60 backpack is 15% off. Take $6 for the first 10%, then $3 for the next 5%. You save $9 and pay $51.",
      "Check whether the question asks for the savings or the price you pay.",
      "A $48 game is 25% off. What do you pay before tax?",
      ["$36", "$12", "$23", "$60"],
      "25% is one quarter. Divide $48 by 4 to get $12 off. Subtract that discount from $48 and you pay $36."
    ],
    [
      "Catch the unit switch",
      "Write the unit next to every number. If you see miles per hour, express the time in hours before multiplying speed by time.",
      "A cyclist rides at 12 miles per hour for 45 minutes. Since 45 ÷ 60 is ¾ of an hour, the ride covers 12 × ¾ = 9 miles.",
      "45 minutes is 0.75 hours. Writing 0.45 hours would give you only 27 minutes.",
      "A van averages 54 miles per hour for 40 minutes. How far does it go?",
      ["36 miles", "21.6 miles", "81 miles", "40 miles"],
      "40 minutes is 40/60 = ⅔ of an hour. Divide 54 by 3, then double 18 to get 36 miles."
    ],
    [
      "Split the prize",
      "Think of a ratio as equal piles. Add the two numbers to count the piles, divide the total by that count, then give each person their share.",
      "Two teammates split $80 in a 3 to 2 ratio. Five piles of $16 make $80. The first teammate gets three piles ($48) and the second gets two ($32).",
      "The second ratio number tells you how many piles the second person gets. Both numbers together give the total pile count.",
      "Two friends split $84 in a 4 to 3 ratio. How much does the first friend get?",
      ["$48", "$36", "$21", "$63"],
      "There are 7 piles worth $84 ÷ 7 = $12 each. Four piles give the first friend $48. The remaining $36 checks out."
    ],
    [
      "Map out a road trip",
      "Read the scale as a conversion. If one map inch represents 20 miles, multiply map inches by 20 to find miles. To go backward, divide miles by 20.",
      "A route measures 3½ inches. Three inches represent 60 miles, and half an inch adds 10 miles. The route covers 70 miles.",
      "Before you calculate, check which unit the answer choices use.",
      "A different map shows 24 miles per inch. How many inches represent 90 miles?",
      ["3¾ inches", "3½ inches", "4¼ inches", "2,160 inches"],
      "Three inches cover 72 miles. That leaves 18 miles, which is 18/24 or ¾ of another inch. The route measures 3¾ inches."
    ]
  ],
  MK: [
    [
      "Count the hidden factors",
      "Read an exponent as a count of repeated factors. When you multiply powers with the same base, keep the base and add the exponents.",
      "Try 3² × 3³. The first power gives two factors of 3 and the second gives three more. Five factors together give 3⁵ = 243.",
      "The operation matters. For addition, 3² + 3³ is simply 9 + 27 = 36.",
      "What is 2³ × 2⁴?",
      ["128", "24", "64", "4,096"],
      "Add 3 and 4 to get seven factors of 2. That gives 2⁷ = 128. Check by multiplying 8 × 16."
    ],
    [
      "Keep the equation balanced",
      "Treat the equals sign like the center of a seesaw. Whatever you do on one side, do on the other. Undo addition or subtraction first, then multiplication or division.",
      "Solve 4x − 7 = 13. Add 7 to both sides to get 4x = 20. Divide both sides by 4 to get x = 5.",
      "A negative coefficient travels with the variable until you divide it out.",
      "If 11 − 3x = 26, what is x?",
      ["−5", "5", "−15", "15"],
      "Subtract 11 from both sides to get −3x = 15. Divide by −3 to get −5. Plug it back in. 11 − 3(−5) = 11 + 15 = 26."
    ],
    [
      "Crack open the parentheses",
      "Draw a small arrow from the multiplier outside the parentheses to each term inside. Multiply along both arrows, then combine terms that have the same variable and power.",
      "Simplify 3(x + 4) − 2x. The arrows give 3x + 12. Subtract 2x to leave x + 12.",
      "Include the sign on the multiplier. A negative times a negative gives a positive.",
      "Which expression equals 5x − 2(x − 3)?",
      ["3x + 6", "3x − 6", "3x − 3", "7x + 6"],
      "Distribute −2 to get −2x + 6 inside the calculation. Now 5x − 2x + 6 becomes 3x + 6. Try x = 0 in the original to check the sign."
    ],
    [
      "Spot the hidden right triangle",
      "A diagonal across a rectangle splits it into two right triangles. For legs a and b and longest side c, use a² + b² = c².",
      "A rectangle measures 6 by 8 inches. Square the legs and add to get 36 + 64 = 100. Take the square root to get a 10-inch diagonal.",
      "If the longest side is already known, subtract the square of the known leg from the square of the longest side.",
      "A right triangle has a hypotenuse of 13 cm and one leg of 5 cm. How long is the other leg?",
      ["12 cm", "8 cm", "144 cm", "18 cm"],
      "The missing leg squared is 13² − 5² = 169 − 25 = 144. Take the square root to get 12 cm. Both legs are shorter than 13 cm."
    ]
  ]
})

Object.assign(lessons, {
  WK: [
    [
      "Catch the turn",
      "Cover the unfamiliar word. Words like “but,” “although” and “unlike” tell you to expect a contrast. Predict a replacement before reading the choices.",
      "“Unlike her chatty teammates, Jo was taciturn.” Flip “chatty” and you get “quiet.” Taciturn means saying very little.",
      "Quiet people can be friendly. Don’t add a personality trait the sentence never mentions.",
      "“The crowd was restless, but the goalie remained composed.” Which word best replaces “composed”?",
      ["Calm", "Anxious", "Talented", "Silent"],
      "“But” sets up the contrast with restless. A goalie can shout instructions and still be calm, so silent goes too far."
    ],
    [
      "Take a word apart",
      "When you get a word by itself, look for a familiar piece. The prefix “pre-” means before, “post-” means after and “re-” often means again.",
      "Think of a movie preview. You view part of the movie before the full showing. That same prefix makes a precaution a step you take ahead of a possible problem.",
      "Check the whole word. “Real” starts with the letters re, but it has no “again” meaning.",
      "“Reconsider” most nearly means what?",
      ["Think over again", "Reject immediately", "Predict a result", "Explain in detail"],
      "Consider means think about. Reconsider means give something another look. You might still make the same decision."
    ],
    [
      "Try the answer in the sentence",
      "A familiar word can do several jobs. Swap each choice into the sentence and keep the one that preserves the meaning.",
      "“The coach will address the team.” A street address tells you where to go. Here the coach will speak to the team, so you need a verb.",
      "Two choices can both be valid dictionary meanings. Let the surrounding words settle the tie.",
      "“The director decided to table the proposal until Friday.” What does “table” mean here?",
      ["Postpone", "Display", "Approve", "Arrange in rows"],
      "“Until Friday” tells you the proposal will wait. You can table data by arranging it in rows, but that meaning doesn’t fit the delay."
    ]
  ],
  PC: [
    [
      "Give the paragraph a headline",
      "After reading, ask what the author says about the subject. A good main idea accounts for most of the sentences.",
      "“The pool opens earlier this summer. Evening hours have also been extended.” Both details fit the headline “Pool adds more swim time.”",
      "A true detail can be too narrow. Check whether your answer covers the beginning and the end.",
      "“The library now lends drills and saws. It also offers free classes in basic home repair.” What is the main idea?",
      ["The library helps people tackle home repairs.", "The library lends saws.", "Home repairs are expensive.", "The library has stopped lending books."],
      "Tools and classes both help people do repairs. Lending saws covers just one detail. Prices and book lending are never discussed."
    ],
    [
      "Track the exception",
      "For a detail question, locate the sentence with the key fact. Read the next sentence too. Words like “except,” “only” and “unless” can change who qualifies.",
      "“Visitors enter free on Sundays. Special exhibits still require tickets.” Sunday removes the general fee. The exhibit rule still applies.",
      "Watch for a choice that repeats the general rule perfectly while ignoring a condition.",
      "“The shuttle leaves every 20 minutes on weekdays. After 6 p.m., it runs every 40 minutes.” On Tuesday at 7 p.m., how often does it run?",
      ["Every 40 minutes", "Every 20 minutes", "Every 60 minutes", "Only on request"],
      "Tuesday is a weekday, and 7 p.m. falls after the change. The second sentence gives the interval for that time."
    ],
    [
      "Make the smallest safe inference",
      "An inference connects clues. Ask which conclusion you can defend using only the passage. Try pointing to the words that support it.",
      "“Kai left with a dry umbrella and returned with it dripping.” The umbrella got wet. A thunderstorm is possible, but the sentence gives no evidence of thunder.",
      "Be suspicious of “always,” “never” and “everyone” when the passage describes one event.",
      "“Every seat on the bus was taken. When Lee stood to leave, a waiting passenger sat down immediately.” What can you infer?",
      ["Someone wanted a seat before Lee got up.", "The bus was late.", "Lee always rides this bus.", "Every passenger was tired."],
      "The waiting passenger took the seat right away. That supports wanting a seat. Nothing tells us the schedule, Lee’s habits or how everyone felt."
    ]
  ],
  GS: [
    [
      "Follow a breath of oxygen",
      "Trace the route from organ to organ. The lungs exchange gases with the blood. The heart pumps that blood, and red blood cells carry most of its oxygen.",
      "Picture a runner heading uphill. Oxygen moves from tiny air sacs in the lungs into nearby blood vessels. The heart sends oxygen-rich blood toward working muscles.",
      "Separate the pump, the carrier and the exchange site. They cooperate, but each has a different job.",
      "Where does oxygen from inhaled air normally enter the bloodstream?",
      ["Air sacs in the lungs", "Chambers of the heart", "Stomach lining", "Kidney filters"],
      "The thin walls of the air sacs, called alveoli, allow oxygen to move into blood in nearby capillaries."
    ],
    [
      "Follow the water",
      "Name a change of state by identifying where the substance starts and ends. Liquid to gas is vaporization. Gas to liquid is condensation. Solid to liquid is melting.",
      "Water beads on the outside of a cold can. Water vapor in the air cools and becomes liquid on the metal. That’s condensation.",
      "A puddle can evaporate on a cool day. Water doesn’t have to boil for molecules to escape from its surface.",
      "An ice cube shrinks into a pool of water. Hours later the pool has dried up. Which changes happened in order?",
      ["Melting, then evaporation", "Freezing, then melting", "Condensation, then freezing", "Evaporation, then condensation"],
      "Track the three states in order. Solid ice became liquid water, then liquid water escaped into the air as vapor."
    ],
    [
      "Turn a globe toward the light",
      "Earth rotates on its axis about once a day and revolves around the Sun about once a year. Picture a spinning skater tracing a big circle across the ice.",
      "Put a sticker on a globe beside a lamp. Spin the globe in place. Each time the sticker turns toward the lamp, it goes from night into day.",
      "Watch the time scale. A complete trip around the Sun takes roughly 365 days.",
      "Which movement causes the daily cycle of daylight and darkness?",
      ["Earth spinning on its axis", "Earth orbiting the Sun", "The Moon orbiting Earth", "The Sun spinning on its axis"],
      "Your location turns into sunlight and then away from it as Earth spins. That daily spin is rotation."
    ]
  ]
})

Object.assign(lessons, {
  EI: [
    ["Read a circuit like a map",
     "Trace a path from one battery terminal through a load and back to the other terminal. A gap anywhere along that path stops current through it.",
     "Two lamps share one loop. Unscrew either lamp and both go dark. Give each lamp its own branch across the battery and one can stay lit.",
     "A crossing on a circuit drawing can fool you. Look for a junction dot to confirm a connection.",
     "Three lamps are wired in parallel across a battery. One filament breaks. How many lamps stay lit?",
     ["Two", "One", "Three", "Zero"],
     "Only one branch has a gap. The other two still have complete paths through the battery."],
    ["Find the missing electrical quantity",
     "Ohm’s law links voltage, current and resistance. Write V = I × R, then circle the quantity you need. Volts measure potential difference, amps measure current and ohms measure resistance.",
     "A 12 V supply pushes current through a 6 Ω resistor. Divide 12 by 6 to get 2 A. Double that resistance and the current halves.",
     "Check the unit in the question before choosing a number.",
     "A 9 V battery drives 3 A through a resistor. What is its resistance?",
     ["3 Ω", "27 Ω", "6 Ω", "⅓ Ω"],
     "Divide voltage by current. R = 9 ÷ 3 = 3 Ω. Check it by multiplying 3 A by 3 Ω to recover 9 V."],
    ["Follow the energy bill",
     "Power tells you how fast a device uses energy. For a steady DC circuit, multiply volts by amps to get watts.",
     "A camping light draws 2 A from a 12 V battery. That’s 24 W. Run it for 3 hours and it uses 72 watt-hours.",
     "Hours only enter the calculation when you need total energy.",
     "A 5 V fan draws 4 A for 2 hours. What power does it draw while running?",
     ["20 W", "40 W", "10 W", "9 W"],
     "5 V × 4 A = 20 W. The two hours tell you the fan uses 40 watt-hours of energy."],
  ],
  AI: [
    ["Picture the piston’s four moves",
     "In a typical four-stroke gasoline engine, think breathe in, squeeze, push, breathe out. The names are intake, compression, power and exhaust.",
     "During compression the piston rises with both valves closed. Near the top, the spark plug ignites the mixture. Expanding gases then drive the piston down on the power stroke.",
     "The piston rises twice per cycle. Check which valves are open.",
     "The piston rises and pushes burned gases through an open valve. Which stroke is this?",
     ["Exhaust", "Intake", "Compression", "Power"],
     "The open exhaust valve gives burned gases a way out. Compression also moves upward, but the valves stay closed."],
    ["Who wakes the engine up?",
     "Separate three jobs. The battery stores chemical energy, the starter turns the engine to get it going, and the alternator supplies electrical power while the engine runs.",
     "Picture a parked car with its engine off and headlights on. The battery powers the lights. Once the engine runs, the alternator can power the lights and recharge the battery.",
     "The starter’s job ends after the engine starts running on its own.",
     "Which part converts engine rotation into electrical power in a conventional car?",
     ["Alternator", "Starter motor", "Battery", "Spark plug"],
     "An engine-driven alternator generates electricity. A starter motor converts electricity into rotation."],
    ["Follow heat out of the engine",
     "Coolant absorbs heat as it travels through the engine. The water pump moves it, the thermostat regulates flow to the radiator, and the radiator transfers heat to passing air.",
     "Imagine the engine warming up on a cold morning. The thermostat initially restricts radiator flow. As coolant gets hot, the thermostat opens farther.",
     "Match the verb to the part. Moving fluid and releasing heat are separate jobs.",
     "Which component uses tubes and fins to transfer heat from coolant to air?",
     ["Radiator", "Water pump", "Thermostat", "Oil filter"],
     "Radiator fins increase the area exposed to air so heat can leave the coolant."],
  ],
  SI: [
    ["Read the tiny ticks",
     "Count equal spaces between inch marks to learn the value of one step. On a ruler with 16 spaces per inch, each step adds 1/16 inch.",
     "Start at 2 inches and move 6 steps. That gives 2 6/16 inches. Divide the top and bottom of the fraction by 2 to get 2 3/8 inches.",
     "Count the gaps you cross. The starting line counts as zero.",
     "What is 12 sixteenth-inch steps past 3 inches?",
     ["3 3/4 inches", "3 1/2 inches", "3 1/4 inches", "4 1/4 inches"],
     "12/16 reduces to 3/4. Add that distance to the 3-inch starting point."],
    ["Choose a tool by the surface",
     "Picture where the tool touches the work. A square checks a right angle, a level checks horizontal alignment, and calipers measure distances between surfaces.",
     "You want to know whether a shelf slopes. A bubble level gives that answer. To compare the shelf’s thickness at two corners, use the outside jaws of calipers.",
     "A corner can be square even when the whole shelf tilts.",
     "Which tool can measure the inside diameter of a round tube directly?",
     ["Vernier calipers with inside jaws", "Spirit level", "Try square", "Plumb bob"],
     "The inside jaws contact opposite inner walls. The scale shows the distance between them."],
    ["Read the grain",
     "Picture wood grain as a bundle of long straws. A ripsaw cuts along those straws. A crosscut saw cuts across them.",
     "A carpenter wants two shorter pieces from a board whose grain runs lengthwise. The cut crosses the grain, so a crosscut saw fits the job.",
     "Look for the direction of the fibers before you pick a saw.",
     "Which hand saw is designed to split a wide board into two narrower boards along the grain?",
     ["Ripsaw", "Crosscut saw", "Hacksaw", "Coping saw"],
     "The cut follows the grain. A hacksaw typically cuts metal, and a coping saw handles curves."],
  ],
  MC: [
    ["Win the seesaw",
     "A force turns a lever around its pivot. For a perpendicular push, multiply force by distance from the pivot. A balanced lever has equal turning effects on opposite sides.",
     "A 60-pound rider sits 4 feet from the pivot. That makes 240 pound-feet. A 120-pound rider balances them just 2 feet away.",
     "Measure from the pivot to the force. The full board length can mislead you.",
     "A 30-pound weight sits 6 feet left of the pivot. What weight balances it 3 feet to the right?",
     ["60 pounds", "15 pounds", "90 pounds", "180 pounds"],
     "30 × 6 = 180 pound-feet. Divide by the 3-foot arm to get 60 pounds."],
    ["Make gears tell you the answer",
     "Each pair of meshing external gears turns in opposite directions. For speed, imagine counting teeth as they pass the contact point.",
     "A 12-tooth gear spins twice to move 24 teeth past its neighbor. If that neighbor has 24 teeth, it turns exactly once in the opposite direction.",
     "The smaller gear makes more turns because it runs out of teeth sooner.",
     "A 10-tooth gear turns clockwise at 90 rpm. It directly drives a 30-tooth external gear. How does that gear turn?",
     ["30 rpm counterclockwise", "30 rpm clockwise", "270 rpm clockwise", "270 rpm counterclockwise"],
     "The driven gear has triple the teeth, so it turns at one-third the speed. One mesh reverses direction."],
    ["Count ropes that actually lift",
     "In an ideal pulley system with one continuous rope, count the rope sections pulling upward on the moving load. Equal tension in each section shares the weight.",
     "Picture a moving pulley cradled by two vertical strands. A 100-pound load puts 50 pounds of tension in each strand. Raising it 1 foot takes 2 feet of rope.",
     "A fixed pulley can change the direction of a pull without adding support.",
     "Four vertical strands support a 200-pound load equally. Ignore friction and pulley weight. What pull is needed?",
     ["50 pounds", "100 pounds", "200 pounds", "800 pounds"],
     "Four strands share 200 pounds. Each carries 50 pounds, matching the pull on the free end."],
  ],
  AO: [
    ["Give the shape a clock face",
     "Imagine a clock centered on the piece. Pick two landmarks, such as a notch and a dot. Turn both by the same number of clock positions.",
     "A notch at 12 and a dot at 3 move to 3 and 6 after a quarter-turn clockwise. The dot stays one quarter-turn ahead of the notch.",
     "A mirror image can put the notch in the right place while reversing the dot.",
     "A notch starts at 9 and a dot at 12. Rotate a quarter-turn clockwise. Where do they land?",
     ["Notch 12, dot 3", "Notch 12, dot 9", "Notch 6, dot 9", "Notch 3, dot 6"],
     "Move each landmark three hours clockwise. Nine becomes twelve and twelve becomes three."],
    ["Hunt for the seam",
     "For a puzzle with loose pieces, find an unusual edge and imagine its matching partner. Once the pieces touch, the shared edge becomes an inside seam.",
     "Slice a square from corner to corner. You get two triangles. Rebuild the square and both long slanted edges disappear inside it.",
     "A tempting outline can hide a seam that would require stretching a piece.",
     "Two identical right triangles each have two 3-inch legs. Join their longest edges to form a square. How long is each outside edge?",
     ["3 inches", "6 inches", "1½ inches", "9 inches"],
     "Each triangle contributes two short legs to the outer boundary. All four sides are 3 inches long."],
    ["Track the exact connection",
     "When a line must join two marked points, follow one point at a time. Lock onto its location relative to a distinctive corner, then check the other end.",
     "Picture a triangle with a dot halfway down its longest side. Rotate it until that side faces up. The dot remains at the midpoint of the longest edge.",
     "A line reaching the right piece can still land on the wrong corner.",
     "One dot is at the sharp tip of an arrow. Another is at the center of a disk. After rotating both pieces, which endpoints must connect?",
     ["Tip to center", "Tail to center", "Tip to rim", "Tail to rim"],
     "Rotation changes where the arrow points. Its tip stays the tip, and the disk’s center stays fixed relative to its rim."],
  ],
})

const pathKeys=['TD','WK','PC','AR','MK','GS','AI','SI','MC','EI','AO']
const pathIds=pathKeys.flatMap(k=>lessons[k].map((_,i)=>k+i))
const chapterName=k=>k==='TD'?'Test day essentials':sections[k][0]
const lessonAt=id=>lessons[key(id)][+id.slice(2)]
const learned=data.guide??={}
const nextIn=k=>pathIds.find(id=>(!k||key(id)===k)&&!learned[id])
const reviewIds=()=>pathIds.filter(id=>learned[id]===false)
const guideCount=k=>pathIds.filter(id=>(!k||key(id)===k)&&learned[id]).length
const guideLink=(text,id,cls='link')=>btn(text,`openLesson('${id}')`,cls)
function guideHome(){
 const completed=guideCount(),total=pathIds.length,miss=reviewIds()
 const next=nextIn(),current=next||pathIds[0]
 const attempts=data.history.slice(0,5).flatMap(r=>r.rows)
 const bySkill=keys.map(k=>[k,attempts.filter(r=>key(r.id)===k)]).filter(([,a])=>a.length>=3)
 const ratio=a=>a.filter(r=>r.a===1).length/a.length
 const [weak,rows]=bySkill.sort((a,b)=>ratio(a[1])-ratio(b[1]))[0]||[]
 main.innerHTML=`<div class="guide">
 <section class="guideCover"><div><div class="eyebrow">ASVAB · Study guide</div>
 <h1>${next?'Learn it. <em>Try it.</em>':'Every check <em>passed!</em>'}</h1>
 <div>${completed} of ${total} checks passed</div><progress aria-label="Checks passed" value="${completed}" max="${total}"></progress>
 ${primary(next?(completed?'Continue learning':'Start here'):'Review lessons',`openLesson('${current}')`)}
 <small>${lessonAt(current)[0]}</small></div>
 <svg viewBox="0 0 220 180" aria-hidden="true" class="guideArt"><g transform="rotate(-9 110 85)" stroke="currentColor" stroke-width="3" stroke-linejoin="round" fill="var(--paper)"><rect x="42" y="24" width="129" height="146" rx="7" fill="var(--mark)"/><rect x="34" y="16" width="129" height="146" rx="7"/><path d="M52 9v15m28-15v15m29-15v15m30-15v15" stroke-linecap="round" stroke-width="6"/><path d="M54 49h87M54 75h87M54 101h87M54 127h87" opacity=".3"/><path d="m61 43 5 6 12-14m-17 34 5 6 12-14m-17 34 5 6 12-14" fill="none"/><path d="M95 46h39M95 72h34M95 98h22"/></g><g transform="rotate(32 160 94)" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><rect x="146" y="22" width="25" height="104" rx="5" fill="var(--mark)"/><path d="M146 126l12 27 13-27Z" fill="var(--paper)"/><path d="M146 39h25m-25 8h25m-13 0v78m-4 18h9" fill="none"/></g></svg></section>
 ${miss.length?guideLink(`Review missed checks (${miss.length})`,miss[0],'link recap'):''}
 ${weak&&ratio(rows)<1?`<p class="hint">You got ${rows.filter(r=>r.a===1).length} of ${rows.length} right in ${chapterName(weak)} across your last ${Math.min(5,data.history.length)} sessions. ${guideLink('Work on this subject',nextIn(weak)||weak+0)}</p>`:''}
 <details class="guideInfo"><summary>What’s on the computer test?</summary><p>Each section has its own timer. These are scored counts and minutes for the proctored CAT-ASVAB. Extra time applies when unscored tryouts appear. This app uses the base times.</p>
 <table><thead><tr><th>Section</th><th>Scored</th><th>Minutes</th><th>With tryouts</th></tr></thead><tbody>${keys.map((k,i)=>`<tr><td>${sections[k][0]}</td><td>${sections[k][1]}</td><td>${sections[k][2]}</td><td>${tryoutMinutes[i]}</td></tr>`).join('')}</tbody></table>${guideSources}</details>
 ${[['Before you start',['TD']],['The four AFQT subjects',pathKeys.slice(1,5)],['Science & technical skills',pathKeys.slice(5)]].map(([label,list])=>`<h2>${label}</h2>${list.map(k=>`<details class="chapter"><summary><span>${chapterName(k)}<small>${guideTopics[k]}</small></span><b>${guideCount(k)}/${lessons[k].length}</b></summary>${lessons[k].map(([title],i)=>guideLink(`<span>${learned[k+i]?'✓':learned[k+i]===false?'↻':i+1}</span>${title}`,k+i,'lessonRow')).join('')}</details>`).join('')}`).join('')}
 <small class="guideInfo">Original lessons and checks follow topics from ASVAB For Dummies, 2nd edition, by Rod Powers with Jennifer Lawler. Page references use the PDF viewer count. The official links cover current test rules. Practice sets use the app’s original question bank.</small></div>`
}
const guideSources=`<small>Official ASVAB resources · <a href="${official}applicants/cat-asvab/" target="_blank" rel="noopener">Timing</a> · <a href="${official}applicants/scores/" target="_blank" rel="noopener">Scores</a> · <a href="${official}applicants/what-to-expect/" target="_blank" rel="noopener">Test day</a> · <a href="${official}wp-content/uploads/2024/02/ASVAB-Fact_Sheet.pdf" target="_blank" rel="noopener">Test strategies</a></small>`

const tryoutMinutes=[25,113,18,75,65,21,18,17,42,38]
Object.assign(guideRefs,{WK:['51, 56','52–53','51–52'],PC:['62–63','62','64–67'],AR:['92–93','93','93','93–94'],MK:['102–103','100–102','101–102','106'],GS:['133–134','138','139'],EI:['181–183','176','177'],AI:['145–146','147','147'],SI:['154','154','152'],MC:['164–165','167–168','166–167'],AO:['187–188','189–190','187–188']})
const chapterNumbers={WK:4,PC:5,AR:7,MK:8,GS:10,AI:11,SI:11,MC:12,EI:13,AO:14}
function bookRef(k,i){
 return k==='TD'?'Ch. '+guideRefs.TD[i].replace(' · ',' · PDF pp. '):`Ch. ${chapterNumbers[k]} · PDF p${guideRefs[k][i].length>3?'p':''}. ${guideRefs[k][i]}`
}
function lab(id){
 if(id==='AO0')return `<div class="lab"><svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="Rotate the notch and dot together"><g fill="currentColor" text-anchor="middle"><text x="70" y="15">12</text><text x="130" y="76">3</text><text x="70" y="138">6</text><text x="10" y="76">9</text></g><g id="turn"><path d="M60 26A45 45 0 1 0 80 26L70 42Z" fill="var(--paper)" stroke="currentColor" stroke-width="3"/><circle cx="103" cy="70" r="6" fill="currentColor"/></g></svg>${btn('Turn 90° ↻',"rotatePiece()",'link')}<output id="angle" aria-live="polite">0°</output></div>`
 if(id==='MK3')return `<svg viewBox="0 0 210 130" width="210" style="display:block;margin:auto" role="img" aria-label="Six by eight rectangle with a ten inch diagonal"><path d="M50 10h120v90H50zM50 100 170 10M50 86h14v14" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><text x="30" y="60">6</text><text x="105" y="121">8</text><text x="83" y="51">10</text></g></svg>`
 if(id==='EI1')return `<div class="lab">12 V <input aria-label="Resistance in ohms" type="range" min="1" max="12" value="6" oninput="this.nextElementSibling.value=this.value+' Ω → '+Number((12/this.value).toFixed(2))+' A'"><output>6 Ω → 2 A</output></div>`
 return ''
}
let turns=0
function rotatePiece(){
 turns=(turns+90)%360
 document.querySelector('#turn').setAttribute('transform',`rotate(${turns} 70 70)`)
 document.querySelector('#angle').value=turns+'°'
}
function openLesson(id){
 turns=0
 const k=key(id),i=+id.slice(2),[title,idea,example,trap,prompt,options]=lessonAt(id)
 const order=shuffle([0,1,2,3])
 main.innerHTML=`<article class="guide lesson">
 <div class="row">${btn('← Study guide',"go('Guide')",'link')}<span>${i+1} of ${lessons[k].length}</span></div>
 <div class="eyebrow">${chapterName(k)}${core.includes(k)?' · AFQT':''}</div><h1 tabindex="-1">${title}</h1>
 <p>${idea}</p><div class="workedExample"><b>See it in action</b><div>${example}</div>${lab(id)}</div>
 <p><strong>Watch for this</strong> · ${trap}</p>
 <small>ASVAB For Dummies · ${bookRef(k,i)}</small>${k==='TD'?guideSources:''}
 <hr><h2>Your turn</h2><p>${prompt}</p>
 <div class="choices">${order.map((a,j)=>btn(`<b>${'ABCD'[j]}</b>${options[a]}`,`gradeLesson('${id}',this)`, '',`data-answer="${a}"`)).join('')}</div>
 <div id="feedback" role="status"></div>
 <div class="row actions">${i?guideLink('← Previous',k+(i-1)):''}${i+1<lessons[k].length?guideLink('Next lesson →',k+(i+1)):btn('All lessons',"go('Guide')",'link')}</div>
 ${k==='TD'?'':`<div class="guideInfo">${btn(`Practice 5 · ${chapterName(k)}`,`setup('Custom practice',draw('${k}',5))`,'link')}<small>Original bank · Mixed topics in this subject</small></div>`}
 </article>`
 main.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function gradeLesson(id,choice){
 const ok=choice.dataset.answer==='0'
 learned[id]=ok;persist()
 for(const b of main.querySelectorAll('.choices button')){
  b.disabled=true
  if(b.dataset.answer==='0')b.className='correct'
  else if(b===choice)b.className='incorrect'
 }
 const next=nextIn(key(id))||nextIn()
 const box=main.querySelector('#feedback')
 box.innerHTML=`<div class="workedExample"><b>${ok?'You got it!':'Added to your review list'}</b>${lessonAt(id)[6]}<small>${guideCount()} of ${pathIds.length} checks passed</small></div>`+
 (ok?(next?primary('Continue',`openLesson('${next}')`):primary('Finish guide',"go('Guide')")):primary('Try again',`openLesson('${id}')`))
 box.scrollIntoView({block:'nearest'})
}
