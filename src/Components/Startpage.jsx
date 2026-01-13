import axios from 'axios'
import React, { useState } from 'react'

const apiUrl = 'https://6925b5d582b59600d724d777.mockapi.io/game'

const Startpage = () => {
    const [data, setData] = useState([])
    const [isOn, setIsOn] = useState(false)

    const handleclick = async () => {
        if (!isOn) {

            try {
                const response = await axios.get(apiUrl)
                setData(response.data)
                setIsOn(true)
            } catch (error) {
                console.error('Error Fetching Data:', error)
            }
        } else {

            setData([])
            setIsOn(false)
        }
    }

    return (
        <>
            <button onClick={handleclick} className='font-bold backdrop-blur-sm flex justify-center items-center text-center mt-40 mx-auto text-white bg-white/5 transition-all w-20 p-3 rounded-md border border-white/10 hover:w-30 hover:bg-white/10 hover:transition-all transition cursor-pointer'>
                Click
            </button>
            <p className='text-white font-bold text-center mt-4'>Click this button to see games</p>

            <div className='flex max-w-[1200px] flex-wrap gap-4 justify-center mt-10 mx-auto items-center'>
                {data.map((item) => (
                    <div key={item.id} className='flex min-w-[500px] max-w-[500px] p-2 backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl gap-4 items-center hover:bg-white/10 transition-all'>
                        <img className='w-40 rounded-xl' src={item.url} alt="" />


                        <div className='leading-[3]'>
                            <h1 className='text-white font-bold'><span className='text-blue-800 font-bold'>Gamename:</span> {item.gamename}</h1>
                            <h3 className='text-white font-bold'><span className='text-blue-800 font-bold'>Windows Version:</span> {item.windowsversion}</h3>
                            <h3 className='text-white font-bold'><span className='text-blue-800 font-bold'>RAM:</span> {item.ram}</h3>
                            <h3 className='text-white font-bold'><span className='text-blue-800 font-bold'>Memory:</span> {item.memory}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Startpage
