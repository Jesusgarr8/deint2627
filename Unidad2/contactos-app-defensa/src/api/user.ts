import { ITodos } from "@/types/todos";
import { IUser } from "@/types/user";

const url = "https://jsonplaceholder.typicode.com/users"
const url2 = "https://jsonplaceholder.typicode.com/todos"

export async function getUsers(): Promise<IUser[]> {        
    const response = await fetch(url);

    if(!response.ok){
        throw new Error("Error al obtener los usuarios")
    }
    const users: IUser[] = await response.json();
    return users;
}

export async function getTodos(): Promise<ITodos[]> {        
    const response = await fetch(url2);

    if(!response.ok){
        throw new Error("Error al obtener las tareas")
    }
    const todos: ITodos[] = await response.json();
    return todos;
}