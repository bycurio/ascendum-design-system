export type QuestionType = 'text' | 'email' | 'textarea' | 'rating'

export interface Question {
  id: string
  text: string
  type: QuestionType
  placeholder?: string
  optional?: boolean
  hint?: string
  ratingOptions?: number[]
}

export const PERSONAL_QUESTIONS: Question[] = [
  {
    id: 'name',
    text: "Let's start with **Part I — Personal Information**.\n\nWhat is your **full name**?",
    type: 'text',
    placeholder: 'e.g. Jane Smith',
  },
  {
    id: 'employee-number',
    text: 'What is your **employee number**?',
    type: 'text',
    placeholder: 'e.g. 3114',
  },
  {
    id: 'date-of-joining',
    text: 'What is your **date of joining**?',
    type: 'text',
    placeholder: 'DD/MM/YYYY',
    hint: 'Format: DD/MM/YYYY',
  },
  {
    id: 'designation',
    text: 'What is your **designation and grade**?',
    type: 'text',
    placeholder: 'e.g. Senior Designer',
  },
  {
    id: 'department',
    text: 'Which **project or department** do you work in?',
    type: 'text',
    placeholder: 'e.g. Design',
  },
  {
    id: 'location',
    text: 'What is your **work location**?',
    type: 'text',
    placeholder: 'e.g. Bangalore',
  },
  {
    id: 'appraisal-type',
    text: 'What **type of appraisal** is this?',
    type: 'text',
    placeholder: 'e.g. Annual, Mid-year',
  },
  {
    id: 'period',
    text: 'What is the **assessment period**?',
    type: 'text',
    placeholder: 'e.g. 01/06/2024 to 01/06/2025',
    hint: 'Format: DD/MM/YYYY to DD/MM/YYYY',
  },
  {
    id: 'education',
    text: 'What is your **highest educational qualification**?',
    type: 'text',
    placeholder: 'e.g. Bachelor of Engineering (CSE)',
  },
  {
    id: 'contact',
    text: 'What is your **contact number**?',
    type: 'text',
    placeholder: 'e.g. +91 9741341985',
  },
  {
    id: 'email',
    text: 'What is your **work email address**?',
    type: 'email',
    placeholder: 'e.g. jane.smith@ascendum.com',
  },
  {
    id: 'certifications',
    text: 'Have you obtained any **certifications** during this assessment period?\n\n*(Type "none" to skip)*',
    type: 'text',
    placeholder: 'e.g. AWS Solutions Architect, or "none"',
    optional: true,
  },
  {
    id: 'skills',
    text: 'What are your **key skill sets**?',
    type: 'textarea',
    placeholder: 'e.g. UX Design, Prototyping, React, TypeScript',
  },
  {
    id: 'projects',
    text: 'Please describe your **project details** during this assessment period.\n\nFor each project, include: Name, From date, To date, Location, and Reporting Manager.',
    type: 'textarea',
    placeholder: 'Project: Ascendum DS\nFrom: 01/06/2024, To: 01/06/2025\nLocation: Bangalore\nReporting Manager: John Doe',
  },
]

export const GUIDELINES_TEXT =
  '**General Guidelines**\n\n' +
  '**For the Appraisee:**\n' +
  '• Part I — Personal and project details to be filled by you.\n' +
  '• Part II — Self Appraisal to be completed by you.\n\n' +
  '**Key instructions:**\n' +
  '• The first 2 KRAs are mandatory (Adherence to Schedules & Quality of Work) with a default weight of 20 each.\n' +
  '• Additional KRAs should reflect your role and responsibilities during the appraisal period.\n' +
  '• Choose the rating that best describes your performance:\n' +
  '  5 = Outstanding   4 = Very Good   3 = Good   2 = Needs Improvement   1 = Poor\n\n' +
  '**Note:** Certifications should only include those obtained during the assessment period.'

export const MANDATORY_KRAS: string[] = [
  'Adherence to Schedules',
  'Quality of Work Performed',
]

export const NARRATIVE_QUESTIONS: Question[] = [
  {
    id: 'major-activities',
    text: 'What were your **major activities** performed or specific achievements during this period?',
    type: 'textarea',
    placeholder: 'Describe your key contributions and achievements...',
  },
  {
    id: 'difficulties',
    text: 'What **difficulties did you face** during your work assignments, and how were they resolved?',
    type: 'textarea',
    placeholder: 'Describe challenges and how you overcame them...',
  },
  {
    id: 'self-assessment',
    text: 'What is your **overall self-assessment** for this period?\n\n*(Scale: 0 to 5)*',
    type: 'rating',
    hint: '0 = Poor  ·  1 = Needs Improvement  ·  2 = Good  ·  3 = Very Good  ·  4 = Outstanding  ·  5 = Exceptional',
    ratingOptions: [0, 1, 2, 3, 4, 5],
  },
]
