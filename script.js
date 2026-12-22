/* =====================================================================
   Get AIIMS — Interactive Engine (script.js)
   Built & Engineered by Preetham HB
   Features:
     - 20 Question Paper Presets (2010–2026 + 3 Grand Mocks) + Custom JSON Import
     - 60 Verified Core NEET MCQs (Physics, Chemistry, Botany, Zoology)
     - Practice Mode & 180-min Exam Booklet Engine with Palette & Scorecard
     - Side-by-Side HiDPI Animated Whiteboard Tutor + Diagrams + Freehand Pen
     - Trained Iron Man Mentor (Kanglish / Stark / Strict) + Roast Sunglasses
     - Web Speech API Voice Studio + Mic Commands + Web Audio HUD SFX
     - 5-Year Calibrated NEET Rank Predictor + 21 AIIMS (2025 vs 2026 MCC)
     - Pure-JS Offline Binary PDF 1.4 Generator (17 Cutoffs + Master + Paper + AIIMS)
   ===================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "get_aiims_state_v1";
  const CREATOR_NAME = "Preetham HB";
  const PORTFOLIO_URL = "https://know-me-as-preethamhb.netlify.app";

  /* -------------------------------------------------------------------
     1. Verified Historical Archive Data (2010–2026)
     ------------------------------------------------------------------- */
  const CUTOFF_ARCHIVE = [
    {
      year: 2026, era: "modern", exam: "NEET UG 2026 (Re-Exam)", authority: "NTA",
      dateNote: "Orig: 3 May 2026 | Re-exam: 21 Jun 2026 | Result: 16 Jul 2026",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "715 - 213 (50th %ile)", resCutoff: "212 - 177 (40th %ile)",
      pwdUr: "212 - 194 (45th %ile)", pwdRes: "193 - 177 / ST 191 - 177",
      appeared: "19,99,895 (Re-exam)", qualified: "11,21,185",
      topper: "715 / 720 (Joint)", aiimsDelhi: "AIR 51 (R1 Open)",
      highlight: "Reg: 22,79,743 | >700: 19 | >=650: 1,492 | >=600: 10,160 | >=500: 90,780"
    },
    {
      year: 2025, era: "modern", exam: "NEET UG 2025", authority: "NTA",
      dateNote: "Result declared 14 Jun 2025",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "686 - 144 (50th %ile)", resCutoff: "143 - 113 (40th %ile)",
      pwdUr: "143 - 127 (45th %ile)", pwdRes: "126 - 113 (40th %ile)",
      appeared: "22,09,318 (ref.)", qualified: "12,36,531 (ref.)",
      topper: "686 / 720", aiimsDelhi: "AIR 48 (R1 Open)",
      highlight: "Tougher paper shifted scores down; 600 marks ~ AIR 1,386."
    },
    {
      year: 2024, era: "modern", exam: "NEET UG 2024", authority: "NTA",
      dateNote: "Revised scorecards 2024 cycle",
      format: "200 Q (180 to attempt) • 720 Marks",
      urCutoff: "720 - 162 rev. (164 init.)", resCutoff: "161 - 127 rev. (129 init.)",
      pwdUr: "161 - 144 (45th %ile)", pwdRes: "143 - 127 (40th %ile)",
      appeared: "23,33,297", qualified: "13,15,853",
      topper: "720 / 720 (Multiple)", aiimsDelhi: "AIR 47 (Open)",
      highlight: "Peak score inflation year: 650 marks ~ AIR 29,000; 24.06L registered."
    },
    {
      year: 2023, era: "modern", exam: "NEET UG 2023", authority: "NTA",
      dateNote: "Conducted 7 May 2023",
      format: "200 Q (180 to attempt) • 720 Marks",
      urCutoff: "720 - 137 (50th %ile)", resCutoff: "136 - 107 (40th %ile)",
      pwdUr: "136 - 121 (45th %ile)", pwdRes: "120 - 107 (40th %ile)",
      appeared: "20,38,596", qualified: "11,45,976",
      topper: "720 / 720", aiimsDelhi: "AIR 57 (Open)",
      highlight: "Balanced baseline: 600 marks ~ AIR 20,000–23,000; 56.2% qualified."
    },
    {
      year: 2022, era: "modern", exam: "NEET UG 2022", authority: "NTA",
      dateNote: "Conducted 17 Jul 2022",
      format: "200 Q (180 to attempt) • 720 Marks",
      urCutoff: "715 - 117 (50th %ile)", resCutoff: "116 - 93 (40th %ile)",
      pwdUr: "116 - 105 (45th %ile)", pwdRes: "104 - 93 (40th %ile)",
      appeared: "17,64,571", qualified: "9,93,069",
      topper: "715 / 720", aiimsDelhi: "AIR 61 (Open)",
      highlight: "Lowest UR qualifying floor (117) of 2020–2026 due to lengthy Biology."
    },
    {
      year: 2021, era: "modern", exam: "NEET UG 2021", authority: "NTA",
      dateNote: "Conducted 12 Sep 2021",
      format: "200 Q (180 to attempt) • 720 Marks",
      urCutoff: "720 - 138 (50th %ile)", resCutoff: "137 - 108 (40th %ile)",
      pwdUr: "137 - 122 (45th %ile)", pwdRes: "121 - 108 (40th %ile)",
      appeared: "15,44,275", qualified: "8,70,074",
      topper: "720 / 720", aiimsDelhi: "AIR 53 (Open)",
      highlight: "First year introducing Section A / Section B (200 questions format)."
    },
    {
      year: 2020, era: "modern", exam: "NEET UG 2020", authority: "NTA",
      dateNote: "Conducted 13 Sep 2020",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "720 - 147 (50th %ile)", resCutoff: "146 - 113 (40th %ile)",
      pwdUr: "146 - 129 (45th %ile)", pwdRes: "128 - 113 (40th %ile)",
      appeared: "13,66,945", qualified: "7,71,500",
      topper: "720 / 720", aiimsDelhi: "Merged into NEET (2020)",
      highlight: "First year AIIMS & JIPMER admissions merged into single NEET UG."
    },
    {
      year: 2019, era: "early", exam: "NEET UG 2019", authority: "NTA",
      dateNote: "First NTA-conducted NEET cycle",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "701 - 134 (50th %ile)", resCutoff: "133 - 107 (40th %ile)",
      pwdUr: "133 - 120 (45th %ile)", pwdRes: "119 - 107 (40th %ile)",
      appeared: "14,10,755", qualified: "7,97,042",
      topper: "701 / 720", aiimsDelhi: "Separate AIIMS Exam (last yr)",
      highlight: "Transition from CBSE to NTA; strong NCERT Biology alignment."
    },
    {
      year: 2018, era: "early", exam: "NEET UG 2018", authority: "CBSE",
      dateNote: "Conducted 6 May 2018",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "691 - 119 (50th %ile)", resCutoff: "118 - 96 (40th %ile)",
      pwdUr: "118 - 107 (45th %ile)", pwdRes: "106 - 96 (40th %ile)",
      appeared: "12,69,922", qualified: "7,14,562",
      topper: "691 / 720", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "Last CBSE-run NEET UG before NTA took over in 2019."
    },
    {
      year: 2017, era: "early", exam: "NEET UG 2017", authority: "CBSE",
      dateNote: "Conducted 7 May 2017",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "697 - 131 (50th %ile)", resCutoff: "130 - 107 (40th %ile)",
      pwdUr: "130 - 118 (40/45th note)", pwdRes: "130 - 107",
      appeared: "~10.9L (archive)", qualified: "6,11,539 (archive)",
      topper: "697 / 720", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "15% AIQ MBBS closing UR ~ AIR 5,579 (R1); Physics moderately conceptual."
    },
    {
      year: 2016, era: "early", exam: "NEET 2016 (Phase 1 & 2)", authority: "CBSE",
      dateNote: "Two-phase SC-mandated reinstatement",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "685 - 145 (50th %ile)", resCutoff: "118 floor (40th %ile)",
      pwdUr: "474 - 131 (45th %ile)", pwdRes: "118 floor (40th %ile)",
      appeared: "7,31,223", qualified: "4,09,477",
      topper: "685 / 720 (Het Shah)", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "15% AIQ MBBS UR cutoff 685–468; closing rank UR ~5,849."
    },
    {
      year: 2015, era: "aipmt", exam: "AIPMT / Re-AIPMT 2015", authority: "CBSE",
      dateNote: "Orig: 3 May 2015 | Re-test result: 17 Aug 2015",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "695 - 453 (15% AIQ list)", resCutoff: "OBC 453-450 (AIQ)",
      pwdUr: "AIQ merit criteria", pwdRes: "Category norms",
      appeared: "Pre-NEET AIQ Era", qualified: "14,052 UR AIQ shortlist",
      topper: "695 / 720 (AIQ max)", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "15% AIQ MBBS closing UR rank 5,025; pre-percentile marks cutoff format."
    },
    {
      year: 2014, era: "aipmt", exam: "AIPMT 2014", authority: "CBSE",
      dateNote: "Re-introduced after NEET-2013 verdict",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "682 - 438 (15% AIQ list)", resCutoff: "OBC 438-434 (AIQ)",
      pwdUr: "435 - 288 (AIQ PH)", pwdRes: "Category norms",
      appeared: "Pre-NEET AIQ Era", qualified: "13,605 UR AIQ shortlist",
      topper: "682 / 720 (AIQ max)", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "High focus on NCERT Biology + direct numerical Physics."
    },
    {
      year: 2013, era: "aipmt", exam: "NEET UG 2013 (1st Attempt)", authority: "CBSE",
      dateNote: "Historical single-window edition",
      format: "180 Q • 720 Marks (+4 / -1)",
      urCutoff: "50th %ile rule (legacy)", resCutoff: "40th %ile rule (legacy)",
      pwdUr: "45th %ile rule", pwdRes: "40th %ile rule",
      appeared: "Archive Note", qualified: "Refer official CBSE PDF",
      topper: "Archive Note", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "First pan-India NEET attempt before AIPMT returned for 2014–2015."
    },
    {
      year: 2012, era: "aipmt", exam: "AIPMT 2012 (Pre + Mains)", authority: "CBSE",
      dateNote: "Two-stage Prelims & Mains pattern",
      format: "Pre: 200 Q | Mains: 120 Q",
      urCutoff: "Stage-wise merit (50% rule)", resCutoff: "40% category rule",
      pwdUr: "45% PH rule", pwdRes: "40% PH rule",
      appeared: "Archive Note", qualified: "15% AIQ + State exams",
      topper: "Legacy pattern", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "Last two-stage AIPMT before unified objective format."
    },
    {
      year: 2011, era: "aipmt", exam: "AIPMT 2011 (Pre + Mains)", authority: "CBSE",
      dateNote: "Prelims: 3 Apr 2011",
      format: "Pre: 200 Q | Mains: 120 Q",
      urCutoff: "Top AIR ~3,200 AIQ MBBS", resCutoff: "15% AIQ Reservation",
      pwdUr: "Refer CBSE bulletin", pwdRes: "Refer CBSE bulletin",
      appeared: "Archive Note", qualified: "~1,900 MBBS / 250 BDS AIQ",
      topper: "Legacy pattern", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "SC/ST/OBC reservation in 15% AIQ active since 2010 cycle."
    },
    {
      year: 2010, era: "aipmt", exam: "AIPMT 2010 (Pre + Mains)", authority: "CBSE",
      dateNote: "Pre: 3 Apr 2010 | Final: 16 May 2010",
      format: "Two-stage (3 hrs each)",
      urCutoff: "50% min. qualifying rule", resCutoff: "40% min. qualifying rule",
      pwdUr: "45% PH rule", pwdRes: "40% PH rule",
      appeared: "Archive Note", qualified: "15% AIQ MBBS/BDS",
      topper: "Legacy pattern", aiimsDelhi: "Separate AIIMS Exam",
      highlight: "Baseline year for this Get AIIMS 2010–2026 historical deck."
    }
  ];

  /* Verified All 21 AIIMS MCC Open Closing Ranks (2025 R1 vs 2026 R1 vs 2026 R3) */
  const AIIMS_DATA = [
    { name: "AIIMS New Delhi", r25: 48, r26: 51, r26r3: null, band: "t1" },
    { name: "AIIMS Jodhpur", r25: 392, r26: 343, r26r3: 281, band: "t1" },
    { name: "AIIMS Rishikesh", r25: 685, r26: 537, r26r3: null, band: "t1" },
    { name: "AIIMS Bhopal", r25: 531, r26: 567, r26r3: 573, band: "t1" },
    { name: "AIIMS Bhubaneswar", r25: 706, r26: 664, r26r3: 726, band: "t1" },
    { name: "AIIMS Nagpur", r25: 862, r26: 792, r26r3: 715, band: "t1" },
    { name: "AIIMS Raipur", r25: 1235, r26: 1008, r26r3: 1005, band: "t2" },
    { name: "AIIMS Mangalagiri", r25: 1357, r26: 1314, r26r3: 1369, band: "t2" },
    { name: "AIIMS Patna", r25: 1537, r26: 1593, r26r3: 1665, band: "t2" },
    { name: "AIIMS Bathinda", r25: 1733, r26: 1630, r26r3: 1789, band: "t2" },
    { name: "AIIMS Bibinagar (Hyderabad)", r25: 1782, r26: 1705, r26r3: 1900, band: "t2" },
    { name: "AIIMS Rajkot", r25: 1997, r26: 2039, r26r3: 2923, band: "t3" },
    { name: "AIIMS Gorakhpur", r25: 2091, r26: 2114, r26r3: 2214, band: "t3" },
    { name: "AIIMS Kalyani", r25: 2276, r26: 2188, r26r3: 2547, band: "t3" },
    { name: "AIIMS Bilaspur", r25: 2183, r26: 2260, r26r3: 2575, band: "t3" },
    { name: "AIIMS Raebareli", r25: 2600, r26: 2634, r26r3: 3366, band: "t3" },
    { name: "AIIMS Guwahati", r25: 3177, r26: 2997, r26r3: 3721, band: "t3" },
    { name: "AIIMS Deoghar", r25: 3164, r26: 3090, r26r3: 3655, band: "t4" },
    { name: "AIIMS Jammu", r25: 3389, r26: 3327, r26r3: 3701, band: "t4" },
    { name: "AIIMS Madurai", r25: 3597, r26: 3421, r26r3: 4845, band: "t4" },
    { name: "AIIMS Rewari", r25: null, r26: 3810, r26r3: 4244, band: "t4" }
  ];

  /* -------------------------------------------------------------------
     2. 60 Verified Core NEET MCQs (15 Physics, 15 Chem, 15 Botany, 15 Zoo)
     ------------------------------------------------------------------- */
  const QUESTION_BANK = [
    /* --- PHYSICS (15) --- */
    { id: "P01", subject: "Physics", chapter: "Electrostatics", diff: "Easy", diag: "field",
      stem: "Two point charges +q and +4q are separated by distance d. At what distance from +q on the line joining them is the net electric field zero?",
      options: ["d / 3", "d / 4", "d / 2", "2d / 3"], answer: 0,
      steps: ["Set E1 = E2 at distance x from +q.", "kq / x^2 = k(4q) / (d - x)^2", "Take square root: 1 / x = 2 / (d - x)", "d - x = 2x  =>  3x = d  =>  x = d / 3"],
      explain: "Because both charges are positive, the null point lies between them, closer to the smaller charge +q, at x = d / (1 + sqrt(4)) = d/3." },
    { id: "P02", subject: "Physics", chapter: "Current Electricity", diff: "Easy", diag: "circuit",
      stem: "A wire of resistance R is stretched uniformly to double its original length without changing its volume. What is its new resistance?",
      options: ["R", "2R", "4R", "8R"], answer: 2,
      steps: ["Volume V = A*L remains constant.", "If L' = 2L, then A' = A / 2.", "R' = rho * L' / A' = rho * (2L) / (A/2)", "R' = 4 * (rho * L / A) = 4R"],
      explain: "Stretching a wire by factor n multiplies resistance by n^2. For n = 2, new resistance is 4R." },
    { id: "P03", subject: "Physics", chapter: "Ray Optics", diff: "Moderate", diag: "lens",
      stem: "A convex lens of focal length f = +20 cm forms a real, inverted image of the same size as the object. The distance between object and image is:",
      options: ["40 cm", "60 cm", "80 cm", "20 cm"], answer: 2,
      steps: ["Real, same-size image occurs at u = -2f.", "Image forms at v = +2f.", "Total distance = |v - u| = 2f + 2f = 4f.", "With f = 20 cm: distance = 4 * 20 = 80 cm."],
      explain: "For a convex lens, minimum object-to-real-image separation is 4f, achieved symmetrically at 2f." },
    { id: "P04", subject: "Physics", chapter: "Modern Physics", diff: "Easy", diag: "atom",
      stem: "The ratio of minimum wavelengths of the Lyman series and Balmer series in the hydrogen spectrum is:",
      options: ["1 : 4", "4 : 1", "1 : 2", "5 : 36"], answer: 0,
      steps: ["Series limit (n2 = inf): 1 / lambda = R / n1^2", "Lyman (n1 = 1): lambda_L = 1 / R", "Balmer (n1 = 2): lambda_B = 4 / R", "Ratio lambda_L : lambda_B = 1 : 4"],
      explain: "Series limit corresponds to transition from infinity to n1, so lambda_min is proportional to n1^2." },
    { id: "P05", subject: "Physics", chapter: "SHM & Waves", diff: "Moderate", diag: "pendulum",
      stem: "If the length of a simple pendulum is increased by 44% (keeping g constant), its time period increases by:",
      options: ["44%", "22%", "20%", "12%"], answer: 2,
      steps: ["T = 2*pi * sqrt(L / g)", "L' = 1.44 L", "T' = sqrt(1.44) * T = 1.2 T", "% increase = (1.2 - 1) * 100 = 20%"],
      explain: "Since sqrt(1.44) = 1.20, a 44% rise in length yields an exact 20% increase in time period." },
    { id: "P06", subject: "Physics", chapter: "Kinematics", diff: "Easy", diag: "vector",
      stem: "A projectile is fired with speed u at angle theta to the horizontal. What is its speed at the highest point of the trajectory?",
      options: ["0", "u sin(theta)", "u cos(theta)", "u"], answer: 2,
      steps: ["Vertical velocity vy = 0 at apex.", "Horizontal acceleration ax = 0 (neglect drag).", "So vx = u cos(theta) stays constant.", "Speed at top = sqrt(vx^2 + 0) = u cos(theta)."],
      explain: "At the highest point only the vertical velocity vanishes; horizontal velocity u cos(theta) persists." },
    { id: "P07", subject: "Physics", chapter: "Work, Energy & Power", diff: "Moderate", diag: "curve",
      stem: "Two bodies of masses m and 4m have equal kinetic energies. The ratio of their linear momenta (p1 : p2) is:",
      options: ["1 : 4", "1 : 2", "2 : 1", "4 : 1"], answer: 1,
      steps: ["Use p = sqrt(2mK).", "Since K1 = K2, p is proportional to sqrt(m).", "p1 / p2 = sqrt(m / 4m) = sqrt(1 / 4)", "p1 : p2 = 1 : 2"],
      explain: "For equal kinetic energy, the heavier body (4m) carries twice the momentum." },
    { id: "P08", subject: "Physics", chapter: "Gravitation", diff: "Easy", diag: "atom",
      stem: "At what height h above Earth's surface (radius R) does acceleration due to gravity drop to g / 4?",
      options: ["R / 2", "R", "2R", "3R"], answer: 1,
      steps: ["g' = g * [R / (R + h)]^2", "Set g' = g / 4 => [R / (R + h)]^2 = 1 / 4", "R / (R + h) = 1 / 2", "R + h = 2R  =>  h = R"],
      explain: "Gravity varies inversely with distance squared from Earth's center, dropping to g/4 at r = 2R (h = R)." },
    { id: "P09", subject: "Physics", chapter: "Semiconductors", diff: "Easy", diag: "circuit",
      stem: "Which universal logic gate combination creates an AND gate using ONLY two NAND gates?",
      options: ["NAND followed by NOT (shorted NAND)", "Two NANDs in parallel", "OR + NAND", "XOR + NAND"], answer: 0,
      steps: ["First NAND outputs Y1 = (A.B)'", "Feed Y1 into both inputs of 2nd NAND.", "2nd NAND acts as NOT gate: (Y1)' = ((A.B)')'", "Output Y = A.B (AND gate)"],
      explain: "Double inversion via a shorted-input NAND converts NAND directly into AND." },
    { id: "P10", subject: "Physics", chapter: "Thermodynamics", diff: "Moderate", diag: "curve",
      stem: "A Carnot engine operates between 600 K and 300 K. Its maximum theoretical efficiency is:",
      options: ["25%", "40%", "50%", "66.7%"], answer: 2,
      steps: ["Efficiency eta = 1 - (T_cold / T_hot)", "Temperatures already in Kelvin: 300 K, 600 K.", "eta = 1 - (300 / 600) = 1 - 0.5 = 0.5", "Percentage efficiency = 50%"],
      explain: "Always plug absolute Kelvin temperatures into the Carnot efficiency relation." },
    { id: "P11", subject: "Physics", chapter: "Magnetism", diff: "Moderate", diag: "vector",
      stem: "A proton enters a uniform magnetic field B perpendicular to its velocity v. The work done by the magnetic force on the proton is:",
      options: ["q v B", "q v B / 2", "Zero", "m v^2 / 2"], answer: 2,
      steps: ["Magnetic force F = q (v x B).", "F is always perpendicular to velocity v.", "Power P = F . v = 0.", "Therefore work done W = 0 (only direction changes)."],
      explain: "A pure magnetic force changes the direction of a moving charge, never its speed or kinetic energy." },
    { id: "P12", subject: "Physics", chapter: "Dual Nature", diff: "Moderate", diag: "curve",
      stem: "If the kinetic energy of a free electron doubles, its de Broglie wavelength changes by a factor of:",
      options: ["2", "sqrt(2)", "1 / sqrt(2)", "1 / 2"], answer: 2,
      steps: ["lambda = h / sqrt(2 m K)", "Set K' = 2K.", "lambda' = h / sqrt(2 m (2K)) = lambda / sqrt(2)", "Factor = 1 / sqrt(2)"],
      explain: "de Broglie wavelength varies inversely with the square root of kinetic energy." },
    { id: "P13", subject: "Physics", chapter: "Units & Dimensions", diff: "Easy", diag: "vector",
      stem: "Which physical quantity has the dimensional formula [M^1 L^2 T^-3]?",
      options: ["Work", "Torque", "Power", "Impulse"], answer: 2,
      steps: ["Work = [M L^2 T^-2]", "Power = Work / Time", "Divide by [T]: [M L^2 T^-3]", "Matches Power (Watt)."],
      explain: "Work and torque share [M L^2 T^-2], while Power adds T^-1." },
    { id: "P14", subject: "Physics", chapter: "Capacitors", diff: "Moderate", diag: "circuit",
      stem: "Three identical capacitors, each of capacitance 6 uF, are connected in series. Their equivalent capacitance is:",
      options: ["18 uF", "9 uF", "3 uF", "2 uF"], answer: 3,
      steps: ["For series capacitors: 1/Ceq = 1/C1 + 1/C2 + 1/C3", "1/Ceq = 1/6 + 1/6 + 1/6 = 3/6 = 1/2", "Ceq = 2 uF", "Shortcut for n equal capacitors: C / n = 6/3 = 2 uF."],
      explain: "Capacitors in series combine like resistors in parallel (Ceq = C / n)." },
    { id: "P15", subject: "Physics", chapter: "Wave Optics", diff: "Moderate", diag: "lens",
      stem: "In Young's Double Slit Experiment (YDSE), if slit separation d is halved and screen distance D is doubled, fringe width beta becomes:",
      options: ["Same", "2 times", "4 times", "Half"], answer: 2,
      steps: ["Fringe width beta = lambda * D / d", "Substitute D' = 2D and d' = d / 2.", "beta' = lambda * (2D) / (d / 2) = 4 * (lambda D / d)", "beta' = 4 beta"],
      explain: "Direct proportionality to D and inverse proportionality to d multiply together to give 4x." },

    /* --- CHEMISTRY (15) --- */
    { id: "C01", subject: "Chemistry", chapter: "Chemical Bonding", diff: "Easy", diag: "bond",
      stem: "What is the hybridization and molecular geometry of XeF4 according to VSEPR theory?",
      options: ["sp3d, See-saw", "sp3d2, Square planar", "sp3d2, Octahedral", "sp3, Tetrahedral"], answer: 1,
      steps: ["Xe valence e- = 8; 4 F share 4 e-.", "Bond pairs = 4; Lone pairs = (8 - 4)/2 = 2.", "Steric number = 6 => sp3d2 hybridization.", "2 axial lone pairs minimize repulsion => Square planar."],
      explain: "XeF4 has 4 bond pairs and 2 lone pairs arranged trans to each other, leaving a flat square planar shape." },
    { id: "C02", subject: "Chemistry", chapter: "Equilibrium", diff: "Easy", diag: "curve",
      stem: "What is the pH of a 0.001 M aqueous HCl solution at 25 deg C (assuming complete dissociation)?",
      options: ["1", "2", "3", "11"], answer: 2,
      steps: ["HCl is a strong monoprotic acid.", "[H+] = 0.001 M = 10^-3 M.", "pH = -log10([H+]) = -log10(10^-3)", "pH = 3"],
      explain: "For 10^-n M strong acid (when n <= 6), pH = n = 3." },
    { id: "C03", subject: "Chemistry", chapter: "Chemical Kinetics", diff: "Easy", diag: "curve",
      stem: "For a first-order reaction, how does the half-life (t1/2) depend on the initial reactant concentration [A]0?",
      options: ["Directly proportional to [A]0", "Inversely proportional to [A]0", "Independent of [A]0", "Proportional to [A]0^2"], answer: 2,
      steps: ["Rate law: k*t = ln([A]0 / [A]).", "At t = t1/2, [A] = [A]0 / 2.", "t1/2 = ln(2) / k = 0.693 / k.", "No [A]0 term => completely independent."],
      explain: "Only first-order reactions have a constant half-life independent of initial concentration." },
    { id: "C04", subject: "Chemistry", chapter: "Thermodynamics", diff: "Moderate", diag: "bond",
      stem: "For a process to be spontaneous at ALL temperatures, the required signs of Delta H and Delta S are:",
      options: ["Delta H > 0, Delta S < 0", "Delta H < 0, Delta S > 0", "Delta H < 0, Delta S < 0", "Delta H > 0, Delta S > 0"], answer: 1,
      steps: ["Gibbs equation: Delta G = Delta H - T * Delta S.", "For spontaneity, Delta G < 0.", "If Delta H < 0 (exothermic) and Delta S > 0 (+entropy):", "Both terms are negative => Delta G < 0 at all T."],
      explain: "Exothermic reactions that increase disorder are always thermodynamically spontaneous." },
    { id: "C05", subject: "Chemistry", chapter: "Periodic Trends", diff: "Easy", diag: "atom",
      stem: "Which element has the highest negative electron gain enthalpy among the halogens?",
      options: ["Fluorine (F)", "Chlorine (Cl)", "Bromine (Br)", "Iodine (I)"], answer: 1,
      steps: ["Across Group 17, electron affinity generally drops.", "Exception: F is tiny (2p subshell).", "Strong inter-electronic repulsion weakens F's intake.", "Hence Chlorine (Cl) > Fluorine (F)."],
      explain: "Classic NCERT trap: Fluorine is most electronegative, while Chlorine has the most negative electron gain enthalpy." },
    { id: "C06", subject: "Chemistry", chapter: "Organic GOC", diff: "Moderate", diag: "bond",
      stem: "Which of the following carbocations is the MOST stable in the gas phase?",
      options: ["CH3+", "CH3CH2+", "(CH3)2CH+", "(CH3)3C+"], answer: 3,
      steps: ["Check +I effect and hyperconjugation (alpha-H).", "CH3+: 0 alpha-H", "Primary / Secondary: 3 / 6 alpha-H", "(CH3)3C+ (tert-butyl): 9 alpha-H => maximum stability."],
      explain: "Stability order of alkyl carbocations is 3 deg > 2 deg > 1 deg > methyl." },
    { id: "C07", subject: "Chemistry", chapter: "Aldehydes & Ketones", diff: "Moderate", diag: "bond",
      stem: "Which compound undergoes the Cannizzaro reaction on heating with concentrated NaOH?",
      options: ["Acetaldehyde (CH3CHO)", "Acetone (CH3COCH3)", "Formaldehyde (HCHO)", "Propanal (CH3CH2CHO)"], answer: 2,
      steps: ["Cannizzaro requires NO alpha-hydrogen.", "Acetaldehyde, acetone, propanal all have alpha-H (Aldol).", "HCHO has zero alpha-carbons => no alpha-H.", "2 HCHO + conc. NaOH -> HCOONa + CH3OH."],
      explain: "Aldehydes lacking alpha-H undergo disproportionation (Cannizzaro) in concentrated alkali." },
    { id: "C08", subject: "Chemistry", chapter: "Coordination Compounds", diff: "Moderate", diag: "atom",
      stem: "The oxidation state of iron (Fe) and coordination number in K4[Fe(CN)6] are:",
      options: ["+2 and 6", "+3 and 6", "+2 and 4", "+4 and 6"], answer: 0,
      steps: ["4(+1) + x + 6(-1) = 0", "4 + x - 6 = 0 => x = +2.", "CN- is a monodentate ligand; 6 ligands attached.", "Coordination Number = 6."],
      explain: "Potassium ferrocyanide contains Fe2+ hexacyanido complex." },
    { id: "C09", subject: "Chemistry", chapter: "Solutions", diff: "Easy", diag: "curve",
      stem: "What is the van 't Hoff factor (i) for completely dissociated aqueous Al2(SO4)3?",
      options: ["2", "3", "4", "5"], answer: 3,
      steps: ["Al2(SO4)3 -> 2 Al3+ + 3 SO4(2-)", "Count total ions per formula unit: 2 + 3 = 5.", "For 100% dissociation, i = n = 5."],
      explain: "Total number of ions produced governs colligative property amplification." },
    { id: "C10", subject: "Chemistry", chapter: "Electrochemistry", diff: "Moderate", diag: "circuit",
      stem: "How many Faradays of electricity are required to reduce 1 mole of MnO4- to Mn2+ in acidic medium?",
      options: ["1 F", "3 F", "5 F", "7 F"], answer: 2,
      steps: ["Oxidation state of Mn in MnO4- = +7.", "Product Mn2+ has oxidation state +2.", "Change in oxidation number = 7 - 2 = 5 electrons/mol.", "1 mol e- = 1 F => 5 F required."],
      explain: "Charge required equals n-factor multiplied by Faraday constant." },
    { id: "C11", subject: "Chemistry", chapter: "Atomic Structure", diff: "Easy", diag: "atom",
      stem: "How many radial nodes are present in a 3p orbital?",
      options: ["0", "1", "2", "3"], answer: 1,
      steps: ["Formula for radial nodes = n - l - 1.", "For 3p: n = 3, l = 1.", "Radial nodes = 3 - 1 - 1 = 1.", "(Angular nodes = l = 1; total = n - 1 = 2.)"],
      explain: "Always verify radial (n-l-1) versus angular (l) nodes separately in NEET questions." },
    { id: "C12", subject: "Chemistry", chapter: "Biomolecules Chem", diff: "Easy", diag: "bond",
      stem: "Which base is present in RNA but NOT in DNA?",
      options: ["Adenine", "Guanine", "Cytosine", "Uracil"], answer: 3,
      steps: ["DNA bases: A, G, C, Thymine (T).", "RNA bases: A, G, C, Uracil (U).", "Uracil lacks the 5-methyl group found in Thymine."],
      explain: "Uracil pairs with Adenine in RNA transcripts." },
    { id: "C13", subject: "Chemistry", chapter: "d & f Block", diff: "Moderate", diag: "atom",
      stem: "Which ion among the following is colorless in aqueous solution (3d0 or 3d10)?",
      options: ["Ti3+", "V3+", "Sc3+", "Fe3+"], answer: 2,
      steps: ["Sc atomic number = 21: [Ar] 3d1 4s2.", "Sc3+ loses 3 e- => [Ar] 3d0 (zero unpaired e-).", "No d-d electronic transition possible.", "Hence Sc3+ is completely colorless."],
      explain: "Ti3+ (3d1), V3+ (3d2), and Fe3+ (3d5) all have unpaired d-electrons." },
    { id: "C14", subject: "Chemistry", chapter: "Hydrocarbons", diff: "Moderate", diag: "bond",
      stem: "Anti-Markovnikov addition of HBr to propene occurs specifically in the presence of:",
      options: ["Dilute H2SO4", "Organic peroxide (Kharasch effect)", "Anhydrous AlCl3", "Cold KMnO4"], answer: 1,
      steps: ["Normal HBr follows ionic Markovnikov pathway.", "With peroxide (ROOR), free radical mechanism runs.", "More stable 2 deg radical forms first => Br adds to terminal C.", "Major product: 1-bromopropane (only with HBr!)."],
      explain: "Remember: peroxide effect works strictly with HBr, not HCl or HI." },
    { id: "C15", subject: "Chemistry", chapter: "P-Block", diff: "Easy", diag: "bond",
      stem: "Which of the following oxides is amphoteric in nature?",
      options: ["Na2O", "SO3", "Al2O3", "CO"], answer: 2,
      steps: ["Na2O is basic; SO3 is acidic; CO is neutral.", "Al2O3 reacts with both HCl (acid) and NaOH (base).", "Classic amphoteric quartet: Al2O3, ZnO, PbO, SnO."],
      explain: "Al2O3 exhibits dual acidic and basic reactivity." },

    /* --- BOTANY (15) --- */
    { id: "B01", subject: "Botany", chapter: "Cell Cycle", diff: "Easy", diag: "cell",
      stem: "During which phase of the cell cycle does DNA replication occur in a eukaryotic cell?",
      options: ["G1 phase", "S phase", "G2 phase", "M phase"], answer: 1,
      steps: ["G1: cell grows, organelles duplicate.", "S (Synthesis): DNA doubles from 2C to 4C; chromosome count stays 2n.", "G2: tubulin & protein synthesis for mitosis."],
      explain: "In animal cells, centriole also duplicates in the cytoplasm during S phase." },
    { id: "B02", subject: "Botany", chapter: "Photosynthesis", diff: "Moderate", diag: "cell",
      stem: "What is the primary stable CO2 fixation product in the C4 (Hatch-Slack) pathway?",
      options: ["3-PGA", "Oxaloacetic Acid (OAA)", "RuBP", "Malic Acid"], answer: 1,
      steps: ["PEP (3C) + CO2 -> OAA (4C) via PEPcase.", "Occurs in mesophyll cells (no RuBisCO there).", "OAA converts to malate/aspartate and shifts to bundle sheath."],
      explain: "C3 yields 3-PGA (3C) first; C4 yields Oxaloacetic Acid (4C) first." },
    { id: "B03", subject: "Botany", chapter: "Plant Growth", diff: "Easy", diag: "cell",
      stem: "Which gaseous plant growth regulator promotes fruit ripening and horizontal swelling of seedlings?",
      options: ["Auxin", "Gibberellin", "Ethylene", "Abscisic acid"], answer: 2,
      steps: ["Ethylene is the only gaseous PGR.", "Triggers climacteric fruit ripening (respiratory burst).", "Breaks seed/bud dormancy & promotes triple response."],
      explain: "Ethephon is widely used agriculturally as an aqueous ethylene source." },
    { id: "B04", subject: "Botany", chapter: "Cell Biology", diff: "Easy", diag: "cell",
      stem: "Which organelles are semi-autonomous and contain 70S ribosomes plus circular double-stranded DNA?",
      options: ["Golgi & ER", "Lysosome & Vacuole", "Mitochondria & Chloroplasts", "Peroxisome & Ribosome"], answer: 2,
      steps: ["Both carry own circular dsDNA + 70S ribosomes.", "Synthesize some of their own structural proteins.", "Supports endosymbiotic origin theory."],
      explain: "Mitochondria and plastids divide independently by fission." },
    { id: "B05", subject: "Botany", chapter: "Respiration in Plants", diff: "Moderate", diag: "curve",
      stem: "What is the Respiratory Quotient (RQ) when glucose is completely oxidized in aerobic respiration?",
      options: ["0.7", "0.9", "1.0", "Infinity"], answer: 2,
      steps: ["C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O", "RQ = Volume of CO2 evolved / Volume of O2 consumed", "RQ = 6 / 6 = 1.0", "(Fats ~0.7; Proteins ~0.9.)"],
      explain: "Carbohydrates release equal volumes of CO2 to O2 absorbed." },
    { id: "B06", subject: "Botany", chapter: "Molecular Basis", diff: "Moderate", diag: "dna",
      stem: "In DNA replication, Okazaki fragments are synthesized discontinuously on the:",
      options: ["Leading strand (3' -> 5' template)", "Lagging strand (5' -> 3' template)", "Both strands equally", "RNA primer only"], answer: 1,
      steps: ["DNA polymerase adds nucleotides ONLY in 5' -> 3' direction.", "Template 3' -> 5' yields the continuous leading strand.", "Template 5' -> 3' yields discontinuous Okazaki fragments joined by DNA ligase."],
      explain: "Discontinuous synthesis occurs on the lagging strand (5' -> 3' template), and DNA ligase seals the resulting Okazaki fragments." },
    { id: "B07", subject: "Botany", chapter: "Plant Kingdom", diff: "Easy", diag: "cell",
      stem: "Which plant group is famously known as the 'amphibians of the plant kingdom'?",
      options: ["Algae", "Bryophytes", "Pteridophytes", "Gymnosperms"], answer: 1,
      steps: ["Live on soil/damp land habitats.", "Depend on water film for flagellated antherozoid transfer.", "Dominant phase: haploid gametophyte."],
      explain: "Mosses and liverworts (Bryophytes) need water specifically for sexual reproduction." },
    { id: "B08", subject: "Botany", chapter: "Sexual Repro in Plants", diff: "Moderate", diag: "cell",
      stem: "The typical mature Polygonum-type embryo sac of angiosperms is described as:",
      options: ["7-celled, 7-nucleate", "7-celled, 8-nucleate", "8-celled, 7-nucleate", "8-celled, 8-nucleate"], answer: 1,
      steps: ["3 Antipodal cells (3 nuclei)", "1 Egg + 2 Synergids (3 nuclei)", "1 Large Central cell with 2 polar nuclei", "Total = 7 cells, 8 nuclei."],
      explain: "Polar nuclei fuse later with one male gamete to form 3n primary endosperm nucleus." },
    { id: "B09", subject: "Botany", chapter: "Anatomy of Plants", diff: "Easy", diag: "cell",
      stem: "Casparian strips made of waxy suberin are characteristic of which root tissue?",
      options: ["Epidermis", "Cortex", "Endodermis", "Pith"], answer: 2,
      steps: ["Suberin lines radial & tangential walls of endodermis.", "Blocks apoplastic water leakage directly into stele.", "Forces symplastic regulation through cell membranes."],
      explain: "Casparian strips act as a biological checkpoint controlling mineral uptake." },
    { id: "B10", subject: "Botany", chapter: "Genetics", diff: "Easy", diag: "dna",
      stem: "In Mendel's dihybrid cross (RrYy x RrYy), the phenotypic ratio in the F2 generation is:",
      options: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "9 : 7"], answer: 2,
      steps: ["Cross independent traits: (3:1) x (3:1)", "Distribute: 9 (dom, dom) : 3 : 3 : 1 (rec, rec).", "Follows Law of Independent Assortment."],
      explain: "Classic Mendelian F2 ratio when genes assort independently without epistasis." },
    { id: "B11", subject: "Botany", chapter: "Morphology", diff: "Easy", diag: "cell",
      stem: "The edible white fibrous/fleshy part of a coconut (liquid water vs white kernel) represents:",
      options: ["Pericarp", "Free-nuclear & cellular endosperm", "Cotyledons", "Mesocarp"], answer: 1,
      steps: ["Coconut water = free-nuclear endosperm (many nuclei).", "White kernel surrounding it = cellular endosperm.", "Both nourish the developing embryo."],
      explain: "High-yield NCERT example for double-fertilization endosperm types." },
    { id: "B12", subject: "Botany", chapter: "Ecology", diff: "Moderate", diag: "curve",
      stem: "According to Lindeman's 10% Law, if producers trap 10,000 J of chemical energy, how much reaches the tertiary consumer?",
      options: ["1,000 J", "100 J", "10 J", "1 J"], answer: 2,
      steps: ["Producer (T1): 10,000 J", "Primary consumer (T2): 1,000 J (10%)", "Secondary consumer (T3): 100 J (10%)", "Tertiary consumer (T4): 10 J."],
      explain: "Around 90% of energy dissipates as heat at every trophic transfer." },
    { id: "B13", subject: "Botany", chapter: "Microbes", diff: "Easy", diag: "cell",
      stem: "Cyclosporin A, widely used as an immunosuppressive agent in organ transplant patients, is produced by:",
      options: ["Trichoderma polysporum", "Monascus purpureus", "Aspergillus niger", "Saccharomyces cerevisiae"], answer: 0,
      steps: ["Trichoderma polysporum (fungus) -> Cyclosporin A.", "Monascus purpureus -> Statins (blood cholesterol).", "Aspergillus niger -> Citric acid."],
      explain: "Direct match-the-following NCERT favorite!" },
    { id: "B14", subject: "Botany", chapter: "Biodiversity", diff: "Easy", diag: "cell",
      stem: "Which of the following is an example of ex-situ conservation?",
      options: ["National Park", "Biosphere Reserve", "Seed Bank / Cryopreservation", "Sacred Grove"], answer: 2,
      steps: ["In-situ: protecting species inside natural habitat.", "Ex-situ: protecting outside natural habitat.", "Botanical gardens, zoos & seed banks = ex-situ."],
      explain: "Cryopreservation stores threatened gametes at -196 deg C in liquid nitrogen." },
    { id: "B15", subject: "Botany", chapter: "Photosynthesis", diff: "Moderate", diag: "curve",
      stem: "In the light reaction, splitting of water (photolysis) occurs on which side of the thylakoid membrane?",
      options: ["Stroma side", "Lumen (inner) side associated with PS II", "Outer envelope", "Cytoplasm"], answer: 1,
      steps: ["PS II houses oxygen-evolving complex (Mn2+, Cl-).", "H2O -> 2H+ + 2e- + 1/2 O2 inside thylakoid lumen.", "Accumulated H+ drives ATP synthase proton gradient."],
      explain: "Proton buildup inside the lumen powers chemiosmotic ATP generation." },

    /* --- ZOOLOGY (15) --- */
    { id: "Z01", subject: "Zoology", chapter: "Human Physiology", diff: "Easy", diag: "curve",
      stem: "The 'lub' first heart sound (S1) during the cardiac cycle is caused by the closure of:",
      options: ["Semilunar valves", "Tricuspid and bicuspid (AV) valves", "SA node depolarization", "Aortic arch"], answer: 1,
      steps: ["Ventricular systole raises pressure.", "AV valves (tricuspid + bicuspid) slam shut -> 'Lub' (S1).", "Later ventricular diastole shuts semilunar valves -> 'Dub' (S2)."],
      explain: "S1 marks onset of ventricular systole; S2 marks onset of diastole." },
    { id: "Z02", subject: "Zoology", chapter: "Breathing & Gases", diff: "Easy", diag: "curve",
      stem: "The bulk (~70%) of CO2 transported in human blood from tissues to alveoli travels as:",
      options: ["Dissolved gas in plasma", "Carbamino-haemoglobin", "Bicarbonate ions (HCO3-)", "Carbonic acid"], answer: 2,
      steps: ["~7% dissolved in plasma.", "~20-25% bound to Hb as carbamino-Hb.", "~70% converted via carbonic anhydrase to HCO3-."],
      explain: "Carbonic anhydrase inside RBCs accelerates CO2 + H2O <-> H2CO3 <-> H+ + HCO3-." },
    { id: "Z03", subject: "Zoology", chapter: "Excretory System", diff: "Moderate", diag: "curve",
      stem: "Which hormone released from the posterior pituitary increases water reabsorption in DCT and collecting ducts?",
      options: ["Aldosterone", "ANF", "ADH (Vasopressin)", "Renin"], answer: 2,
      steps: ["High blood osmolarity triggers osmoreceptors.", "Neurohypophysis releases ADH (Vasopressin).", "Inserts aquaporins in late DCT/collecting duct to save water."],
      explain: "Deficiency of ADH causes Diabetes Insipidus (excess dilute urine)." },
    { id: "Z04", subject: "Zoology", chapter: "Neural Control", diff: "Easy", diag: "curve",
      stem: "The depolarization phase of an axon action potential is driven mainly by rapid influx of:",
      options: ["K+ ions", "Na+ ions", "Cl- ions", "Ca2+ ions"], answer: 1,
      steps: ["Resting potential: ~ -70 mV (inside negative).", "Threshold opens voltage-gated Na+ channels.", "Rapid Na+ influx drives potential to ~ +30 mV (depolarization)."],
      explain: "Subsequent K+ efflux restores resting polarity (repolarization)." },
    { id: "Z05", subject: "Zoology", chapter: "Biotechnology", diff: "Easy", diag: "dna",
      stem: "EcoRI cuts double-stranded DNA specifically at which palindromic sequence?",
      options: ["5'-GAATTC-3'", "5'-GGATCC-3'", "5'-AAGCTT-3'", "5'-CTGCAG-3'"], answer: 0,
      steps: ["E. coli RY13 enzyme = EcoRI.", "Recognizes 5'-G^AATTC-3' / 3'-CTTAA^G-5'.", "Produces sticky ends for easy ligation."],
      explain: "BamHI recognizes GGATCC; HindIII recognizes AAGCTT." },
    { id: "Z06", subject: "Zoology", chapter: "Biotech Processes", diff: "Easy", diag: "dna",
      stem: "Which thermostable DNA polymerase is used in PCR because it withstands 94 deg C denaturation?",
      options: ["DNA ligase", "Taq polymerase", "RNA polymerase II", "Reverse transcriptase"], answer: 1,
      steps: ["Isolated from bacterium Thermus aquaticus.", "Survives repeated 94 deg C heat cycles.", "Extends primers at ~72 deg C optimally."],
      explain: "PCR order: Denaturation (94 C) -> Annealing (~55 C) -> Extension (72 C)." },
    { id: "Z07", subject: "Zoology", chapter: "Human Health", diff: "Easy", diag: "cell",
      stem: "Which class of immunoglobulins is abundant in mother's colostrum and guards mucosal surfaces?",
      options: ["IgG", "IgM", "IgA", "IgE"], answer: 2,
      steps: ["IgA: secretory antibody in colostrum, tears, saliva.", "IgG: crosses placenta (natural passive immunity).", "IgE: mediates allergic reactions."],
      explain: "Colostrum gives newborns vital passive IgA defense during initial days." },
    { id: "Z08", subject: "Zoology", chapter: "Human Reproduction", diff: "Moderate", diag: "curve",
      stem: "Rapid surge of which hormone directly induces ovulation around day 14 of a 28-day menstrual cycle?",
      options: ["Progesterone", "LH (Luteinizing Hormone)", "Oxytocin", "Prolactin"], answer: 1,
      steps: ["Rising estrogen from mature Graafian follicle triggers peak.", "LH surge ruptures follicle -> releases secondary oocyte.", "Remnant forms progesterone-secreting corpus luteum."],
      explain: "Ovulation takes place roughly 24–36 hours after onset of the LH surge." },
    { id: "Z09", subject: "Zoology", chapter: "Chemical Coordination", diff: "Easy", diag: "cell",
      stem: "Deficiency of which hormone in childhood causes stunted physical & mental growth (cretinism)?",
      options: ["Insulin", "Thyroxine (T3/T4)", "Glucagon", "Adrenaline"], answer: 1,
      steps: ["Hypothyroidism during pregnancy/infancy.", "Low thyroxine reduces BMR & CNS maturation.", "Results in cretinism (mental retardation, deaf-mutism)."],
      explain: "Dietary iodine is essential for thyroid hormone synthesis." },
    { id: "Z10", subject: "Zoology", chapter: "Locomotion", diff: "Moderate", diag: "vector",
      stem: "During skeletal muscle contraction, which band of the sarcomere stays CONSTANT in length?",
      options: ["I-band", "H-zone", "A-band", "Both I-band and H-zone"], answer: 2,
      steps: ["Thin actin slides inward over thick myosin.", "I-band shortens; H-zone narrows/vanishes.", "Thick filament span (A-band) stays UNCHANGED."],
      explain: "Sliding filament theory: filaments slide past each other without shortening." },
    { id: "Z11", subject: "Zoology", chapter: "Animal Kingdom", diff: "Easy", diag: "cell",
      stem: "Water vascular system with tube feet for locomotion and food capture is unique to:",
      options: ["Porifera", "Cnidaria", "Echinodermata", "Mollusca"], answer: 2,
      steps: ["Porifera has water CANAL system (choanocytes).", "Echinodermata (starfish, sea urchin) has water VASCULAR system.", "Powered by hydraulic madreporite + tube feet."],
      explain: "Don't confuse Porifera's canal system with Echinodermata's vascular system!" },
    { id: "Z12", subject: "Zoology", chapter: "Biomolecules", diff: "Easy", diag: "bond",
      stem: "The bond connecting consecutive amino acids in a polypeptide chain is a:",
      options: ["Glycosidic bond", "Phosphodiester bond", "Peptide bond", "Hydrogen bond"], answer: 2,
      steps: ["-COOH of one amino acid reacts with -NH2 of next.", "Releases one H2O molecule (dehydration).", "Forms amide/peptide linkage (-CO-NH-)."],
      explain: "Polysaccharides use glycosidic; nucleic acids use phosphodiester bonds." },
    { id: "Z13", subject: "Zoology", chapter: "Evolution", diff: "Easy", diag: "curve",
      stem: "In Hardy-Weinberg equilibrium (p^2 + 2pq + q^2 = 1), what does '2pq' represent?",
      options: ["Homozygous dominant frequency", "Homozygous recessive frequency", "Heterozygous individual frequency", "Total recessive allele frequency"], answer: 2,
      steps: ["p = dominant allele freq; q = recessive allele freq.", "p^2 = AA, q^2 = aa.", "2pq = Aa (heterozygotes)."],
      explain: "If q^2 = 0.09, then q = 0.3, p = 0.7, and carriers (2pq) = 0.42 (42%)." },
    { id: "Z14", subject: "Zoology", chapter: "Human Health", diff: "Moderate", diag: "cell",
      stem: "Widal test is used to confirm diagnosis of which bacterial disease?",
      options: ["Malaria", "Typhoid (Salmonella typhi)", "Tuberculosis", "Dengue"], answer: 1,
      steps: ["Typhoid is caused by Salmonella typhi.", "Sustained high fever (39-40 C), stomach pain.", "Confirmed via agglutination Widal test."],
      explain: "ELISA confirms HIV; Widal confirms Typhoid." },
    { id: "Z15", subject: "Zoology", chapter: "Neural Control", diff: "Moderate", diag: "curve",
      stem: "Which region of the human brain regulates body temperature, hunger, and thirst?",
      options: ["Cerebellum", "Hypothalamus", "Medulla oblongata", "Pons"], answer: 1,
      steps: ["Cerebellum controls posture & balance.", "Medulla controls respiration, heartbeat, vomiting.", "Hypothalamus runs thermoregulation, thirst & endocrine link."],
      explain: "Hypothalamus acts as the body's master thermostat and limbic-endocrine bridge." }
  ];

  /* 20 Built-In Paper Presets: 2010–2026 + 3 Grand Mocks */
  function buildPaperPresets() {
    const presets = [];
    for (let yr = 2026; yr >= 2010; yr--) {
      const arch = CUTOFF_ARCHIVE.find(a => a.year === yr);
      presets.push({
        id: `yr-${yr}`,
        label: yr >= 2016 ? `NEET ${yr}` : (yr === 2013 ? "NEET 2013" : `AIPMT ${yr}`),
        title: `${arch.exam} — Core Playable Set`,
        year: yr,
        meta: `Core 20-Q mix (official: ${arch.format}) • +4 / -1`,
        seed: yr
      });
    }
    presets.push(
      { id: "mock-alpha", label: "Mock α", title: "Grand Mock Alpha — Full 60-Q Sprint", year: 2026, meta: "All 60 verified MCQs (15P / 15C / 15B / 15Z) • +4 / -1", seed: 101, full: true },
      { id: "mock-beta", label: "Mock β", title: "Grand Mock Beta — Physics + Chem Focus", year: 2026, meta: "30 core numerical & concept MCQs • +4 / -1", seed: 202, filterSub: ["Physics", "Chemistry"] },
      { id: "mock-gamma", label: "Mock γ", title: "Grand Mock Gamma — 360-Marks Bio Blitz", year: 2026, meta: "30 high-yield Botany + Zoology MCQs • +4 / -1", seed: 303, filterSub: ["Botany", "Zoology"] }
    );
    return presets;
  }

  function seededShuffle(arr, seed) {
    const copy = arr.slice();
    let s = seed >>> 0;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getQuestionsForPaper(paper) {
    if (paper.customQuestions) return paper.customQuestions;
    if (paper.full) return seededShuffle(QUESTION_BANK, paper.seed);
    if (paper.filterSub) {
      return seededShuffle(QUESTION_BANK.filter(q => paper.filterSub.includes(q.subject)), paper.seed);
    }
    // 5 from each subject for a balanced 20-question authentic core set per year
    const subs = ["Physics", "Chemistry", "Botany", "Zoology"];
    let set = [];
    subs.forEach((sub, idx) => {
      const pool = seededShuffle(QUESTION_BANK.filter(q => q.subject === sub), paper.seed * 31 + idx * 7);
      set = set.concat(pool.slice(0, 5));
    });
    return set;
  }

  /* -------------------------------------------------------------------
     3. Trained Iron Man Mentor Personas (Kanglish / Stark / Strict)
     ------------------------------------------------------------------- */
  const MENTOR_LINES = {
    kanglish: {
      label: "KANGLISH ROAST MODE",
      intros: [
        "Ready aa guru? This is Get AIIMS, engineered by Preetham HB. Pick a paper, solve it next to the Whiteboard, zero excuses!",
        "En macha, AIIMS Delhi beka? Then close reels, grab a question, and let Stark armor carry your focus!"
      ],
      roasts: [
        "Aiyo guru, negative marking thindhidiya? Guessing option C like cricket toss won't open AIIMS New Delhi gate!",
        "Bekkagilla overconfidence macha! Even Jarvis crashed watching that silly sign error. NCERT line-by-line odu!",
        "Score card nodu boss—right now you're aiming at AIIMS, hitting canteen queue. Lock in for 45 minutes straight!",
        "Physics nodi heart rate 140 aa? Breathe maadu, use the Whiteboard right next to the paper, crack the formula!"
      ],
      peps: [
        "Chinna, every topper started confused. One clean derivation today equals +4 marks in the exam hall!",
        "Super focus guru! Consistency beats genius every single NEET cycle. Next question, bang it out!"
      ],
      correct: ["Sakkath answer guru! +4 marks locked in the arc reactor!", "Mass accuracy macha! AIIMS Delhi vibes incoming!"],
      wrong: ["Ayyo -1 penalty! Relax guru, check the Whiteboard step-by-step right now.", "Tappu aaythu boss—no panic, revise this formula once and never drop it again!"]
    },
    stark: {
      label: "TONY STARK MODE",
      intros: [
        "Welcome to Get AIIMS, built by Preetham HB. I'd tell you to take notes, except the Whiteboard is literally doing the heavy lifting beside you.",
        "Suit's online, zero login walls, pure science. Try not to melt my processors with careless arithmetic."
      ],
      roasts: [
        "Fascinating choice. Wrong, bold, and completely unsupported by physics—remind me never to let you wire the arc reactor.",
        "I scanned 14 million timelines. The only one where you skip NCERT and enter AIIMS Delhi didn't exist.",
        "Careless minus-one penalties? That's not bad luck, kid, that's donating free points to the competition."
      ],
      peps: [
        "Smart engineers break complex problems into three clean steps. Hit 'Solve & Animate' and own the board.",
        "You're closer to mastery than you think. Keep the error log tight and speed up the easy Biology marks."
      ],
      correct: ["Clean execution. Plus four. Jarvis, update the leaderboard.", "Impressive. Keep that precision and I might give you lab clearance."],
      wrong: ["Not quite. Minus one. Check the derivation on the board before your ego recovers.", "Oops—classic trap. Good news: better to fall here than on exam Sunday."]
    },
    strict: {
      label: "STRICT COACH MODE",
      intros: [
        "Session started on Get AIIMS, built by Preetham HB. Read the stem twice, verify units, and avoid blind guesses.",
        "Timer ready. Aim for 90%+ accuracy in Biology and zero negative marks in direct formula Physics."
      ],
      roasts: [
        "Unacceptable guessing. Leave uncertain questions blank instead of bleeding minus one marks.",
        "Re-read the concept right now. Every mistake ignored today costs 5,000 ranks in counselling.",
        "Speed without accuracy is wasted effort. Slow down, trace the diagram, commit only when sure."
      ],
      peps: [
        "Disciplined daily reps win NEET. Master the core formulas and push Biology under 45 minutes.",
        "Good effort. Log this chapter for tomorrow's revision and proceed to the next question."
      ],
      correct: ["Correct. +4 marks. Maintain this standard.", "Accurate. Move immediately to the next question."],
      wrong: ["Incorrect. -1 mark. Inspect every step on the Whiteboard before advancing.", "Error detected. Re-verify the NCERT fact and formula."]
    }
  };

  /* -------------------------------------------------------------------
     4. Verified 5-Year Rank Predictor Curves (Score -> Estimated AIR)
     ------------------------------------------------------------------- */
  const RANK_CURVES = {
    2026: [[715,1],[705,12],[700,19],[690,138],[675,460],[650,1492],[625,4200],[600,10160],[575,23500],[550,39500],[525,62500],[500,90780],[450,158000],[400,275000],[350,430000],[300,610000],[250,820000],[213,996935],[177,1121185],[100,1600000],[0,1999895]],
    2025: [[686,1],[662,33],[650,65],[625,158],[607,1022],[600,1386],[582,3200],[563,7497],[543,15000],[528,25000],[516,35000],[480,76000],[450,118000],[405,199000],[342,335000],[250,620000],[144,1080000],[113,1236531],[0,2209318]],
    2024: [[720,17],[715,177],[705,542],[700,2250],[690,4406],[685,6232],[675,11600],[665,17800],[650,29000],[630,47810],[605,76000],[550,144000],[500,209000],[451,285550],[414,351425],[380,420000],[331,565970],[251,774559],[162,1160000],[127,1315853],[0,2333297]],
    2023: [[720,1],[715,12],[710,38],[702,100],[690,500],[675,1000],[645,5000],[625,10000],[610,15000],[600,20000],[580,30000],[540,72000],[500,112000],[450,168000],[400,240000],[300,450000],[137,1010000],[107,1145976],[0,2038596]]
  };

  function interpolateRank(score, curve) {
    const s = Math.max(0, Math.min(720, score));
    if (s >= curve[0][0]) return curve[0][1];
    for (let i = 0; i < curve.length - 1; i++) {
      const [s1, r1] = curve[i];
      const [s2, r2] = curve[i + 1];
      if (s <= s1 && s >= s2) {
        const t = (s1 - s) / Math.max(1, (s1 - s2));
        // Log-space interpolation gives smoother exponential NEET tails
        const lr = Math.log(Math.max(1, r1)) + t * (Math.log(Math.max(1, r2)) - Math.log(Math.max(1, r1)));
        return Math.round(Math.exp(lr));
      }
    }
    return curve[curve.length - 1][1];
  }

  function estimateAir(score, model) {
    if (model !== "blend") return interpolateRank(score, RANK_CURVES[model]);
    const r26 = interpolateRank(score, RANK_CURVES[2026]);
    const r25 = interpolateRank(score, RANK_CURVES[2025]);
    const r24 = interpolateRank(score, RANK_CURVES[2024]);
    const r23 = interpolateRank(score, RANK_CURVES[2023]);
    return Math.round(r26 * 0.40 + r25 * 0.25 + r24 * 0.15 + r23 * 0.20);
  }

  /* -------------------------------------------------------------------
     5. Pure-JS Binary PDF 1.4 Generator (Zero External Libraries!)
     ------------------------------------------------------------------- */
  function escapePdfText(str) {
    return String(str || "")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function wrapPdfLine(text, maxChars = 90) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let cur = "";
    words.forEach(w => {
      if ((cur + " " + w).trim().length > maxChars) {
        if (cur) lines.push(cur);
        cur = w;
      } else {
        cur = (cur + " " + w).trim();
      }
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [""];
  }

  function generatePdfBytes(title, subtitle, blocks) {
    // blocks: array of { kind: 'h' | 'p' | 'kv' | 'rule', text?, k?, v? }
    const PAGE_W = 595, PAGE_H = 842, MARGIN = 44, LINE_H = 14;
    const pages = [];
    let ops = [];
    let y = PAGE_H - 52;

    function newPage() {
      if (ops.length) pages.push(ops.join("\n"));
      ops = [];
      // Dark Stark header bar
      ops.push("0.04 0.08 0.14 rg");
      ops.push(`0 ${PAGE_H - 42} ${PAGE_W} 42 re f`);
      ops.push("0.0 0.85 0.96 rg");
      ops.push(`0 ${PAGE_H - 44} ${PAGE_W} 2 re f`);
      ops.push("BT /F2 12 Tf 1 1 1 rg");
      ops.push(`1 0 0 1 ${MARGIN} ${PAGE_H - 27} Tm (${escapePdfText("Get AIIMS  |  " + title)}) Tj ET`);
      ops.push("BT /F1 8 Tf 0.72 0.84 0.95 rg");
      ops.push(`1 0 0 1 ${PAGE_W - 145} ${PAGE_H - 27} Tm (${escapePdfText("Built by " + CREATOR_NAME)}) Tj ET`);
      y = PAGE_H - 68;
    }

    function ensureSpace(px) {
      if (y - px < 52) newPage();
    }

    newPage();
    if (subtitle) {
      ops.push("BT /F1 9.5 Tf 0.32 0.38 0.48 rg");
      wrapPdfLine(subtitle, 96).forEach(line => {
        ops.push(`1 0 0 1 ${MARGIN} ${y} Tm (${escapePdfText(line)}) Tj`);
        y -= 13;
      });
      ops.push("ET");
      y -= 6;
    }

    blocks.forEach(b => {
      if (b.kind === "rule") {
        ensureSpace(12);
        ops.push("0.82 0.86 0.92 RG 0.6 w");
        ops.push(`${MARGIN} ${y} m ${PAGE_W - MARGIN} ${y} l S`);
        y -= 12;
      } else if (b.kind === "h") {
        ensureSpace(24);
        ops.push("BT /F2 11.5 Tf 0.05 0.25 0.38 rg");
        ops.push(`1 0 0 1 ${MARGIN} ${y} Tm (${escapePdfText(b.text)}) Tj ET`);
        y -= 17;
      } else if (b.kind === "kv") {
        const vLines = wrapPdfLine(b.v, 68);
        ensureSpace(vLines.length * LINE_H + 4);
        ops.push("BT /F2 9.2 Tf 0.14 0.18 0.26 rg");
        ops.push(`1 0 0 1 ${MARGIN} ${y} Tm (${escapePdfText(b.k + ":")}) Tj ET`);
        ops.push("BT /F1 9.2 Tf 0.22 0.26 0.34 rg");
        vLines.forEach((vl, i) => {
          ops.push(`1 0 0 1 ${MARGIN + 150} ${y - i * LINE_H} Tm (${escapePdfText(vl)}) Tj`);
        });
        ops.push("ET");
        y -= vLines.length * LINE_H + 2;
      } else if (b.kind === "p") {
        const lines = wrapPdfLine(b.text, 96);
        ensureSpace(lines.length * LINE_H + 4);
        ops.push("BT /F1 9.2 Tf 0.18 0.22 0.30 rg");
        lines.forEach((line, i) => {
          ops.push(`1 0 0 1 ${MARGIN} ${y - i * LINE_H} Tm (${escapePdfText(line)}) Tj`);
        });
        ops.push("ET");
        y -= lines.length * LINE_H + 4;
      }
    });

    if (ops.length) pages.push(ops.join("\n"));

    // Add footers to each page
    const total = pages.length;
    const finalizedStreams = pages.map((stream, idx) => {
      const footer =
        `\n0.82 0.86 0.92 RG 0.5 w ${MARGIN} 34 m ${PAGE_W - MARGIN} 34 l S` +
        `\nBT /F1 8 Tf 0.40 0.46 0.56 rg 1 0 0 1 ${MARGIN} 22 Tm (${escapePdfText("Get AIIMS  |  Built by " + CREATOR_NAME + "  |  Offline Reference PDF")}) Tj ET` +
        `\nBT /F1 8 Tf 0.40 0.46 0.56 rg 1 0 0 1 ${PAGE_W - 92} 22 Tm (${escapePdfText("Page " + (idx + 1) + " of " + total)}) Tj ET`;
      return stream + footer;
    });

    // Build valid PDF 1.4 objects with exact byte offsets
    const objs = [];
    const addObj = (body) => { objs.push(body); return objs.length; };

    const catalogId = addObj("");
    const pagesId = addObj("");
    const f1Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    const f2Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

    const pageIds = [];
    finalizedStreams.forEach(content => {
      const len = content.length;
      const contentId = addObj(`<< /Length ${len} >>\nstream\n${content}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 ${f1Id} 0 R /F2 ${f2Id} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    });

    objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objs.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i <= objs.length; i++) {
      pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return bytes;
  }

  function triggerDownload(bytes, filename, mime = "application/pdf") {
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    showToast(`Downloaded ${filename}`);
  }

  function downloadYearCutoffPdf(year) {
    const a = CUTOFF_ARCHIVE.find(x => x.year === year);
    if (!a) return;
    const blocks = [
      { kind: "h", text: `${a.exam} — Official Summary Snapshot` },
      { kind: "rule" },
      { kind: "kv", k: "Conducting Authority", v: a.authority },
      { kind: "kv", k: "Exam / Result Notes", v: a.dateNote },
      { kind: "kv", k: "Paper Pattern", v: a.format },
      { kind: "kv", k: "UR / EWS Cutoff", v: a.urCutoff },
      { kind: "kv", k: "OBC / SC / ST Cutoff", v: a.resCutoff },
      { kind: "kv", k: "UR-PwBD / PH Cutoff", v: a.pwdUr },
      { kind: "kv", k: "Reserved PwBD Cutoff", v: a.pwdRes },
      { kind: "kv", k: "Appeared Candidates", v: a.appeared },
      { kind: "kv", k: "Qualified Candidates", v: a.qualified },
      { kind: "kv", k: "Highest Score / Topper", v: a.topper },
      { kind: "kv", k: "AIIMS New Delhi Status", v: a.aiimsDelhi },
      { kind: "rule" },
      { kind: "h", text: "Key Analytical Highlights" },
      { kind: "p", text: a.highlight },
      { kind: "p", text: "Note: For 2010-2015 AIPMT era, admissions followed legacy stage-wise/15% AIQ merit lists prior to modern NTA percentile cutoffs. Always verify final seat allotment notifications on official NTA / MCC portals." }
    ];
    triggerDownload(generatePdfBytes(`${year} Cutoff Report`, `Historical NEET / AIPMT Archive (${year})`, blocks), `Get-AIIMS-Cutoff-${year}.pdf`);
    playSfx("ping");
  }

  function downloadMasterCompendiumPdf() {
    const blocks = [
      { kind: "h", text: "17-Year Historical Cutoff Overview (2010 - 2026)" },
      { kind: "p", text: "Consolidated reference covering AIPMT (2010-2015), CBSE NEET (2016-2018), and NTA NEET UG (2019-2026 including 2026 Re-Exam)." },
      { kind: "rule" }
    ];
    CUTOFF_ARCHIVE.forEach(a => {
      blocks.push({ kind: "h", text: `${a.year}  |  ${a.exam} (${a.authority})` });
      blocks.push({ kind: "kv", k: "UR / EWS", v: `${a.urCutoff}   |   Res: ${a.resCutoff}` });
      blocks.push({ kind: "kv", k: "Stats", v: `Appeared: ${a.appeared}  |  Qualified: ${a.qualified}` });
      blocks.push({ kind: "kv", k: "Topper / AIIMS", v: `${a.topper}  |  ${a.aiimsDelhi}` });
      blocks.push({ kind: "p", text: a.highlight });
      blocks.push({ kind: "rule" });
    });
    triggerDownload(generatePdfBytes("Master Cutoffs 2010-2026", "Complete 17-Year Qualifying Trends Compendium", blocks), "Get-AIIMS-Master-Cutoffs-2010-2026.pdf");
    playSfx("ping");
  }

  function downloadAiimsPdf() {
    const blocks = [
      { kind: "h", text: "All 21 AIIMS MBBS Closing Ranks (MCC Open Seat Quota)" },
      { kind: "p", text: "Comparison of MCC 2025 Round 1 vs 2026 Round 1 & Round 3 allotments. Lower rank = tougher cutoff." },
      { kind: "rule" }
    ];
    AIIMS_DATA.forEach((row, i) => {
      const r25 = row.r25 ? row.r25.toLocaleString("en-IN") : "New in 2026";
      const r3 = row.r26r3 ? row.r26r3.toLocaleString("en-IN") : "No Open Allotment";
      blocks.push({ kind: "kv", k: `${i + 1}. ${row.name}`, v: `2025 R1: ${r25}  |  2026 R1: ${row.r26.toLocaleString("en-IN")}  |  2026 R3: ${r3}` });
    });
    blocks.push({ kind: "rule" });
    blocks.push({ kind: "p", text: "2026 Government AIQ MBBS Round 1 Open Seat closed at AIR 22,342." });
    triggerDownload(generatePdfBytes("21 AIIMS Cutoff Guide", "MCC 2025 vs 2026 Round-1 & Round-3 Closing Ranks", blocks), "Get-AIIMS-21-AIIMS-Cutoffs-2025-2026.pdf");
    playSfx("ping");
  }

  function downloadActivePaperPdf() {
    const paper = state.papers.find(p => p.id === state.activePaperId) || state.papers[0];
    const qs = state.currentQuestions;
    const blocks = [
      { kind: "h", text: `${paper.title} (${qs.length} Questions)` },
      { kind: "p", text: `${paper.meta}  |  Marking Scheme: +4 correct, -1 incorrect, 0 unanswered.` },
      { kind: "rule" }
    ];
    const letters = ["A", "B", "C", "D"];
    qs.forEach((q, idx) => {
      blocks.push({ kind: "h", text: `Q${idx + 1}. [${q.subject} - ${q.chapter}]` });
      blocks.push({ kind: "p", text: q.stem });
      q.options.forEach((opt, oi) => {
        blocks.push({ kind: "p", text: `   (${letters[oi]}) ${opt}` });
      });
    });
    blocks.push({ kind: "rule" });
    blocks.push({ kind: "h", text: "Answer Key & Quick Hints" });
    qs.forEach((q, idx) => {
      blocks.push({ kind: "p", text: `Q${idx + 1}: (${letters[q.answer]}) - ${q.explain}` });
    });
    const safeName = paper.id.replace(/[^a-z0-9_-]/gi, "-");
    triggerDownload(generatePdfBytes(paper.label, paper.title, blocks), `Get-AIIMS-Paper-${safeName}.pdf`);
    playSfx("ping");
  }

  /* -------------------------------------------------------------------
     6. Web Audio HUD SFX + Web Speech API Voice Studio & Mic
     ------------------------------------------------------------------- */
  let audioCtx = null;
  function playSfx(type = "click") {
    if (!state.sfxEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === "correct") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === "wrong") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(125, now + 0.18);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === "roast") {
        osc.type = "square";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.28);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now); osc.stop(now + 0.31);
      } else if (type === "ping") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(990, now + 0.12);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now); osc.stop(now + 0.16);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(480, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now); osc.stop(now + 0.07);
      }
    } catch (_) { /* ignore autoplay restrictions */ }
  }

  let availableVoices = [];
  function populateVoices() {
    const sel = document.getElementById("voiceSelect");
    const notice = document.getElementById("drawerVoiceNotice");
    if (!("speechSynthesis" in window)) {
      sel.innerHTML = `<option value="">Speech synthesis unavailable in this browser</option>`;
      notice.textContent = "Text-to-speech is not supported in this browser, though text verdicts and SFX remain active.";
      return;
    }
    availableVoices = window.speechSynthesis.getVoices();
    if (!availableVoices.length) {
      sel.innerHTML = `<option value="">Default System Voice</option>`;
      return;
    }
    sel.innerHTML = availableVoices.map((v, i) =>
      `<option value="${i}">${v.name} (${v.lang})</option>`
    ).join("");
    const preferredIdx = availableVoices.findIndex(v => /en-IN/i.test(v.lang)) >= 0
      ? availableVoices.findIndex(v => /en-IN/i.test(v.lang))
      : availableVoices.findIndex(v => /en-/i.test(v.lang));
    if (preferredIdx >= 0 && state.voiceIndex === null) {
      state.voiceIndex = preferredIdx;
    }
    if (state.voiceIndex !== null && sel.options[state.voiceIndex]) sel.value = String(state.voiceIndex);
  }

  function setMentorSpeaking(active, isRoast = false) {
    const stage = document.getElementById("mentorStage");
    const dot = document.getElementById("voiceStatusDot");
    const badge = document.getElementById("mentorMoodBadge");
    stage.classList.toggle("speaking", active);
    dot.classList.toggle("speaking", active);
    if (isRoast) {
      stage.classList.add("roasting");
      badge.textContent = "ROASTING";
      setTimeout(() => stage.classList.remove("roasting"), 3400);
    } else if (active) {
      badge.textContent = "SPEAKING";
    } else {
      badge.textContent = "READY";
    }
  }

  function speakText(text, { force = false, roast = false } = {}) {
    if (!text) return;
    if (!force && !state.autoSpeak) {
      if (roast) setMentorSpeaking(false, true);
      return;
    }
    if (!("speechSynthesis" in window)) {
      if (roast) setMentorSpeaking(false, true);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      if (state.voiceIndex !== null && availableVoices[state.voiceIndex]) {
        utt.voice = availableVoices[state.voiceIndex];
      }
      utt.rate = state.voiceRate;
      utt.pitch = state.voicePitch;
      utt.onstart = () => setMentorSpeaking(true, roast);
      utt.onend = () => setMentorSpeaking(false, false);
      utt.onerror = () => setMentorSpeaking(false, false);
      window.speechSynthesis.speak(utt);
    } catch (_) {
      setMentorSpeaking(false, false);
    }
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function mentorSay(text, { roast = false, force = false } = {}) {
    document.getElementById("mentorQuote").textContent = `"${text}"`;
    if (roast) playSfx("roast");
    speakText(text, { roast, force });
  }

  /* Mic SpeechRecognition */
  function startMicCommand(targetLabelId) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const out = document.getElementById(targetLabelId);
    if (!SR) {
      out.textContent = "Voice recognition needs Chrome / Edge HTTPS or localhost. Try the quick buttons instead!";
      showToast("Voice recognition unsupported here");
      return;
    }
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    out.textContent = "Listening... speak a command now.";
    playSfx("ping");
    rec.onresult = (ev) => {
      const cmd = (ev.results[0][0].transcript || "").toLowerCase().trim();
      out.textContent = `Heard: "${cmd}"`;
      handleVoiceCommand(cmd);
    };
    rec.onerror = (ev) => {
      out.textContent = `Mic error: ${ev.error}. Please allow microphone permission or type directly.`;
    };
    rec.start();
  }

  function handleVoiceCommand(cmd) {
    if (cmd.includes("roast")) {
      mentorSay(pickRandom(MENTOR_LINES[state.persona].roasts), { roast: true, force: true });
    } else if (cmd.includes("pep") || cmd.includes("motivate")) {
      mentorSay(pickRandom(MENTOR_LINES[state.persona].peps), { force: true });
    } else if (cmd.includes("next")) {
      moveQuestion(1);
    } else if (cmd.includes("prev") || cmd.includes("back")) {
      moveQuestion(-1);
    } else if (cmd.includes("whiteboard") || cmd.includes("solve") || cmd.includes("board")) {
      setWorkspaceLayout("split");
      document.getElementById("workspace").scrollIntoView({ behavior: "smooth" });
      if (!isAnswerOpen(getActiveQuestion())) showLockedToast();
      loadQuestionToBoard(getActiveQuestion(), true, true);
    } else if (cmd.includes("rank") || cmd.includes("predict")) {
      const numMatch = cmd.match(/\b([0-6]?\d{2}|7[0-1]\d|720)\b/);
      if (numMatch) {
        setPredictorScore(parseInt(numMatch[1], 10));
      }
      document.getElementById("predictor").scrollIntoView({ behavior: "smooth" });
      runPrediction(true);
    } else if (/\bscore\s+(\d{1,3})\b/.test(cmd)) {
      const sc = parseInt(cmd.match(/\bscore\s+(\d{1,3})\b/)[1], 10);
      setPredictorScore(Math.min(720, Math.max(0, sc)));
      document.getElementById("predictor").scrollIntoView({ behavior: "smooth" });
      runPrediction(true);
    } else if (cmd.includes("download") && /20\d{2}/.test(cmd)) {
      const yr = parseInt(cmd.match(/(20\d{2})/)[1], 10);
      downloadYearCutoffPdf(yr);
    } else {
      mentorSay(`I heard "${cmd}". Try saying: roast me, next question, solve whiteboard, or score 640!`, { force: true });
    }
  }

  /* -------------------------------------------------------------------
     7. Animated HiDPI Whiteboard Tutor + Concept Diagrams + Freehand Ink
     ------------------------------------------------------------------- */
  const wbCanvas = document.getElementById("whiteboardCanvas");
  const wbCtx = wbCanvas.getContext("2d");
  const WB_W = 640, WB_H = 460;
  let wbDpr = 1;
  let wbTheme = "chalk";
  let wbCurrentQ = null;
  let wbStepShown = 0;
  let wbAnimTimer = null;
  let wbDrawMode = false;
  let wbIsDrawing = false;
  let wbStrokes = [];
  let wbActiveStroke = null;

  const WB_THEMES = {
    chalk: { bg: "#0d1b15", grid: "rgba(255,255,255,0.04)", fg: "#e9f6ee", accent: "#00e5ff", gold: "#f5b841", box: "rgba(0,229,255,0.12)" },
    blueprint: { bg: "#071324", grid: "rgba(0,229,255,0.09)", fg: "#e5f6ff", accent: "#00e5ff", gold: "#fbbf24", box: "rgba(245,184,65,0.14)" },
    light: { bg: "#f8fafc", grid: "rgba(15,23,42,0.06)", fg: "#0f172a", accent: "#0284c7", gold: "#b45309", box: "rgba(2,132,199,0.1)" }
  };

  function setupWbHiDpi() {
    wbDpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    wbCanvas.width = WB_W * wbDpr;
    wbCanvas.height = WB_H * wbDpr;
    wbCtx.setTransform(wbDpr, 0, 0, wbDpr, 0, 0);
    renderWhiteboard();
  }

  function wrapCanvasText(ctx, text, x, y, maxW, lineH) {
    const words = String(text || "").split(" ");
    let line = "", cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, cy);
        line = words[i];
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line) { ctx.fillText(line, x, cy); cy += lineH; }
    return cy;
  }

  function drawConceptDiagram(ctx, kind, x, y, w, h, th) {
    ctx.save();
    ctx.strokeStyle = th.accent;
    ctx.fillStyle = th.gold;
    ctx.lineWidth = 2;
    // Frame
    ctx.fillStyle = wbTheme === "light" ? "rgba(15,23,42,0.03)" : "rgba(255,255,255,0.03)";
    ctx.strokeStyle = wbTheme === "light" ? "rgba(15,23,42,0.18)" : "rgba(0,229,255,0.28)";
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();

    const cx = x + w / 2, cy = y + h / 2;
    ctx.strokeStyle = th.accent;
    ctx.fillStyle = th.gold;
    if (kind === "circuit") {
      ctx.beginPath();
      ctx.moveTo(x + 18, cy); ctx.lineTo(x + 44, cy);
      ctx.lineTo(x + 50, cy - 10); ctx.lineTo(x + 60, cy + 10); ctx.lineTo(x + 70, cy - 10); ctx.lineTo(x + 80, cy + 10); ctx.lineTo(x + 86, cy);
      ctx.lineTo(x + w - 18, cy);
      ctx.stroke();
      ctx.fillRect(x + 16, cy - 4, 6, 8);
      ctx.fillRect(x + w - 22, cy - 4, 6, 8);
    } else if (kind === "lens") {
      ctx.beginPath(); ctx.moveTo(x + 14, cy); ctx.lineTo(x + w - 14, cy); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, 8, h * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = th.gold;
      ctx.beginPath(); ctx.moveTo(x + 26, cy - 16); ctx.lineTo(cx, cy - 16); ctx.lineTo(x + w - 22, cy + 16); ctx.stroke();
    } else if (kind === "dna") {
      for (let i = 0; i < w - 28; i += 4) {
        const px = x + 14 + i;
        const s = Math.sin(i * 0.085) * 16;
        ctx.fillStyle = th.accent; ctx.fillRect(px, cy + s - 1, 2.5, 2.5);
        ctx.fillStyle = th.gold; ctx.fillRect(px, cy - s - 1, 2.5, 2.5);
        if (i % 12 === 0) {
          ctx.strokeStyle = "rgba(148,163,184,0.45)";
          ctx.beginPath(); ctx.moveTo(px, cy + s); ctx.lineTo(px, cy - s); ctx.stroke();
        }
      }
    } else if (kind === "cell") {
      ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.34, h * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = th.gold;
      ctx.beginPath(); ctx.arc(cx - 8, cy, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 18, cy - 8, 5, 0, Math.PI * 2); ctx.fill();
    } else if (kind === "curve") {
      ctx.strokeStyle = th.fg;
      ctx.beginPath(); ctx.moveTo(x + 16, y + 12); ctx.lineTo(x + 16, y + h - 12); ctx.lineTo(x + w - 14, y + h - 12); ctx.stroke();
      ctx.strokeStyle = th.accent;
      ctx.beginPath(); ctx.moveTo(x + 18, y + h - 14); ctx.bezierCurveTo(x + 42, y + 16, x + w - 42, y + 14, x + w - 18, y + 20); ctx.stroke();
    } else if (kind === "pendulum") {
      ctx.beginPath(); ctx.moveTo(cx - 24, y + 12); ctx.lineTo(cx + 24, y + 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, y + 12); ctx.lineTo(cx + 22, y + h - 22); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 22, y + h - 18, 9, 0, Math.PI * 2); ctx.fill();
    } else {
      // atom / bond / field / vector fallback
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, cy, 34, 13, 0.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, 34, 13, -0.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  function renderWhiteboard() {
    const th = WB_THEMES[wbTheme];
    wbCtx.fillStyle = th.bg;
    wbCtx.fillRect(0, 0, WB_W, WB_H);

    // Subtle grid
    wbCtx.strokeStyle = th.grid;
    wbCtx.lineWidth = 1;
    for (let gx = 24; gx < WB_W; gx += 24) {
      wbCtx.beginPath(); wbCtx.moveTo(gx, 0); wbCtx.lineTo(gx, WB_H); wbCtx.stroke();
    }
    for (let gy = 24; gy < WB_H; gy += 24) {
      wbCtx.beginPath(); wbCtx.moveTo(0, gy); wbCtx.lineTo(WB_W, gy); wbCtx.stroke();
    }

    const q = wbCurrentQ;
    if (!q) {
      wbCtx.fillStyle = th.accent;
      wbCtx.font = "bold 20px Segoe UI, system-ui, sans-serif";
      wbCtx.fillText("Get AIIMS  •  Live Whiteboard Tutor", 36, 90);
      wbCtx.fillStyle = th.fg;
      wbCtx.font = "14px Segoe UI, system-ui, sans-serif";
      wbCtx.fillText("Pick any question on the left and press 'Send to Whiteboard'", 36, 126);
      wbCtx.fillText("or toggle Freehand Pen below to scribble rough work.", 36, 150);
    } else {
      // Header bar
      wbCtx.fillStyle = th.accent;
      wbCtx.font = "bold 12px Segoe UI, system-ui, sans-serif";
      wbCtx.fillText(`${q.subject.toUpperCase()}  •  ${q.chapter.toUpperCase()}  •  ${q.diff.toUpperCase()}`, 26, 30);

      // Divider
      wbCtx.strokeStyle = th.accent;
      wbCtx.globalAlpha = 0.35;
      wbCtx.beginPath(); wbCtx.moveTo(26, 39); wbCtx.lineTo(WB_W - 26, 39); wbCtx.stroke();
      wbCtx.globalAlpha = 1;

      // Question stem (left of diagram)
      wbCtx.fillStyle = th.fg;
      wbCtx.font = "bold 14.5px Segoe UI, system-ui, sans-serif";
      let cy = wrapCanvasText(wbCtx, q.stem, 26, 62, 430, 20);
      drawConceptDiagram(wbCtx, q.diag || "atom", 472, 48, 142, 80, th);

      // Animated Derivation Steps
      cy = Math.max(cy + 14, 144);
      wbCtx.fillStyle = th.gold;
      wbCtx.font = "bold 12px Segoe UI, system-ui, sans-serif";
      wbCtx.fillText("STEP-BY-STEP DERIVATION", 26, cy);
      cy += 22;

      const shown = q.steps.slice(0, wbStepShown);
      wbCtx.font = "14px ui-monospace, Consolas, Menlo, monospace";
      shown.forEach((step, idx) => {
        const isLast = idx === wbStepShown - 1;
        wbCtx.fillStyle = isLast ? th.accent : th.fg;
        wbCtx.fillText(`${idx + 1}.`, 28, cy);
        cy = wrapCanvasText(wbCtx, step, 52, cy, WB_W - 82, 20) + 6;
      });

      // Final answer box when all steps shown
      if (wbStepShown >= q.steps.length) {
        const letters = ["A", "B", "C", "D"];
        const ansText = `Final Answer: (${letters[q.answer]}) ${q.options[q.answer]}`;
        const boxY = Math.min(cy + 10, WB_H - 76);
        wbCtx.fillStyle = th.box;
        wbCtx.strokeStyle = th.gold;
        wbCtx.lineWidth = 1.8;
        wbCtx.beginPath();
        wbCtx.roundRect(26, boxY, WB_W - 52, 48, 10);
        wbCtx.fill(); wbCtx.stroke();
        wbCtx.fillStyle = th.gold;
        wbCtx.font = "bold 15px Segoe UI, system-ui, sans-serif";
        wbCtx.fillText(ansText.slice(0, 68), 42, boxY + 29);
      }

      // Watermark
      wbCtx.fillStyle = th.fg;
      wbCtx.globalAlpha = 0.28;
      wbCtx.font = "10px Segoe UI, sans-serif";
      wbCtx.fillText(`Get AIIMS • Built by ${CREATOR_NAME}`, 26, WB_H - 14);
      wbCtx.globalAlpha = 1;
    }

    // Freehand ink strokes overlay
    wbStrokes.forEach(s => {
      if (s.pts.length < 2) return;
      wbCtx.save();
      wbCtx.strokeStyle = s.color;
      wbCtx.lineWidth = 2.6;
      wbCtx.lineCap = "round";
      wbCtx.lineJoin = "round";
      wbCtx.beginPath();
      wbCtx.moveTo(s.pts[0].x, s.pts[0].y);
      for (let i = 1; i < s.pts.length; i++) wbCtx.lineTo(s.pts[i].x, s.pts[i].y);
      wbCtx.stroke();
      wbCtx.restore();
    });
  }

  function updateWbDom() {
    const ind = document.getElementById("boardStepIndicator");
    const list = document.getElementById("boardStepList");
    const title = document.getElementById("boardTitle");
    if (!wbCurrentQ) {
      ind.textContent = "Step 0 / 0";
      return;
    }
    title.textContent = `${wbCurrentQ.subject}: ${wbCurrentQ.chapter}`;
    ind.textContent = `Step ${wbStepShown} / ${wbCurrentQ.steps.length}`;
    const letters = ["A", "B", "C", "D"];
    let html = wbCurrentQ.steps.map((s, i) =>
      `<div class="wb-step-row ${i < wbStepShown ? (i === wbStepShown - 1 ? "active-step" : "") : "hidden"}"><strong>${i + 1}.</strong> ${s}</div>`
    ).join("");
    if (wbStepShown >= wbCurrentQ.steps.length) {
      html += `<div class="wb-step-row active-step"><strong>Answer (${letters[wbCurrentQ.answer]}):</strong> ${wbCurrentQ.options[wbCurrentQ.answer]}</div>`;
    }
    list.innerHTML = html || "Click <strong>Solve &amp; Animate</strong> to reveal steps.";
  }

  /* ---- Answer lock: the whiteboard stays closed until an option is pressed ----
     (in Exam mode it stays closed until the paper is submitted) */
  function isAnswerOpen(q) {
    return state.submitted || (state.mode === "practice" && state.responses[q.id] !== undefined);
  }

  // Show or hide the whiteboard by adding or removing a CSS class
  function setBoardOpen(open) {
    const grid = document.getElementById("dualWorkspace");
    const wasClosed = grid.classList.contains("board-closed");
    grid.classList.toggle("board-closed", !open);
    if (open && wasClosed) setupWbHiDpi();   // redraw now that it is visible
    if (!open) clearInterval(wbAnimTimer);   // stop any running animation
  }

  // Message for buttons pressed while the answer is still locked
  function showLockedToast() {
    showToast(state.mode === "exam" ? "Answers open after you submit the paper" : "Pick an option first");
  }

  function loadQuestionToBoard(q, animate = true, speak = false) {
    if (!q) return;
    if (!isAnswerOpen(q)) return;            // no answer before an option is pressed
    clearInterval(wbAnimTimer);
    wbCurrentQ = q;
    wbStepShown = animate ? 1 : q.steps.length;
    renderWhiteboard();
    updateWbDom();
    if (animate && q.steps.length > 1) {
      wbAnimTimer = setInterval(() => {
        if (wbStepShown < q.steps.length) {
          wbStepShown++;
          renderWhiteboard();
          updateWbDom();
        } else {
          clearInterval(wbAnimTimer);
        }
      }, 650);
    }
    if (speak) {
      const letters = ["A", "B", "C", "D"];
      const speech = `${q.subject}, ${q.chapter}. Steps: ${q.steps.join(". ")}. Final answer is option ${letters[q.answer]}, ${q.options[q.answer]}.`;
      speakText(speech, { force: true });
    }
  }

  function canvasCoords(ev) {
    const rect = wbCanvas.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * WB_W,
      y: ((clientY - rect.top) / rect.height) * WB_H
    };
  }

  /* -------------------------------------------------------------------
     8. App State, Persistence & Exam Engine
     ------------------------------------------------------------------- */
  const state = {
    papers: buildPaperPresets(),
    activePaperId: "yr-2026",
    currentQuestions: [],
    filteredIndices: [],
    activeFilterSub: "All",
    activePos: 0,
    mode: "practice",
    responses: {}, // qId -> chosen option index
    marked: {},    // qId -> true
    visited: {},   // qId -> true
    submitted: false,
    timerSec: 180 * 60,
    timerRunning: false,
    timerHandle: null,
    persona: "kanglish",
    autoSpeak: true,
    sfxEnabled: true,
    voiceRate: 1.02,
    voicePitch: 0.95,
    voiceIndex: null,
    predScore: 625,
    predCategory: "UR",
    predModel: "blend",
    customPapers: []
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.persona && MENTOR_LINES[saved.persona]) state.persona = saved.persona;
      if (typeof saved.autoSpeak === "boolean") state.autoSpeak = saved.autoSpeak;
      if (typeof saved.sfxEnabled === "boolean") state.sfxEnabled = saved.sfxEnabled;
      if (typeof saved.voiceRate === "number") state.voiceRate = saved.voiceRate;
      if (typeof saved.voicePitch === "number") state.voicePitch = saved.voicePitch;
      if (typeof saved.predScore === "number") state.predScore = saved.predScore;
      if (Array.isArray(saved.customPapers)) {
        state.customPapers = saved.customPapers;
        saved.customPapers.forEach(cp => state.papers.push(cp));
      }
    } catch (_) { /* ignore corrupted storage */ }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        persona: state.persona,
        autoSpeak: state.autoSpeak,
        sfxEnabled: state.sfxEnabled,
        voiceRate: state.voiceRate,
        voicePitch: state.voicePitch,
        predScore: state.predScore,
        customPapers: state.customPapers
      }));
    } catch (_) { /* ignore quota errors */ }
  }

  function renderPaperControls() {
    const sel = document.getElementById("paperSelect");
    sel.innerHTML = state.papers.map(p => `<option value="${p.id}">${p.label} — ${p.title}</option>`).join("");
    sel.value = state.activePaperId;

    const pillsWrap = document.getElementById("paperQuickPills");
    const quickIds = ["yr-2026","yr-2025","yr-2024","yr-2023","yr-2022","yr-2020","yr-2019","yr-2016","yr-2014","yr-2010","mock-alpha","mock-beta","mock-gamma"];
    pillsWrap.innerHTML = quickIds.map(id => {
      const p = state.papers.find(x => x.id === id);
      if (!p) return "";
      return `<button type="button" class="year-pill ${id === state.activePaperId ? "active" : ""}" data-paper-id="${id}">${p.label}</button>`;
    }).join("");
  }

  function loadPaper(paperId) {
    const paper = state.papers.find(p => p.id === paperId) || state.papers[0];
    state.activePaperId = paper.id;
    state.currentQuestions = getQuestionsForPaper(paper);
    state.activeFilterSub = "All";
    state.responses = {};
    state.marked = {};
    state.visited = {};
    state.submitted = false;
    state.activePos = 0;
    document.getElementById("scorecardPanel").classList.add("hidden");
    document.getElementById("activePaperTitle").textContent = paper.title;
    document.getElementById("activePaperMeta").textContent = paper.meta;
    document.querySelectorAll(".sub-tab[data-subject]").forEach(b => b.classList.toggle("active", b.dataset.subject === "All"));
    rebuildFiltered();
    renderPaperControls();
    renderQuestion();
    renderPalette();
    loadQuestionToBoard(getActiveQuestion(), false, false);
  }

  function rebuildFiltered() {
    state.filteredIndices = state.currentQuestions
      .map((q, idx) => (state.activeFilterSub === "All" || q.subject === state.activeFilterSub ? idx : -1))
      .filter(idx => idx >= 0);
    if (!state.filteredIndices.length) {
      state.filteredIndices = state.currentQuestions.map((_, i) => i);
      state.activeFilterSub = "All";
    }
    state.activePos = 0;
  }

  function getActiveQuestion() {
    const realIdx = state.filteredIndices[state.activePos] ?? 0;
    return state.currentQuestions[realIdx];
  }

  function renderQuestion() {
    const q = getActiveQuestion();
    if (!q) return;
    state.visited[q.id] = true;

    document.getElementById("qSubjectBadge").textContent = q.subject;
    document.getElementById("qChapterBadge").textContent = q.chapter;
    document.getElementById("qDiffBadge").textContent = q.diff || "Core";
    document.getElementById("qCounter").textContent = `Q ${state.activePos + 1} / ${state.filteredIndices.length}`;
    document.getElementById("qStem").textContent = q.stem;

    const chosen = state.responses[q.id];
    const reveal = (state.mode === "practice" && chosen !== undefined) || state.submitted;
    const letters = ["A", "B", "C", "D"];

    const optWrap = document.getElementById("qOptions");
    optWrap.innerHTML = q.options.map((opt, idx) => {
      const cls = ["opt-btn"];
      if (chosen === idx) cls.push("selected");
      if (reveal) {
        if (idx === q.answer) cls.push("correct");
        else if (chosen === idx && chosen !== q.answer) cls.push("wrong");
      }
      return `<button type="button" class="${cls.join(" ")}" data-opt="${idx}"><span class="opt-key">${letters[idx]}</span><span>${opt}</span></button>`;
    }).join("");

    const fb = document.getElementById("qFeedback");
    if (reveal) {
      const isOk = chosen === q.answer;
      fb.className = `q-feedback ${isOk ? "ok" : "bad"}`;
      document.getElementById("qFeedbackVerdict").textContent = chosen === undefined ? "Unattempted" : (isOk ? "Correct!" : "Incorrect");
      document.getElementById("qFeedbackMarks").textContent = chosen === undefined ? "0 Marks" : (isOk ? "+4 Marks" : "-1 Mark");
      document.getElementById("qFeedbackExplanation").textContent = q.explain;
      document.getElementById("qMentorNote").textContent =
        isOk ? pickRandom(MENTOR_LINES[state.persona].correct) : pickRandom(MENTOR_LINES[state.persona].wrong);
    } else {
      fb.className = "q-feedback hidden";
    }

    setBoardOpen(reveal);
    if (reveal && wbCurrentQ !== q) loadQuestionToBoard(q, false, false);
    renderPalette();
  }

  function selectOption(optIdx) {
    const q = getActiveQuestion();
    if (!q || state.submitted) return;
    state.responses[q.id] = optIdx;
    const isCorrect = optIdx === q.answer;
    if (state.mode === "practice") {
      playSfx(isCorrect ? "correct" : "wrong");
      const line = isCorrect ? pickRandom(MENTOR_LINES[state.persona].correct) : pickRandom(MENTOR_LINES[state.persona].wrong);
      mentorSay(line, { roast: !isCorrect });
      renderQuestion();
      loadQuestionToBoard(q, true, false);
      // On phones the board is below the question, so scroll to it
      if (window.innerWidth <= 1080) {
        document.getElementById("boardPane").scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } else {
      playSfx("click");
      renderQuestion();
    }
  }

  function moveQuestion(delta) {
    const next = state.activePos + delta;
    if (next >= 0 && next < state.filteredIndices.length) {
      state.activePos = next;
      playSfx("click");
      renderQuestion();
      loadQuestionToBoard(getActiveQuestion(), false, false);
    }
  }

  function computeMetrics() {
    let correct = 0, wrong = 0, unattempted = 0;
    state.currentQuestions.forEach(q => {
      const r = state.responses[q.id];
      if (r === undefined) unattempted++;
      else if (r === q.answer) correct++;
      else wrong++;
    });
    const score = correct * 4 - wrong;
    const maxScore = state.currentQuestions.length * 4;
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    return { correct, wrong, unattempted, score, maxScore, attempted, accuracy };
  }

  function renderPalette() {
    const grid = document.getElementById("paletteGrid");
    grid.innerHTML = state.filteredIndices.map((realIdx, pos) => {
      const q = state.currentQuestions[realIdx];
      const ans = state.responses[q.id] !== undefined;
      const mk = !!state.marked[q.id];
      const vis = !!state.visited[q.id];
      const cls = ["pal-num"];
      if (pos === state.activePos) cls.push("current");
      if (ans && mk) cls.push("ans-marked");
      else if (ans) cls.push("answered");
      else if (mk) cls.push("marked");
      else if (vis) cls.push("visited");
      return `<button type="button" class="${cls.join(" ")}" data-pos="${pos}">${pos + 1}</button>`;
    }).join("");

    const m = computeMetrics();
    document.getElementById("liveScoreMini").textContent =
      state.mode === "exam" && !state.submitted
        ? `Attempted: ${m.attempted} / ${state.currentQuestions.length}`
        : `Score: ${m.score}/${m.maxScore} | Attempted: ${m.attempted} | Acc: ${m.accuracy}%`;
  }

  function submitExam() {
    state.submitted = true;
    stopTimer();
    const m = computeMetrics();
    const scPanel = document.getElementById("scorecardPanel");
    scPanel.classList.remove("hidden");
    const projected720 = Math.round((m.score / Math.max(1, m.maxScore)) * 720);
    document.getElementById("scHeading").textContent = `Scorecard: ${m.score} / ${m.maxScore}`;
    document.getElementById("scorecardStats").innerHTML = `
      <div class="sc-tile"><strong>${m.correct}</strong><span>Correct (+${m.correct * 4})</span></div>
      <div class="sc-tile"><strong>${m.wrong}</strong><span>Wrong (-${m.wrong})</span></div>
      <div class="sc-tile"><strong>${m.unattempted}</strong><span>Skipped</span></div>
      <div class="sc-tile"><strong>${m.accuracy}%</strong><span>Accuracy</span></div>
      <div class="sc-tile"><strong>${Math.max(0, projected720)}/720</strong><span>Scaled Est.</span></div>
    `;
    renderQuestion();
    const msg = `Exam complete! You scored ${m.score} out of ${m.maxScore} with ${m.accuracy}% accuracy. Projected full-scale score is ${Math.max(0, projected720)} out of 720.`;
    mentorSay(msg, { roast: m.accuracy < 55 });
  }

  function updateTimerDisplay() {
    const mm = String(Math.floor(state.timerSec / 60)).padStart(2, "0");
    const ss = String(state.timerSec % 60).padStart(2, "0");
    document.getElementById("examTimerDisplay").textContent = `${mm}:${ss}`;
  }

  function stopTimer() {
    state.timerRunning = false;
    clearInterval(state.timerHandle);
    document.getElementById("timerToggleBtn").textContent = "Start";
  }

  function toggleTimer() {
    if (state.timerRunning) {
      stopTimer();
      return;
    }
    state.timerRunning = true;
    document.getElementById("timerToggleBtn").textContent = "Pause";
    state.timerHandle = setInterval(() => {
      if (state.timerSec > 0) {
        state.timerSec--;
        updateTimerDisplay();
      } else {
        stopTimer();
        submitExam();
      }
    }, 1000);
  }

  function setWorkspaceLayout(mode) {
    const grid = document.getElementById("dualWorkspace");
    grid.className = `dual-grid layout-${mode}`;
    document.querySelectorAll(".seg-btn[data-layout]").forEach(b => b.classList.toggle("active", b.dataset.layout === mode));
    setTimeout(setupWbHiDpi, 60);
  }

  /* -------------------------------------------------------------------
     9. Rank Predictor, SVG Curve Chart & 21 AIIMS Table
     ------------------------------------------------------------------- */
  function setPredictorScore(val) {
    const clamped = Math.max(0, Math.min(720, Math.round(Number(val) || 0)));
    state.predScore = clamped;
    document.getElementById("predScoreSlider").value = String(clamped);
    document.getElementById("predScoreInput").value = String(clamped);
    document.getElementById("predScoreBadge").textContent = `${clamped} / 720`;
    savePersisted();
  }

  function getQualThreshold(cat) {
    if (cat === "UR" || cat === "EWS") return 213;
    if (cat === "PwBD") return 194;
    return 177;
  }

  function getCatMultiplier(cat) {
    // Approximate seat-pool relaxation factor vs Open Seat AIR (display disclaimer on UI)
    return { UR: 1, EWS: 1.45, OBC: 1.35, SC: 6.5, ST: 11.0, PwBD: 22.0 }[cat] || 1;
  }

  function runPrediction(speakVerdict = false) {
    const score = state.predScore;
    const cat = document.getElementById("predCategory").value;
    const model = document.getElementById("predModel").value;
    state.predCategory = cat;
    state.predModel = model;

    const air = estimateAir(score, model);
    const low = Math.max(1, Math.round(air * 0.86));
    const high = Math.min(2333297, Math.round(air * 1.15));
    const denom = model === "2024" ? 2333297 : model === "2025" ? 2209318 : model === "2023" ? 2038596 : 1999895;
    const pct = Math.max(0, Math.min(99.999, ((denom - air) / denom) * 100));
    const qualCut = getQualThreshold(cat);
    const qualified = score >= qualCut;

    document.getElementById("predAirRange").textContent =
      air < 200 ? `AIR ${Math.max(1, Math.round(air * 0.8))} – ${Math.round(air * 1.3)}` : `~${low.toLocaleString("en-IN")} – ${high.toLocaleString("en-IN")}`;
    document.getElementById("predPercentile").textContent = `${pct.toFixed(2)}%ile`;
    document.getElementById("predQualStatus").textContent = qualified ? "QUALIFIED" : "BELOW CUTOFF";
    document.getElementById("predQualStatus").style.color = qualified ? "var(--green)" : "var(--red)";

    const mult = getCatMultiplier(cat);
    const effOpenAir = air / mult;
    let zone = "", msg = "";
    if (effOpenAir <= 55) {
      zone = "AIIMS New Delhi Contender!";
      msg = `At ${score}/720 (${cat}), you're tracking right inside AIIMS New Delhi territory (2026 R1 Open closed at AIR 51). Lock down silly errors!`;
    } else if (effOpenAir <= 1000) {
      zone = "Tier-1 AIIMS Zone (AIR <= 1,000)";
      msg = `Strong shots at Jodhpur, Rishikesh, Bhopal, Bhubaneswar & Nagpur. Keep Chemistry/Biology near flawless for top-5 AIIMS.`;
    } else if (effOpenAir <= 3810) {
      zone = "All-AIIMS Reach / Safe Zone (21 Institutes)";
      msg = `Solid shot across Raipur, Mangalagiri, Patna, Bathinda, Bibinagar, Gorakhpur, Kalyani, Bilaspur, Guwahati, Madurai & Rewari.`;
    } else if (effOpenAir <= 22342) {
      zone = "Government MBBS (AIQ) Zone";
      msg = `Outside 2026 R1 AIIMS Open closing (3,810), yet comfortably inside 2026 AIQ Government MBBS Open R1 closing (AIR 22,342)!`;
    } else if (qualified) {
      zone = "Qualified — State / Private / BDS / AYUSH Strategy";
      msg = `Push +60 to +120 marks on your next mock cycle via NCERT revisions & Whiteboard drills to break into Govt MBBS range.`;
    } else {
      zone = "Below 2026 Re-Exam Qualifying Floor";
      msg = `Current score falls below the 2026 ${cat} qualifying mark (${qualCut}). Switch to Practice Mode + Kanglish mentor for a fresh climb!`;
    }

    document.getElementById("predZoneTitle").textContent = zone;
    document.getElementById("predVerdictText").textContent = msg;

    renderRankChart(score, air);
    renderAiimsTable(effOpenAir);
    if (speakVerdict) {
      mentorSay(`${zone}. Estimated rank around ${air.toLocaleString("en-IN")}. ${msg}`, { roast: effOpenAir > 22342, force: true });
    }
  }

  function renderRankChart(userScore, userAir) {
    const svg = document.getElementById("rankChartSvg");
    const W = 600, H = 220, padL = 56, padR = 18, padT = 16, padB = 30;
    const minS = 200, maxS = 720;
    const sx = (s) => padL + ((s - minS) / (maxS - minS)) * (W - padL - padR);
    // Log Y from rank 1 (top) to 1,200,000 (bottom)
    const logMax = Math.log10(1200000);
    const sy = (r) => padT + (Math.log10(Math.max(1, Math.min(1200000, r))) / logMax) * (H - padT - padB);

    let grid = "";
    [1, 100, 1000, 10000, 100000, 1000000].forEach(rk => {
      const y = sy(rk);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="3 4"/>`;
      const lbl = rk >= 100000 ? `${rk / 100000}L` : rk >= 1000 ? `${rk / 1000}k` : String(rk);
      grid += `<text x="${padL - 8}" y="${y + 4}" fill="#889ab5" font-size="10" text-anchor="end">${lbl}</text>`;
    });
    [200, 300, 400, 500, 600, 700].forEach(sc => {
      const x = sx(sc);
      grid += `<text x="${x}" y="${H - 10}" fill="#889ab5" font-size="10" text-anchor="middle">${sc}</text>`;
    });

    function buildPath(yr) {
      const pts = [];
      for (let s = 210; s <= 715; s += 15) {
        pts.push(`${sx(s).toFixed(1)},${sy(interpolateRank(s, RANK_CURVES[yr])).toFixed(1)}`);
      }
      return pts.join(" ");
    }

    const ux = sx(Math.max(minS, Math.min(maxS, userScore)));
    const uy = sy(userAir);
    svg.innerHTML =
      grid +
      `<polyline fill="none" stroke="#a78bfa" stroke-width="2" opacity="0.85" points="${buildPath(2024)}"/>` +
      `<polyline fill="none" stroke="#f5b841" stroke-width="2" opacity="0.9" points="${buildPath(2025)}"/>` +
      `<polyline fill="none" stroke="#00e5ff" stroke-width="2.5" points="${buildPath(2026)}"/>` +
      `<line x1="${ux}" y1="${padT}" x2="${ux}" y2="${H - padB}" stroke="#ef4444" stroke-dasharray="4 3" opacity="0.75"/>` +
      `<circle cx="${ux}" cy="${uy}" r="5.5" fill="#ef4444" stroke="#fff" stroke-width="1.8"/>` +
      `<text x="${Math.min(W - 88, Math.max(padL + 6, ux + 8))}" y="${Math.max(padT + 14, uy - 8)}" fill="#fff" font-size="10.5" font-weight="700">${userScore} -> #${userAir >= 1000 ? (userAir / 1000).toFixed(1) + "k" : userAir}</text>`;
  }

  function renderAiimsTable(effOpenAir) {
    const query = (document.getElementById("aiimsSearchInput").value || "").toLowerCase().trim();
    const band = document.getElementById("aiimsBandFilter").value;
    const body = document.getElementById("aiimsTableBody");
    const rows = AIIMS_DATA.filter(r =>
      (band === "all" || r.band === band) &&
      (!query || r.name.toLowerCase().includes(query))
    );
    body.innerHTML = rows.map((r, i) => {
      const r25Str = r.r25 ? r.r25.toLocaleString("en-IN") : "New";
      const r26r3Str = r.r26r3 ? r.r26r3.toLocaleString("en-IN") : "No open allotment";
      let shiftHtml = "—";
      if (r.r25) {
        const diff = Math.round(((r.r26 - r.r25) / r.r25) * 100);
        shiftHtml = diff < 0
          ? `<span class="shift-up">${diff}% tighter</span>`
          : `<span class="shift-down">+${diff}% easier</span>`;
      }
      const status = effOpenAir <= r.r26 * 0.95
        ? `<span class="status-pill status-safe">Safe</span>`
        : effOpenAir <= (r.r26r3 || r.r26) * 1.12
          ? `<span class="status-pill status-target">Target</span>`
          : `<span class="status-pill status-reach">Reach</span>`;
      return `<tr>
        <td>${i + 1}</td>
        <td><strong>${r.name}</strong></td>
        <td>${r25Str}</td>
        <td><strong>${r.r26.toLocaleString("en-IN")}</strong></td>
        <td>${shiftHtml}</td>
        <td>${r26r3Str}</td>
        <td>${status}</td>
      </tr>`;
    }).join("");
  }

  /* -------------------------------------------------------------------
     10. 2010–2026 PDF Archive Grid
     ------------------------------------------------------------------- */
  function renderPdfGrid(era = "all") {
    const wrap = document.getElementById("pdfGrid");
    const list = CUTOFF_ARCHIVE.filter(a => era === "all" || a.era === era);
    wrap.innerHTML = list.map(a => `
      <article class="pdf-card">
        <div>
          <div class="pdf-card-top">
            <span class="pdf-year">${a.year}</span>
            <span class="chip ${a.era === "modern" ? "chip-cyan" : a.era === "early" ? "chip-gold" : "chip-neutral"}">${a.authority}</span>
          </div>
          <h4>${a.exam}</h4>
          <p class="pdf-meta">${a.format}</p>
        </div>
        <div class="pdf-stats">
          <div class="pdf-stat"><span>UR / EWS Cutoff</span><strong>${a.urCutoff.split(" (")[0]}</strong></div>
          <div class="pdf-stat"><span>Topper / AIIMS</span><strong>${a.topper.split(" (")[0]}</strong></div>
        </div>
        <div class="pdf-actions">
          <button type="button" class="btn btn-sm btn-gold" data-dl-year="${a.year}">Cutoff PDF</button>
          <button type="button" class="btn btn-sm btn-secondary" data-load-year="${a.year}">Load Paper</button>
        </div>
      </article>
    `).join("");
  }

  /* -------------------------------------------------------------------
     11. Custom JSON Question Paper Importer
     ------------------------------------------------------------------- */
  function importCustomPaperFromText(rawText, customTitle) {
    const msgEl = document.getElementById("jsonImportMsg");
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      msgEl.style.color = "var(--red)";
      msgEl.textContent = "Invalid JSON syntax: " + e.message;
      return;
    }
    if (!Array.isArray(parsed) || !parsed.length) {
      msgEl.style.color = "var(--red)";
      msgEl.textContent = "Expected a non-empty JSON array of question objects.";
      return;
    }
    const clean = [];
    for (let i = 0; i < parsed.length; i++) {
      const item = parsed[i];
      if (!item || !item.stem || !Array.isArray(item.options) || item.options.length < 4 || typeof item.answer !== "number") {
        msgEl.style.color = "var(--red)";
        msgEl.textContent = `Question #${i + 1} missing required stem, 4 options, or numeric answer (0-3).`;
        return;
      }
      clean.push({
        id: `CUST-${Date.now()}-${i}`,
        subject: item.subject || "Biology",
        chapter: item.chapter || "Custom",
        diff: item.diff || "Custom",
        diag: item.diag || "atom",
        stem: String(item.stem),
        options: item.options.slice(0, 4).map(String),
        answer: Math.max(0, Math.min(3, item.answer)),
        steps: Array.isArray(item.steps) && item.steps.length ? item.steps.map(String) : ["Verify key NCERT formula.", String(item.explain || "See answer key.")],
        explain: String(item.explain || "Custom imported question.")
      });
    }
    const title = (customTitle || "").trim() || `Custom Paper (${clean.length} Q)`;
    const cp = {
      id: `custom-${Date.now()}`,
      label: `Custom (${clean.length}Q)`,
      title,
      year: 2026,
      meta: `Imported custom deck • ${clean.length} Q • +4 / -1`,
      customQuestions: clean
    };
    state.customPapers.push(cp);
    state.papers.push(cp);
    savePersisted();
    loadPaper(cp.id);
    msgEl.style.color = "var(--green)";
    msgEl.textContent = `Imported "${title}" with ${clean.length} questions!`;
    showToast(`Imported ${clean.length} questions`);
    setTimeout(() => document.getElementById("jsonModalBackdrop").classList.add("hidden"), 700);
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2500);
  }

  /* -------------------------------------------------------------------
     12. Wire All Event Listeners & Initialize
     ------------------------------------------------------------------- */
  function bindEvents() {
    // Mobile nav toggle
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      if (a.dataset.jumpLayout) {
        setWorkspaceLayout(window.innerWidth <= 1080 ? a.dataset.jumpLayout : "split");
        if (window.innerWidth <= 1080 && a.dataset.jumpLayout === "board") {
          setTimeout(() => document.getElementById("boardPane").scrollIntoView({ behavior: "smooth" }), 90);
        }
      }
    }));

    // Mentor persona switch
    document.querySelectorAll(".persona-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.persona = btn.dataset.persona;
        document.querySelectorAll(".persona-btn").forEach(b => b.classList.toggle("active", b === btn));
        document.getElementById("mentorPersonaLabel").textContent = MENTOR_LINES[state.persona].label;
        savePersisted();
        playSfx("click");
        mentorSay(pickRandom(MENTOR_LINES[state.persona].intros), { force: false });
      });
    });

    document.getElementById("speakIntroBtn").addEventListener("click", () => {
      mentorSay(pickRandom(MENTOR_LINES[state.persona].intros), { force: true });
    });
    document.getElementById("roastMeBtn").addEventListener("click", () => {
      mentorSay(pickRandom(MENTOR_LINES[state.persona].roasts), { roast: true, force: true });
    });
    document.getElementById("pepTalkBtn").addEventListener("click", () => {
      mentorSay(pickRandom(MENTOR_LINES[state.persona].peps), { force: true });
    });
    document.getElementById("micCommandBtn").addEventListener("click", () => startMicCommand("micFeedback"));
    document.getElementById("drawerMicBtn").addEventListener("click", () => startMicCommand("drawerVoiceNotice"));

    // Workspace layout toggle
    document.querySelectorAll(".seg-btn[data-layout]").forEach(btn => {
      btn.addEventListener("click", () => { playSfx("click"); setWorkspaceLayout(btn.dataset.layout); });
    });
    document.getElementById("jumpToBoardMobile").addEventListener("click", () => {
      if (!isAnswerOpen(getActiveQuestion())) return showLockedToast();
      document.getElementById("boardPane").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("jumpToPaperMobile").addEventListener("click", () => {
      document.getElementById("paperPane").scrollIntoView({ behavior: "smooth" });
    });

    // Paper & Exam Mode
    document.getElementById("paperSelect").addEventListener("change", (e) => loadPaper(e.target.value));
    document.getElementById("paperQuickPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-paper-id]");
      if (btn) { playSfx("click"); loadPaper(btn.dataset.paperId); }
    });
    document.getElementById("examModeSelect").addEventListener("change", (e) => {
      state.mode = e.target.value;
      playSfx("click");
      if (state.mode === "exam") {
        document.getElementById("palettePanel").classList.remove("hidden");
        showToast("Exam Booklet Mode: Answers hidden until Submit!");
      }
      renderQuestion();
    });
    document.getElementById("timerToggleBtn").addEventListener("click", toggleTimer);
    document.getElementById("downloadActivePaperPdfBtn").addEventListener("click", downloadActivePaperPdf);

    // Subject Tabs & Palette
    document.getElementById("subjectTabs").addEventListener("click", (e) => {
      const subBtn = e.target.closest("[data-subject]");
      if (!subBtn) return;
      state.activeFilterSub = subBtn.dataset.subject;
      document.querySelectorAll(".sub-tab[data-subject]").forEach(b => b.classList.toggle("active", b === subBtn));
      rebuildFiltered();
      renderQuestion();
      playSfx("click");
    });
    document.getElementById("togglePaletteBtn").addEventListener("click", () => {
      document.getElementById("palettePanel").classList.toggle("hidden");
      playSfx("click");
    });
    document.getElementById("paletteGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-pos]");
      if (!b) return;
      state.activePos = parseInt(b.dataset.pos, 10);
      renderQuestion();
      loadQuestionToBoard(getActiveQuestion(), false, false);
    });
    document.getElementById("resetAttemptBtn").addEventListener("click", () => {
      state.responses = {}; state.marked = {}; state.submitted = false;
      state.timerSec = 180 * 60; stopTimer(); updateTimerDisplay();
      document.getElementById("scorecardPanel").classList.add("hidden");
      renderQuestion();
      showToast("Attempt reset");
    });
    document.getElementById("submitExamBtn").addEventListener("click", submitExam);
    document.getElementById("closeScorecardBtn").addEventListener("click", () => {
      document.getElementById("scorecardPanel").classList.add("hidden");
    });
    document.getElementById("sendScoreToPredictorBtn").addEventListener("click", () => {
      const m = computeMetrics();
      const scaled = Math.max(0, Math.min(720, Math.round((m.score / Math.max(1, m.maxScore)) * 720)));
      setPredictorScore(scaled);
      runPrediction(false);
      document.getElementById("predictor").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("speakScorecardBtn").addEventListener("click", () => {
      const m = computeMetrics();
      speakText(`Your score is ${m.score} out of ${m.maxScore}, with ${m.correct} correct, ${m.wrong} wrong, and ${m.accuracy} percent accuracy.`, { force: true });
    });

    // Question Option & Controls
    document.getElementById("qOptions").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt]");
      if (btn) selectOption(parseInt(btn.dataset.opt, 10));
    });
    document.getElementById("prevQBtn").addEventListener("click", () => moveQuestion(-1));
    document.getElementById("nextQBtn").addEventListener("click", () => moveQuestion(1));
    document.getElementById("markReviewBtn").addEventListener("click", () => {
      const q = getActiveQuestion();
      if (!q) return;
      state.marked[q.id] = !state.marked[q.id];
      playSfx("click");
      renderPalette();
      showToast(state.marked[q.id] ? "Marked for review" : "Removed review mark");
    });
    document.getElementById("clearRespBtn").addEventListener("click", () => {
      const q = getActiveQuestion();
      if (!q || state.submitted) return;
      delete state.responses[q.id];
      playSfx("click");
      renderQuestion();
    });
    document.getElementById("sendToBoardBtn").addEventListener("click", () => {
      if (!isAnswerOpen(getActiveQuestion())) return showLockedToast();
      playSfx("ping");
      loadQuestionToBoard(getActiveQuestion(), true, false);
      if (window.innerWidth <= 1080) {
        document.getElementById("boardPane").scrollIntoView({ behavior: "smooth" });
      }
    });
    document.getElementById("solveSpeakBtn").addEventListener("click", () => {
      if (!isAnswerOpen(getActiveQuestion())) return showLockedToast();
      loadQuestionToBoard(getActiveQuestion(), true, true);
    });

    // Whiteboard Controls
    document.querySelectorAll("[data-board-theme]").forEach(btn => {
      btn.addEventListener("click", () => {
        wbTheme = btn.dataset.boardTheme;
        document.querySelectorAll("[data-board-theme]").forEach(b => b.classList.toggle("active", b === btn));
        renderWhiteboard();
      });
    });
    document.getElementById("wbAnimateBtn").addEventListener("click", () => {
      loadQuestionToBoard(wbCurrentQ || getActiveQuestion(), true, false);
      playSfx("ping");
    });
    document.getElementById("wbPrevStepBtn").addEventListener("click", () => {
      clearInterval(wbAnimTimer);
      if (!wbCurrentQ) return;
      wbStepShown = Math.max(0, wbStepShown - 1);
      renderWhiteboard(); updateWbDom();
    });
    document.getElementById("wbNextStepBtn").addEventListener("click", () => {
      clearInterval(wbAnimTimer);
      if (!wbCurrentQ) return;
      wbStepShown = Math.min(wbCurrentQ.steps.length, wbStepShown + 1);
      renderWhiteboard(); updateWbDom();
    });
    document.getElementById("wbSpeakBtn").addEventListener("click", () => {
      if (wbCurrentQ) loadQuestionToBoard(wbCurrentQ, false, true);
    });
    document.getElementById("wbDrawToggleBtn").addEventListener("click", (e) => {
      wbDrawMode = !wbDrawMode;
      e.target.textContent = `Freehand Pen: ${wbDrawMode ? "On" : "Off"}`;
      e.target.classList.toggle("btn-cyan", wbDrawMode);
    });
    document.getElementById("wbClearScribbleBtn").addEventListener("click", () => {
      wbStrokes = []; renderWhiteboard();
    });
    document.getElementById("wbDownloadPngBtn").addEventListener("click", () => {
      const a = document.createElement("a");
      a.download = `Get-AIIMS-Whiteboard-${wbCurrentQ ? wbCurrentQ.id : "note"}.png`;
      a.href = wbCanvas.toDataURL("image/png");
      a.click();
      showToast("Saved Whiteboard PNG");
    });

    // Freehand pen drawing (pointer-safe mouse + touch)
    const startDraw = (ev) => {
      if (!wbDrawMode) return;
      ev.preventDefault();
      wbIsDrawing = true;
      wbActiveStroke = { color: document.getElementById("wbPenColor").value, pts: [canvasCoords(ev)] };
      wbStrokes.push(wbActiveStroke);
    };
    const moveDraw = (ev) => {
      if (!wbIsDrawing || !wbActiveStroke) return;
      ev.preventDefault();
      wbActiveStroke.pts.push(canvasCoords(ev));
      renderWhiteboard();
    };
    const endDraw = () => { wbIsDrawing = false; wbActiveStroke = null; };
    wbCanvas.addEventListener("mousedown", startDraw);
    wbCanvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    wbCanvas.addEventListener("touchstart", startDraw, { passive: false });
    wbCanvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);

    // Rank Predictor
    document.getElementById("predScoreSlider").addEventListener("input", (e) => { setPredictorScore(e.target.value); runPrediction(false); });
    document.getElementById("predScoreInput").addEventListener("input", (e) => { setPredictorScore(e.target.value); runPrediction(false); });
    document.getElementById("predCategory").addEventListener("change", () => runPrediction(false));
    document.getElementById("predModel").addEventListener("change", () => runPrediction(false));
    document.getElementById("runPredictBtn").addEventListener("click", () => {
      runPrediction(false);
      const air = estimateAir(state.predScore, state.predModel);
      mentorSay(air <= 3810
        ? `Boss move! Around AIR ${air.toLocaleString("en-IN")}—keep sharpening those tough Physics questions to lock AIIMS!`
        : `AIR ~${air.toLocaleString("en-IN")}. ${pickRandom(MENTOR_LINES[state.persona].roasts)}`, { roast: air > 3810 });
    });
    document.getElementById("speakPredictBtn").addEventListener("click", () => runPrediction(true));
    document.getElementById("downloadAiimsPdfBtn").addEventListener("click", downloadAiimsPdf);
    document.getElementById("aiimsSearchInput").addEventListener("input", () => runPrediction(false));
    document.getElementById("aiimsBandFilter").addEventListener("change", () => runPrediction(false));

    // PDF Archive
    document.querySelectorAll(".seg-btn[data-era]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".seg-btn[data-era]").forEach(b => b.classList.toggle("active", b === btn));
        renderPdfGrid(btn.dataset.era);
      });
    });
    document.getElementById("downloadMasterPdfBtn").addEventListener("click", downloadMasterCompendiumPdf);
    document.getElementById("pdfGrid").addEventListener("click", (e) => {
      const dl = e.target.closest("[data-dl-year]");
      if (dl) { downloadYearCutoffPdf(parseInt(dl.dataset.dlYear, 10)); return; }
      const ld = e.target.closest("[data-load-year]");
      if (ld) {
        loadPaper(`yr-${ld.dataset.loadYear}`);
        setWorkspaceLayout("split");
        document.getElementById("workspace").scrollIntoView({ behavior: "smooth" });
      }
    });

    // Voice Studio Drawer
    const openDrawer = () => {
      document.getElementById("drawerBackdrop").classList.remove("hidden");
      document.getElementById("voiceDrawer").classList.remove("hidden");
      populateVoices();
    };
    const closeDrawer = () => {
      document.getElementById("drawerBackdrop").classList.add("hidden");
      document.getElementById("voiceDrawer").classList.add("hidden");
    };
    document.getElementById("openVoiceStudioBtn").addEventListener("click", openDrawer);
    document.getElementById("closeVoiceDrawerBtn").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
    document.getElementById("voiceSelect").addEventListener("change", (e) => {
      state.voiceIndex = e.target.value === "" ? null : parseInt(e.target.value, 10);
    });
    document.getElementById("voiceRate").addEventListener("input", (e) => {
      state.voiceRate = parseFloat(e.target.value);
      document.getElementById("voiceRateVal").textContent = `${state.voiceRate.toFixed(2)}x`;
      savePersisted();
    });
    document.getElementById("voicePitch").addEventListener("input", (e) => {
      state.voicePitch = parseFloat(e.target.value);
      document.getElementById("voicePitchVal").textContent = state.voicePitch.toFixed(2);
      savePersisted();
    });
    document.getElementById("autoSpeakToggle").addEventListener("change", (e) => { state.autoSpeak = e.target.checked; savePersisted(); });
    document.getElementById("sfxToggle").addEventListener("change", (e) => { state.sfxEnabled = e.target.checked; savePersisted(); });
    document.getElementById("testVoiceBtn").addEventListener("click", () => {
      speakText(`Voice Studio active on Get AIIMS, engineered by ${CREATOR_NAME}. Ready to conquer NEET!`, { force: true });
    });
    document.getElementById("stopVoiceBtn").addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setMentorSpeaking(false, false);
    });

    // JSON Importer Modal
    document.getElementById("openJsonModalBtn").addEventListener("click", () => {
      document.getElementById("jsonModalBackdrop").classList.remove("hidden");
    });
    document.getElementById("closeJsonModalBtn").addEventListener("click", () => {
      document.getElementById("jsonModalBackdrop").classList.add("hidden");
    });
    document.getElementById("jsonFileInput").addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => { document.getElementById("jsonTextarea").value = reader.result; };
      reader.readAsText(f);
    });
    document.getElementById("importJsonBtn").addEventListener("click", () => {
      importCustomPaperFromText(document.getElementById("jsonTextarea").value, document.getElementById("customPaperTitle").value);
    });
    document.getElementById("downloadJsonTemplateBtn").addEventListener("click", () => {
      const sample = [
        {
          subject: "Physics", chapter: "Kinematics", diff: "Easy", diag: "vector",
          stem: "A stone dropped from rest falls under g = 10 m/s^2. What distance does it cover in 3 s?",
          options: ["15 m", "30 m", "45 m", "60 m"], answer: 2,
          steps: ["u = 0, a = 10 m/s^2, t = 3 s", "s = u*t + (1/2)*a*t^2", "s = 0 + 0.5 * 10 * 9 = 45 m"],
          explain: "Using s = (1/2)gt^2 gives 45 m."
        }
      ];
      const txt = JSON.stringify(sample, null, 2);
      triggerDownload(new TextEncoder().encode(txt), "Get-AIIMS-Sample-Paper.json", "application/json");
    });
    document.getElementById("clearCustomPapersBtn").addEventListener("click", () => {
      state.customPapers = [];
      state.papers = buildPaperPresets();
      savePersisted();
      loadPaper("yr-2026");
      document.getElementById("jsonImportMsg").textContent = "Cleared saved custom imports.";
    });

    // Keyboard shortcuts inside workspace
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowRight") moveQuestion(1);
      if (e.key === "ArrowLeft") moveQuestion(-1);
    });

    window.addEventListener("resize", () => setupWbHiDpi());
  }

  function init() {
    loadPersisted();
    // Apply persisted UI controls
    document.querySelectorAll(".persona-btn").forEach(b => b.classList.toggle("active", b.dataset.persona === state.persona));
    document.getElementById("mentorPersonaLabel").textContent = MENTOR_LINES[state.persona].label;
    document.getElementById("autoSpeakToggle").checked = state.autoSpeak;
    document.getElementById("sfxToggle").checked = state.sfxEnabled;
    document.getElementById("voiceRate").value = String(state.voiceRate);
    document.getElementById("voiceRateVal").textContent = `${state.voiceRate.toFixed(2)}x`;
    document.getElementById("voicePitch").value = String(state.voicePitch);
    document.getElementById("voicePitchVal").textContent = state.voicePitch.toFixed(2);
    setPredictorScore(state.predScore);

    if ("speechSynthesis" in window) {
      populateVoices();
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    bindEvents();
    setupWbHiDpi();
    loadPaper("yr-2026");
    updateTimerDisplay();
    runPrediction(false);
    renderPdfGrid("all");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
