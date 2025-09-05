"use client"
import React, { useEffect, useState, useContext } from 'react'
// import React, { use, useEffect } from 'react'
import Header from './components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext'
// import { User } from 'lucide-react';
function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const CreateUserMutation= useMutation(api.user.CreateNewUser);
  const [userDetailm, setUserDetailm] = useState<any>(null);
   const {user} = useUser();
   useEffect(()=>{
    user && CreateNewUser();
   },[user])
  const CreateNewUser = async() => {
    if(user){

    // save new user if not exist
    const result = await CreateUserMutation({
        email: user?.primaryEmailAddress?.emailAddress ?? '',
        imageUrl: user?.imageUrl ?? '',
        name: user?.fullName ?? ''
    });
  }
}
  return (
    <UserDetailContext.Provider value={{userDetailm, setUserDetailm}}>
    <div>
        <Header/>
        {children}
    </div>
    </UserDetailContext.Provider>
  )
}

export default Provider
export const useUserDetail = () => {
  return useContext(UserDetailContext);
}