import { useState } from 'react'

import './App.css'
import TypingHeader from './components/TypingHeader'
import FuturisticKeyboard from './components/FuturisticKeyboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <container className= "bg-linear-to-br from-gray-900 via-black to-gray-900"></container>
   <TypingHeader/>

<div className="container mx-auto  flex justify-center items-center p-6 ">
     <div className="relative max-w-7xl w-full">
        {/* Screen Display Area */}
        <div className="relative bg-linear-to-br overflow-y-hidden from-gray-900 to-black rounded-xl p-9 border border-gray-800 shadow-2xl">
          {/* Subtle Inner Glow */}
          <div className="absolute inset-0 bg-linear-to-br from-gray-800/20 to-transparent rounded-xl pointer-events-none"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <p className="text-gray-400 text-lg sm:text-xl md:text-3xl leading-relaxed">

              Welcome to the future of digital displays. This modern screen interface 
              combines sleek design with cutting-edge visual aesthetics. The dark 
              background creates a perfect harmony of form and function, delivering 
              an immersive viewing experience that captures the essence of futuristic 
              technology.
            </p>
          </div>
        </div>
         <div className="hidden sm:block">
   <FuturisticKeyboard/>
         </div>
      </div>
</div>
  
    </>
  )
}

export default App
