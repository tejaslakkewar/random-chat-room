import { useState } from 'react'
import React from 'react';

import './App.css'
import Chatbox from './Chatbox.jsx';
import userIds from './userIds.jsx';




function App() {
  const userName = "Tejas.P.Lakkewar";
  const [randomUser, setrandomUser] = useState(null);
  const randomPicker = () => {
    const randomPick = Math.floor(Math.random() * userIds.length);
    setrandomUser(userIds[randomPick]);
  };



  return (
    <>
      <div className='text-center bg-[#4CAF50] py-7 text-3xl md:text-6xl  text-[#FFFFFF] font-bold lg:text-5xl md:py-9'>Random Chat Room </div>
      <div className='text-center bg-[#E8F5E9] mt-10 text-lg font-semibold text-[#1F2937] md:text-4xl lg:text-3xl border-b-2 border-[#E5E7EB] '>your id :- {userName} </div>
      <div className='text-center mt-6'>
        <button className=' px-10  py-3 bg-[#4CAF50] text-white font-semibold rounded-full inline-block hover:bg-[#388E3C] md:px-16 md:py-6 md:text-3xl  md:mt-4 lg:px-10 lg:py-3' onClick={randomPicker}>Search</button>
      </div>
      <div className='text-center mt-3 font-semibold text-lg md:text-3xl'> {randomUser && <span>{userName} Connect with {randomUser}</span>}
      </div>


      
      <Chatbox userName={userName} randomUser={randomUser} />



      <footer className='bg-[#F1F8F4] text-[#6B7280] justify-center items-center fixed bottom-0 w-full h-10 flex font-bold text-lg border-t border-[#E5E7EB]  md:h-11 md:text-2xl'>Enjoy chatting</footer>


    </>
  )
}

export default App
