	import { IHourPrice } from "@/data/prices";
	import { API_URL } from "./config";
	
	// La API de clase ya devuelve los datos con la forma de IHourPrice
	export async function getPrices(): Promise<IHourPrice[]> {
	  const response = await fetch(`${API_URL}/prices/today`);
	
	  if (!response.ok) {
	    throw new Error("No se han podido cargar los precios");
	  }
	
	  const prices: IHourPrice[] = await response.json();
	  return prices;
	}