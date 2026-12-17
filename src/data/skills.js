export const skillGroups = [
  { id: 'languages', label: 'Programming languages', skills: ['Java', 'JavaScript', 'Kotlin', 'SQL', 'C++ fundamentals', 'Python fundamentals'] },
  { id: 'frontend', label: 'Frontend', skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Responsive Web Design', 'Vite'] },
  { id: 'backend', label: 'Backend', skills: ['Node.js', 'Express.js', 'REST APIs'] },
  { id: 'databases', label: 'Databases', skills: ['MongoDB', 'MySQL', 'Firebase', 'Room Database'] },
  { id: 'android', label: 'Android development', skills: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'MVVM'] },
  { id: 'tools', label: 'Developer tools', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux'] },
  { id: 'exploring', label: 'Currently exploring', skills: ['Artificial Intelligence', 'Generative AI', 'Cloud Computing', 'FastAPI', 'Large Language Models'] },
];

export const allSkills = [...new Set(skillGroups.flatMap((g) => g.skills))];
