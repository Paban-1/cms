import React, { useState } from 'react'
import { Buttons } from "../../Constant"

const style = {
    section: "bg-[#38281F] px-2 py-4 rounded-xl h-full w-full flex justify-between items-center",
    innerDiv: "flex justify-between items-center w-full h-full",
    logo: "font-bold ",
    buttonsStyle: "flex gap-2",
    buttonsdiv: "hidden md:flex justify-between gap-2",
    responsive: "md:hidden flex",
    toggleBar: "md:hidden h-full w-full bg-[#38281F] rounded-xl flex justify-center py-10 p-4 gap-2"
}

const NavigationBar = () => {

    const [toggleOn, setToggleOn] = useState(false)

    const handleToggleOn = () => {
        setToggleOn(!toggleOn)
    }

    return (
        <header className='fixed top-0 left-0 right-0 p-2 z-50'>
            <section className={`${style.section}`}>
                {/* inner div */}
                <div className={`${style.innerDiv}`}>
                    {/* Lgoo section */}
                    <h1 className={`${style.logo}`}>💻DEBASHMITA COMPUTER</h1>

                    <div className={`${style.buttonsdiv}`}>
                        {/* NAv buttons */}
                        <div className={`${style.buttonsStyle}`}>
                            <Buttons content="Request Service" />
                            <Buttons content="Services" />
                        </div>

                        {/* Login Buttons */}
                        <div className={`${style.buttonsStyle}`}>
                            <Buttons content="Empoley Login" />
                            <Buttons content="Admin Login" />
                        </div>
                    </div>

                    {/* Rsponsive */}
                    <div className={`${style.responsive}`}>
                        <button onClick={handleToggleOn} className='text-2xl font-bold'>
                            {toggleOn ? "X" : "="}
                        </button>
                    </div>
                </div>
            </section >

            {
                toggleOn ?
                    < div className={`${style.toggleBar}`}>
                        {/* NAv buttons */}
                        <div className={`${style.buttonsStyle}`}>
                            <Buttons content="Request Service" />
                            <Buttons content="Services" />
                        </div>

                        {/* Login Buttons */}
                        <div className={`${style.buttonsStyle}`}>
                            <Buttons content="Empoley Login" />
                            <Buttons content="Admin Login" />
                        </div>
                    </div>
                    : ``
            }
        </header>
    )
}

export default NavigationBar