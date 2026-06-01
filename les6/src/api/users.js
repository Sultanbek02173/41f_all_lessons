import axios from 'axios';

export const getUsers = async () => {
    try{
        return (await axios.get('http://localhost:5000/users')).data
    }catch(error){
        console.log(error);
        
    }
}