import React, {useContext} from 'react'
import userContext from '../context/userContext'

const Profile = () => {

    const {user} = useContext(userContext);

    if(!user) return <h2>Please Login</h2>

  return <div>Welcome {user.username}</div>
  
}

export default Profile
