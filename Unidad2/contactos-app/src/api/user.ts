import { IUser } from "@/types/user";

const url = "https://jsonplaceholder.typicode.com/users"

export async function getUsers(): Promise<IUser[]> {        
    const response = await fetch(url);

    if(!response.ok){
        throw new Error("Error al obtener los usuarios")
    }
    const users: IUser[] = await response.json();
    return users;
}