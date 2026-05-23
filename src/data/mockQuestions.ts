import { DiagnosticQuestion, ExamType } from '../types';

export const EXAM_SUBJECTS: Record<ExamType, string[]> = {
  WAEC: ['Mathematics', 'English Language', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Government', 'Literature-in-English'],
  NECO: ['Mathematics', 'English Language', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Government', 'Literature-in-English'],
  JAMB: ['Use of English', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Economics', 'Government', 'Literature-in-English'],
  'Post-UTME': ['General Studies', 'Quantitative Reasoning', 'Verbal Aptitude', 'Basic Sciences'],
  'University Exams': ['General Mathematics', 'English Comprehension', 'Critical Thinking', 'Analytical Reasoning'],
  IELTS: ['Reading Comprehension', 'Writing Structure', 'Listening Comprehension', 'Vocabulary Usage'],
  SAT: ['Math (No Calculator)', 'Math (With Calculator)', 'Reading Analysis', 'Writing & Language'],
  'Professional Exams': ['Quantitative Reasoning', 'Strategic Analysis', 'Professional Ethics', 'Problem Solving'],
};

// Generates an elegant dataset of diagnostic questions designed to build confidence (2 easy, 2 medium, 1 stretch-encouraging)
export const MOCK_QUESTIONS_DATABASE: Record<ExamType, DiagnosticQuestion[]> = {
  WAEC: [
    {
      id: 1,
      subject: 'Mathematics',
      question: 'Find the value of x if 2x + 7 = 19.',
      options: ['x = 4', 'x = 6', 'x = 8', 'x = 12'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Superb! Subtracting 7 from 19 gives 12, then dividing by 2 leaves you with x = 6. See? Your algebraic foundation is already in excellent shape!'
    },
    {
      id: 2,
      subject: 'English Language',
      question: 'Choose the word that best completes the sentence: "Chidi worked extremely hard to _______ his target WAEC scores."',
      options: ['neglect', 'achieve', 'withhold', 'ignore'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Spot on! "Achieve" is the perfect word here, showing intention and success. Your verbal comprehension matches your academic drive!'
    },
    {
      id: 3,
      subject: 'Biology',
      question: 'Which of the following cellular components is unique to plant cells and helps them maintain a firm, protective shape?',
      options: ['Cell membrane', 'Cytoplasm', 'Cell wall', 'Mitochondria'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Outstanding! The rigid Cell Wall is found in plant cells, giving them structural support. You are incredibly sharp on biological concepts!'
    },
    {
      id: 4,
      subject: 'Economics',
      question: 'In economics, what is the term used to describe the option that is forgone in order to select an alternative?',
      options: ['Direct cost', 'Opportunity cost', 'Sunk cost', 'Variable cost'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Brilliant! Opportunity Cost represents the next best alternative sacrificed. Understanding this demonstrates you already grasp fundamental logical trade-offs!'
    },
    {
      id: 5,
      subject: 'Mathematics',
      question: 'A student study session is 90 minutes long. If 60% of this time is dedicated to solving challenging problems, how many minutes are spent practicing?',
      options: ['30 minutes', '45 minutes', '54 minutes', '60 minutes'],
      correctIndex: 2,
      difficulty: 'confident-stretch',
      explanation: 'Astonishing work! Since 10% of 90 is 9 minutes, 60% is 6 × 9 = 54 minutes. This was a complex multi-step question and you absolutely nailed it. You have great numerical focus!'
    }
  ],
  JAMB: [
    {
      id: 101,
      subject: 'Use of English',
      question: 'Identify the synonym of the word "Aspirant" as commonly used in exam contexts.',
      options: ['Competitor', 'Candidate', 'Instructor', 'Spectator'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Exactly! A candidate is an aspirant seeking a goal or admission. You have a stellar understanding of vocabulary relevant to your future!'
    },
    {
      id: 102,
      subject: 'Mathematics',
      question: 'If the price of a textbook decreases from ₦5,000 to ₦4,000, what is the percentage decrease?',
      options: ['10%', '15%', '20%', '25%'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Wonderful! The decrease is ₦1,000. ₦1,000 out of ₦5,000 is exactly 1/5 or 20%. Your mental math ability is incredibly strong!'
    },
    {
      id: 103,
      subject: 'Physics',
      question: 'Which of the following quantities is a vector quantity (having both magnitude and direction)?',
      options: ['Mass', 'Temperature', 'Velocity', 'Time'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Impressive! Velocity includes direction (e.g., speed due north), whereas speed is scalar. Your understanding of mechanical fundamentals is top-tier!'
    },
    {
      id: 104,
      subject: 'Government',
      question: 'A system of government where power is shared between the central authority and the constituent regions is known as a:',
      options: ['Unitary system', 'Monarchy', 'Federal system', 'Oligarchy'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Excellent! Nigeria is a prime example of a Federal System. This is an awesome demonstration of your civic and structural intelligence!'
    },
    {
      id: 105,
      subject: 'Use of English',
      question: 'An idiom of encouragement: "To take the bull by the horns" means to...',
      options: ['Run away from danger', 'Create custom artwork', 'Face a difficult challenge directly with courage', 'Avoid studying altogether'],
      correctIndex: 2,
      difficulty: 'confident-stretch',
      explanation: 'Magnificent! Facing problems with absolute courage is exactly what "taking the bull by the horns" is about—just like you are doing with your exam prep. Your English comprehension is elite!'
    }
  ],
  NECO: [
    {
      id: 201,
      subject: 'Mathematics',
      question: 'Solve for x: 3x - 5 = 10.',
      options: ['x = 2', 'x = 3', 'x = 5', 'x = 15'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Incredible work! Adding 5 to both sides gives 3x = 15, then dividing by 3 gives x = 5. Highly accurate algebra!'
    },
    {
      id: 202,
      subject: 'English Language',
      question: 'Which of the following words is spelt correctly?',
      options: ['Accomodation', 'Accommodation', 'Acomodation', 'Accomodasion'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Spectacular spelling! "Accommodation" has double "c" and double "m". Your attention to grammatical detail is fantastic!'
    },
    {
      id: 203,
      subject: 'Biology',
      question: 'The process by which green plants manufacture their own food using sunlight is called...',
      options: ['Respiration', 'Transpiration', 'Osmosis', 'Photosynthesis'],
      correctIndex: 3,
      difficulty: 'medium',
      explanation: 'Correct! Photosynthesis keeps our entire ecosystem alive. Your scientific foundations are beautifully established!'
    },
    {
      id: 204,
      subject: 'Chemistry',
      question: 'What is the standard chemical formula for pure water?',
      options: ['CO2', 'H2O', 'NaCl', 'O2'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Spot on! Water is Hydrogen and Oxygen in a 2:1 ratio. Great fundamental science knowledge!'
    },
    {
      id: 205,
      subject: 'Mathematics',
      question: 'If a triangle has a base of 12 cm and a height of 8 cm, what is its total area?',
      options: ['24 cm²', '48 cm²', '96 cm²', '100 cm²'],
      correctIndex: 1,
      difficulty: 'confident-stretch',
      explanation: 'Remarkable! Area of a triangle is 1/2 × base × height, which is 1/2 × 12 × 8 = 48 cm². This required spatial estimation, and you proved yourself highly adept!'
    }
  ],
  'Post-UTME': [
    {
      id: 301,
      subject: 'Quantitative Reasoning',
      question: 'Complete the pattern sequence: 2, 4, 8, 16, ?',
      options: ['20', '24', '32', '64'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Excellent sequence tracking! Each term doubles the previous one. Your logical pattern skills are highly intuitive!'
    },
    {
      id: 302,
      subject: 'Verbal Aptitude',
      question: 'Careful is to Cautious as Bold is to...',
      options: ['Timid', 'Fearless', 'Reluctant', 'Silent'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Beautiful pairing. "Fearless" is a direct synonym of Bold. This highlights your top-tier word relationship reasoning!'
    },
    {
      id: 303,
      subject: 'General Studies',
      question: 'Who was the first female pilot in Nigeria?',
      options: ['Grace Alele-Williams', 'Ladi Dosei', 'Chinyere Kalu', 'Nnena Elendu'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Superb! Captain Chinyere Kalu made history. An excellent example of your historical and general awareness!'
    },
    {
      id: 304,
      subject: 'Basic Sciences',
      question: 'What form of energy is possessed by a book resting on the edge of a high shelf?',
      options: ['Kinetic Energy', 'Potential Energy', 'Thermal Energy', 'Chemical Energy'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'First-rate physics! Potential or gravitational energy is stored due to position. You are highly mathematically minded!'
    },
    {
      id: 305,
      subject: 'Quantitative Reasoning',
      question: 'If a map uses a scale where 1 cm represents 5 km on the ground, how many km is represented by 4.5 cm?',
      options: ['9.5 km', '15 km', '20.5 km', '22.5 km'],
      correctIndex: 3,
      difficulty: 'confident-stretch',
      explanation: 'Breathtaking! 4.5 × 5 = 22.5 km. Cruised through ratio scaling smoothly. Your proportion estimations are incredibly accurate!'
    }
  ],
  'University Exams': [
    {
      id: 401,
      subject: 'English Comprehension',
      question: 'Underline the main theme of: "Every achievement requires patience, effort, and continuous adaptation."',
      options: ['Immediate success', 'Perseverance and flexibility', 'Ignoring obstacles', 'Working completely alone'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Splendid reading comprehension! Perseverance and adaptation are key indicators of resilient learning. Your logic is highly academic!'
    },
    {
      id: 402,
      subject: 'Critical Thinking',
      question: 'If all students who study pass, and Amina is a student who studies, what can we logically conclude?',
      options: ['Amina will fail', 'Amina might pass or fail', 'Amina will pass', 'Amina is a professor'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Flawless deduction! This is a classical syllogism, and you parsed the logic immediately. You are an exceptional problem solver!'
    },
    {
      id: 403,
      subject: 'General Mathematics',
      question: 'A library has 200 books. If 30% are scientific journals, how many scientific journals are there?',
      options: ['30', '50', '60', '90'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Terrific percentage calculation! 30% of 200 is 60. Absolutely correct. Your quick arithmetic works perfectly!'
    },
    {
      id: 404,
      subject: 'Analytical Reasoning',
      question: 'Identify the odd one out among these forms of data visualization:',
      options: ['Bar Chart', 'Pie Chart', 'Scatter Plot', 'Audio Recording'],
      correctIndex: 3,
      difficulty: 'medium',
      explanation: 'Spot on! Audio is auditory, while the others are visual diagrams. Your classification filters are sharp!'
    },
    {
      id: 405,
      subject: 'Critical Thinking',
      question: 'An argument states: "Since most digital books require electricity, reading print books is always more sustainable." What is the main potential flaw?',
      options: ['Print books are cheaper', 'It ignores the timber, processing, and transportation cost of print books', 'We do not need books', 'All print books are biodegradable'],
      correctIndex: 1,
      difficulty: 'confident-stretch',
      explanation: 'Incredible analytical maturity! Recognizing that print books have high supply-chain footprints proves your ability to think holistically. Your reasoning is university-grade!'
    }
  ],
  IELTS: [
    {
      id: 501,
      subject: 'Vocabulary Usage',
      question: 'Which of the following is a formal replacement for the word "Huge" when describing academic influence?',
      options: ['Enormous', 'Big', 'Sizable', 'Monumental'],
      correctIndex: 3,
      difficulty: 'easy',
      explanation: 'Magnificent choice! "Monumental" suggests historical and profound significance. Your vocabulary fits high-stakes international exams perfectly!'
    },
    {
      id: 502,
      subject: 'Writing Structure',
      question: 'In academic writing, which sentence connector is best suited to introduce an opposing argument?',
      options: ['Furthermore', 'Consequently', 'On the other hand', 'In addition'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Brilliant! "On the other hand" signals a contrasting view with elegance. Your cohesion and coherence skills are outstanding!'
    },
    {
      id: 503,
      subject: 'Reading Comprehension',
      question: '"The global transition to renewable energy has accelerated, albeit inconsistently across continents." What does "albeit" mean here?',
      options: ['Because of', 'Although', 'Therefore', 'In order to'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Sublime translation! Albeit means "although" or "even though". Grasping these advanced cohesive markers puts you on direct path for a Band 8+!'
    },
    {
      id: 504,
      subject: 'Listening Comprehension',
      question: 'A lecture asserts: "Global trade routes are the arteries of the modern economy." This statement contains a...',
      options: ['Literal comparison', 'Metaphor', 'Hyperbole', 'Statistical error'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Excellent! Comparing trade routes to bodily health via "arteries" is a brilliant Metaphor. Highly observant analysis!'
    },
    {
      id: 505,
      subject: 'Vocabulary Usage',
      question: 'Choose the word that means "having or showing great knowledge or learning":',
      options: ['Elusive', 'Erudite', 'Effervescent', 'Ephemeral'],
      correctIndex: 1,
      difficulty: 'confident-stretch',
      explanation: 'Peerless vocabulary intelligence! "Erudite" represents academic scholarship and deep learning. An incredible score on an advanced stretch word. You display exceptional linguistic foundations!'
    }
  ],
  SAT: [
    {
      id: 601,
      subject: 'Reading Analysis',
      question: 'If an author uses words like "vital," "indispensable," and "critical" to describe a free press, what is their tone?',
      options: ['Indifferent', 'Skeptical', 'Urgent and passionate', 'Amused'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Stunning tonal classification! These words illustrate strong importance and advocacy. Your literary assessment is precise!'
    },
    {
      id: 602,
      subject: 'Math (No Calculator)',
      question: 'Solve for y in the system of linear equations: y = 2x and x + y = 12.',
      options: ['y = 4', 'y = 6', 'y = 8', 'y = 10'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: 'Stellar algebraic focus! Substituting y = 2x into the second equation gives 3x = 12, so x = 4. Since y = 2x, y = 8. Highly logical substitution!'
    },
    {
      id: 603,
      subject: 'Writing & Language',
      question: 'Choose the correct punctuation: "Lagos is the economic center of Nigeria; its streets are filled with entrepreneurial spirit."',
      options: ['; its', ', its', 'and; its', '- its'],
      correctIndex: 0,
      difficulty: 'medium',
      explanation: 'Superb! Semicolons connect two closely related independent clauses perfectly. Your structural mechanics are on-point!'
    },
    {
      id: 604,
      subject: 'Math (With Calculator)',
      question: 'If f(x) = x² - 4x + 4, what is the value of f(5)?',
      options: ['f(5) = 1', 'f(5) = 4', 'f(5) = 9', 'f(5) = 16'],
      correctIndex: 2,
      difficulty: 'medium',
      explanation: 'Fabulous! 5² - 4(5) + 4 = 25 - 20 + 4 = 9. Or recognizing the perfect square (x-2)², (5-2)² = 9. That is top-tier mathematical efficiency!'
    },
    {
      id: 605,
      subject: 'Math (No Calculator)',
      question: 'What is the positive solution to the equation: |2x - 3| = 11?',
      options: ['x = 4', 'x = 7', 'x = 8', 'x = 14'],
      correctIndex: 1,
      difficulty: 'confident-stretch',
      explanation: 'Absolutely magical performance! Since |2x - 3| = 11, the positive branch is 2x - 3 = 11, which gives 2x = 14, and x = 7. Crushed an absolute value equation with effortless grace!'
    }
  ],
  'Professional Exams': [
    {
      id: 701,
      subject: 'Problem Solving',
      question: 'If a project is scheduled to take 12 weeks, and 25% of the time has elapsed, how many weeks remain?',
      options: ['3 weeks', '6 weeks', '8 weeks', '9 weeks'],
      correctIndex: 3,
      difficulty: 'easy',
      explanation: 'Correct! 25% represents 1/4 of 12 weeks, which is 3 weeks. Thus, 12 - 3 = 9 weeks remain. Your project tracking logic is highly fluid!'
    },
    {
      id: 702,
      subject: 'Professional Ethics',
      question: 'When faced with a conflict of interest, the safest ethical action for a professional candidate is to...',
      options: ['Hide the issue and proceed', 'Disclose the conflict clearly and recuse oneself', 'Charge additional fees', 'Blame a team member'],
      correctIndex: 1,
      difficulty: 'easy',
      explanation: 'Fantastic! Absolute transparency and disclosure form the bedrock of elite professional character. Your executive instincts are impeccable!'
    },
    {
      id: 703,
      subject: 'Strategic Analysis',
      question: 'In a classical SWOT analysis matrix, which representing components focus entirely on external environments?',
      options: ['Strengths & Weaknesses', 'Opportunities & Threats', 'Strengths & Opportunities', 'Weaknesses & Threats'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Outstanding analysis! Opportunities and Threats are external factors. This demonstrates high strategic proficiency and organizational intelligence!'
    },
    {
      id: 704,
      subject: 'Quantitative Reasoning',
      question: 'A company improves its productivity by 15% in year 1 and 10% in year 2. What represents the compound growth rate?',
      options: ['25.0%', '26.5%', '27.5%', '28.0%'],
      correctIndex: 1,
      difficulty: 'medium',
      explanation: 'Formidable calculations! Compound growth is (1.15 × 1.10) - 1 = 1.265 - 1 = 26.5%. Compounded math can be tricky, but you handled it brilliantly!'
    },
    {
      id: 705,
      subject: 'Strategic Analysis',
      question: 'A decision-maker wants to minimize risk for a critical project. They should prioritize which of the following analytical methodologies?',
      options: ['Rely solely on gut instinct', 'Perform a rigorous scenario-mapping sensitivity analysis', 'Choose the cheapest immediate solution', 'Avoid making any decision'],
      correctIndex: 1,
      difficulty: 'confident-stretch',
      explanation: 'Peerless executive judgment! Performing structured scenario mapping and sensitivity modeling ensures risk is mitigated across multiple outcomes. You are an exceptional strategic asset!'
    }
  ]
};

export function getQuestionsForExam(exam: ExamType): DiagnosticQuestion[] {
  // If exam exists in database, use it. Otherwise, default to WAEC as it is standard, or University Exams.
  return MOCK_QUESTIONS_DATABASE[exam] || MOCK_QUESTIONS_DATABASE['WAEC'];
}
