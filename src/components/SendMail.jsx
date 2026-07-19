import React, { useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from 'react-redux';
import { setOpen } from '../Redux/appSlice';
import {addDoc,collection, serverTimestamp} from 'firebase/firestore'
import { db } from '../firebase';

const SendMail = () => {
    const [formData,setformData] = useState({
        to:"",
        subject: "",
        message:""
    })
    const open = useSelector(store => store.appSlice.open)
    const dispatch = useDispatch()

    const changeHandler = async(e)=>{
        const name = e.target.name
        const value = e.target.value
        setformData({
            ...formData,
            [name] : value
        })
    }

    const SubmitHandler = async(e) =>{
        e.preventDefault();
        await addDoc(collection(db,'emails'),{
            to: formData.to,
            subject: formData.subject,
            message: formData.message,
            createdAt: serverTimestamp(),
        })
        console.log(formData)

        dispatch(setOpen(false))
        setformData({
            to:"",
            subject:"",
            message:"",
        })
    }

  return (
    <div className={`${open ? 'block' : "hidden"} bg-white max-w-6xl shadow-xl shadow-slate-600 rounded-t-md`}>
        <div className='flex px-3 py-2 bg-[#F2F6FC] justify-between rounded-t-md'>
            <h1>New Message</h1>
            <div onClick={()=>dispatch(setOpen(false))} className='p-2 rounded-full hover:bg-gray-200 cursor-pointer'>
                <RxCross2 size={"10px"} />
            </div>
        </div>
        <form onSubmit={SubmitHandler} className='flex flex-col p-3 gap-2'>
            <input 
                type='text' 
                placeholder='To' 
                className='outline-none py-1' 
                name="to"
                value={formData.to}
                onChange={changeHandler}
            />
            <input 
                type='text' 
                placeholder='Subject' 
                className='outline-none py-1' 
                name="subject"
                value={formData.subject}
                onChange={changeHandler}
            />
            <textarea 
                name="message" 
                cols={"30"} 
                rows={"10"} 
                className='outline-none py-1'
                name="message"
                value={formData.message}
                onChange={changeHandler}
            >
                Enter Your Message Here
            </textarea>
            <button className='bg-[#0B57D0] rounded-full w-fit px-4 text-white font-medium'>Send</button>
        </form>
    </div>
  )
}

export default SendMail
