import React from 'react'
import {motion, useReducedMotion} from 'motion/react'
import {Award, BrainCircuit, Braces, Database, GraduationCap, Layers, PanelsTopLeft, Server, Workflow, Wrench} from 'lucide-react'
import {profile} from '../data/profile'
import {skills} from '../data/skills'
import {Reveal} from '../components/Reveal'
import {formatSolved, solved} from '../data/coding'
import {projects} from '../data/projects'
import {certifications} from '../data/certifications'
import '../styles/about.css'

const coreTechnologies = [
  ['React','react'], ['JavaScript','javascript'], ['Node.js','nodejs-icon'], ['Python','python'],
  ['Java','java'], ['MongoDB','mongodb-icon'], ['Git','git-icon'], ['n8n','n8n-icon'],
]
const categories = [
  ['Programming Languages','Programming',Braces],
  ['Frontend Development','Frontend',PanelsTopLeft],
  ['Backend Development','Backend',Server],
  ['Databases','Databases',Database],
  ['AI and Automation','AI and automation',Workflow],
  ['Developer Tools','Tools',Wrench],
]

function TechnologyStrip() {
  return <div className="tech-strip" tabIndex={0} role="region" aria-label="Core technologies">
    <div className="tech-track">{[false,true].map(copy => <ul key={String(copy)} aria-hidden={copy || undefined}>
      {coreTechnologies.map(([name,icon]) => <li key={name}><img src={'/tech/'+icon+'.svg'} width="28" height="28" alt=""/>{name}</li>)}
    </ul>)}</div>
  </div>
}

export function About() {
  const reduced = useReducedMotion()

  return <section id="about" className="section">
    <h2>About Me</h2>
    <div className="about-overview">
      <Reveal><p className="about-intro">{profile.about}</p></Reveal>
      <Reveal className="about-highlights">
        <dl className="about-stats">
          <div><dt>Coding problems solved</dt><dd>{formatSolved(solved)}</dd></div>
          <div><dt>Featured projects</dt><dd>{projects.length}</dd></div>
        </dl>
        <ul className="about-expertise">
          <li><Layers size={22} aria-hidden="true"/><div><strong>Full Stack Engineering</strong><span>Frontend · Backend · Databases</span></div></li>
          <li><BrainCircuit size={22} aria-hidden="true"/><div><strong>Applied AI</strong><span>RAG · Vector Search · Automation</span></div></li>
        </ul>
      </Reveal>
    </div>
    <h3>My Tech Stack</h3>
    <TechnologyStrip/>
    <div className="skills-grid">
      {categories.map(([label, key, Icon], index) => <motion.article key={key} className="skill-panel"
        initial={reduced ? false : {opacity:.65,y:12}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:reduced ? 0 : .35,delay:reduced ? 0 : (index % 3) * .07}}>
        <h4><Icon size={19} aria-hidden="true"/>{label}</h4>
        <ul className="stack">{skills[key].map(item => <li key={item}>{item}</li>)}</ul>
      </motion.article>)}
    </div>
    <div className="about-credentials">
      <section aria-labelledby="education-heading">
        <h3 id="education-heading"><GraduationCap aria-hidden="true"/>Education</h3>
        <ol className="education-timeline">{profile.education.map(education => <li key={education.school}>
          <h4>{education.program}</h4>
          <p>{education.school}</p>
          <p>{education.years} · {education.result}</p>
        </li>)}</ol>
      </section>
      <section aria-labelledby="certifications-heading">
        <h3 id="certifications-heading"><Award aria-hidden="true"/>Certifications</h3>
        <ul className="certificate-list">{certifications.map(({title,issuer}) => <li key={title}>
          <strong>{title}</strong><span>{issuer}</span>
        </li>)}</ul>
      </section>
    </div>
  </section>
}
