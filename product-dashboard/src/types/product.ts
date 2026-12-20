export type Product={
    id:string;
    name:string;
    description:string|null;
    price:number;
    stock:number;
    categoryId:string;
    isActive:boolean;
    createdAt:string;
    updatedAt:string;
};