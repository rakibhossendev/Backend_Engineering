export const getUser = async (request,response) => {
    const users = [
        {
            id: 1,
            name: "MEGHLA"
        },
        {
            id: 2,
            name: "RAKIB"
        },
        {
            id: 3,
            name: "Spra"
        }
    ]
    response.status(200).send({
        success: false,
        count: users.length,
        data: users
    })
}