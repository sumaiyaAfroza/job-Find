import React, { use } from 'react'
import { AuthContext } from '../provider/AuthProvider'
import { Navigate } from 'react-router';


const PrivetRoutes = ({children}) => {
  const {user,loading}= use(AuthContext)


  if (loading){
    return (
        <div className="min-h-screen flex  justify-center items-center">
            <span className="loading loading-bars loading-xl"></span>
        </div>
    )
 }
    
  if(user && user.email){
    return children;
  }
  return <Navigate to={'/login'}></Navigate>
}
export default PrivetRoutes