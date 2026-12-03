const BASE_URL = "http://localhost:8000"
const port = 8000

export const getProduct = async () => {
    const response = await fetch(BASE_URL + "/products")
    const data = await response.json()
    return data;
}

export const getCategories = async () => {
    const response = await fetch(BASE_URL + "/categories")
    const data = await response.json()
    return data;
}

export const getProductsByCategory = async (categId) => {
    const response = await fetch(BASE_URL + "/products/" + categId)
    const data = await response.json()
    return data;
}

export const getCart = async () => {
    const response = await fetch(BASE_URL + "/cart")
    const data = await response.json()
    return data;
}

export const addToCart = async (productId, quantity) => {
    const response = await fetch(BASE_URL + "/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({productId, quantity})
    })
    const data = await response.json()
    return data;
}

export const updateQuantity = async (productId, change) => {
    const response = await fetch(BASE_URL + "/cart/" + productId, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({change})
    })
    const data = await response.json()
    return data;
}

export const deleteProduct = async (productId) => {
    const response = await fetch(BASE_URL + "/cart/" + productId,  {
        method: "DELETE",
    })
    const data = await response.json()
    return data;
}

export const deleteCart = async () => {
    const response = await fetch(BASE_URL + "/cart", {
        method: "DELETE"
    })
    const data = await response.json()
    return data;
}

export const getCartTotal = async () => {
    const response = await fetch(BASE_URL + "/cart/total")
    const data = await response.json()
    return data;
}

export const searchProducts = async (searchText) => {
    const response = await fetch(BASE_URL + "/products/search?search=" + encodeURIComponent(searchText))
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.msg)
    }

    return data
}