"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api from "@/lib/api";
import AppHeader from "@/components/AppHeader";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
const money=(value:number)=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(value||0);

export default function Dashboard(){
  const [data,setData]=useState<any>(null);
  const [mes,setMes]=useState("");
  const [presupuesto,setPresupuesto]=useState("");
  const [guardando,setGuardando]=useState(false);
  const [mensaje,setMensaje]=useState("");
  const [error,setError]=useState("");

  useEffect(()=>{
    const hoy=new Date();
    setMes(`${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,"0")}`);
  },[]);

  useEffect(()=>{
    if(!mes)return;
    setError("");
    api.get(`/dashboard/resumen`,{params:{mes}})
      .then(r=>{setData(r.data);setPresupuesto(r.data.presupuesto==null?"":String(r.data.presupuesto));})
      .catch(()=>setError("No se pudo cargar el resumen. Revisa que el backend esté activo e inicia sesión de nuevo."));
  },[mes]);

  async function guardarPresupuesto(e:FormEvent){
    e.preventDefault(); setGuardando(true); setMensaje(""); setError("");
    try{
      await api.put("/usuarios/presupuesto",{presupuesto:Number(presupuesto)});
      const r=await api.get("/dashboard/resumen",{params:{mes}});
      setData(r.data); setMensaje("Presupuesto guardado.");
    }catch{setError("No se pudo guardar el presupuesto. Inténtalo otra vez.");}
    finally{setGuardando(false);}
  }

  if(!data && !error) return <main className="container"><p>Cargando dashboard…</p></main>;
  const categorias=(data?.porCategoria||[]).map((c:any)=>({categoria:c.categoria,total:Number(c.total)}));
  const bars=(data?.ultimos6Meses||[]).map((m:any)=>({mes:m.mes,value:Number(m.total)}));
  const porcentaje=Number(data?.porcentajePresupuesto||0);
  return <main className="container">
    <AppHeader/>
    <header className="pageHeader"><div><p className="eyebrow">TU RESUMEN FINANCIERO</p><h1>Dashboard</h1></div><label className="monthControl">Mes <input type="month" value={mes} onChange={e=>setMes(e.target.value)}/></label></header>
    {error&&<p className="alert error">{error}</p>}
    {data&&<>
      <section className="summaryGrid">
        <article className="card"><span>Ingresos</span><strong className="income">{money(Number(data.totalIngresos))}</strong></article>
        <article className="card"><span>Gastos</span><strong className="expense">{money(Number(data.totalGastos))}</strong></article>
        <article className="card"><span>Balance</span><strong>{money(Number(data.balance))}</strong></article>
      </section>
      <section className="card budgetCard">
        <div><p className="eyebrow">CONTROL MENSUAL</p><h2>Presupuesto de gastos</h2><p className="muted">Define un límite para comparar tus gastos del mes.</p></div>
        <form onSubmit={guardarPresupuesto} className="budgetForm">
          <label>Presupuesto mensual (MXN)<input type="number" min="0.01" step="0.01" required value={presupuesto} onChange={e=>setPresupuesto(e.target.value)} placeholder="Ej. 8000"/></label>
          <button disabled={guardando}>{guardando?"Guardando…":"Guardar presupuesto"}</button>
        </form>
        {mensaje&&<p className="successText">{mensaje}</p>}
        {data.presupuesto!=null&&Number(data.presupuesto)>0&&<div className="budgetProgress"><div className="progressLabels"><span>Gastado: {money(Number(data.totalGastos))}</span><span>{porcentaje.toFixed(1)}% de {money(Number(data.presupuesto))}</span></div><div className="progressTrack"><div className={`progressFill ${porcentaje>=100?"overBudget":""}`} style={{width:`${Math.min(porcentaje,100)}%`}}/></div></div>}
      </section>
      <section className="chartsGrid">
        <article className="card chartCard"><h2>Gastos por categoría</h2>{categorias.length?<ResponsiveContainer width="100%" height={Math.max(250,categorias.length*46)}><BarChart data={categorias} layout="vertical" margin={{top:8,right:18,left:8,bottom:8}}><CartesianGrid horizontal={false} stroke="#e7ece8"/><XAxis type="number" tickFormatter={(v:number)=>`$${v}`} axisLine={false} tickLine={false}/><YAxis type="category" dataKey="categoria" width={96} axisLine={false} tickLine={false}/><Tooltip formatter={(v:any)=>money(Number(v))} cursor={{fill:"#f3f7f4"}}/><Bar dataKey="total" name="Gasto" fill="#6d9e82" radius={[0,7,7,0]} maxBarSize={25}/></BarChart></ResponsiveContainer>:<p className="muted empty">No hay gastos registrados en este mes.</p>}</article>
        <article className="card chartCard"><h2>Gastos de los últimos 6 meses</h2><ResponsiveContainer width="100%" height={260}><BarChart data={bars} margin={{top:8,right:8,left:0,bottom:0}}><CartesianGrid vertical={false} stroke="#e7ece8"/><XAxis dataKey="mes" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip formatter={(v:any)=>money(Number(v))}/><Bar dataKey="value" name="Gastos" fill="#a5bca9" radius={[6,6,0,0]} maxBarSize={42}/></BarChart></ResponsiveContainer></article>
      </section>
      <nav className="quickLinks"><a className="buttonLink" href="/movimientos">Ver movimientos</a><a className="buttonLink secondary" href="/categorias">Administrar categorías</a></nav>
    </>}
  </main>;
}
