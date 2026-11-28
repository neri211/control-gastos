"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AppHeader(){
  const {logout}=useAuth();
  const router=useRouter();
  function salir(){logout();router.replace("/login");}
  return <header className="appNav">
    <a className="brand" href="/dashboard"><span className="brandMark">CG</span><span>Control de Gastos<small>FINANZAS PERSONALES</small></span></a>
    <nav className="appNavLinks"><a href="/dashboard">Resumen</a><a href="/movimientos">Movimientos</a><a href="/categorias">Categorías</a></nav>
    <button className="logoutButton" onClick={salir}>Cerrar sesión</button>
  </header>;
}
