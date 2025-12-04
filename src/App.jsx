import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ToastContainer } from 'react-toastify'
import image from './assets/mp2.png'
import { toast } from 'react-toastify'
import Tilty from 'react-tilty'
import Confetti from 'react-confetti'
import CountUp from 'react-countup'

function App() {
    const Toast = () => {
        toast("You clicked it");
    }

    return (
        <>
            {/* pop ups on the screen */}
            <button onClick={Toast} >click me</button>
            <ToastContainer />

            {/* counters */}
            <CountUp
                start={1}
                end={3000}
                duration={2}
                suffix='+ users'
            />


            {/* tiltings */}
            <Tilty >
                <img src={image} alt="" />
            </Tilty>
             
             <Confetti numberOfPieces={100} />


        </>

    )
    
}

export default App
