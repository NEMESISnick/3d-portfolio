import React, { useRef } from 'react'
import Card from '../components/Card'
import { Globe } from '../components/Globe';
import CopyEmailButton from '../components/CopyEmailButton';
import { Frameworks } from '../components/Frameworks';

const About = () => {

    const grid2container = useRef();

  return (
    <section className='c-space section-spacing'>
        <h2 className='text-heading'>About Me</h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
            {/* grid1 */}
            <div className='flex items-end grid-default-color grid-1'>
                <img src='/assets/coding-pov.png' className='absolute scale-[1.75] -right-20 -top-4 md:inset-y-10'/>
                <div className='z-10'>
                    <p className='headtext'>Hi, I'm Nick(Nikunj Raghav)</p>
                    <p className='subtext'> Over the last two years, I developed my FrontEnd and BackEnd dev skills to deliver dynamic and responsive software and web applications.</p>
                </div>
            </div>
            {/* grid2 */}
            <div className='grid-default-color grid-2'>
                <div className='flex items-center justify-center w-full h-full' ref={grid2container}>
                    <p className='flex text-5xl items-end text-grey-500'>CODE IS CRAFT</p>
                    <Card text={"GRASP"} style={{rotate:"75deg", top:"30%", left:"20%"}} containerRef={grid2container}/>
                    <Card text={"SOLID"} style={{rotate:"-30deg", top:"60%", left:"45%"}} containerRef={grid2container}/>
                    <Card text={"DESIGN PATTERNS"} style={{rotate:"90deg", bottom:"30%", left:"70%"}} containerRef={grid2container}/>
                    <Card text={"DESIGN PRINCIPLES"} style={{rotate:"-45deg", top:"55%", left:"0%"}} containerRef={grid2container}/>
                    <Card text={"SRP"} style={{rotate:"20deg", top:"10%", left:"38%"}} containerRef={grid2container}/>
                    <Card image="public\assets\logos\csharp-pink.png" style={{rotate:"30deg", top:"70%", left:"70%"}} containerRef={grid2container}/>
                    <Card image="public\assets\logos\dotnet-pink.png" style={{rotate:"-45deg", top:"70%", left:"20%"}} containerRef={grid2container}/>
                    <Card image="public\assets\logos\blazor-pink.png" style={{rotate:"-45deg", top:"5%", left:"10%"}} containerRef={grid2container}/>
                </div>
            </div>
            {/* grid3 */}
            <div className='grid-black-color grid-3'>
                <div className='z-10 w-[50%]'>
                    <p className='headtext'>Time Zone</p>
                    <p className='subtext'>I'm based in India, open to work.</p>
                </div>
                <figure className='absolute left-[30%] top-[10%]'>
                    <Globe/>
                </figure>
            </div>
            {/* grid4 */}
            <div className='grid-special-color grid-4'>
                <div className='flex flex-col items-center justify-center gap-4 size-full'>
                    <p className='text-center headtext'>Do you want to start a project together?</p>
                    <CopyEmailButton/>
                </div>
            </div>
            {/* grid5 */}
            <div className='grid-default-color grid-5'>
                <div className='z-10 w-[50%]'>
                    <p className='headtext'>Tech Stack</p>
                    <p className='subtext z-50'>I specialize in a variety of Frameworks and tools that allow me to build robust and scalable applications.</p>
                </div>
                <div className='absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125'>
                    <Frameworks/>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About