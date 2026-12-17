const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Pranav Rajath M',
  firstLine: 'PRANAV',
  secondLine: 'RAJATH M.',
  roles: ['Full Stack Developer', 'Front End Developer', 'Back End Developer'],
  tagline: 'I build interactive web experiences, scalable applications and practical software solutions.',
  location: 'Vijayapura, Devanahalli, Karnataka, India',
  shortLocation: 'Devanahalli, Karnataka',
  timeZone: 'Asia/Kolkata',
  resume: `${base}PranavRajath_Resume.pdf`,
  resumeFileName: 'PranavRajath_Resume.pdf',
  // Put a file in public/images/ and set e.g. `${base}images/pranav.webp` to show it in About.
  photo: '/images/portrait-cut.webp',
  email: 'pranavrajath0@gmail.com',
  phone: '+91 6363050497',
  phoneHref: 'tel:+916363050497',
};

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Pranavrajath' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranav-rajath-3a5034266' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/pranav_rajath' },
  { id: 'x', label: 'X', href: 'https://x.com/pranav_rajath' },
];

export const biography = {
  lead: 'I am an Information Science and Engineering graduate passionate about building modern web applications and solving real-world problems.',
  body: 'I enjoy working across frontend development, backend systems and Android applications. My interests also include cloud computing, artificial intelligence and interactive digital experiences.',
};

export const education = [
  ['Degree', 'Bachelor of Engineering in Information Science and Engineering'],
  ['College', 'S.J.C. Institute of Technology, Chikkaballapur'],
  ['Graduated', 'May 2026'],
  ['CGPA', '8.26 / 10'],
];

// Taken from the resume PDF in this repository.
export const experience = [
  {
    when: 'Feb to Apr 2026',
    title: 'Android App Development Intern (GenAI)',
    org: 'MindMatrix',
    text: 'Built Android features with Kotlin, Jetpack Compose and generative AI, and took part in backend connectivity and testing.',
  },
  {
    when: 'Training and internship',
    title: 'Full Stack Java',
    org: 'JSpiders',
    text: 'Java and object-oriented programming, with React.js on the front end and Node.js and Express.js on the back end.',
  },
];

export const extras = [
  ['Certification', 'Oracle Fusion AI Agent Studio Foundations Associate (1Z0-1145-1)'],
  ['Coding practice', '80+ LeetCode problems solved'],
];

export const contactForm = {
  endpoint: 'https://api.web3forms.com/submit',
  // Web3Forms access keys are public by design. This is the key the previous site used.
  accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '55f96b4e-475b-4fb0-82a7-56dcd08698d0',
};

export const projectsPageUrl = 'https://pranavrajath.github.io/Projects/';
