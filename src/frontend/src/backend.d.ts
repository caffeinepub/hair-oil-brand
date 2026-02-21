import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Contact {
    id: bigint;
    name: string;
    email: string;
    message: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    price: bigint;
}
export interface Testimonial {
    id: bigint;
    customerName: string;
    review: string;
}
export interface backendInterface {
    addContact(name: string, email: string, message: string): Promise<void>;
    addProduct(name: string, description: string, price: bigint, imageUrl: string): Promise<void>;
    addTestimonial(customerName: string, review: string): Promise<void>;
    getContacts(): Promise<Array<Contact>>;
    getProducts(): Promise<Array<Product>>;
    getTestimonials(): Promise<Array<Testimonial>>;
}
