import { useScroll,motion, useTransform, useSpring } from 'motion/react'
import React from 'react'

const ParallaxBackground = () => {

    const {scrollYProgress} = useScroll();
    const mountain3Y = useTransform(scrollYProgress, [0, 0.5], ["0%", "25%"]);
    const planetsX = useTransform(scrollYProgress, [0, 0.5], ["0%", "-20%"]);
    const mountain2Y = useTransform(scrollYProgress, [0, 0.5], ["0%", "10%"]);
    const mountain1Y = useTransform(scrollYProgress, [0, 0.5], ["0%", "0%"]);
    const skyY = useTransform(scrollYProgress, [0, 0.5], ["0%", "0%"]);
    

  return (
    <section className='absolute inset-0 bg-black/40'>
        <div className='relative h-screen overflow-y-hidden'>
            {/* bakground sky */}
            <div className='absolute inset-0 w-full h-screen -z-50' style={{backgroundImage:"url(public/assets/sky.jpg)", backgroundPosition:"bottom", backgroundSize:"cover", y:skyY}}/>
            {/* mountain layer 3 */}
            <motion.div className='absolute inset-0 -z-40' style={{backgroundImage:"url(public/assets/mountain-3.png)", backgroundPosition:"bottom", backgroundSize:"cover", y:mountain3Y}}/>
            {/* planets */}
            <motion.div className='absolute inset-0 -z-30' style={{backgroundImage:"url(public/assets/planets.png)", backgroundPosition:"bottom", backgroundSize:"cover", x:planetsX}}/>
            {/* mountain layer 2 */}
            <motion.div className='absolute inset-0 -z-20' style={{backgroundImage:"url(public/assets/mountain-2.png)", backgroundPosition:"bottom", backgroundSize:"cover", y:mountain2Y}}/>
            {/* mountain layer 1 */}
            <motion.div className='absolute inset-0 -z-10' style={{backgroundImage:"url(public/assets/mountain-1.png)", backgroundPosition:"bottom", backgroundSize:"cover", y:mountain1Y}}/>
        </div>
    </section>
  )
}

export default ParallaxBackground