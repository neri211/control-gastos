"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api from "@/lib/api";
import AppHeader from "@/components/AppHeader";

export default function Categorias(){
  const [list,setList]=useState<any[]>([]);
  const [nombre,setNombre]=useState("");
  const [tipo,setTipo]=useState("GASTO");
  const [error,setError]=useState("");
  const [guardando,setGuardando]=useState(false);
  const load=()=>api.get("/categorias").then(r=>setList(r.data)).catch(()=>setError("No se pudieron cargar las categorías."));
  useEffect(()=>{load();},[]);
  async function crear(e:FormEvent){
    e.preventDefault();setGuardando(true);setError("");
    try{await api.post("/categorias",{nombre:nombre.trim(),color:"#167d8d",tipo});setNombre("");await load();}
    catch{setError("No se pudo crear la categoría. Comprueba si ya existe y vuelve a intentarlo.");}
    finally{setGuardando(false);}
  }
  return <main className="container">
    <AppHeader/>
    <header className="pageHeader"><div><p className="eyebrow">ORGANIZA TUS MOVIMIENTOS</p><h1>Categorías</h1><p className="muted">Clasifica ingresos y gastos a tu manera.</p></div></header>
    {error&&<p className="alert error">{error}</p>}
    <section className="card categoryFormCard"><h2>Nueva categoría</h2><form onSubmit={crear} className="categoryForm">
      <label>Nombre<input placeholder="Ej. Mascotas" value={nombre} onChange={e=>setNombre(e.target.value)} required maxLength={60}/></label>
      <label>Tipo<select value={tipo} onChange={e=>setTipo(e.target.value)}><option value="GASTO">Gasto</option><option value="INGRESO">Ingreso</option></select></label>
      <button disabled={guardando}>{guardando?"Guardando…":"Crear categoría"}</button>
    </form></section>
    <section className="card categoryListCard"><div className="listHeader"><div><p className="eyebrow">TUS CATEGORÍAS</p><h2>{list.length} en total</h2></div></div>
      <div className="categoryGrid">{list.map(c=><article className="categoryItem" key={c.id}><span className="categoryDot" style={{background:c.color||"#167d8d"}}/><strong>{c.nombre}</strong><span className={`tag ${c.tipo==="INGRESO"?"tagIncome":"tagExpense"}`}>{c.tipo==="INGRESO"?"Ingreso":"Gasto"}</span></article>)}
      {!list.length&&<p className="empty">Todavía no hay categorías.</p>}</div>
    </section>
  </main>;
}
