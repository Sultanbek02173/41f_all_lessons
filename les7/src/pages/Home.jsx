import { useEffect, useState, useMemo } from "react";
import { NavLink, useSearchParams } from "react-router-dom";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('search') || '';

  const [inputValue, setInputValue] = useState(searchQuery);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  const handleSearch = () => {
    if (inputValue.trim() === '') {
      setSearchParams({});
    } else {
      setSearchParams({ search: inputValue.trim() });
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  return (
    <div>
      <input 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        type="text" 
        placeholder="Введите имя..."
      />
      <button onClick={handleSearch}>Поиск</button>

      {
        filteredUsers.map((user) => (
          <NavLink to={`/detail/${user.id}`} key={user.id}>
            <h2>{user.name}</h2>
          </NavLink>
        ))
      }
    </div>
  );
}