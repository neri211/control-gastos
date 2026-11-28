"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const router=useRouter();
  const {login}=useAuth();
  async function submit(e:FormEvent){
    e.preventDefault();setErr("");setLoading(true);
    try{const r=await api.post("/auth/login",{email,password});login(r.data.token,r.data.nombre);router.replace("/dashboard");}
    catch{setErr("No pudimos iniciar sesión. Revisa tu correo y contraseña.");}
    finally{setLoading(false);}
  }
  return <main className="authShell">
    <section className="authIntro"><div className="authBrand"><span className="brandMark">CG</span> Tus finanzas, más claras</div><p className="eyebrow">CONTROL DE GASTOS PERSONALES</p><h1>Entiende a dónde va tu dinero.</h1><p>Registra tus movimientos, establece un presupuesto y revisa tu resumen mensual en un solo lugar.</p></section>
    <section className="authCard"><p className="eyebrow">QUÉ BUENO VERTE</p><h2>Iniciar sesión</h2><p className="authHint">Ingresa a tu cuenta para consultar tus finanzas.</p>
      <form onSubmit={submit} className="authForm"><label>Correo electrónico<input type="email" autoComplete="email" placeholder="tu@correo.com" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Contraseña<input type="password" autoComplete="current-password" placeholder="Tu contraseña" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
        {err&&<p className="authError" role="alert">{err}</p>}<button disabled={loading}>{loading?"Entrando…":"Iniciar sesión"}</button></form>
      <p className="authFooter">¿Aún no tienes cuenta? <a href="/register">Crear una cuenta</a></p>
    </section>
  </main>;
}
