import { useState } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Users from './Users'
import CreateUser from './CreateUser'
import UpdateUser from './UpdateUser'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Users/>}></Route>//this route will be the  user component
        <Route path='/create' element={<CreateUser/>}></Route>//this route will be the create user component
        <Route path='/update/:id' element={<UpdateUser/>}></Route>//this route will be the update user component
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
