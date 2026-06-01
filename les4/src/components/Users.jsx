import { useEffect, useState } from "react"

export default function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => response.json())
        .then((data) => setUsers(data))
        .catch((error) => console.log(error));
    }, []);

    useEffect(() => {
        return () => {}
    }, []);
  return (
    <div>
        <h2>Users</h2>
        {
            users?.map((user) => (
                <div>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))
        }
    </div>
  )
}
