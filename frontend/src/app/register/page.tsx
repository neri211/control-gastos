"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function Register(){
  const [nombre,setNombre]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  const router=useRouter();
  const {login}=useAuth();
  async function submit(e:FormEvent){
    e.preventDefault();setError("");setLoading(true);
    try{const r=await api.post("/auth/register",{nombre,email,password});login(r.data.token,r.data.nombre);router.replace("/dashboard");}
    catch{setError("No se pudo crear la cuenta. Puede que ese correo ya esté registrado.");}
    finally{setLoading(false);}
  }
  return <main className="authShell">
    <section className="authIntro"><div className="authBrand"><span className="brandMark">CG</span> Tus finanzas, más claras</div><p className="eyebrow">EMPIEZA HOY</p><h1>Un paso pequeño para tener más control.</h1><p>Crea tu cuenta y organiza tus gastos e ingresos con categorías y un presupuesto mensual.</p></section>
    <section className="authCard"><p className="eyebrow">NUEVA CUENTA</p><h2>Crear cuenta</h2><p className="authHint">Tus movimientos son privados de tu cuenta.</p>
      <form onSubmit={submit} className="authForm"><label>Nombre<input autoComplete="name" placeholder="Tu nombre" value={nombre} onChange={e=>setNombre(e.target.value)} required maxLength={80}/></label><label>Correo electrónico<input type="email" autoComplete="email" placeholder="tu@correo.com" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Contraseña<input type="password" autoComplete="new-password" placeholder="Al menos 6 caracteres" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6}/></label>
        {error&&<p className="authError" role="alert">{error}</p>}<button disabled={loading}>{loading?"Creando cuenta…":"Crear cuenta"}</button></form>
      <p className="authFooter">¿Ya tienes cuenta? <a href="/login">Inicia sesión</a></p>
    </section>
  </main>;
}
