interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
    readonly sku: number;
}

let products: Product[] =
    [{ id: 1, name: 'Pliers', price: 12.01, sku: 0 }, { id: 2, name: 'Bolt Cutters', price: 48.41, sku: 1 }];

interface User {
    id: number;
    email: string;
    username: string;
    password: string;
    isAdmin: boolean;
}

const userBase: User[] = [
    { id: 1, email: 'test@test1@test1.com', username: 'glazgo', password: '123123', isAdmin: false },
    { id: 1, email: 'test2@test2.com', username: 'admin', password: 'root', isAdmin: true },];

type Role = 'admin' | 'customer';

console.log(userBase[1].username, userBase[1].email);