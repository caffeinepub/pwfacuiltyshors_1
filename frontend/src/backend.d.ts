import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Batch {
    id: bigint;
    title: string;
    duration: bigint;
    thumbnail: string;
    instructor: string;
    description: string;
    isPurchased: boolean;
    price: bigint;
}
export interface Purchase {
    id: bigint;
    itemId: bigint;
    userId: Principal;
    purchasedAt: Time;
    itemType: string;
    amount: bigint;
}
export type Time = bigint;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    price: bigint;
}
export interface Note {
    id: bigint;
    title: string;
    subject: string;
    previewUrl: string;
    isPurchased: boolean;
    price: bigint;
}
export interface backendInterface {
    addBatch(title: string, description: string, price: bigint, duration: bigint, instructor: string, thumbnail: string): Promise<void>;
    addNote(title: string, subject: string, price: bigint, previewUrl: string): Promise<void>;
    addProduct(name: string, description: string, price: bigint, imageUrl: string, category: string): Promise<void>;
    getAllBatches(): Promise<Array<Batch>>;
    getAllNotes(): Promise<Array<Note>>;
    getAllProducts(): Promise<Array<Product>>;
    getBatch(id: bigint): Promise<Batch>;
    getNote(id: bigint): Promise<Note>;
    getProduct(id: bigint): Promise<Product>;
    /**
     * / Retrieve Purchased Items by User Id
     */
    getPurchasedItemsByUser(userId: Principal): Promise<{
        notes: Array<Note>;
        batches: Array<Batch>;
        products: Array<Product>;
    }>;
    getPurchasesByUser(userId: Principal): Promise<Array<Purchase>>;
    purchaseItem(userId: Principal, itemId: bigint, itemType: string, amount: bigint): Promise<void>;
}
