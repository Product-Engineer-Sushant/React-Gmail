import React from 'react'
import Navbar from './components/shared/Navbar'
import Sidebar from './components/shared/Sidebar'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Inbox from './components/Inbox'
import Mail from './components/Mail'
import Body from './components/Body'
import SendMail from './components/SendMail'
import Login from './components/Login'
import { useSelector } from 'react-redux'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Body />,
    children: [
      {
        path: "/",
        element: <Inbox />
      },
      {
        path:'/mail/:id',
        element: <Mail />
      }
    ]
  }
])

const App = () => {
  const {user} = useSelector(store=>store.appSlice)
  return (
    <div className='bg-[#F6F8FC] h-screen overflow-hidden'>
      {
        user ? (
          <div>
            <Navbar />
            <RouterProvider router={router} />
            <div className='absolute w-[30%] bottom-0 right-20 z-10'>
              <SendMail />
            </div>
          </div>
        ) : (
          <Login />
        )
      }
      
    </div>
  )
}

export default App
