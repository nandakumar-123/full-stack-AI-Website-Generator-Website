"use client"
import React, { createContext, useState } from "react";

export const UserDetailContext = createContext<any>(null);

export const UserDetailProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [userDetails, setUserDetails] = useState({
    Credits: 1, // default value
  });

  return (
    <UserDetailContext.Provider value={[userDetails, setUserDetails]}>
      {children}
    </UserDetailContext.Provider>
  );
};
