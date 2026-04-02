"use server";

import { firestore } from "@/lib/firebase/admin";
import { getCookie } from "./cookies";

export interface WishListProduct {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

interface WishListResponse {
    ok: boolean;
    products: WishListProduct[];
}

async function getUserIdFromCookie(): Promise<string | null> {
    const { ok, cookieValue } = await getCookie("userId");
    if (!ok || !cookieValue) return null;
    return cookieValue;
}

function wishListDoc(userId: string) {
    return firestore.collection("wishlists").doc(userId);
}

export async function getWishlistByUser(): Promise<WishListResponse> {
    try {
        const userId = await getUserIdFromCookie();
        if (!userId) return { ok: false, products: [] };

        const snapshot = await wishListDoc(userId).get();
        if (!snapshot.exists) return { ok: true, products: [] };

        const data = snapshot.data();
        const products = Array.isArray(data?.products) ? (data?.products as WishListProduct[]) : [];
        return { ok: true, products };
    } catch (error) {
        console.log(error);
        return { ok: false, products: [] };
    }
}

export async function addWishlistProduct(product: WishListProduct): Promise<WishListResponse> {
    try {
        const userId = await getUserIdFromCookie();
        if (!userId) return { ok: false, products: [] };

        const ref = wishListDoc(userId);
        const snapshot = await ref.get();
        const currentProducts = snapshot.exists && Array.isArray(snapshot.data()?.products)
            ? (snapshot.data()?.products as WishListProduct[])
            : [];

        const alreadyAdded = currentProducts.some((item) => item.id === product.id);
        const products = alreadyAdded ? currentProducts : [...currentProducts, product];

        await ref.set(
            {
                products,
                updatedAt: new Date(),
            },
            { merge: true },
        );

        return { ok: true, products };
    } catch (error) {
        console.log(error);
        return { ok: false, products: [] };
    }
}

export async function removeWishlistProduct(productId: string): Promise<WishListResponse> {
    try {
        const userId = await getUserIdFromCookie();
        if (!userId) return { ok: false, products: [] };

        const ref = wishListDoc(userId);
        const snapshot = await ref.get();
        const currentProducts = snapshot.exists && Array.isArray(snapshot.data()?.products)
            ? (snapshot.data()?.products as WishListProduct[])
            : [];

        const products = currentProducts.filter((product) => product.id !== productId);

        await ref.set(
            {
                products,
                updatedAt: new Date(),
            },
            { merge: true },
        );

        return { ok: true, products };
    } catch (error) {
        console.log(error);
        return { ok: false, products: [] };
    }
}

export async function clearWishlist(): Promise<WishListResponse> {
    try {
        const userId = await getUserIdFromCookie();
        if (!userId) return { ok: false, products: [] };

        await wishListDoc(userId).set(
            {
                products: [],
                updatedAt: new Date(),
            },
            { merge: true },
        );

        return { ok: true, products: [] };
    } catch (error) {
        console.log(error);
        return { ok: false, products: [] };
    }
}
