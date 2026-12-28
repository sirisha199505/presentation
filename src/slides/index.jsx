// The running order of the presentation, with speaker notes.
import { projects } from '../data.js'
import Project, { RotiCraft } from './Project.jsx'
import Journey from './Journey.jsx'
import * as S from './Story.jsx'

// Support-only work and frontend-only builds are marked as such; the rest is full stack.
function stageOf({ status, stack }) {
  if (status.label === 'Support only') return 'support'
  if (stack && !/Ruby|PostgreSQL/.test(stack)) return 'frontend'
  return 'fullstack'
}

// stage lights up the journey marker at the foot of the slide (stages.jsx).
// scene picks the animated background (Background.jsx) and base the colour under it.
// tone tells the footer and buttons whether that background is light.
export const slides = [
  { title: 'Sirisha Lakhanapuram', tone: 'cover', View: S.Cover, scene: 'aurora', base: '#211743',
    notes: 'Introduce yourself and your current role.\nExplain that this review is about your growth, portfolio and next steps.' },
  { title: 'Five steps, one direction: closer to the user', tone: 'light', View: Journey, stage: 'all', scene: 'waves', base: '#f4f1fb',
    notes: 'Start with Kalaguragumpa, where testing gave you confidence and helped you work more effectively.\nWalk through your progression to frontend, full stack, UI/UX and client support. Select a step to jump to that part.\nMention that you want to learn mobile development next, such as React Native and Flutter.' },
  { title: 'Kalaguragumpa built my confidence in testing', tone: 'dark', View: S.Testing, stage: 'testing', scene: 'scan', base: '#18152a',
    notes: 'I started with Kalaguragumpa testing. That work made me more confident, taught me to work effectively and helped me understand user issues. Now, I combine development and testing whenever I build an application.' },
  { title: 'From testing to the full stack', tone: 'light', View: S.Stack, stage: 'fullstack', scene: 'dots', base: '#f3f1fa',
    notes: 'Mention the technologies you use most often.\nExplain how frontend, backend, database and deployment responsibilities connect.' },
  { title: 'My project portfolio', tone: 'light', View: S.Portfolio, stage: 'fullstack', scene: 'palette', base: '#f8f6f1',
    notes: 'My showcase starts with RotiCraft, the demo that gave me confidence, followed by CraveBetter, Soham Quiz and Daikin.\nIntroduce the showcase and distinguish projects you actively support from in-progress work, templates and demos.\nThe PlotOwl customer site and portal are shown together as one product.' },
  { title: 'RotiCraft', tone: 'light', View: RotiCraft, stage: 'fullstack', scene: 'brand', base: '#fbf4ea', colors: ['#f5b536', '#a88aff'],
    notes: 'Explain how testing Kalaguragumpa gave me a foundation, and building RotiCraft gave me confidence in development before CraveBetter, Soham Quiz and Daikin.\nExplain what you learned through the product catalogue, cart, login and orders.\nThe earlier homepage is unavailable, so this slide is presented as a personal milestone without a fabricated screenshot.' },
  ...projects.map((project, i) => ({
    title: project.name,
    tone: 'light',
    stage: stageOf(project),
    scene: 'brand',
    base: project.base,
    colors: project.colors,
    image: project.image ?? project.screens[0].image,
    notes: project.stack ? `${project.notes}\nTechnology stack: ${project.stack}.` : project.notes,
    View: () => <Project project={project} number={i + 2} total={projects.length + 1} />,
  })),
  { title: '11 products I actively support', tone: 'violet', View: S.Milestone, stage: 'support', scene: 'rings', base: '#5c2cb5',
    notes: 'This is the support count reported in my original self-assessment, not the number of project showcase slides.\nHighlight the continuing responsibility after launch.' },
  { title: 'From “Does it work?” to “Does it feel easy?”', tone: 'light', View: S.ThenNow, stage: 'uiux', scene: 'split', base: '#f3f2f4',
    notes: 'Explain that usability and responsive design are now part of your default quality checks.\nMention purposeful motion and clear feedback rather than animation for its own sake.' },
  { title: 'Every project starts with a conversation', tone: 'dark', View: S.Clients, stage: 'support', scene: 'circles', base: '#1b1433',
    notes: 'Describe a typical client conversation: listening, asking questions, showing a prototype and refining it together.' },
  { title: 'Lessons from the meeting room', tone: 'light', View: S.Lessons, stage: 'support', scene: 'sunrise', base: '#fcf6ec',
    notes: 'Share what changed in your client interactions.\nUse a brief real example if appropriate, without sharing any confidential client information.' },
  { title: 'Where I stand today', tone: 'dark', View: S.Assessment, stage: 'all', scene: 'duo', base: '#17132b',
    notes: 'Be honest about strengths and areas for continuous improvement.\nConnect the growth goals to the type of projects and responsibilities you want to take on.' },
  { title: 'My goals for the coming year', tone: 'light', View: S.Goals, stage: 'all', scene: 'steps', base: '#f7f5fc',
    notes: 'Close with specific commitments for the coming year.\nAsk for feedback on backend growth, project delivery and client collaboration.' },
  { title: 'Thoughts and feedback welcome', tone: 'cover', View: S.Closing, scene: 'aurora', base: '#211743',
    notes: 'Thank everyone for their time and invite questions or suggestions.' },
]
