import React, { useEffect, useRef, useState } from 'react'
import { name } from './Utils'
// import '../assets/github.svg';
const Hero = ({ref}) => {
    const nameRef = useRef(null);
    const writingRef = useRef(null);
    const idx = useRef(0);
    useEffect(() => {
        console.log('hello');
        nameRef.current.classList.add('name-final');
        var interval = setInterval(() => {
            // console.log(idx);
            
            if(idx.current < name.length) writingRef.current.innerHTML += name[idx.current];
            idx.current += 1;
            if(idx.current >= 20){
                idx.current = 0;
                writingRef.current.innerHTML = '';
            }
        }, 200);

        return () => clearInterval(interval);

    }, []);
    return (
        <section ref={ref} id='hero' className='max-w-screen h-screen w-screen bg-gray-900 flex justify-center items-center'>
            <div className=' max-w-full min-w-[300px] w-2/5 flex flex-col justify-center items-center font-bold gap-4 sm:gap-4'>
                <div className='w-full flex justify-center gap-3'>
                    <h1 className='heading h-10 text-white text-center items-center'>
                        Hi, I'm
                    </h1>
                    <div className=' flex justify-start'>
                    <div className='heading h-16 overflow-y-hidden bg-gradient-to-r bg-clip-text text-transparent from-blue-700 to-purple-600 text-center'>
                        <div ref={nameRef} className='opacity-0 name-default' ></div>
                        <div className='inline-block' ref={writingRef}></div><span className='text-white font-thin blink'>|</span>
                    </div>
                    </div>
                </div>
                <span className='text-white inline-block job-heading'>Software Developer</span>
                <p className='text-center text-gray-500 desc-heading'>
                I craft beautiful, responsive web applications with modern technologies. Passionate about creating seamless user experiences and clean, maintainable code.
                </p>
                <div className='md:w-2/3 w-full h-16 flex justify-around items-center' >
                    <button onClick={() => window.open("https://github.com/syther-z/", "_blank")} className='scale-effect text-white min-w-[90px] max-w-[140px] w-2/5 h-[40px]  button-type1 flex justify-center items-center gap-1'>
                        <span
                            style={{ background: "url('/github.svg')" }}
                            className='button-icon'></span>
                        Github
                    </button>

                    <button onClick={() => window.open("https://www.linkedin.com/in/pawan-kumar-54771a252/", "_blank")} className='scale-effect text-white min-w-[90px] max-w-[140px] w-2/5 h-[40px] button-type2 flex justify-center items-center gap-1'>
                        <span
                            style={{ background: "url('/linkedin1.svg')",  backgroundColor: 'white', backgroundSize: '30px 30px', marginBottom: '1px', borderRadius: '5px'}}
                            className='button-icon'></span>
                        Linkedin
                    </button>

                </div>
            </div>
        </section>
    )
}

export default Hero