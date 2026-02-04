export default async function UserDatas({
    params,
} : {
    params : Promise<{ dataId : number}>
}) {
    const id =
    (await params).dataId

    const res = await fetch(`https://jsonplaceholder.typicode.com/users?id=${id}`)

    const datas: any = await res.json();

    return(
        <div>
            <h1>User Datas</h1>

            {datas.map((user: any) => (
                <>
                    <p>Name: {user.name}</p>
                    <p>Email:{user.email}</p>
                    <p>Phone:{user.phone}</p>
                </>
            ))}
        </div>
    )
}