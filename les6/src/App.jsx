import axios from "axios";
import Form from "./components/Form";
import Users from "./components/Users";
import { useState } from "react";

export default function App() {
    const [users, setUsers] = useState([]);

    const getUsers = () => {
        axios.get('http://localhost:5000/users')
        .then(({data}) => setUsers(data))
        .catch((error) => console.log(error))
    }
  return (
    <div style={{maxWidth: '1000px', margin: '0 auto'}}>
        <Form getUsers={getUsers} />
        <Users setUsers={setUsers} users={users} getUsers={getUsers} />
    </div>
  )
}
