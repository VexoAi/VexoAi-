// Comprehensive Curriculum & Institution Database for G.ONE AI Study Studio

const INSTITUTION_DATABASE = [
  // Schools
  { id: 'sch_1', name: 'St. Xavier\'s Higher Secondary School', type: 'school', category: 'CBSE / State Board' },
  { id: 'sch_2', name: 'Delhi Public School (DPS)', type: 'school', category: 'CBSE' },
  { id: 'sch_3', name: 'Greenwood High International School', type: 'school', category: 'ICSE / IB' },
  { id: 'sch_4', name: 'Oakridge International School', type: 'school', category: 'IB World' },
  { id: 'sch_5', name: 'Kendriya Vidyalaya (KV)', type: 'school', category: 'CBSE' },
  { id: 'sch_6', name: 'National Public School (NPS)', type: 'school', category: 'CBSE' },

  // Colleges
  { id: 'col_1', name: 'MIT Institute of Technology', type: 'college', category: 'Engineering & Tech' },
  { id: 'col_2', name: 'IIT Madras - Indian Institute of Technology', type: 'college', category: 'Premier Engg' },
  { id: 'col_3', name: 'Anna University Campus', type: 'college', category: 'University' },
  { id: 'col_4', name: 'Stanford College of Engineering', type: 'college', category: 'Global Tech' },
  { id: 'col_5', name: 'PSG College of Technology', type: 'college', category: 'Autonomous Engg' },
  { id: 'col_6', name: 'SRM Institute of Science & Tech', type: 'college', category: 'Deemed University' }
];

const SUBJECTS_LIST = [
  { id: 'maths', name: 'Mathematics', icon: '🧮', description: 'Numbers, Geometry, Algebra & Calculations' },
  { id: 'english', name: 'English Language', icon: '📖', description: 'Grammar, Phonics & Literature' },
  { id: 'physics', name: 'Physics', icon: '⚡', description: 'Motion, Forces & Energy Mechanics' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪', description: 'Elements, Compounds & Reactions' },
  { id: 'biology', name: 'Biology & Botany', icon: '🌿', description: 'Plant Physiology & Living Organisms' },
  { id: 'history', name: 'History & Civics', icon: '🏛️', description: 'Civilizations, Time Periods & World History' },
  { id: 'cs', name: 'Computer Science', icon: '💻', description: 'Programming, Logic & App Building' }
];

const SCHOOL_CLASSES = Array.from({ length: 12 }, (_, i) => ({
  id: `class_${i + 1}`,
  name: `Class ${i + 1}`,
  label: `Grade ${i + 1}`,
  icon: i < 5 ? '🎒' : (i < 10 ? '📐' : '🔬')
}));

const COLLEGE_DEPARTMENTS = [
  { id: 'aids', name: 'AIDS', fullname: 'Artificial Intelligence & Data Science', icon: '🧠' },
  { id: 'aiml', name: 'AIML', fullname: 'AI & Machine Learning', icon: '🤖' },
  { id: 'civil', name: 'CIVIL', fullname: 'Civil & Structural Engineering', icon: '🏗️' },
  { id: 'mech', name: 'MECH', fullname: 'Mechanical & Automobile Engg', icon: '⚙️' },
  { id: 'cse', name: 'CSE', fullname: 'Computer Science & Engineering', icon: '💻' }
];

// Interactive Lesson Content Database
const LESSON_CURRICULUM = {
  // School Lessons
  'class_1': {
    title: 'Class 1 Math: Counting & Numbers (1 to 1000)',
    objectType: 'number_cards',
    script: "Hey my friend! Welcome to Class 1 Math! Today we are learning numbers from 1 all the way to 1000! See how numbers float around us! Say 'Show me counting' to see them count!",
    examples: [
      { text: "Count 1 to 10", speak: "Let's count together: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10! Super easy!", numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
      { text: "Hundreds Jump", speak: "Now let's jump by hundreds: 100, 200, 300, 500, up to 1000!", numbers: [100, 200, 300, 500, 1000] }
    ],
    notes: [
      { title: "🔢 Number Place Values", content: "Units (1-9), Tens (10-99), Hundreds (100-999), Thousands (1000)." },
      { title: "💡 Counting Rule", content: "Adding 1 to any number gives the next number in sequence." }
    ]
  },
  'class_2': {
    title: 'Class 2 Math: Basic Addition & Subtraction',
    objectType: 'floating_blocks',
    script: "Hello pal! Class 2 is fun! We take numbers and put them together for Addition (+), or take away for Subtraction (-)! Try asking: 'Show addition 5 plus 3'!",
    examples: [
      { text: "5 + 3 = 8", speak: "Look! We have 5 floating blocks plus 3 blocks. Put them together... and boom! We get 8!", num1: 5, num2: 3, op: '+', res: 8 },
      { text: "9 - 4 = 5", speak: "Here are 9 blocks. If we take away 4 blocks, we are left with 5! Simple right?", num1: 9, num2: 4, op: '-', res: 5 }
    ],
    notes: [
      { title: "➕ Addition (+)", content: "Combining two or more quantities together to find the total sum." },
      { title: "➖ Subtraction (-)", content: "Removing a quantity from a group to find how much is remaining." }
    ]
  },
  'class_3': {
    title: 'Class 3 Math: Matchstick Numbers, Advanced Addition & Tables 1-10',
    objectType: 'matchstick_numbers',
    script: "Hey buddy! In Class 3 Math, we build numbers using matchsticks! Look at these matchstick digits! We do advanced addition, subtraction, and learn multiplication tables 1 to 10! Ask me: 'Show matchstick addition'!",
    examples: [
      { text: "Matchstick Addition: 12 + 7 = 19", speak: "Check out digit 12 made of matchsticks! We add 7 matchsticks to it. Let's count the sticks... 1, 2... and we get 19!", num1: 12, num2: 7, op: '+', res: 19 },
      { text: "Table of 4", speak: "4 times 1 is 4, 4 times 2 is 8, 4 times 3 is 12, 4 times 4 is 16!", table: 4 }
    ],
    notes: [
      { title: "🥢 Matchstick Digits", content: "Numbers built using 7-segment matchstick sticks. Each digit takes 2 to 7 sticks." },
      { title: "✖️ Multiplication", content: "Multiplication is repeated addition! 4 × 3 is 4 + 4 + 4 = 12." },
      { title: "➗ Division", content: "Division is splitting into equal parts! 12 ÷ 3 = 4." }
    ]
  },
  'class_4': {
    title: 'Class 4 Math: Advanced Multiplication, Division & Tables 11-20',
    objectType: 'multiplication_grid',
    script: "Awesome job reaching Class 4! Today we master multi-digit multiplication, long division, and learn tables from 11 to 20! Ask me: 'Teach 12 times table'!",
    examples: [
      { text: "12 × 5 = 60", speak: "12 times 5! 10 times 5 is 50, plus 2 times 5 is 10. 50 plus 10 equals 60!", num1: 12, num2: 5, op: '×', res: 60 },
      { text: "84 ÷ 4 = 21", speak: "84 divided into 4 equal groups... 80 divided by 4 is 20, and 4 divided by 4 is 1! Result is 21!", num1: 84, num2: 4, op: '÷', res: 21 }
    ],
    notes: [
      { title: "📐 Long Multiplication", content: "Multiply unit digit first, then tens digit, and add both partial products." },
      { title: "📊 Long Division", content: "Dividend ÷ Divisor = Quotient with Remainder." }
    ]
  },
  'class_5': {
    title: 'Class 5 Math: BODMAS Rules from Scratch',
    objectType: 'bodmas_tree',
    script: "Welcome to Class 5! Here we learn the golden rule of mathematics: BODMAS! Brackets, Orders, Division, Multiplication, Addition, Subtraction! Say: 'Explain BODMAS example'!",
    examples: [
      { text: "(5 + 3) × 4 - 6 = 26", speak: "First step: Brackets! (5 + 3) gives 8. Second step: Multiply! 8 times 4 gives 32. Final step: Subtract 6! Result is 26!", expr: "(5 + 3) × 4 - 6", res: 26 }
    ],
    notes: [
      { title: "⭐ BODMAS Order", content: "B: Brackets (), O: Orders (x²), D: Division (÷), M: Multiplication (×), A: Addition (+), S: Subtraction (-)." }
    ]
  },

  // College Department Lessons
  'aids': {
    title: 'AIDS: Matrix Algebra & Transformation Logic',
    objectType: 'matrix_grid',
    script: "Welcome to AI & Data Science! Matrix operations power machine learning, neural networks, and computer graphics! Say: 'Show matrix multiplication'!",
    examples: [
      { text: "2x2 Matrix Determinant", speak: "For a 2 by 2 matrix [A B; C D], the determinant is A times D minus B times C! This tells us if a matrix is invertible!", matrix: [[4, 2], [1, 5]], det: 18 }
    ],
    notes: [
      { title: "📊 Matrix Multiplication", content: "Row-by-Column dot product. Result matrix dimension is (m × n) × (n × p) = (m × p)." },
      { title: "🤖 AI Application", content: "Weights in Neural Networks are stored as weight matrices W updated via Backpropagation." }
    ]
  },
  'aiml': {
    title: 'AIML: Machine Learning Process Logic & Algorithms',
    objectType: 'neural_tree',
    script: "Welcome to AI & Machine Learning! Here we design Intelligent Agents, Neural Networks, and Decision Trees! Say: 'Explain neural network'!",
    examples: [
      { text: "Perceptron Logic", speak: "Inputs X1 and X2 are multiplied by weights W1 and W2, passed to Activation Function to produce Output Y!", nodes: ['X1', 'X2', 'Σ (Sum)', 'Activation', 'Output Y'] }
    ],
    notes: [
      { title: "🧠 Supervised Learning", content: "Training a model on labeled input-output pairs (e.g. Classification, Regression)." },
      { title: "⚡ Gradient Descent", content: "Optimization algorithm to minimize loss function by iteratively moving in direction of steepest descent." }
    ]
  },
  'civil': {
    title: 'CIVIL: Land Area Measurements (Acres, Cents, Sq Ft)',
    objectType: 'land_measurement',
    script: "Welcome to Civil Engineering! We measure land geometry and structural blueprints! Say: 'Convert 1 Acre to Square Feet'!",
    examples: [
      { text: "1 Acre Conversion", speak: "1 Acre equals 100 Cents, which is exactly 43,560 Square Feet or 4,046.86 Square Meters!", acre: 1, cents: 100, sqft: 43560 }
    ],
    notes: [
      { title: "📐 Land Units Quick Ref", content: "1 Acre = 100 Cents = 43,560 Sq Ft. 1 Cent = 435.6 Sq Ft. 1 Ground = 2,400 Sq Ft." }
    ]
  },
  'mech': {
    title: 'MECH: Engine RPM, Vehicle Mileage & Piston Mechanics',
    objectType: 'engine_rpm_dial',
    script: "Welcome to Mechanical Engineering! Let's analyze internal combustion engines, RPM (Revolutions Per Minute), torque, and mileage! Say: 'Show engine RPM gauge'!",
    examples: [
      { text: "RPM & Speed Calculation", speak: "Look at the floating engine RPM dial! At 3,000 RPM in 4th gear, engine shaft rotates 50 times per second, giving optimal fuel mileage!", rpm: 3000, speed: 65 }
    ],
    notes: [
      { title: "⚙️ RPM (Revolutions Per Minute)", content: "Rotational speed of engine crankshaft. Torque peak usually occurs between 2,500 - 4,000 RPM." },
      { title: "🚗 Mileage Formula", content: "Fuel Efficiency = Distance Traveled (km) ÷ Fuel Consumed (Liters)." }
    ]
  },
  'cse': {
    title: 'CSE: Mathematical Logic & Web/Mobile App Building',
    objectType: 'code_logic_tree',
    script: "Welcome to Computer Science & Engineering! We build apps using mathematical logic, algorithms, and data structures! Say: 'Explain app logic'!",
    examples: [
      { text: "App Event-Driven Architecture", speak: "User Action -> Event Dispatcher -> State Store -> UI Re-render! Clean, fast, and scalable!", flow: ['User Input', 'Event Handler', 'Logic Layer', 'State Update', 'UI Render'] }
    ],
    notes: [
      { title: "💻 Time Complexity O(n)", content: "Measures algorithm execution time growth relative to input size n." },
      { title: "📱 App Architecture", content: "Model-View-Controller (MVC) and Component-Based State Management." }
    ]
  },
  // Subject Presets
  'english': {
    title: 'English Language: Grammar, Syntax & Vocabulary',
    objectType: 'grammar_syntax_tree',
    script: "Welcome to English Study! Today G.ONE will teach you sentence structures, parts of speech, and vocabulary rules! Ask me: 'Teach parts of speech'!",
    examples: [
      { text: "Parts of Speech", speak: "Nouns are naming words, Verbs are action words, and Adjectives describe nouns! For example: 'The fast hero teaches effectively!'", num1: "Noun / Verb / Adj" },
      { text: "Active vs Passive Voice", speak: "Active voice: G.ONE teaches the lesson. Passive voice: The lesson is taught by G.ONE!", num1: "Active ➔ Passive" }
    ],
    notes: [
      { title: "📖 Parts of Speech", content: "Noun (Naming), Pronoun (Replaces noun), Verb (Action), Adjective (Describes noun), Adverb (Modifies verb)." },
      { title: "✍️ Sentence Syntax", content: "Subject + Verb + Object (SVO) is the standard English sentence structure." }
    ]
  },
  'physics': {
    title: 'Physics: Laws of Motion, Force & Energy Mechanics',
    objectType: 'physics_mechanics',
    script: "Welcome to Physics! Let's explore Isaac Newton's Laws of Motion, Velocity, Acceleration, and Energy Conservation! Ask me: 'Explain Newton's second law'!",
    examples: [
      { text: "Force Formula (F = m × a)", speak: "Force equals Mass times Acceleration! If mass is 10 kg and acceleration is 5 m/s squared, Force is 50 Newtons!", num1: "F = m × a", res: "50 N" },
      { text: "Kinetic Energy (KE = ½ m v²)", speak: "Kinetic energy is the energy of motion! It increases quadratically with speed!", num1: "KE = ½ m v²" }
    ],
    notes: [
      { title: "⚡ Newton's 2nd Law", content: "F = m × a (Force in Newtons = Mass in kg × Acceleration in m/s²)." },
      { title: "🔋 Law of Conservation of Energy", content: "Energy cannot be created or destroyed, only transformed from one form to another." }
    ]
  },
  'chemistry': {
    title: 'Chemistry: Atomic Structure & Chemical Reactions',
    objectType: 'chemistry_molecules',
    script: "Welcome to Chemistry! Let's dive into Atoms, Elements, Molecules, and Chemical Equations! Ask me: 'Explain water molecule H2O'!",
    examples: [
      { text: "Water Synthesis (2H₂ + O₂ ➔ 2H₂O)", speak: "Two hydrogen molecules react with one oxygen molecule to form two water molecules! Energy is released in this exothermic reaction!", num1: "2H₂ + O₂ ➔ 2H₂O" },
      { text: "pH Scale (0 to 14)", speak: "pH below 7 is Acidic, pH equal to 7 is Neutral like pure water, and pH above 7 is Basic or Alkaline!", num1: "Acid < 7 < Base" }
    ],
    notes: [
      { title: "🧪 Atomic Particles", content: "Protons (+ charge, nucleus), Neutrons (neutral, nucleus), Electrons (- charge, orbits)." },
      { title: "⚖️ Balanced Equation Rule", content: "Total mass of reactants equals total mass of products (Law of Conservation of Mass)." }
    ]
  },
  'biology': {
    title: 'Biology & Botany: Cell Physiology & Photosynthesis',
    objectType: 'biology_cell',
    script: "Welcome to Biology! Today we discover how living cells work and how green plants make food through Photosynthesis! Ask me: 'Explain Photosynthesis'!",
    examples: [
      { text: "Photosynthesis Equation", speak: "Carbon Dioxide + Water + Sunlight ➔ Glucose + Oxygen! Chlorophyll in plant leaves captures sunlight energy!", num1: "6CO₂ + 6H₂O ➔ C₆H₁₂O₆ + 6O₂" },
      { text: "Cell Powerhouse: Mitochondria", speak: "Mitochondria convert nutrients into ATP energy currency for the cell!", num1: "ATP Energy Currency" }
    ],
    notes: [
      { title: "🌿 Photosynthesis", content: "Process by which autotrophic plants convert light energy into chemical energy (Glucose)." },
      { title: "🧫 Plant vs Animal Cell", content: "Plant cells contain Cell Walls and Chloroplasts; Animal cells do not." }
    ]
  },
  'history': {
    title: 'History & Civics: Ancient Civilizations & World Events',
    objectType: 'history_timeline',
    script: "Welcome to History! G.ONE takes you on a time journey through ancient civilizations, historic monuments, and world milestones! Ask me: 'Explain Indus Valley'!",
    examples: [
      { text: "Indus Valley Civilization (2500 BCE)", speak: "Famous for advanced urban town planning, baked brick houses, and sophisticated drainage systems at Mohenjo-daro!", num1: "2500 BCE Urban Era" },
      { text: "Democratic Governance", speak: "Democracy is government of the people, by the people, for the people with constitutional checks & balances!", num1: "People's Rule" }
    ],
    notes: [
      { title: "🏛️ Historical Eras", content: "Ancient History ➔ Medieval Period ➔ Modern Era." },
      { title: "📜 Constitutional Rights", content: "Fundamental Rights guarantee freedom, equality, and justice to citizens." }
    ]
  },
  'cs': {
    title: 'Computer Science: Programming Logic & Algorithms',
    objectType: 'code_logic_tree',
    script: "Welcome to Computer Science! Today G.ONE shows you binary code, algorithms, and how software programs execute! Ask me: 'Explain binary numbers'!",
    examples: [
      { text: "Binary Conversion (1010₂ = 10₁₀)", speak: "Computers use binary 0s and 1s! 1010 in binary is 8 + 0 + 2 + 0, which equals 10 in decimal!", num1: "1010₂ = 10" },
      { text: "If-Else Control Logic", speak: "If condition is True, execute Block A; Else execute Block B! Simple binary decision making!", num1: "If (Condition) { ... }" }
    ],
    notes: [
      { title: "💻 Binary System", content: "Base-2 numeral system using digits 0 and 1. Powers of 2: 1, 2, 4, 8, 16, 32, 64, 128." },
      { title: "⚙️ Algorithm", content: "Step-by-step well-defined set of computational rules to solve a specific problem." }
    ]
  }
};

window.INSTITUTION_DATABASE = INSTITUTION_DATABASE;
window.SUBJECTS_LIST = SUBJECTS_LIST;
window.SCHOOL_CLASSES = SCHOOL_CLASSES;
window.COLLEGE_DEPARTMENTS = COLLEGE_DEPARTMENTS;
window.LESSON_CURRICULUM = LESSON_CURRICULUM;

// Helper to get lesson for subject + level
window.getCurriculumLesson = function(subjectId, levelId) {
  if (subjectId && LESSON_CURRICULUM[subjectId]) {
    return LESSON_CURRICULUM[subjectId];
  }
  if (levelId && LESSON_CURRICULUM[levelId]) {
    return LESSON_CURRICULUM[levelId];
  }
  return LESSON_CURRICULUM['class_3'];
};

