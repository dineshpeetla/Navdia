export const founders = [
  {
    name: 'Dinesh Peetla',
    role: 'Founder & CEO',
    image: 'images/dinesh.png',
  },
  {
    name: 'Raghavendra Guduru',
    role: 'Co-founder & CTO',
    image: 'images/raghu.jpeg',
  },
];

export const team=[
  {name:'Raghavendra Bandari',role:'UI & UX designer',image:'images/ragha.jpeg'},
  {name:'Dinesh Peetla',role:'Developer',image:'images/developer.jpeg'},
  {name:'Ajay Peetla',role:'Testing & Integration',image:'images/ajay.jpeg'},
  {name:'Sudharshan Vallepu',role:'Quality Analyst',image:'images/sudha.jpeg'},
  {name:'Sruthi Talari',role:'Product maintanence & Updater',image:'images/sruti.jpeg'}
];

export const services = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'UI/UX Design',
  'E-commerce Solutions',
  'Business Automation',
  'API Integration',
  'Cloud Deployment',
  'Website Maintenance',
  'Portfolio Development',
];

export const projects = [
  {
    name: 'Nova Commerce',
    type: 'E-commerce',
    desc: 'A concept storefront with product discovery, cart and checkout flows.',
    color: '#537dff',
  },
  {
    name: 'Pulse Workspace',
    type: 'Business software',
    desc: 'A concept dashboard for managing tasks, teams and project progress.',
    color: '#a467ff',
  },
  {
    name: 'Care Connect',
    type: 'Mobile application',
    desc: 'A concept appointment app with scheduling and patient-friendly navigation.',
    color: '#1cb9ba',
  },
];

// Replace these placeholders before publishing. Use full international phone numbers.
export const phones = ['+91 9030657735', '+91 9701527420'];

export const emails = ['dineshpeetla17@gmail.com', 'raghavendranaidu9701@gmail.com'];

// Social links: paste your full profile URLs. WhatsApp format: https://wa.me/91XXXXXXXXXX
export const socials = {
  instagram: 'https://www.instagram.com/navdia_tech?avpt=ajE5a3JqbnlyODhw',
  whatsapp: 'https://wa.me/919030657735',
  facebook: 'https://www.facebook.com/share/1AKcMLtBaV/',
};

export const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Profile page text, by role. Edit to match each person.
export const roleInfo = {
  'Founder & CEO': {
    about:
      'Sets the direction of NAVDIA and stays close to how each product is planned and built.',
    skills: [
      'Product vision',
      'Client discussions',
      'Development',
      'Project planning',
    ],
  },
  'Co-founder & CTO': {
    about:
      'Helps shape company strategy and keeps the team moving towards shared goals.',
    skills: [
      'Strategy',
      'Operations',
      'Partnerships',
      'Team coordination',
    ],
  },
  'Founder & Developer': {
    about: 'Leads the vision and turns ideas into working digital products.',
    skills: [
      'Web development',
      'Architecture',
      'Code review',
      'Delivery',
    ],
  },
  'UI & UX designer': {
    about:
      'Builds the screens people use, keeping them fast, responsive and accessible.',
    skills: [
      'User research and discovery ',
      'Design systems & Component libraries ',
      'Ui design & Prototyping ',
      'Responsive layouts',
    ],
  },
  'Testing & Integration': {
    about: 'Run the software to find defects and make sure bugs dont reach users.',
    skills: [
      'Exploratory testing ',
      'API integration',
      'Testing on devices',
      'Product releases',
    ],
  },
  'Quality Analyst': {
    about: 'Plans user journeys and designs clear, consistent interfaces.',
    skills: [
      'Bug Reporting & triage',
      'CI & CD observability',
      'Prototypes',
      'Regression & release verification',
    ],
  },
  'Product maintanence & Updater': {
    about:
      'Checks that every release works as expected before it reaches users.',
    skills: [
      'OS updates ',
      'Monitering , backups & uptime ',
      'Security & Dependencies',
      'Ticketing',
    ],
  },
};

export const serviceInfo = [
  [
    'Fast, responsive sites that present your business clearly.',
    [
      'Business and landing pages',
      'Mobile-friendly layouts',
      'Search-ready structure',
    ],
  ],
  [
    'Apps designed for everyday use on phones.',
    [
      'Android and iOS planning',
      'Simple navigation',
      'Store release support',
    ],
  ],
  [
    'Tools shaped around the way your team works.',
    [
      'Dashboards and admin panels',
      'Roles and permissions',
      'Reports',
    ],
  ],
  [
    'Interfaces that people understand at first use.',
    [
      'User journeys',
      'Wireframes and prototypes',
      'Design systems',
    ],
  ],
  [
    'Online stores that make buying straightforward.',
    [
      'Product catalogue',
      'Cart and checkout',
      'Order management',
    ],
  ],
  [
    'Less repeated manual work in daily operations.',
    [
      'Workflow mapping',
      'Alerts and reminders',
      'Scheduled tasks',
    ],
  ],
  [
    'Connect your software so data flows between systems.',
    [
      'Payment gateways',
      'Messaging and maps',
      'Third-party services',
    ],
  ],
  [
    'Put your product online reliably.',
    [
      'Hosting setup',
      'Domain and SSL',
      'Backups and monitoring',
    ],
  ],
  [
    'Keep your website current and healthy after launch.',
    [
      'Content updates',
      'Bug fixes',
      'Performance checks',
    ],
  ],
  [
    'A personal site that shows your work at its best.',
    [
      'Project galleries',
      'Résumé section',
      'Contact form',
    ],
  ],
];
