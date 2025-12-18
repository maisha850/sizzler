export const feedback=[
    {
        id: 1,
        message: 'food was delicious'

    },
    {
        id:2,
        message: "beef pie was so juicy"
    }
]

export async function GET(request){
return Response.json({
    status: 200,
    message: "api created"
})
}