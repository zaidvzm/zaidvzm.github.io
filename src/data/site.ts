// EDIT ME: almost all text on the Home, Skills and Contact sections lives here.
export const site = {
  name: 'Zaid',
  role: 'Full-stack .NET Developer',
  headline: 'I build enterprise web apps that stay easy to maintain.',
  intro: 'C#, ASP.NET MVC, SQL and JavaScript, with a background in insurance platforms and data.',
  // Words that rotate on the home page
  rotating: ['ASP.NET MVC', 'C#', 'SQL', 'JavaScript', 'Python'],
  photo: '/Zaid.jpg',
  github: 'https://github.com/zaidvzm',
  linkedin: 'https://www.linkedin.com/in/zaidvzm', // hidden while empty
  email: 'zaidmuhammad007@gmail.com', // hidden while empty
  // Free key from https://web3forms.com (sent to your email). The form is disabled until set.
  web3formsKey: '3e847ede-bc6f-40be-a68f-00762d9eaf39',
  supabaseUrl: 'https://txxyhofwrynsolsrwsso.supabase.co',
  supabaseKey: 'sb_publishable_9XND6bet6WEDeM16hviCjw_42_Ffhd6',
};

export const stats = [
  { value: '2017', label: 'Working with data and software since' },
  { value: '12', label: 'Member team led' },
  { value: '3', label: 'Roles across data and development' },
];

export const skills = [
  { group: 'Backend', items: ['C#', 'ASP.NET MVC', 'SQL', 'Python'] },
  { group: 'Frontend', items: ['JavaScript', 'jQuery', 'Razor', 'HTML & CSS', 'Bootstrap'] },
  {
    group: 'Practice',
    items: ['Enterprise web apps', 'Data validation', 'Test automation', 'Competitive programming'],
  },
];

export const experience = [
  {
    role: 'Front End Developer',
    org: 'EngageCloud',
    period: '2026 — Present',
    text: 'Building and maintaining responsive UI components for an enterprise web platform with ASP.NET MVC, Razor and JavaScript/jQuery.',
  },
  {
    role: 'Lead Data Analyst',
    org: 'Speridian Technologies',
    period: '2022 — 2025',
    text: 'Led an 12-member team on an insurance platform focused on Medicare, maintaining a quoting tool’s data accuracy and functionality.',
  },
  {
    role: 'Data Validation Associate',
    org: 'Benefitalign LLC',
    period: '2017 — 2020',
    text: 'Data mining, analysis and dashboards using Excel, SQL, Python and test automation.',
  },
];
