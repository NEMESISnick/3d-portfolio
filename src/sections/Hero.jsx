import React, { Suspense } from 'react'
import HeroText from '../components/HeroText'
import ParallaxBackground from '../components/ParallaxBackground'
import { Astronaut } from '../components/Astronaut'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMediaQuery } from 'react-responsive'
import { easing } from 'maath';
import { Float } from '@react-three/drei'
import Loader from '../components/Loader'


const Hero = () => {

    function Rig() {
        return useFrame((state, delta) => {
            easing.damp3(state.camera.position, [state.mouse.x/3, 1 + state.mouse.y/3, 3], 0.8, delta);
        }) 
    }

    const isMobile = useMediaQuery({maxWidth: 850});
  return (
    <section className='flex items-start jusstify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space'>
        <HeroText />
        <ParallaxBackground />
        <figure className='absolute inset-0' style={{width:"100vw", height:"100vh"}}>
            
            <Canvas camera={{position: [0, 1, 3]}}>
                <Suspense fallback={<Loader />}>
                    <Float>
                        <Astronaut scale={ isMobile && 0.23} position={isMobile && [0, -1.5, 0]}/>
                    </Float>
                    
                    <Rig />
                </Suspense>
                
            </Canvas>
        </figure>
    </section>
  )
}

export default Hero