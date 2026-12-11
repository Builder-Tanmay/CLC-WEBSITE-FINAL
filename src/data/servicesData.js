export const services = [
  {
    id: 'ot',
    title: 'Pediatric Occupational Therapy',
    img: '/assets/services/ot-clc.jpg',
    desc: 'Builds everyday motor coordination, self-care routines and balance through purposeful play.',
    concern: 'Occupational / Sensory',
    benefits: [
      'Fine & gross motor skill development',
      'Handwriting and pencil grasp improvement',
      'Daily living skills (eating, dressing, grooming)',
      'Bilateral coordination and spatial awareness'
    ],
    whoIsItFor: 'Children having difficulty with self-care, awkward handwriting, clumsiness, or struggling with motor milestones.'
  },
  {
    id: 'sensory',
    title: 'Sensory Processing Integration',
    img: '/assets/services/sensory-clc.jpg',
    desc: 'Helps children cope comfortably with touch, sound, movement and space around them.',
    concern: 'Occupational / Sensory',
    benefits: [
      'Sensory gym swings and suspended equipment',
      'Deep-pressure tactile regulation',
      'Vestibular and proprioceptive input',
      'Calming meltdowns and auditory overload'
    ],
    whoIsItFor: 'Children who are overly sensitive or under-responsive to sounds, textures, movement, or get easily overwhelmed.'
  },
  {
    id: 'speech',
    title: 'Speech & Language Therapy',
    img: '/assets/services/speech-clc.jpg',
    desc: 'Strengthens vocabulary, clear pronunciation and conversation with others.',
    concern: 'Speech & Communication',
    benefits: [
      'Speech articulation and phonological clarity',
      'Expressive and receptive language building',
      'Stuttering & fluency support',
      'Social communication and peer engagement'
    ],
    whoIsItFor: 'Children experiencing speech delays, unclear speech, stammering, or difficulty expressing thoughts in sentences.'
  },
  {
    id: 'adhd',
    title: 'ADHD & Behavioural Support',
    img: '/assets/services/adhd-clc.jpg',
    desc: 'Practical strategies for sustained attention, self-regulation and settling into class.',
    concern: 'ADHD / Attention',
    benefits: [
      'Attention span and classroom stamina training',
      'Impulse control and emotional regulation',
      'Executive functioning & task planning',
      'Positive behavioural reinforcement systems'
    ],
    whoIsItFor: 'Children who struggle to sit still, get easily distracted, act impulsively, or find classroom routines challenging.'
  }
];

export const treatmentModels = [
  {
    id: 'multidisciplinary',
    icon: 'bi-diagram-3',
    title: 'Multidisciplinary Assessment & Care',
    desc: 'Occupational therapists, speech-language pathologists, psychologists and remedial educators collaborate under one roof to create a unified plan.'
  },
  {
    id: 'individualised',
    icon: 'bi-person-check',
    title: 'Individualised Intervention Plans (IIP)',
    desc: 'Every child receives goals tailored to their developmental profile, learning pace, sensory needs and school or home routines.'
  },
  {
    id: 'play-evidence',
    icon: 'bi-puzzle',
    title: 'Play-Based & Evidence-Led Methods',
    desc: 'Structured, purposeful play combined with ABA, sensory integration and remedial strategies keeps children engaged while building real skills.'
  },
  {
    id: 'parent-partner',
    icon: 'bi-people',
    title: 'Parent Partnership & Home Carryover',
    desc: 'Regular parent debriefs, counselling and home-practice strategies ensure progress continues beyond the clinic room.'
  }
];

export const programCategories = [
  {
    id: 'learning',
    code: 'A',
    title: 'Learning & Academic Development',
    subtitle: 'Building foundational literacy, cognitive strength, attention and school readiness.',
    concern: 'Special Education',
    badgeClass: 'bg-primary-subtle text-primary',
    programs: [
      {
        title: 'Summer Learning Programs',
        desc: 'Structured seasonal camps focused on communication, study habits, creativity and confidence.'
      },
      {
        title: 'Child Learning Programs',
        desc: 'Individualised learning support tailored to each child’s pace, strengths and classroom needs.'
      },
      {
        title: 'Reading Skills Development',
        desc: 'Phonics, decoding, fluency and reading comprehension support for emerging and struggling readers.'
      },
      {
        title: 'Writing Skills Development',
        desc: 'Pencil grasp, letter formation, spelling, sentence structure and written expression.'
      },
      {
        title: 'Academic Skills Development',
        desc: 'Subject-specific remedial support, concept clarity, study skills and exam readiness.'
      },
      {
        title: 'Pre-Academic Skills Development',
        desc: 'Early readiness in attention, sitting tolerance, pre-writing, numbers and classroom routines.'
      },
      {
        title: 'IQ Assessment',
        desc: 'Standardised cognitive and intellectual assessments with detailed parent feedback and guidance.'
      },
      {
        title: 'Cognitive Development',
        desc: 'Memory, reasoning, problem-solving, executive functioning and processing speed enhancement.'
      }
    ]
  },
  {
    id: 'behavioural',
    code: 'B',
    title: 'Behavioural & Emotional Development',
    subtitle: 'Supporting emotional regulation, healthy habits, confidence and positive social behaviour.',
    concern: 'ADHD / Attention',
    badgeClass: 'bg-warning-subtle text-warning-emphasis',
    programs: [
      {
        title: 'Mobile Addiction Management',
        desc: 'Practical screen-time reduction plans, alternative engagement routines and family habit coaching.'
      },
      {
        title: 'Stubborn Behaviour Management',
        desc: 'Positive behaviour strategies to reduce defiance, tantrums and power struggles at home.'
      },
      {
        title: 'Confidence Development',
        desc: 'Guided activities and encouragement to help shy or hesitant children build self-belief.'
      },
      {
        title: 'Communication Skills Development',
        desc: 'Expressive clarity, active listening, vocabulary and everyday conversational confidence.'
      },
      {
        title: 'Public Speaking Skills',
        desc: 'Stage comfort, voice projection, structured speaking and overcoming fear of speaking in groups.'
      },
      {
        title: 'Parent-Child Bonding',
        desc: 'Coaching sessions that strengthen trust, calm communication and shared play at home.'
      },
      {
        title: 'Child Counselling',
        desc: 'Safe, age-appropriate emotional support for stress, adjustment issues and school challenges.'
      },
      {
        title: 'Anxiety Management',
        desc: 'Calming techniques, emotional awareness and coping tools for worried or overwhelmed children.'
      },
      {
        title: 'Social Skills Development',
        desc: 'Turn-taking, sharing, peer interaction, empathy and group participation skills.'
      }
    ]
  },
  {
    id: 'autism',
    code: 'C',
    title: 'Specialised Programs for Autism',
    subtitle: 'Structured, compassionate interventions for communication, independence and school inclusion.',
    concern: 'Occupational / Sensory',
    badgeClass: 'bg-danger-subtle text-danger',
    programs: [
      {
        title: 'Special Remedial Education',
        desc: 'Adaptations and multisensory teaching tailored to neurodiverse learning profiles.'
      },
      {
        title: 'School Readiness Program',
        desc: 'Preparing children for classroom transitions, following instructions and group learning.'
      },
      {
        title: 'Shadow Teacher Program',
        desc: 'Trained in-school support and coordination to help children thrive in mainstream classrooms.'
      },
      {
        title: 'Applied Behaviour Analysis (ABA) Therapy',
        desc: 'Evidence-based behavioural intervention targeting communication, learning and daily skills.'
      },
      {
        title: 'Play & Communication Program',
        desc: 'Building joint attention, functional communication and interactive play with peers and adults.'
      },
      {
        title: 'Behaviour Modification Program',
        desc: 'Understanding triggers and teaching safe, functional replacement behaviours.'
      },
      {
        title: 'Academic Skills Development Program',
        desc: 'Structured literacy, numeracy and comprehension adapted for children on the autism spectrum.'
      },
      {
        title: 'Preschool Development Program',
        desc: 'Early intervention focusing on sensory comfort, imitation, routines and foundational skills.'
      },
      {
        title: 'Social Interaction Program',
        desc: 'Guided peer-play and social cue training for meaningful interactions.'
      },
      {
        title: 'Functional Independence Program',
        desc: 'Daily living, self-care, safety and practical independence skills for everyday life.'
      }
    ]
  }
];

export const CONCERNS = [
  { value: 'Speech & Communication', label: 'Speech and communication' },
  { value: 'Occupational / Sensory', label: 'Sensory and motor skills' },
  { value: 'ADHD / Attention', label: 'ADHD, behaviour and attention' },
  { value: 'Special Education', label: 'Reading, writing and learning' },
  { value: 'General Screening', label: 'Not sure yet' }
];

export const TIMES = ['Anytime', 'Morning', 'Afternoon', 'Evening'];

export const CENTRE_OPTIONS = [
  'Nerul',
  'Chembur',
  'Sion',
  'Thane',
  'Kharghar',
  'Vashi',
  'Ulwe',
  'Nagpur',
  'Nashik'
];

