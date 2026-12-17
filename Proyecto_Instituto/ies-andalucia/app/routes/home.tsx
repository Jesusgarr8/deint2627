import type { Route } from "./+types/home";
import Banner from '../assets/banner.svg'
import Boton from "~/components/Boton";
export default function Home() {
  return(
    <div className="bg-fondo-banner flex justify-between">
      <div className="m-5 ">
      <h1 className="text-4xl  font-bold  text-primario">Bienvenidos al IES Joaquin Sabina</h1>
      <p className="text-primario">Un centro educativo comprometido con el aprendizaje, la convivencia y el desarrollo personal de nuestro alumnado.</p>
      </div>
      <div className="items-end">
      <img src={Banner} alt="fachada instituto" className="" />
      </div>
    
      {/* <Boton  color="etiqueta"  texto="prueba"/> */}
  

    </div>
  )
}
