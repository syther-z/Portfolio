import { Suspense, useEffect, useRef, useState } from 'react'
import React from 'react'
import './App.css'
import Hero from './components/Hero'
import NavBar from './components/NavBar'
import Skills from './components/Skills'
import Cursor from './components/Cursor'
import Project from './components/Project'
import Contact from './components/Contact'
// const LazyContact = React.lazy(()=> import('./components/Contact'))

function App() {
	const isMobile = !window.matchMedia("(pointer: coarse)").matches;
	const refArr = [useRef(null), useRef(null), useRef(null), useRef(null)];
	useEffect(() => {
		// const observer = new IntersectionObserver(
		//   ([entry]) => {
		// 	let y = entry.boundingClientRect.y;
		// 	console.log(y)
		// 	if (entry.isIntersecting) {
				
		// 	  console.log(`${entry.target.id} is visible`);
		// 	  entry.target.classList.add("first-load");
		// 	} else entry.target.classList.remove('first-load');
		//   },
		//   { threshold: 0.15 }
		// );

	  
		// refArr.forEach((ref) => {
		//   if (ref.current) observer.observe(ref.current);
		// });
		// document.body.scrollTo(document.getElementById('hero'));
		// return () => {
		//   refArr.forEach((ref) => {
		// 	if (ref.current) observer.unobserve(ref.current);
		//   });
		// };

		const clamp = (min, val, max) => Math.min(Math.max(min, val), max);

const threshold = 0.3;
const visibility = (rect) => {
  const screenH = window.innerHeight;
  const distance = screenH * threshold;

  // how far the element is inside the viewport
  const visibleTop = clamp(0, screenH - rect.top, distance);
  const visibleBottom = clamp(0, rect.bottom, distance);

  // normalize (0 → not visible, 1 → fully visible within threshold)
  return clamp(0, (visibleTop + visibleBottom) / (2 * distance), 1);
};


		window.addEventListener('scroll', event =>{
			refArr.forEach((item) => {
				let c = visibility(item.current.getBoundingClientRect());
				// console.log(c);
				item.current.style.scale = Math.max(0.9, c.toPrecision(5));
			});
			// console.log('\n\n\n\n\n');
			
		});
	  }, []);
	  
	return (
		<div className='bg-gray-900 overflow-x-hidden'>
			{/* <div className="custom-grid"></div>	 */}
			<NavBar/>
			<Hero ref={refArr[0]} />
			<Skills ref={refArr[1]}/>
			<Project ref={refArr[2]}/>
			<Contact cuRef={refArr[3]}/>
			{/* <Suspense><LazyContact/></Suspense> */}
			{isMobile && <Cursor/>}
		</div>
	)
}

export default App
