import Link from "next/link"

async function getDatas() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    return res.json()
}

export default async function Data() {
    const datas: any = await getDatas()

    return (
        <div>
            <h1>User Details</h1>

            <ul>
                {datas.map((user:any) => (
                    <li key={user.id}>
                        <Link href={`/datas/${user.id}`}>{user.name}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}