import React, {useRef} from 'react'
import {ExternalLink, Github, Workflow, X} from 'lucide-react'
import {projects} from '../data/projects'

function ProjectLinks({project}) {
  return <>
    {project.github && <a className="button" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>}
    {project.live && <a className="button" href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/>Live Demo</a>}
  </>
}

function Stack({items}) {
  return <ul className="stack" aria-label="Technology stack">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function ProjectCard({project, index}) {
  const dialog = useRef(null)
  const titleId = 'project-title-' + index
  const imageAlt = project.name + ' application screenshot'

  return <article className="project-card">
    <div className="project-media">{project.image
      ? <img loading="lazy" src={project.image} alt={imageAlt}/>
      : <div className="placeholder"><Workflow size={36} aria-hidden="true"/>Workflow screenshot pending</div>}
    </div>
    <div className="project-copy">
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <Stack items={project.stack.slice(0, 4)}/>
      <div className="actions">
        <button className="button" type="button" onClick={() => dialog.current.showModal()} aria-label={'View details for ' + project.name}>View Details</button>
        <ProjectLinks project={project}/>
      </div>
    </div>
    <dialog ref={dialog} className="project-dialog" aria-labelledby={titleId}>
      <form method="dialog"><button className="button" aria-label="Close project details"><X size={18}/></button></form>
      <small>{project.category}</small>
      <h3 id={titleId}>{project.name}</h3>
      {project.showImageInDetails && project.image && <div className="project-media project-dialog-media">
        <img loading="lazy" src={project.image} alt={imageAlt}/>
      </div>}
      <p>{project.description}</p>
      <Stack items={project.stack}/>
      <h4>Key features</h4>
      <ul className="features">{project.features.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="actions"><ProjectLinks project={project}/></div>
    </dialog>
  </article>
}

export function Work() {
  return <section id="work" className="section"><h2>Selected work</h2>
    <div className="projects">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index}/>)}</div>
  </section>
}
