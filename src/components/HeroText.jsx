import React from 'react'
import { FlipWords } from './FlipWords'
import { motion } from 'motion/react';

const words=["secure", "modern", "scalable"];
const variance = {

}

const HeroText = () => {

    const words=["secure", "modern", "scalable"];
    const variants = {
        hidden: {opacity:0, x:-50},
        visible: {opacity:1, x:0},
    }

  return (
    <div className='z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
        {/* Desktopview */}
        <div className='flex-col hidden md:flex c-space'>
            <motion.h1 className='text-4xl font-medium ' variants={variants} initial="hidden" animate="visible" transition={{delay:1}}>
                Hi I'm Nick
            </motion.h1>
            <div className='flex flex-col items-start'>
                <motion.p className='text-5xl font-medium text-neutral-300' variants={variants} initial="hidden" animate="visible" transition={{delay:1.2}}>A Developer <br/> Dedicated to Crafting</motion.p>
                <motion.div variants={variants} initial="hidden" animate="visible" transition={{delay:1.43}}>
                    <FlipWords className='font-black text-8xl text-white' words={words} />
                </motion.div>
                <motion.p className='text-4xl font-medium text-neutral-300' variants={variants} initial="hidden" animate="visible" transition={{delay:1.7}}>Web Solutions</motion.p>
            </div>
        </div>
        
        {/* Mobileview */}
        <div className='flex- flex-col space-y-6 md:hidden'>
            <motion.p className='text-4xl font-medium' variants={variants} initial="hidden" animate="visible" transition={{delay:1}}>Hi, I'm Nick</motion.p>
            <div>
                <motion.p className='text-neutral-300 font-black text-5xl' variants={variants} initial="hidden" animate="visible" transition={{delay:1.2}}>Building</motion.p>
                <motion.div variants={variants} initial="hidden" animate="visible" transition={{delay:1.5}}>
                    <FlipWords words={words} className='font-bold text-white text-7xl'/>
                </motion.div>
                <motion.p variants={variants} initial="hidden" animate="visible" transition={{delay:1.7}} className='text-4xl font-black text-neutral-300'>Web Applications</motion.p>
            </div>
        </div>
    </div>
  )
}

export default HeroText