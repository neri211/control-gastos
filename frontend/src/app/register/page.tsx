"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
export default function Register(){
  const [nombre,setNombre]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const router=useRouter(); const {login}=useAuth();
  async function submit(e:React.FormEvent){
    e.preventDefault();
    const r=await api.post("/auth/register",{nombre,email,password}); login(r.data.token,r.data.nombre); router.push("/dashboard");
  }
  return <main style={{maxWidth:400,margin:"80px auto",fontFamily:"sans-serif"}}>
    <h1>Crear cuenta</h1>
    <form onSubmit={submit} style={{display:"grid",gap:12}}>
      <input placeholder="Nombre" value={nombre} onChange={e=>setNombre(e.target.value)} required style={{padding:10}}/>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{padding:10}}/>
      <input type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} required style={{padding:10}}/>
      <button style={{padding:12,background:"#1B6B8A",color:"#fff",border:0}}>Registrarse</button>
    </form>
    <p>¿Ya tienes cuenta? <a href="/login">Inicia sesión</a></p>
  </main>;
}
