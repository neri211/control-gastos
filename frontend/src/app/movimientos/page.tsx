"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
export default function Movimientos(){
  const [list,setList]=useState<any[]>([]); const [cats,setCats]=useState<any[]>([]);
  const [form,setForm]=useState({descripcion:"",monto:"",fecha:new Date().toISOString().slice(0,10),tipo:"GASTO",categoriaId:""});
  const load=()=>{ api.get("/movimientos").then(r=>setList(r.data)); api.get("/categorias").then(r=>setCats(r.data)); };
  useEffect(()=>{load();},[]);
  async function crear(e:React.FormEvent){ e.preventDefault(); await api.post("/movimientos",{...form,monto:Number(form.monto),categoriaId:form.categoriaId?Number(form.categoriaId):null}); load(); }
  async function borrar(id:number){ await api.delete(`/movimientos/${id}`); load(); }
  return <main style={{maxWidth:800,margin:"24px auto",fontFamily:"sans-serif",padding:16}}>
    <h1>Movimientos</h1>
    <form onSubmit={crear} style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
      <input placeholder="Descripción" value={form.descripcion} onChange={e=>setForm({...form,descripcion:e.target.value})} required/>
      <input type="number" step="0.01" placeholder="Monto" value={form.monto} onChange={e=>setForm({...form,monto:e.target.value})} required/>
      <input type="date" value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})} required/>
      <select value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value})}><option>GASTO</option><option>INGRESO</option></select>
      <select value={form.categoriaId} onChange={e=>setForm({...form,categoriaId:e.target.value})}><option value="">Sin categoría</option>{cats.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
      <button>Agregar</button>
    </form>
    <table border={1} cellPadding={6} style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th>Fecha</th><th>Descripción</th><th>Categoría</th><th>Tipo</th><th>Monto</th><th></th></tr></thead>
      <tbody>{list.map(m=><tr key={m.id}><td>{m.fecha}</td><td>{m.descripcion}</td><td>{m.categoriaNombre||"-"}</td><td>{m.tipo}</td><td>${m.monto}</td><td><button onClick={()=>borrar(m.id)}>Borrar</button></td></tr>)}</tbody>
    </table>
    <p><a href="/dashboard">Dashboard</a></p>
  </main>;
}
