import { useEffect, useState, useRef } from 'react'
import './Style.css'
import Trash from '../../assets/lixeira.png'
import Api from '../../Services/api'

//React  Hooks - uSE REF
function Home() {

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const [users, setUsers] = useState([])

  async function getUsers(){
      const usersFromApi = await Api.get('/usuarios')

      setUsers(usersFromApi.data)
  }

  async function createUsers(){
      await Api.post('/usuarios', {
        name: inputName.current.value,
        age: inputAge.current.value,
        email: inputEmail.current.value
      })
  }

  useEffect(() =>{
    getUsers()
  }, [])

  async function deleteUsers(id) {
    await Api.delete(`/usuarios/${id}`)
    getUsers()
  }

  return (
    <>
      <div className='container'>
        <form>
          <h1>Cadastro De Usuários</h1>
          <input name='nome' type="text" placeholder="Nome" ref={inputName}/>
          <input name='idade' type="number" placeholder="Idade" ref={inputAge}/>
          <input name='email' type="email" placeholder="Email" ref={inputEmail}/>

           <button type="submit" onClick={createUsers}>Cadastrar</button>
        </form>

        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div>
              <p>Nome: <span>{user.name}</span></p>
              <p>Idade: <span>{user.age}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <div>
              <button onClick = {() => deleteUsers(user.id)}>
                <img src={Trash}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Home
