import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({name: '', age: '', status: false});
  const [updateUser, setUpdateUser] = useState({});
  const [edit, setEdit] = useState(null);

  const getUsers = () => {
    axios.get('http://localhost:5000/users')
      .then(({data}) => {
        setUsers(data);
      })
      .catch(err => {
        console.log(err);
      })
  }

  const addUser = () => {
    axios.post('http://localhost:5000/users', newUser)
      .then(() => {
        setNewUser({name: '', age: '', status: false});
        getUsers();
      })
      .catch(err => {
        console.log(err);
      })
  }

  const deleteUser = (id) => {
    axios.delete(`http://localhost:5000/users/${id}`)
      .then(() => {
        getUsers();
      })
      .catch(err => {
        console.log(err);
      })
  }

  const updateUserApi = (id) => {
    axios.patch(`http://localhost:5000/users/${id}`, updateUser)
      .then(() => {
        setEdit(null);
        setUpdateUser({});
        getUsers();
      })
      .catch(err => {
        console.log(err);
      })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser();
  }

  useEffect(() => {
    getUsers()
  }, []);
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          value={newUser.name}
          type="text" placeholder='Имя'
          onChange={(e) => setNewUser({...newUser, name: e.target.value})} 
          />
        <input 
          value={newUser.age}
          type="text"  placeholder='Возраст'
          onChange={(e) => setNewUser({...newUser, age: e.target.value})} 
        />
        <select name="status" id="" 
          value={newUser.status}
          onChange={(e) => setNewUser({...newUser, status: e.target.value})}
        >
          <option value="true">Замужем</option>
          <option value="false">Не замужем</option>
        </select>
        <button type="submit">Отправить</button>
      </form>

      <h2>Пользователи</h2>
      {
        users?.map((user) => (
          <div key={user.id} 
          style={user.status ? {backgroundColor: 'red'} : {backgroundColor: 'green'}}>
            {
              user.id === edit ? (
                <>
                  <input 
                    type="text" 
                    value={updateUser.name} 
                    onChange={(e) => setUpdateUser({...updateUser, name: e.target.value})}
                  />
                  <input 
                    type="text" 
                    value={updateUser.age} 
                    onChange={(e) => setUpdateUser({...updateUser, age: e.target.value})}
                  />
                  <button onClick={() => {
                    setEdit(null);
                    setUpdateUser({});
                  }}>Отмена</button>
                  <button onClick={() => updateUserApi(user.id)}>Сохранить</button>
                </>
              ) : (
                <>
                  <p>{user.name}</p>
                  <p>{user.age}</p>
                  <button onClick={() => deleteUser(user.id)}>Delete</button>
                  <button onClick={() => {
                    setEdit(user.id);
                    setUpdateUser(user);
                  }}>Edit</button>
                </>
              )
            }
          </div>
        ))
      }
    </div>
  )
}

export default App
