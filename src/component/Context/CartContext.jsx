import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext();

export default function CartProvider({ children }) {

    // Favorites
    const [favoritesItems, setFavoritesItem] = useState(() => {
        const savedFavoritesItem =
            localStorage.getItem('favoritesItems');
        if (!savedFavoritesItem) return [];
        try {
            return JSON.parse(savedFavoritesItem);
        } catch {
            return [];
        }
    });
    useEffect(() => (
        localStorage.setItem('favoritesItems', JSON.stringify(favoritesItems))
    ), [favoritesItems])
    const addToFavorite = (item) => (
        setFavoritesItem(prev => (
            [...prev, item]
        ))
    )
    const removeFromFavorites = (id) => (
        setFavoritesItem((prev) => prev.filter((i) => i.id !== id))
    )
    //cart

    const [cartItems, setCartItems] = useState(() => {

        const savedCartItem =
            localStorage.getItem("cartItems");

        if (!savedCartItem) return [];

        try {

            return JSON.parse(savedCartItem);

        } catch {

            return [];

        }

    });
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems))
    }, [cartItems])

    const addToCart = (item) => (
        setCartItems(prev => [...prev, { ...item, quantity: 1 }])
    )
    const increaseQuantity = (id) => (
        setCartItems((prevItems) => (
            prevItems.map(
                (item) => (
                    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                )
            )
        )
        )
    )
    const decreaseQuantity = (id) => (
        setCartItems((prevItems) => (
            prevItems.map(
                (item) => (
                    item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
                )
            )
        )
        )
    )
    const removeFromCart = (id) => (
        setCartItems(
            (prevItems) => (
                prevItems.filter(
                    (item) => (
                        item.id !== id
                    )
                )
            )
        )
    )
    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            increaseQuantity,
            removeFromCart,
            decreaseQuantity,
            favoritesItems,
            addToFavorite,
            removeFromFavorites
        }}>
            {children}
        </CartContext.Provider>
    )
}
