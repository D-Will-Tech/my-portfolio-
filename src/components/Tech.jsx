import React from 'react'
import {BallCanvas} from "./canvas"
import { SectionWrapper } from '../Hoc'
import { technologies, Ability } from '../constants'
import { styles } from '../styles'
import {textVariant} from '../utils/motion'
import { motion } from 'framer-motion'


const Tech = () => {
  return (
    <>
     <motion.div variants={textVariant()}> 
         <p className={styles.sectionSubText}>Skills</p>
         <h2 className={styles.sectionHeadText}>Tools & Technologies.</h2>
       </motion.div>

    <div className='flex flex-row flex-wrap justify-center gap-10 mt-20'>
      {technologies.map((technology) => (
       <div
        className="w-28 h-28"
        key={technology.name}
       >

      <BallCanvas icon={technology.icon} />

       </div> 
      ))}

    </div>

      <p className={`${styles.sectionSubText} mt-8`}> Soft Skills & Ability</p>
      
    <div className="mt-6 w-full flex justify-center px-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-3 max-w-4xl w-full">
        {Ability.map((ability, idx) => (
          <div key={`${ability.title}-${idx}`} className="flex justify-center">
            <span
              className="inline-flex items-center justify-center w-28 sm:w-32 md:w-36 lg:w-40 px-3 py-1 bg-gray-800 text-white rounded-[30px] text-xs sm:text-sm md:text-base capitalize truncate"
              title={ability.title}
            >
              {ability.title}
            </span>
          </div>
        ))}
      </div>
    </div>

    
    </>
  )
}

Tech.displayName = "Tech"

const WrappedTech = SectionWrapper(Tech, "tech");
WrappedTech.displayName = "Tech"

export default WrappedTech