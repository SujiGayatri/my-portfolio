import React from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'motion/react'
import {Hero} from './sections/Hero'
import {Sections} from './sections/Sections'
import {Navigation} from './components/Navigation'
import './styles/tokens.css'
import './styles/global.css'
function App(){return <MotionConfig reducedMotion="user"><a className="skip" href="#work">Skip to selected work</a><main><Hero/><Sections/></main><Navigation/></MotionConfig>}
createRoot(document.querySelector('#root')).render(<App/>)
