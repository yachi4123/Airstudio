import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from "uuid";
import { useLocation } from 'react-router-dom';

export default function StudioSetup(){
  const location = useLocation();
  const navigate = useNavigate();
  const {email} = location.state || {};
  const createstudio=()=>{
    const roomid = uuidv4();
    navigate('/createRoom',{
      state:{
        roomid,
      }
    });
  }
  const joinroom=async()=>{
      navigate('/joinRoom');
  }
  return(
    <div className='flex flex-col items-center'>
      <button onClick={createstudio} className='p-3 border border-black bg-green-400'>
        Create your Studio
      </button>
      <button onClick={joinroom} className='mt-2 p-3 border border-black bg-purple-600'>
          Join Studio
      </button>
    </div>
  )
}
  