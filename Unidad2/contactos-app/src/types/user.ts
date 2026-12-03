export interface ICompany {
  name: string;
}

export interface IAddress{
    city: string
}

export interface IUser{
    id: string,
    name: string,
    username: string,
    email: string,
    phone: string,
    addres: IAddress,
    comopany: ICompany 
}

