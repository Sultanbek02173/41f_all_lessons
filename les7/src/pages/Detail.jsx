import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";

export default function Detail() {
    const { id } = useParams();
    const [user, setUser] = useState();
    const navigate = useNavigate();
    
   useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((response) => response.json())
    .then((data) => setUser(data))
    .catch((e) => console.log(e));
   }, [id]); 
   
  return (
    <div>
        <h2>Детальный данные пользователя: {user?.name}</h2>
        <p>{user?.email}</p>
        <p>{user?.phone}</p>
        <p>{user?.website}</p>
        <button onClick={() => navigate(-1)}>Назад</button>
        <NavLink to='/'>Главная</NavLink>
    </div>
  )
}
