"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import productTestImage from "@/public/productTest.webp";
import Navbar from "@/components/custom/navbar";
import {
    addWishlistProduct,
    clearWishlist,
    getWishlistByUser,
    removeWishlistProduct,
    WishListProduct,
} from "@/lib/domain/server-functions/wishlist";

export default function ProductPage() {
    const [wishListProducts, setWishListProducts] = useState<WishListProduct[]>([]);
    const products: WishListProduct[] = [
        {
            id: "prod-1",
            name: "Wireless Headphones",
            description: "Noise-canceling over-ear headphones",
            price: 89.99,
            image: "/clouds.jpg",
        },
        {
            id: "prod-2",
            name: "Smart Watch",
            description: "Fitness tracking and notifications",
            price: 129.99,
            image: "/watcher.jfif",
        },
        {
            id: "prod-3",
            name: "Portable Speaker",
            description: "Compact speaker with deep bass",
            price: 59.99,
            image: "/jbl.jfif",
        },
        {
            id: "prod-4",
            name: "Gaming Mouse",
            description: "Ergonomic mouse with RGB lighting",
            price: 39.99,
            image: "/speed.jfif",
        },
        {
            id: "prod-5",
            name: "Mechanical Keyboard",
            description: "Tactile keys with compact layout",
            price: 74.99,
            image: "/ten.jfif",
        },
        {
            id: "prod-6",
            name: "USB-C Hub",
            description: "Multi-port adapter for daily workflow",
            price: 49.99,
            image: "/8 in 1.jfif",
        },
    ];

    useEffect(() => {
        const loadWishlist = async () => {
            const { ok, products } = await getWishlistByUser();
            if (ok) setWishListProducts(products);
        };

        loadWishlist();
    }, []);

    async function handleAddProduct(product: WishListProduct) {
        setWishListProducts((prev) => {
            if (prev.some((item) => item.id === product.id)) return prev;
            return [...prev, product];
        });
        await addWishlistProduct(product);
    }

    async function handleRemoveProduct(productId: string) {
        setWishListProducts((prev) => prev.filter((product) => product.id !== productId));
        await removeWishlistProduct(productId);
    }

    async function handleClearWishlist() {
        setWishListProducts([]);
        await clearWishlist();
    }

    return (
        <>
            <Navbar />
            <div className="m-auto grid max-w-[1280px] grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-stretch">
                    {products.map((product) => (
                        <Card
                            key={product.id}
                            className="h-full min-h-0 border-emerald-500/30 bg-linear-to-br from-card via-card to-emerald-950/15 shadow-sm"
                        >
                            <CardHeader className="shrink-0 space-y-1">
                                <CardTitle className="line-clamp-2 text-xl">{product.name}</CardTitle>
                                <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
                                <Separator />
                                <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-lg bg-muted/30">
                                    <img
                                        src={product.image}
                                        alt=""
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <p className="shrink-0 text-sm font-medium text-emerald-300">${product.price.toFixed(2)}</p>
                                <Button
                                    className="mt-auto w-full bg-emerald-600 text-white hover:bg-emerald-500"
                                    onClick={() => handleAddProduct(product)}
                                    disabled={wishListProducts.some((item) => item.id === product.id)}
                                >
                                    Add to Wish List
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </section>
                <Card className="h-fit border-emerald-500/30 bg-linear-to-b from-card to-emerald-950/10 lg:sticky lg:top-6">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl">Wish List</CardTitle>
                        <div className="flex items-center justify-between">
                            <CardDescription>
                                Products
                            </CardDescription>
                            <Button disabled={wishListProducts.length === 0} variant={"destructive"} size={"sm"} onClick={handleClearWishlist}>
                                Clear Wish List
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <Separator />
                        {wishListProducts.length === 0 ?
                            <div className="m-auto my-[100px]">
                                <span className="font-lg">No products in wish list</span>
                            </div>
                            :
                            <div className="grid gap-6 max-h-[420px] overflow-y-auto pr-1">
                                {wishListProducts.map((product: WishListProduct) => (
                                    <div key={product.id} className="flex gap-3 rounded-lg border border-emerald-500/20 bg-emerald-950/10 p-2">
                                        <img src={product.image} alt="Product Image" width={90} height={90} className="rounded-lg" />
                                        <div className="font-sm my-auto px-1">
                                            <p>{product.name}</p>
                                            <p className="text-xs text-muted-foreground">{product.description}</p>
                                            <p>${product.price.toFixed(2)}</p>
                                            <Button variant={"destructive"} size={"sm"} onClick={() => handleRemoveProduct(product.id)}>
                                                Remove Product
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        }
                    </CardContent>
                </Card>
            </div>
        </>
    );
}