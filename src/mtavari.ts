export interface userRegister {

  firstName: string;
  lastName: string;
  age: number;
  email: string;
  password: string;
  address: string;
  phone: string;
  zipcode: string;
  avatar: string;
  gender: 'MALE' | 'FEMALE';
}

export interface userLogin {
  email: string;
  password: string;
}
export interface userToken{
  access_token: string;
  refresh_token: string;
}