import React from 'react'
import {motion,useReducedMotion} from 'motion/react'
export function Reveal({children,className}) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : {opacity:.75,y:14}}
    whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4}}>{children}</motion.div>
}
