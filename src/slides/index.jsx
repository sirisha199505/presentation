// Connects each view name in data.js to its layout.
// memo keeps a slide from drawing again when only the panels or controls change.
import { memo } from 'react'
import { FirstProject, Initiative, Project } from './Project.jsx'
import * as Story from './Story.jsx'

const views = {
  cover: Story.Cover,
  journey: Story.Journey,
  testing: Story.Testing,
  columns: Story.Columns,
  portfolio: Story.Portfolio,
  firstProject: FirstProject,
  project: Project,
  initiative: Initiative,
  milestone: Story.Milestone,
  compare: Story.Compare,
  steps: Story.Steps,
  lessons: Story.Lessons,
  thanks: Story.Thanks,
  closing: Story.Closing,
}

export default memo(function Slide({ slide, openSlide }) {
  const View = views[slide.view]
  return <View slide={slide} openSlide={openSlide} />
})
