import React, { useEffect, useRef } from 'react'
import { navBarItems } from './Utils'
const NavBar = () => {
    const navRef = useRef(null);
    useEffect(() => {
        let lastScrollTop = 0;
        window.addEventListener('scroll', event => {
            let curr = window.pageYOffset || document.documentElement.scrollTo;
            if(curr > lastScrollTop){
                navRef.current.classList.add('nav-hide');
            } else navRef.current.classList.remove('nav-hide');
            lastScrollTop = curr;
        });
        
    }, []);
  return (
    <nav ref={navRef} className='fixed top-0 w-full z-10 bg-transparent justify-center min-h-16 h-16 flex items-center nav-default'>
        <ul className='flex bg-gray-900 min-w-[300px] max-w-1/2 w-1/3 justify-around items-center h-2/3 rounded-2xl text-white  desc-heading nav-border'>
            {navBarItems.map((item, index) => {
                return (<li key={index} className='nav-item' style={{fontFamily: 'monospace !important'}}> <a href={item.href}>{item.name}</a> </li>)
            })}
        </ul>
    </nav>
  )
}

export default NavBar