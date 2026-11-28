"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
export default function Categorias(){
  const [list,setList]=useState<any[]>([]); const [nombre,setNombre]=useState("");
  const load=()=>api.get("/categorias").then(r=>setList(r.data));
  useEffect(()=>{load();},[]);
  async function crear(e:React.FormEvent){ e.preventDefault(); await api.post("/categorias",{nombre,color:"#1B6B8A",tipo:"GASTO"}); setNombre(""); load(); }
  return <main style={{maxWidth:600,margin:"24px auto",fontFamily:"sans-serif",padding:16}}>
    <h1>Categorías</h1>
    <form onSubmit={crear}><input placeholder="Nueva categoría" value={nombre} onChange={e=>setNombre(e.target.value)} required/><button>Agregar</button></form>
    <ul>{list.map(c=><li key={c.id}>{c.nombre} ({c.tipo})</li>)}</ul>
    <p><a href="/dashboard">Dashboard</a></p>
  </main>;
}
