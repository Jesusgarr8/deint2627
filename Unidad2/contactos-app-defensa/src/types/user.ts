export interface ICompany {
  name: string,
  catchPhrase: string

}

export interface IAddress{
    city: string,
    street: string,
    suite: string
}

export interface IUser{
    id: string,
    name: string,
    username: string,
    email: string,
    phone: string,
    address: IAddress,
    company: ICompany,
    website: string ,
    numTareas: number,
}

