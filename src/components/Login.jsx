import React from 'react'
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from '../firebase'
import { useDispatch } from 'react-redux';
import { setUser } from '../Redux/appSlice';

const Login = () => {
    const dispatch = useDispatch()

    const SingInWithGoogle = async() =>{
        try {
            const result = await signInWithPopup(auth,provider)
            console.log(result)
            dispatch(setUser({
                displayName: result.user.displayName,
                email: result.user.email,
                photoURL: result.user.photoURL
            }))
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div className='w-screen h-screen flex justify-center items-center'>
      <div className='p-8 bg-white flex flex-col gap-3 rounded-md'>
        <h1 className='text-center text-xl font-medium mb-5'>Login</h1>
        <button onClick={SingInWithGoogle} className='bg-blue-500 text-white px-6 py-3 font-bold rounded-md'>Sing in with Google</button>
      </div>
    </div>
  )
}

export default Login
