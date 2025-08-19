import React from 'react'
import SkillCard from './SkillCard'
import { skillItems } from './Utils'

const ProjectCard = ({ item }) => {
    return (
        <div className='hover:scale-[1.01] card-f w-full h-full sm:w-[500px] sm:h-[500px] bg-gray-800 flex flex-col justify-start gap-4 rounded-[10px]' style={{ padding: 'min(20px, 4%)' }}>
            <div className="project-image w-full  h-[300px] rounded-[7px] bg-gray-800 flex justify-center items-center" >
               <div className='w-[50px] h-[50px] bg-blue-950 flex justify-center items-center rounded-[5px]'>🚀</div>
            </div>
            <div className='w-full min-h-[20px] text-2xl text-white rounded-[4px] flex  items-center font-bold'>{item.title}</div>
            <div className='text-gray-400'>{item.desc}</div>
            <div className='w-full flex flex-wrap gap-3' style={{}}>
                {item.techs.map((ele, key) => {
                    return <div key={key} className='text-blue-500 border-gray-500 rounded-[5px] bg-gray-800'
                        style={{ padding: '5px 7px', fontSize: '12px', fontFamily: "monospace" }}>{ele}</div>
                })}
            </div>
            <a href={item.href} className='bg-gray-100 w-[90px] h-[35px] flex justify-between items-center font-semibold rounded-[5px]' style={{padding: '0 10px'}}><img src="github.svg" alt="" width={25} /> Code</a>
        </div>
    )
}

export default ProjectCard