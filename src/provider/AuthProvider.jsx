import React, { createContext, useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword,
   signInWithPopup, signOut, GoogleAuthProvider, 
   updateProfile,
   sendPasswordResetEmail} from "firebase/auth";
import {app} from "../firebase.js";

export const AuthContext =createContext()
const auth = getAuth(app)
const provider = new GoogleAuthProvider()


const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true)


    const createSign =(email,password)=>{
      setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const login = (email,password)=>{
      setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

  useEffect(()=>{
    const unSubscribe = onAuthStateChanged(auth, currentUser =>{
        console.log('inside', currentUser)
        setUser(currentUser)
        setLoading(false)
    })
    return ()=> unSubscribe()
  },[])

const logOut = ()=>{
  return signOut(auth)
}
const google = ()=>{
  setLoading(true)
  return signInWithPopup(auth, provider )
}
const profile = (profileData)=>{
  return updateProfile(auth.currentUser, profileData)
}
const reset = (email)=>{
  setLoading(true)
  return sendPasswordResetEmail(auth,email)
}

 const userInfo = {
    createSign,
    login,logOut,setUser,user,google,profile,loading,reset
 }

  return (
    <div>
      <AuthContext value={userInfo}>{children}</AuthContext>
    </div>
  )
}

export default AuthProvider
