import React, { useEffect, useState } from 'react'
import SingleMessage from './SingleMessage'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { useDispatch, useSelector } from 'react-redux'
import { setEmails } from '../Redux/appSlice'

const Messages = () => {
  const {searchText, emails} = useSelector(store=>store.appSlice)
  const [tempEmails, setTempEmails] = useState(emails)
  const dispatch = useDispatch()

  console.log("temp",tempEmails)

  useEffect(()=>{
    const q = query(collection(db,"emails"), orderBy("createdAt","desc"))
    const unsubscribe = onSnapshot(q,(snapshot)=>{
      const allEmails = snapshot.docs.map((doc)=>({...doc.data(), id:doc.id}))
      console.log(allEmails)
      dispatch(setEmails(allEmails))
    })

    // CleanUp
    return () => unsubscribe()
  },[])

  useEffect(()=>{
    const filterEmails = emails?.filter((email)=>{
      return email?.subject?.toLowerCase().includes(searchText.toLowerCase()) || email?.to?.toLowerCase().includes(searchText.toLowerCase()) || email?.message?.toLowerCase().includes(searchText.toLowerCase())
    })
    setTempEmails(filterEmails)
  },[searchText, emails])

  return (
    <div>
      {
        tempEmails && tempEmails?.map((email,index)=>(
          <SingleMessage key={index} email={email} />
        ))
      }
    </div>
  )
}

export default Messages
