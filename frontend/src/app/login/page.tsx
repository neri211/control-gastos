"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
export default function Login(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState("");
  const router=useRouter(); const {login}=useAuth();
  async function submit(e:React.FormEvent){
    e.preventDefault();
    try{ const r=await api.post("/auth/login",{email,password}); login(r.data.token,r.data.nombre); router.push("/dashboard"); }
    catch{ setErr("Credenciales incorrectas"); }
  }
  return <main style={{maxWidth:400,margin:"80px auto",fontFamily:"sans-serif"}}>
    <h1>Control de Gastos</h1><h2>Iniciar sesión</h2>
    <form onSubmit={submit} style={{display:"grid",gap:12}}>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{padding:10}}/>
      <input type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} required style={{padding:10}}/>
      {err && <p style={{color:"red"}}>{err}</p>}
      <button style={{padding:12,background:"#1B6B8A",color:"#fff",border:0}}>Entrar</button>
    </form>
    <p>¿No tienes cuenta? <a href="/register">Regístrate</a></p>
  </main>;
}
