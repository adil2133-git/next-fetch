import Link from "next/link"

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

export default async function User() {

    const res = await fetch('https://jsonplaceholder.typicode.com/users')

    const data : User[] = await res.json()
    
    return (
        <div>
            <ul>
                {data.map((val) => (
                    <li key={val.id}><Link href={`user/${val.id}`}>{val.name}</Link></li>
                ))}
            </ul>
        </div>
    )
}