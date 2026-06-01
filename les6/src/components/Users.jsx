import { useEffect} from "react"

export default function Users({users, getUsers}) {

    useEffect(() => {
        getUsers()
    }, [])
  return (
    <section>
        <h1>Пользователи: </h1>
        {
            users?.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <h2>{user.age}</h2>
                </div>
            ))
        }
    </section>
  )
}
