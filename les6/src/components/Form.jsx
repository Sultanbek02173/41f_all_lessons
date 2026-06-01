import axios from 'axios';
import {useForm} from 'react-hook-form';

export default function Form({getUsers}) {
    const {register, handleSubmit, reset} = useForm();

    const createUser = (data) => {
        console.log('hello', data);
        axios.post('http://localhost:5000/users', data)
        .then(() => {
            getUsers(); 
            reset();
        })
        .catch((error) => console.log(error))
    }

  return (
    <form style={{display: 'flex', flexDirection: 'column', gap: '20px'}} onSubmit={handleSubmit(createUser)}>
        <input style={{width: '100%', padding: '10px', borderRadius: '10px'}} type="text" placeholder="Имя пользователя" {...register('name')} />
        <input style={{width: '100%', padding: '10px', borderRadius: '10px'}}  type="number" placeholder="Возраст" {...register('age')} />
        <input style={{width: '100%', padding: '10px', borderRadius: '10px'}}  type="password" placeholder="Пароля" {...register('password')} />
        <button style={{width: '100%', padding: '10px', borderRadius: '10px'}}  type="submit">Создать</button>
    </form>
  )
}
