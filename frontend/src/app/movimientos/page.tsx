"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import api from "@/lib/api";
import AppHeader from "@/components/AppHeader";

const money=(value:number)=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(value||0);
export default function Movimientos(){
  const [list,setList]=useState<any[]>([]);
  const [cats,setCats]=useState<any[]>([]);
  const [mes,setMes]=useState("");
  const [filtroCategoria,setFiltroCategoria]=useState("");
  const [form,setForm]=useState({descripcion:"",monto:"",fecha:"",tipo:"GASTO",categoriaId:""});
  const [error,setError]=useState("");
  const [guardando,setGuardando]=useState(false);

  useEffect(()=>{
    const hoy=new Date();
    const yyyy=hoy.getFullYear();
    const mm=String(hoy.getMonth()+1).padStart(2,"0");
    const dd=String(hoy.getDate()).padStart(2,"0");
    setMes(`${yyyy}-${mm}`);
    setForm(f=>({...f,fecha:`${yyyy}-${mm}-${dd}`}));
    api.get("/categorias").then(r=>setCats(r.data)).catch(()=>setError("No se pudieron cargar las categorías."));
  },[]);
  useEffect(()=>{
    if(!mes)return;
    setError("");
    api.get("/movimientos",{params:{mes,...(filtroCategoria?{categoriaId:filtroCategoria}:{})}})
      .then(r=>setList(r.data)).catch(()=>setError("No se pudieron cargar los movimientos."));
  },[mes,filtroCategoria]);

  async function crear(e:FormEvent){
    e.preventDefault();setGuardando(true);setError("");
    try{
      await api.post("/movimientos",{...form,monto:Number(form.monto),categoriaId:form.categoriaId?Number(form.categoriaId):null});
      setForm({...form,descripcion:"",monto:""});
      const r=await api.get("/movimientos",{params:{mes,...(filtroCategoria?{categoriaId:filtroCategoria}:{})}});
      setList(r.data);
    }catch{setError("No se pudo guardar el movimiento. Revisa los datos y vuelve a intentarlo.");}
    finally{setGuardando(false);}
  }
  async function borrar(id:number){
    if(!window.confirm("¿Seguro que quieres borrar este movimiento?"))return;
    try{await api.delete(`/movimientos/${id}`);setList(list.filter(m=>m.id!==id));}
    catch{setError("No se pudo borrar el movimiento.");}
  }

  return <main className="container">
    <AppHeader/>
    <header className="pageHeader"><div><p className="eyebrow">REGISTRO FINANCIERO</p><h1>Movimientos</h1></div><a className="textLink" href="/dashboard">← Volver al dashboard</a></header>
    {error&&<p className="alert error">{error}</p>}
    <section className="card"><h2>Agregar movimiento</h2>
      <form onSubmit={crear} className="movementForm">
        <label>Descripción<input placeholder="Ej. Despensa" value={form.descripcion} onChange={e=>setForm({...form,descripcion:e.target.value})} required maxLength={120}/></label>
        <label>Monto (MXN)<input type="number" min="0.01" step="0.01" placeholder="0.00" value={form.monto} onChange={e=>setForm({...form,monto:e.target.value})} required/></label>
        <label>Fecha<input type="date" value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})} required/></label>
        <label>Tipo<select value={form.tipo} onChange={e=>setForm({...form,tipo:e.target.value,categoriaId:""})}><option value="GASTO">Gasto</option><option value="INGRESO">Ingreso</option></select></label>
        <label>Categoría<select value={form.categoriaId} onChange={e=>setForm({...form,categoriaId:e.target.value})}><option value="">Sin categoría</option>{cats.filter(c=>c.tipo===form.tipo).map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label>
        <button disabled={guardando}>{guardando?"Guardando…":"Agregar movimiento"}</button>
      </form>
    </section>
    <section className="card listCard"><div className="listHeader"><div><p className="eyebrow">HISTORIAL</p><h2>Filtrar movimientos</h2></div><div className="filters"><label>Mes<input type="month" value={mes} onChange={e=>setMes(e.target.value)}/></label><label>Categoría<select value={filtroCategoria} onChange={e=>setFiltroCategoria(e.target.value)}><option value="">Todas</option>{cats.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label></div></div>
      <div className="tableWrap"><table><thead><tr><th>Fecha</th><th>Descripción</th><th>Categoría</th><th>Tipo</th><th>Monto</th><th>Acción</th></tr></thead><tbody>
        {list.map(m=><tr key={m.id}><td>{m.fecha}</td><td>{m.descripcion}</td><td>{m.categoriaNombre||"Sin categoría"}</td><td><span className={`tag ${m.tipo==="INGRESO"?"tagIncome":"tagExpense"}`}>{m.tipo==="INGRESO"?"Ingreso":"Gasto"}</span></td><td>{money(Number(m.monto))}</td><td><button className="deleteButton" onClick={()=>borrar(m.id)}>Borrar</button></td></tr>)}
        {!list.length&&<tr><td colSpan={6} className="empty">No hay movimientos para los filtros seleccionados.</td></tr>}
      </tbody></table></div>
    </section>
    <a className="textLink" href="/categorias">Administrar categorías →</a>
  </main>;
}
