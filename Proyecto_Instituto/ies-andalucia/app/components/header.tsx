import React from 'react'
import logo from "../assets/logo.png";
import inicio from "../assets/inicio.svg";
import noticias from "../assets/noticias.svg";
import oferta from "../assets/oferta.svg";
import proyectos from "../assets/proyectos.svg";
import { NavLink } from 'react-router';
export default function header() {
    const navClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? "font-bold" : ""
    return (
        <div className='bg-fondo flex gap-5 items-center  justify-around'>
            <img src={logo} alt="logo" className='h-44 w-44' />
            <h1 className='text-primario text-5xl font-bold'>IES JOAQUIN SABINA</h1>

            <div className='flex gap-15 text-primario items-center'>
                <NavLink to="/" className={navClass}> <img src={inicio} alt="inicio"/> Inicio</NavLink>
                <NavLink to="/noticias" className={navClass}><img src={noticias} alt="noticias" /> Noticias</NavLink>
                <NavLink to="/oferta" className={navClass}> <img src={oferta} alt="oferta educativa" /> Oferta Educativa</NavLink>
                <NavLink to="/proyectos" className={navClass}><img src={proyectos} alt="proyectos" /> Proyectos</NavLink>
            </div>
        </div>
    )
}
