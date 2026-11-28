"use client";
import { createContext, useContext, useState, ReactNode } from "react";
type Auth = { token: string|null; nombre: string|null; login:(t:string,n:string)=>void; logout:()=>void };
const Ctx = createContext<Auth>({token:null,nombre:null,login:()=>{},logout:()=>{}});
export const useAuth = () => useContext(Ctx);
export function AuthProvider({children}:{children:ReactNode}){
  const [token,setToken]=useState<string|null>(()=> typeof window!=="undefined"?localStorage.getItem("token"):null);
  const [nombre,setNombre]=useState<string|null>(()=> typeof window!=="undefined"?localStorage.getItem("nombre"):null);
  const login=(t:string,n:string)=>{localStorage.setItem("token",t);localStorage.setItem("nombre",n);setToken(t);setNombre(n);};
  const logout=()=>{localStorage.removeItem("token");localStorage.removeItem("nombre");setToken(null);setNombre(null);};
  return <Ctx.Provider value={{token,nombre,login,logout}}>{children}</Ctx.Provider>;
}
