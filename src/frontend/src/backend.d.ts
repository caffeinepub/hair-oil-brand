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
    discountAmount: bigint;
    productSize: ProductSize;
    totalCostIncludingShipping: bigint;
    orderId: bigint;
    isPromotion: boolean;
    customerAddress: string;
    shippingCost: bigint;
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
    getOrder(orderId: bigint): Promise<Order | null>;
    getProductPrices(): Promise<{
        shipping: bigint;
        large: bigint;
        small: bigint;
        medium: bigint;
    }>;
    getPromotionStatus(): Promise<{
        promotionLimit: bigint;
        remaining: bigint;
    }>;
}
