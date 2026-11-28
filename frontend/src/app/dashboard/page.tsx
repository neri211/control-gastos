"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
const COLORS=["#FF5733","#33A8FF","#FFC300","#9B59B6","#2ECC71","#E67E22","#1ABC9C","#95A5A6"];
export default function Dashboard(){
  const [data,setData]=useState<any>(null); const [mes,setMes]=useState(new Date().toISOString().slice(0,7));
  useEffect(()=>{ api.get(`/dashboard/resumen?mes=${mes}`).then(r=>setData(r.data)); },[mes]);
  if(!data) return <p style={{padding:24}}>Cargando...</p>;
  const pie=data.porCategoria.map((c:any)=>({name:c.categoria,value:Number(c.total)}));
  const bars=data.ultimos6Meses.map((m:any)=>({mes:m.mes,value:Number(m.total)}));
  return <main style={{maxWidth:900,margin:"24px auto",fontFamily:"sans-serif",padding:16}}>
    <h1>Dashboard</h1>
    <input type="month" value={mes} onChange={e=>setMes(e.target.value)}/>
    <div style={{display:"flex",gap:16,margin:"16px 0"}}>
      <div style={{border:"1px solid #ddd",padding:16,flex:1}}>Ingresos<br/><b>${data.totalIngresos}</b></div>
      <div style={{border:"1px solid #ddd",padding:16,flex:1}}>Gastos<br/><b>${data.totalGastos}</b></div>
      <div style={{border:"1px solid #ddd",padding:16,flex:1}}>Balance<br/><b>${data.balance}</b></div>
    </div>
    <h3>Gastos por categoría</h3>
    <ResponsiveContainer width="100%" height={260}><PieChart><Pie data={pie} dataKey="value" nameKey="name" label>{pie.map((_:any,i:number)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>
    <h3>Últimos 6 meses</h3>
    <ResponsiveContainer width="100%" height={260}><BarChart data={bars}><XAxis dataKey="mes"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#1B6B8A"/></BarChart></ResponsiveContainer>
    <p><a href="/movimientos">Ver movimientos</a> | <a href="/categorias">Categorías</a></p>
  </main>;
}
