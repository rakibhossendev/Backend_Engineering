export function getProductData(request, response) {
    const products = [
        {
            id: 101,
            name: "Laptop",
            price: 200000
        },
        {
            id: 102,
            name: "Phone",
            price: 30000
        },
        {
            id: 103,
            name: "Toy Car",
            price: 200
        }
    ]

    response.status(200).send({
        success: true,
        data: products
    })
}