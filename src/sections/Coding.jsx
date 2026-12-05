import React from 'react'
import {ExternalLink} from 'lucide-react'
import {formatSolved, platforms, solved} from '../data/coding'
import {Reveal} from '../components/Reveal'
export function Coding() {
  return <section id="coding" className="section"><Reveal><h2><b>{formatSolved(solved)}</b> Coding problems solved across platforms</h2></Reveal>
    <p>I practice data structures and algorithms consistently, working through problems across three coding platforms.</p>
    <div className="platforms">{platforms.map(p=><a key={p.name} href={p.url} target="_blank" rel="noreferrer">
      <span className="platform-mark" aria-hidden="true">{p.mark}</span><strong>{p.name}</strong>
      {p.count!=null&&<span>{formatSolved(p.count)} problems solved</span>}<span>View Profile <ExternalLink size={15}/></span>
    </a>)}</div></section>
}
