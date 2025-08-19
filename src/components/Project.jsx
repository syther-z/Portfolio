import React, { useRef } from 'react'
import { projectItems } from './Utils'
import ProjectCard from './ProjectCard'

const Project = ({ref}) => {
  const par = useRef(null);

  const scrollPage = (val) => {
    let frame = 30;
    let deltaX = val / frame;
    let interval = setInterval(() => {
      if (--frame <= 0) clearInterval(interval);
      par.current.scrollLeft += deltaX;
    }, 16);
  };

  return (
    <section ref={ref} id='project' className="w-screen min-h-screen bg-gray-900 flex flex-col gap-3 justify-start items-center px-0">
      <h1 className="text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent from-blue-700 to-purple-600 text-center">
        Projects
      </h1>
      <p className='text-center text-gray-500 desc-heading text-3xl'>My Work</p>
    
      {/* Wrapper with relative positioning */}
      <div className="relative w-full sm:w-2/3 min-h-[350px]">

      {/* <div className="relative top-full left-0 w-full h-full flex justify-between items-center" style={{padding: '0 20px'}}>
          <button
            onClick={() => scrollPage(-150)}
            className="w-[30px] h-[30px] bg-gray-300 rounded-3xl text-black font-extrabold flex justify-center items-center"
          >
            {"<"}
          </button>
          <button
            onClick={() => scrollPage(150)}
            className="w-[30px] h-[30px] bg-gray-300 rounded-3xl text-black font-extrabold flex justify-center items-center"
          >
            {">"}
          </button>
        </div> */}
        
        {/* Scrollable container */}
        <div
          ref={par}
          className="project-scroll w-full min-h-[350px] flex flex-nowrap gap-5 overflow-x-scroll scrollbar-hide"
          style={{ padding: "10px" }}
        >
          {projectItems.map((item, key) => (
            <ProjectCard key={key} item={item} />
          ))}
        </div>

        {/* Overlay buttons pinned left/right */}
        
      </div>
    </section>
  );
};

export default Project;
