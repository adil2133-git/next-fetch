type User = {
    id: number,
    name: string,
    username: string,
    email: string,
    address:{
        street: string,
        suite: string,
        city: string,
        zipcode: number,
        geo: {
            lat: number,
            lng: number
        }
    }
}

export default async function page({
    params,
}: {
    params: {userId: Promise<number> };
}) {
    const userId = (await params).userId

    const res = await fetch(
        `https://jsonplaceholder.typicode.com/users?id=${userId}`
    );

    const data: User[] = await res.json()
    
    console.log(data)

    return (
        <div>
            <ul>
                {data.map((val) => (
                    <div>
                        <li>val.name</li>
                        <li>val.email</li>
                        <li>val.name</li>
                        {val.address.city}
                    </div>
                ))}
            </ul>
        </div>
    )
}