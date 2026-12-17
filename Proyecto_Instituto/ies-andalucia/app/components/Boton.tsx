import React from 'react'
import { text } from 'stream/consumers'

 
interface IProps{
    color: string,
    texto: string
}
export default function Boton({color, texto}:IProps) {
  return (
    <div className="bg-etiqueta " >
        <p>{texto}</p>
    </div>
  )
}
