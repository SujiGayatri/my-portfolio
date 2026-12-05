import React,{useEffect,useState} from 'react'
import {motion} from 'motion/react'
import {House,Layers,UserRound,Code2,Mail} from 'lucide-react'
import '../styles/nav.css'
const items=[['home',House],['work',Layers],['about',UserRound],['coding',Code2],['contact',Mail]]
export function Navigation(){
  const [active,setActive]=useState('home')
  useEffect(()=>{
    const main = document.querySelector('main')
    function update(){
      const nested = main.scrollHeight > main.clientHeight && getComputedStyle(main).overflowY === 'auto'
      const atEnd = nested ? main.scrollTop + main.clientHeight >= main.scrollHeight - 2 : innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const current=items.filter(([id])=>document.getElementById(id).getBoundingClientRect().top<=innerHeight*.4).at(-1)
      setActive(atEnd?'contact':current?.[0]??'home')
    }
    main.addEventListener('scroll',update,{passive:true})
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{main.removeEventListener('scroll',update);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[])
  return <nav aria-label="Portfolio sections">{items.map(([id,Icon])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{active===id&&<motion.i layoutId="active-section"/>}<Icon size={16}/><span>{id}</span></a>)}</nav>
}
