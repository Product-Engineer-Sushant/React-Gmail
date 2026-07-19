import React, { useState } from 'react'
import { MdCropSquare, MdInbox, MdKeyboardArrowLeft, MdKeyboardArrowRight } from 'react-icons/md'
import { FaCaretDown, FaUserFriends } from "react-icons/fa";
import { IoMdMore, IoMdRefresh } from 'react-icons/io';
import { GoTag } from "react-icons/go";
import Messages from './Messages';

const mailType = [
  {
    icon: <MdInbox size={"20px"} />,
    text: "Primary"
  },
   {
    icon: <GoTag size={"20px"} />,
    text: "Promotions"
  },
   {
    icon: <FaUserFriends size={"20px"} />,
    text: "Social"
  }
]

const Inbox = () => {
  const [mailTypeSelected, setmailTypeSelected] = useState(0)

  return (
    <div className='flex-1 bg-white rounded-xl mx-5'>
      <div className='flex items-center justify-between px-4'>
          <div className='flex items-center gap-2 text-gray-700 py-2'>
              <div className='flex items-center gap-1'>
                  <MdCropSquare size={'20px'} />
                  <FaCaretDown />
              </div>
              <div className='p-2 rounded-full hover:bg-gray-100'>
                  <IoMdRefresh size={'24px'} />
              </div>
              <div className='p-2 rounded-full hover:bg-gray-100'>
                  <IoMdMore size={'24px'} />
              </div>
          </div>   
          <div className='flex items-center gap-2'>
              <p className='text-sm text-gray-500'>1-50 of 1000</p>
              <button><MdKeyboardArrowLeft size={'24px'} /></button>
              <button><MdKeyboardArrowRight size={'24px'} /></button>
          </div>
      </div>
      <div className='h-[90vh] overflow-y-auto'>
          <div className='flex items-center gap-1 '>
            {
              mailType.map((item,index)=>{
                return(
                  <button 
                    key={index} 
                    onClick={()=> setmailTypeSelected(index)}
                    className={`${mailTypeSelected === index ? 'border-b-4 border-blue-600 text-blue-600 ' :  'border-b-4 border-b-transparent'} flex items-center gap-5 p-4 w-52 hover:bg-gray-100`}>
                    {item.icon}
                    <span>{item.text}</span>
                  </button>
                )
              })
            }
          </div>
          <Messages />
      </div>
    </div>
  )
}

export default Inbox
