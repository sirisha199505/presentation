// The single source for everything shown in the presentation.
// Edit text, projects, dates and slide order here. Nothing is repeated elsewhere.

const images = import.meta.glob('./assets/*', { eager: true, import: 'default' })
const img = (name) => images[`./assets/${name}`]

export const profile = {
  firstName: 'Sirisha',
  lastName: 'Lakhanapuram',
  role: 'Full Stack Developer and UI/UX enthusiast',
  title: 'Full Stack Developer',
  footer: 'Sirisha Lakhanapuram  /  2026 self-assessment',
}

// Set to false to hide every website link.
export const SHOW_LINKS = true

// stage on a slide says how far the walking figure at its foot has come.
export const stages = [
  { id: 'testing', icon: 'M9 4h6v3H9zM9 5H6v15h12V5h-3M9 13.5l2.2 2.2L15.5 11',
    name: 'Testing', period: 'Kalaguragumpa, 2025', opens: 'testing',
    text: 'Learnt by testing Kalaguragumpa, which built my confidence.' },
  { id: 'frontend', icon: 'M3 5h18v14H3zM3 9h18M10 12l-2 2 2 2M14 12l2 2-2 2',
    name: 'Frontend', period: '2025', opens: 'stack',
    text: 'Learnt by building responsive interfaces in React, Next.js and Tailwind CSS.' },
  { id: 'fullstack', icon: 'M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5',
    name: 'Full stack', period: '2025–present', opens: 'portfolio',
    text: 'Learnt by building RotiCraft, my first demo, from UI to database.' },
  { id: 'uiux', icon: 'M4 20l1-4.5L16.5 4 20 7.5 8.5 19zM14 6.5l3.5 3.5',
    name: 'UI/UX', period: 'Dec 2025–present', opens: 'uiux',
    text: 'Learnt by asking why the user needs it, not just building the screen.' },
  { id: 'support', icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM18.5 19c0 2-2.5 2.5-5 2.5',
    name: 'Client support', period: 'Today', opens: 'clients',
    text: 'Learnt on Soham Quiz, where talking with the client made me think from their side.' },
]

// mark picks the colour of the dot beside the label.
const STATUS = {
  live: { label: 'Live · Developed & Support', mark: 'lavender', contribution: 'Development and ongoing support' },
  developed: { label: 'Developed & Support', mark: 'lavender', contribution: 'Development and ongoing support' },
  support: { label: 'Support Only', mark: 'slate', contribution: 'Ongoing content updates and website support' },
  building: { label: 'In Development', mark: 'cyan', contribution: 'End-to-end development' },
  buildingSupport: { label: 'In Development & Support', mark: 'cyan', contribution: 'Development and support' },
  initiative: { label: 'My Own Initiative', mark: 'cyan', contribution: 'My own idea, turned into an application' },
  template: { label: 'Template', mark: 'slate', contribution: 'Website template development' },
  demo: { label: 'Demo Project', mark: 'slate', contribution: 'Demo development' },
  firstDemo: { label: 'My First Demo Project', mark: 'lavender', contribution: 'Full-stack development' },
}

export const groups = [
  { id: 'support', name: 'Developed / Support' },
  { id: 'build', name: 'Builds / Initiative' },
  { id: 'demo', name: 'Template / Demos' },
]

const REACT_RUBY = 'React, Ruby (Roda), PostgreSQL, Tailwind CSS'
const REACT_JS_RUBY = 'React, JavaScript, Ruby (Roda), PostgreSQL, Tailwind CSS'
const FRONTEND_ONLY = 'React, JavaScript, Tailwind CSS'
const SUPPLIED = 'Homepage preview supplied by Sirisha'

// In presentation order. view: 'project' unless a project has its own slide design.
export const projects = [
  {
    id: 'roticraft', view: 'firstProject', colors: ['#e8a33d', '#c9603c'], group: 'demo', status: STATUS.firstDemo,
    name: 'RotiCraft', tag: 'Food ordering / Demo',
    text: 'My first full-stack demo helped me grow from testing into development.',
    heading: 'What I built',
    features: ['Product catalogue and cart', 'User login', 'Order management'],
    stack: REACT_RUBY,
    learnt: 'How a full-stack app fits together, from the catalogue and cart to login and orders.',
    turningPoint: 'The project that gave me confidence in development',
    turningText: 'From my first full-stack demo to real products',
    next: ['cravebetter', 'sohamquiz', 'daikin'],
    notes: 'Explain how testing Kalaguragumpa gave me a foundation, and building RotiCraft gave me confidence in development before CraveBetter, Soham Quiz and Daikin.\nExplain what you learned through the product catalogue, cart, login and orders.\nThe earlier homepage is unavailable, so this slide is presented as a personal milestone without a fabricated screenshot.',
  },
  {
    id: 'cravebetter', colors: ['#c8553a', '#e8a33d'], group: 'support', status: STATUS.live,
    name: 'CraveBetter', tag: 'E-commerce',
    text: 'A storefront for protein snack squares, built around product discovery and a smooth shopping experience.',
    features: ['Catalogue and nutrition info', 'Cart and checkout', 'Bulk orders'],
    stack: REACT_JS_RUBY,
    learnt: 'How to turn product information into a clear path from browsing to checkout.',
    screens: [{ image: img('s7.jpg'), url: 'https://cravebetter4u.com' }],
    notes: 'Explain how you turned product information into a clear purchase journey.',
  },
  {
    id: 'sohamquiz', colors: ['#2f7de0', '#22b8d6'], group: 'support', status: STATUS.live,
    name: 'SohamQuiz', tag: 'EdTech / Assessment',
    text: 'An interactive assessment platform for robotics education, with role-based access and quiz progress.',
    features: ['MCQ quizzes and categories', 'Score tracking', 'Results and feedback'],
    stack: REACT_RUBY,
    learnt: 'Working more closely with the client taught me to think from their point of view.',
    screens: [{ image: img('s8.jpg'), url: 'https://sohamrobotics.org/quiz' }],
    notes: 'Show the public sign-in page and describe the student quiz flow.',
  },
  {
    id: 'daikin', colors: ['#1b9ad6', '#7aa2f0'], group: 'support', status: STATUS.live,
    name: 'Daikin Inventory', tag: 'Inventory management',
    text: 'A secure inventory system for stock tracking, product management and daily operations.',
    features: ['Stock check-in and check-out', 'QR and barcode scanning', 'Role-based access and reports'],
    stack: REACT_RUBY,
    learnt: 'How to build around daily stock work, with the right access for each role.',
    screens: [{ image: img('s9.jpg'), url: 'https://daikin.snst.cloud' }],
    notes: 'Use the login screen as a safe public preview. Describe the operational workflows without exposing inventory or customer data.',
  },
  {
    id: 'sohammain', colors: ['#14a9c4', '#f0a43a'], group: 'support', status: STATUS.support,
    name: 'Soham Main', tag: 'Education website',
    text: 'The main website for Soham Academy, presenting its robotics education programme and resources.',
    heading: 'Website & support',
    features: ['Ongoing content updates', 'Website maintenance and support'],
    learnt: 'It was confusing to handle at first, but I took on the challenge and now I support it.',
    screens: [{ image: img('s10.webp'), url: 'https://sohamrobotics.org' }],
    notes: 'Clarify that your contribution here is ongoing support and maintenance.\nFocus on the role and user experience.',
  },
  {
    id: 'tenju', colors: ['#5e9b36', '#d8c23c'], group: 'support', status: STATUS.live,
    name: 'Tenju Tofu', tag: 'Food brand',
    text: 'A modern food-brand website that introduces Tenju Tofu and its products.',
    features: ['Brand story and product discovery', 'Subscriptions and cart', 'Ongoing website support'],
    stack: 'React, Tailwind CSS, Ruby (Roda), PostgreSQL',
    learnt: 'How a brand’s story and visual design can support the shopping experience.',
    screens: [{ image: img('s11.jpg'), url: 'https://tenjutofu.com' }],
    notes: 'Point out how the branded visual design supports the product experience.',
  },
  {
    id: 'comfortcool', colors: ['#3aa5e6', '#7fd0c8'], group: 'support', status: STATUS.live,
    name: 'Comfort Cool Systems', tag: 'Daikin / Business website',
    text: 'A showcase for Daikin air conditioners, helping buyers explore models and reach the sales team.',
    features: ['Product catalogue', 'Specification comparison', 'Enquiries and responsive design'],
    stack: FRONTEND_ONLY,
    learnt: 'How clear comparisons help buyers choose the right product.',
    screens: [{ image: img('s12.jpg'), url: 'https://comfortcoolsystems.in' }],
    notes: 'Explain how product filtering and comparisons help customers make decisions.',
  },
  {
    id: 'himalayan', colors: ['#e8742c', '#5f82cc'], group: 'support', status: STATUS.live,
    name: 'Himalayan Furniture Mart', tag: 'E-commerce / Furniture',
    text: 'An online furniture showroom with product galleries, browsing and a custom enquiry flow.',
    features: ['Product showroom and categories', 'Cart system', 'Custom enquiries'],
    stack: 'Next.js, React, Ruby, PostgreSQL, Tailwind CSS',
    learnt: 'How to turn a furniture showroom into an easy online catalogue.',
    screens: [{ image: img('s13.jpg'), url: 'https://hf-dev.snst.cloud' }],
    notes: 'Describe translating the showroom into a browsable online catalogue.',
  },
  {
    id: 'plotowl', colors: ['#4a9e4f', '#f0b040'], group: 'support', status: STATUS.live,
    name: 'PlotOwl', tag: 'Real estate / Plot platform',
    text: 'A connected platform for plot discovery and role-based plot management',
    features: ['Venture discovery', 'Owner portal and admin controls', 'Secure access'],
    learnt: 'How to serve customers, owners and admins in one connected product.',
    screens: [
      { label: 'Customer-facing homepage', image: img('s14a.jpg'), url: 'https://plotsense-main-ui.snst.cloud' },
      { label: 'Role-based management portal', image: img('s14b.jpg'), url: 'https://plotsense-dev.snst.cloud/login' },
    ],
    notes: 'Explain the difference between the public discovery site and the role-based management portal.\nKey features: Customer-facing venture discovery, Owner portal and admin controls, Security access.',
  },
  {
    id: 'srinishtha', colors: ['#b04ac0', '#f07a3a'], group: 'support', status: STATUS.live,
    name: 'Srinishtha', tag: 'Company website',
    text: 'The corporate website for Srinishtha, presenting its services, work and contact information.',
    features: ['Company identity and services', 'Project showcase', 'Updates and maintenance'],
    learnt: 'How to present a company’s services and work clearly, and keep them current.',
    screens: [{ image: img('s15.jpg'), url: 'https://srinishtha.com' }],
    notes: 'Talk about keeping our own brand and project portfolio up to date.\nFocus on the role and user experience.',
  },
  {
    id: 'srinishthademo', view: 'initiative', tone: 'dark', colors: ['#6a5ae0', '#e0559a'], group: 'build', status: STATUS.initiative,
    name: 'Srinishtha Demo', tag: 'Internal project workspace',
    text: 'My idea was to give our team one workspace to find, manage and launch all our live and demo projects.',
    learnt: 'How to spot a need in my own team and build the solution for it.',
    strengths: [
      ['Innovation', 'My own idea for how our team could work'],
      ['Problem-solving', 'Live projects and demo library in one place'],
      ['Development', 'Search and launch projects, with an admin-managed catalogue'],
      ['Ownership', 'Taken from a need I saw to a working application'],
    ],
    screens: [{ label: 'Srinishtha Projects internal dashboard', image: img('s16.webp') }],
    notes: 'Tell the audience this was my own idea. I saw a need to bring our projects together in one workspace and built a solution for our team.\nFocus on the role and user experience.',
  },
  {
    id: 'sriramanavami', colors: ['#e2a820', '#d9653a'], group: 'support', status: STATUS.support,
    name: 'Sri Rama Navami', tag: 'Cultural festival website',
    text: 'A cultural festival website highlighting the annual programme and Sri Subasri centenary celebrations.',
    heading: 'Website & support',
    features: ['Festival programme and event details', 'Brochure and cultural resources', 'Ongoing content and website support'],
    learnt: 'How to support an event website with the programme details people need.',
    screens: [{ label: SUPPLIED, image: img('s17.webp') }],
    notes: 'Make clear that my responsibility is support and maintenance, not original development. Mention the 66th year celebration and the Subasri centenary.\nFocus on the role and user experience.',
  },
  {
    id: 'subasri', colors: ['#c9a13a', '#5f7fd0'], group: 'support', status: STATUS.developed,
    name: 'Subasri Bio', tag: 'Centenary literary archive',
    text: 'A biography and literary archive celebrating the life and writings of S.P.S. Sharma (Subasri).',
    features: ['Biography and literary archive', 'Writings and centenary tribute', 'Development and ongoing support'],
    learnt: 'How to organise a writer’s life and work so readers can explore it easily.',
    screens: [{ label: SUPPLIED, image: img('s18.webp') }],
    notes: 'Present this as both a development and ongoing support contribution. Explain the goal of preserving and sharing Subasri’s literary legacy.\nFocus on the role and user experience.',
  },
  {
    id: 'thodahatke', colors: ['#f2ab27', '#c0407c'], group: 'build', status: STATUS.buildingSupport,
    name: 'THIS: Thoda Hatke', tag: 'Indian snack brand / E-commerce',
    text: 'A storefront for an Indian snack brand with a playful visual style and product-first shopping experience.',
    features: ['Products and ingredient details', 'Cart system and checkout', 'Responsive shopping experience'],
    stack: REACT_JS_RUBY,
    learnt: 'How a playful visual style can still keep the product first.',
    screens: [{ label: SUPPLIED, image: img('s19.webp') }],
    notes: 'Explain the distinctive brand animation and the shopping flows still being developed.',
  },
  {
    id: 'arashanapalli', colors: ['#d2504a', '#a08a9c'], group: 'build', status: STATUS.building,
    name: 'Arashanapalli Traders', tag: 'Web platform / Hardware',
    text: 'A new hardware and interior products platform currently in active design and development.',
    features: ['Product and category discovery', 'Search and enquiry experience', 'End-to-end development'],
    learnt: 'How to plan and build a new platform from end to end.',
    screens: [{ image: img('s20.jpg'), url: 'https://arashanapalli.vercel.app' }],
    notes: 'Show the landing page and explain what is still in development.\nFocus on the role and user experience.',
  },
  {
    id: 'vaachaka', colors: ['#ee9a3a', '#e0708a'], group: 'demo', status: STATUS.template,
    name: 'Vaachaka Lekhini', tag: 'Website template',
    text: 'A reader-first website for spoken and written expression, with services, content and enquiry flows.',
    features: ['Content showcase and service listing', 'Enquiry flow', 'Mobile-first experience'],
    stack: FRONTEND_ONLY,
    learnt: 'How to design a reusable, mobile-first site where reading comes first.',
    screens: [{ image: img('s21.jpg'), url: 'https://vaachakalekhini.in' }],
    notes: 'Explain how the template can be reused for content-focused websites.',
  },
  {
    id: 'panditseva', colors: ['#d9582a', '#f2b035'], group: 'demo', status: STATUS.demo,
    name: 'PanditSeva', tag: 'Services platform / Demo',
    text: 'A platform connecting people with pandits for religious ceremonies, discovery and bookings.',
    features: ['Service booking and pandit profiles', 'Location-based search', 'Reviews'],
    stack: 'React, JavaScript, Ruby, PostgreSQL, Tailwind CSS',
    learnt: 'How to connect search, profiles and booking in one simple journey.',
    screens: [{ image: img('s22.jpg'), url: 'https://pandit-eta.vercel.app' }],
    notes: 'Introduce the demo as a service discovery and booking experience.',
  },
]

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p]))
const count = (test) => projects.filter(test).length

// Every slide, in order. view names a layout in slides/index.jsx.
// For the Sunrise theme, colors paint the landscape and tone: 'dark' makes it night.
export const slides = [
  {
    id: 'cover', view: 'cover', colors: ['#6941c6', '#d4774a'], tone: 'dark', title: `${profile.firstName} ${profile.lastName}`,
    eyebrow: 'Hello, I’m',
    heading: 'From Testing to Innovation',
    text: 'My journey from testing to thoughtful design, the products I build, and what I’ve learned from clients.',
    date: 'Self-assessment  /  2026',
    notes: 'Introduce yourself and your current role.\nExplain that this review is about your growth, portfolio and next steps.',
  },
  {
    id: 'journey', view: 'journey', colors: ['#6941c6', '#f2a65b'], stage: 'start', section: 'My journey',
    title: 'From 0 to UI/UX and client interaction',
    subtitle: 'Five steps, from tester in 2025 to UI/UX expert in 2026, and how I learnt each one',
    start: ['0', 'Where I began'],
    gain: '+1 skill',
    next: ['Learning next', 'React Native, Flutter and more'],
    notes: 'Say that you started in 2025 as a tester and have grown into UI/UX in 2026.\nStart with Kalaguragumpa, where testing gave you confidence and helped you work more effectively.\nWalk through your progression to frontend, full stack, UI/UX and client support. Select a step to jump to that part.\nMention that you want to learn mobile development next, such as React Native and Flutter.',
  },
  {
    id: 'testing', view: 'testing', colors: ['#1f7a78', '#2f5fa8'], tone: 'dark', stage: 'testing', section: 'Where it started',
    title: 'Kalaguragumpa built my confidence in testing',
    from: 'Tester', to: 'Developer who tests',
    lead: 'My journey started\nwith Kalaguragumpa.',
    text: 'Testing Kalaguragumpa made me more confident and effective. Today, I develop and test my own applications.',
    points: [
      ['Test with care', 'I learned to spot bugs, edge cases and usability issues.'],
      ['Build with a QA mindset', 'I think about how users experience each feature as I develop it.'],
      ['Own the quality', 'I test the applications I build before client handover.'],
    ],
    notes: 'I started with Kalaguragumpa testing. That work made me more confident, taught me to work effectively and helped me understand user issues. Now, I combine development and testing whenever I build an application.',
  },
  {
    id: 'stack', view: 'columns', colors: ['#2f7de0', '#8a6be0'], stage: 'fullstack', section: 'What I build with',
    title: 'From testing to the full stack',
    subtitle: 'Today I handle projects from UI design through deployment',
    columns: [
      { name: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3'] },
      { name: 'Backend', items: ['Ruby (Roda)', 'REST APIs'] },
      { name: 'Data & tools', items: ['PostgreSQL', 'Git', 'Vite'] },
    ],
    notes: 'Mention the technologies you use most often.\nExplain how frontend, backend, database and deployment responsibilities connect.',
  },
  {
    id: 'portfolio', view: 'portfolio', colors: ['#3f9b6e', '#e8b04a'], stage: 'fullstack', section: 'Products I build and support',
    title: 'My project portfolio',
    subtitle: 'Development, support, my own initiative, templates and demo applications',
    notes: 'My showcase starts with RotiCraft, the demo that gave me confidence, followed by CraveBetter, Soham Quiz and Daikin.\nIntroduce the showcase and distinguish projects you actively support from in-progress work, templates and demos.\nThe PlotOwl customer site and portal are shown together as one product.',
  },
  ...projects.map((project, i) => ({
    id: project.id, view: project.view ?? 'project', tone: project.tone, colors: project.colors, stage: 'fullstack', title: project.name, project,
    section: `Project ${String(i + 1).padStart(2, '0')} of ${projects.length}  /  ${project.tag}`,
    notes: project.stack ? `${project.notes}\nTechnology stack: ${project.stack}.` : project.notes,
  })),
  {
    id: 'milestone', view: 'milestone', colors: ['#6941c6', '#b04a8c'], tone: 'dark', stage: 'fullstack', section: '2026 milestone',
    count: count((p) => p.group === 'support'),
    title: 'Products I actively support',
    text: 'Stores, portals and platforms kept running and improving, while new products are still being built.',
    counters: [
      [projects.length, 'Projects in this portfolio'],
      [count((p) => p.status.mark === 'cyan' && p.status !== STATUS.initiative), 'In progress: Thoda Hatke and Arashanapalli Traders'],
      [count((p) => p.status === STATUS.initiative), 'My own initiative: Srinishtha Demo'],
    ],
    notes: 'This is the support count reported in my original self-assessment, not the number of project showcase slides.\nHighlight the continuing responsibility after launch.',
  },
  {
    id: 'uiux', view: 'compare', colors: ['#d0568f', '#8a6be0'], stage: 'uiux', section: 'How my UI/UX grew',
    title: 'From “Does it work?” to “Does it feel easy?”',
    rows: [
      ['Does it work?', 'Does it feel easy and clear?'],
      ['Build what’s on the screen', 'Ask why the user needs it'],
      ['One screen size', 'Responsive on every device'],
      ['Static pages', 'Smooth motion and clear feedback'],
    ],
    notes: 'Explain that usability and responsive design are now part of your default quality checks.\nMention purposeful motion and clear feedback rather than animation for its own sake.',
  },
  {
    id: 'clients', view: 'steps', colors: ['#2a6f9e', '#7a4fc0'], tone: 'dark', stage: 'support', section: 'Meeting clients',
    title: 'Every project starts with a conversation',
    steps: [
      ['01', 'Listen', 'Hear the client’s goals, audience and concerns.'],
      ['02', 'Understand', 'Ask why and learn how customers actually use the product.'],
      ['03', 'Show early', 'Share designs and prototypes before code is set.'],
      ['04', 'Refine together', 'Turn feedback into changes and check back.'],
    ],
    notes: 'Describe a typical client conversation: listening, asking questions, showing a prototype and refining it together.',
  },
  {
    id: 'lessons', view: 'lessons', colors: ['#e08a3c', '#d9607a'], stage: 'support', section: 'What clients taught me',
    title: 'Lessons from the meeting room',
    lessons: [
      'Clients know their customers better than any specification does.',
      'Showing a quick prototype often resolves a long discussion.',
      'Clear, regular updates build trust throughout development.',
    ],
    notes: 'Share what changed in your client interactions.\nUse a brief real example if appropriate, without sharing any confidential client information.',
  },
  {
    id: 'assessment', view: 'columns', colors: ['#3b4fa8', '#1f8a80'], tone: 'dark', stage: 'support', section: 'Self-assessment',
    title: 'Where I stand today',
    columns: [
      { name: 'Strengths', items: ['Testing and developing my own applications', 'Clean, responsive UIs in React and Tailwind', 'End-to-end delivery from design to deployment', 'Ongoing support for live products'] },
      { name: 'Where I’m growing', items: ['Leading client meetings with more confidence', 'Backend architecture and performance', 'Estimating and planning larger projects', 'Automated tests for my own code', 'Mobile apps with React Native and Flutter'] },
    ],
    notes: 'Be honest about strengths and areas for continuous improvement.\nConnect the growth goals to the type of projects and responsibilities you want to take on.',
  },
  {
    id: 'goals', view: 'steps', colors: ['#3aa58a', '#5b8def'], stage: 'support', section: 'What’s next',
    title: 'My goals for the coming year',
    steps: [
      ['Goal 1', 'Launch Thoda Hatke and Arashanapalli', 'Take both platforms live and provide ongoing support.'],
      ['Goal 2', 'Bring users in earlier', 'Hold short client and user sessions before each new feature is designed.'],
      ['Goal 3', 'Grow on the backend', 'Build stronger APIs and improve database design and performance.'],
    ],
    notes: 'Close with specific commitments for the coming year.\nAsk for feedback on backend growth, project delivery and client collaboration.',
  },
  {
    id: 'thanks', view: 'thanks', colors: ['#a8486f', '#d4a853'], tone: 'dark', stage: 'support', section: 'With gratitude',
    title: 'Thank you for being part of my journey',
    people: ['Jayaprakash', 'RaviKanth', 'Sathish'],
    thanks: [
      ['Special thanks to Preethi', 'For supporting me.'],
      ['To my team', 'I am happy to be working with the Srinishtha team.'],
    ],
    together: 'Let’s join together, make our company a success and take Srinishtha to the top.',
    notes: 'Thank Jayaprakash, RaviKanth and Sathish by name.\nGive special thanks to Preethi for the support, then thank the whole team.\nFinish by inviting everyone to work together for the company’s success.',
  },
  {
    id: 'closing', view: 'closing', colors: ['#6941c6', '#d4774a'], tone: 'dark', title: 'Thoughts and\nfeedback welcome',
    eyebrow: 'Thank you',
    text: 'From testing to thoughtful design, and I’m still learning every day',
    notes: 'Thank everyone for their time and invite questions or suggestions.',
  },
]
