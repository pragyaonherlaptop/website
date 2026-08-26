// ============================================================
//  YOUR PROFILE — this is the ONLY file you need to edit
//  to update your website's content.
// ============================================================

const profile = {
  name: 'Geoff Poole',

  // One-line description of you, shown under your name.
  tagline: 'Lead Enterprise Architect · Cloud & DevOps',

  // Photo shown at the top. To use your own photo:
  //   1. Put your photo in the "public" folder (e.g. public/me.jpg)
  //   2. Change this line to: avatarUrl: '/me.jpg',
  avatarUrl:
    'https://ui-avatars.com/api/?name=Geoff+Poole&background=6C63FF&color=fff&size=256',

  // A short paragraph about yourself (2–4 sentences).
  about:
    'Lead Enterprise Architect at AT&T with 7+ years of experience across cloud platforms (Azure & AWS), infrastructure as code, and DevOps. I build enterprise-scale automation, identity, and security solutions — and I enjoy turning complex problems into repeatable, well-architected patterns.',

  // Your skills — add or remove lines freely.
  skills: [
    'Cloud Architecture (Azure & AWS)',
    'Infrastructure as Code (Terraform)',
    'DevOps & Automation',
    'Identity & Security Solutions',
    'Python & Power BI',
    'Enterprise Architecture',
  ],

  // Your work experience — newest job first.
  experience: [
    {
      role: 'Lead Enterprise Architect',
      company: 'AT&T',
      period: 'Jun 2022 – Present',
      description:
        'Support technology leaders for application platforms and automation (Azure, AWS), and lead engineering for IaC, DevOps, and Identity Solutions in Azure Cloud. Implemented security and financial policy solutions saving $4 million annually, developed data analytics for logging and capacity planning with Python and Power BI, and provide hands-on troubleshooting for AppDev teams.',
    },
    {
      role: 'Solution Architect',
      company: 'AT&T',
      period: 'Aug 2021 – Jun 2022',
      description:
        'Architect in the Enterprise Architecture and Evolving Technology Organization, driving change through repeatable multi-cloud solution patterns, product evaluations, refined architectural systems, security/compliance audits, and project management.',
    },
    {
      role: 'Software Engineer',
      company: 'AT&T',
      period: 'Jan 2021 – Jul 2021',
      description:
        'Enhanced the internal Terraform framework and spearheaded design and ownership of enterprise solutions, including network policies for AT&T cloud environments. Regularly presented on DevOps adoption to audiences of 500+, on a semi-monthly basis.',
    },
    {
      role: 'Technology Development Engineer',
      company: 'AT&T',
      period: 'Jul 2019 – Dec 2020',
      description:
        'Member of the Azure migration team for the AT&T Public Cloud organization; tested and contributed Terraform templates for enterprise-wide code reuse across applications.',
    },
  ],

  education: [
    {
      degree: "Master's, Information Technology",
      school: 'Virginia Tech',
      period: '2023 – 2025',
      note: 'GPA 3.97 · Graduate certificates in Big Data & Cybersecurity Technologies',
    },
    {
      degree: 'B.S., Electrical Engineering Technology',
      school: 'Purdue University',
      period: '2014 – 2019',
      note: 'Minor in Computer Network Information Technology · GPA 3.59',
    },
  ],

  // Licenses & certifications — newest first.
  certifications: [
    { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', year: '2025' },
    { name: 'AWS Cloud Quest: Security', issuer: 'Amazon Web Services', year: '2025' },
    { name: 'Cybersecurity Architect Expert', issuer: 'Microsoft', year: '2022' },
    { name: 'Azure Security Engineer Associate', issuer: 'Microsoft', year: '2022' },
    { name: 'Azure Solutions Architect Expert', issuer: 'Microsoft', year: '2021' },
    { name: 'DevOps Engineer Expert', issuer: 'Microsoft', year: '2020' },
    { name: 'Azure Administrator Associate', issuer: 'Microsoft', year: '2020' },
    { name: 'Programming for Data Science Nanodegree', issuer: 'Udacity', year: '2020' },
    { name: 'Front End Developer Nanodegree', issuer: 'Udacity', year: '2020' },
    { name: 'Artificial Intelligence Nanodegree', issuer: 'Udacity', year: '2019' },
  ],

  // Links shown as buttons at the bottom of the card.
  links: {
    linkedin: 'https://www.linkedin.com/in/geoffop',
    // github: 'https://github.com/your-username',
    // email: 'mailto:you@example.com',
  },
};

export default profile;
