import React from 'react'
import {motion, useReducedMotion} from 'motion/react'
import {ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail} from 'lucide-react'
import {profile} from '../data/profile'
import {entrance} from '../motion'
import '../styles/hero.css'

export function Hero() {
  const reduced = useReducedMotion()
  const enter = delay => reduced ? {} : entrance(delay)
  return <section id="home" aria-labelledby="hero-title">
    <header>
      <a className="signature" href="#home"><span className="sg-mark" aria-hidden="true">SG</span><span>{profile.name}<small>Software Developer · AI & ML</small></span></a>
      <a className="contact-link" href="#contact">Get in touch<ArrowUpRight size={15} aria-hidden='true'/></a>
    </header>
    <div className="composition">
      <h1 id="hero-title"><motion.span {...enter(0)}>Full Stack</motion.span>{' '}<motion.span {...enter(.1)}>Developer</motion.span></h1>
      <div className="portrait-frame"><motion.img {...enter(.16)} className="portrait" src={profile.portrait} width="728" height="1014" alt={profile.name} fetchPriority="high"/></div>
      <div className="intro">

        <p>{profile.intro}</p>
        <div className="actions"><a className="button primary" href="#work">Explore work</a><a className="button" href={profile.resume} target="_blank" rel="noreferrer"><FileText size={16}/>View résumé</a></div><div className="availability"><i/>Open to opportunities</div>
      </div>
    </div>
    <div className="hero-foot"><a href="#work"><ArrowDown size={16}/>Scroll to explore</a>
      <div><a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github/></a><a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a aria-label="Email" href={'mailto:'+profile.email}><Mail/></a></div>
    </div>
  </section>
}

