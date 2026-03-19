import { Html, useProgress } from '@react-three/drei'
import { usePresence } from 'motion/react'
import React from 'react'

const Loader = () => {

    const {progress} = useProgress();
  return (
    <Html center className='font-bold text-center text-m'>
        {progress}%loaded
    </Html>
  )
}

export default Loader