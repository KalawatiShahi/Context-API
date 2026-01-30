
import React from 'react'
import UserContextProvider from './context/userContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'


export const App = () => {
  return (
    <UserContextProvider>
    
    <h1>This is the main App component</h1>
    <Login/>
    <Profile/>
    </UserContextProvider>
  )
}
export default App
