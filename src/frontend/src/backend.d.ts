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
export interface OrderedProduct {
    productSize: ProductSize;
    quantity: bigint;
}
export interface Order {
    customerName: string;
    discountAmount: bigint;
    totalCostIncludingShipping: bigint;
    orderId: bigint;
    isPromotion: boolean;
    customerAddress: string;
    shippingCost: bigint;
    timestamp: Time;
    contactNumber: string;
    orderedProducts: Array<OrderedProduct>;
    totalPrice: bigint;
}
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
export enum ProductSize {
    large = "large",
    small = "small",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addOrder(customerName: string, customerAddress: string, contactNumber: string, orderedProducts: Array<OrderedProduct>): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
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
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
