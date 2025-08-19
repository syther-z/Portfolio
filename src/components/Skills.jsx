import React from 'react'
import { skillItems } from './Utils'
import SkillCard from './SkillCard'

// import github from '../assets/github.svg';

const Skills = ({ref}) => {
  return (
    // <section className='max-w-screen w-screen overflow-x-hidden'></section>
   <section ref={ref} id='skills' className='w-screen min-h-screen bg-gray-900 flex flex-col gap-3 justify-start items-center px-0'>
    <h1 className='text-4xl  font-bold bg-gradient-to-r bg-clip-text text-transparent from-blue-700 to-purple-600 text-center'>About Me</h1>
    <p className='text-center text-gray-500 desc-heading text-3xl'>I'm a passionate developer who curious to learn and work in major projects</p>
    <div className='w-full flex flex-wrap'>
      <div className='min-w-[300px] h-[500px] sm:w-1/2 w-full content-padding flex flex-col gap-3'>
      <h2 className=' text-white text-2xl font-bold'>My Journey</h2>
      <p className='text-gray-400'>
      Started as a curious computer science student, I fell in love with the art of transforming ideas into digital reality. My journey began with simple HTML pages and evolved into building complex, scalable applications.</p>

      <p className='text-gray-400'>I specialize in MERN Stack with a strong focus on user experience. I always try to keep modern technologies in my work.</p>

      <p className='text-gray-400'>When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, or mentoring aspiring developers.
      </p>
      </div>
      <div className='sm:w-1/2 w-full h-[500px] flex flex-col gap-3 justify-start content-padding' >
      <h2 className='text-white text-2xl font-bold'>My Skills</h2>
      <div className='w-full h-auto flex flex-wrap justify-start gap-3'>
            {skillItems.map((item, key) => {
              return <SkillCard  key={key} props= {item} />
            })}
      </div>
      </div>
    </div>
   </section>
  )
}

export default Skills