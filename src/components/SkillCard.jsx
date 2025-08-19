import React from 'react'
import Level from './Level'

const SkillCard = ({props, levels = true, logo = true}) => {
  return (
    <>
    <div
        key={props.name}
        style={{display: 'flex', minWidth : '40px', height: '50px', padding: '10px', fontFamily: 'monospace'}} className='skill-default skill-hover border-gray-500 bg-gray-800 border-[1px] flex justify-center items-center gap-1.5 text-white font-semibold rounded-[7px]'>
       {logo && <img src={props.icon} width={25} alt="" className='' />}
       <span>{props.name}</span>
       {levels && <div className='skill-progress'>
        <span style={{fontSize: '8px'}}>Level: {props.level}</span>
        <Level level={props.level} />
       </div>}
    </div>
    </>
  )
}

export default SkillCard
