import React from 'react'

function Landing({setStartGame}){
  return(
    <>
    <div className='min-h-screen bg-gray-100 flex items-center justify-center'>
      <div className='bg-white p-10 rounded-xl shadow-lg w-[800px] flex-center  justify-between'>
        <div>
          <img src="/images/dices.png" className='w-64'/>
        </div>
        <div className='text-right'>
          <h1 className='text-5xl font-bold mb-4'>DICE GAME</h1>
          <button onClick={() => setStartGame(true)} className='bg-black text-white  px-6 py-2 rounded'>
            Play Now
          </button>
        </div>
      </div>

    </div>
    </>
  )

}
export default Landing;