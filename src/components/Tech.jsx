import React from 'react'
import {BallCanvas} from "./canvas"
import { SectionWrapper } from '../Hoc'
import { technologies } from '../constants'


const Tech = () => {
  return (
    <div className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technology) => (
       <div
        className="w-28 h-28"
        key={technology.name}
       >

      <BallCanvas icon={technology.icon} />

       </div> 
      ))}

    </div>
  )
}

Tech.displayName = "Tech"

const WrappedTech = SectionWrapper(Tech, "tech");
WrappedTech.displayName = "Tech"

export default WrappedTech