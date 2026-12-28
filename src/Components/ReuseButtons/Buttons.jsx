import React from 'react'

const Buttons = ({ content }) => {
    const style = {
        primary: "bg-[#292421] hover:bg-white hover:text-[#292421] hover:border-1 hover:border-gray-900/25 text-[#FFFFFF] px-4 py-1 rounded-full text-center font-bold-sm",

        secendry: "bg-[#543B2A] hover:bg-white hover:text-[#292421] hover:border-1 hover:border-gray-900/25 text-[#FFFFFF] px-4 py-1 rounded-full text-center font-bold-sm items-center"
    }

    return (
        <>
            <button className={`${style.secendry}`}>{content}</button>
        </>
    )
}

export default Buttons