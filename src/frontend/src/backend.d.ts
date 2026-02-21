import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Order {
    customerName: string;
    isBOGO: boolean;
    productSize: ProductSize;
    orderId: bigint;
    customerAddress: string;
    timestamp: Time;
    quantity: bigint;
    contactNumber: string;
    totalPrice: bigint;
}
export enum ProductSize {
    large = "large",
    small = "small",
    medium = "medium"
}
export interface backendInterface {
    addOrder(customerName: string, customerAddress: string, contactNumber: string, productSize: ProductSize, quantity: bigint): Promise<bigint>;
    getAllOrders(): Promise<Array<Order>>;
    getBOGOStatus(): Promise<{
        bogoLimit: bigint;
        remaining: bigint;
    }>;
    getOrder(orderId: bigint): Promise<Order | null>;
    getProductPrices(): Promise<{
        large: bigint;
        small: bigint;
        medium: bigint;
    }>;
}
