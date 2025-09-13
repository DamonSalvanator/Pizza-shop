import { useState } from 'react'

import './App.css'
import Topbar from './components/Topbar'
import About from './components/About'
import Contact from './components/Contact'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
import TermsandCondition from './components/Terms&Condition'
import Navbar from './components/Navbar'
import Homescreen from './screens/Homescreen'
import CartScreen from './components/CartScreen'
import Register from './screens/Register'
import Login from './screens/Login'
import AdminPanel from './screens/AdminPanel'
import UserList from './components/Admin/UserList'
import PizzasList from './components/Admin/PizzasList'
import AddNewPizza from './components/Admin/AddNewPizza'
import OrderList from './components/Admin/OrderList'
import EditPizza from './components/Admin/EditPizza'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Topbar></Topbar>
    <Navbar></Navbar>
    <Routes>
      <Route path='/about' element={<About/>} />
      <Route path='/admin' element={<AdminPanel/>} />
      <Route path='/userlist' element={<UserList/>} />
      <Route path='/allpizzas' element={<PizzasList/>} />
      <Route path='/addpizza' element={<AddNewPizza/>} />
      <Route path='/orders' element={<OrderList/>} />
      <Route path='/editpizza/:pizzaId' element={<EditPizza/>} />


      

      <Route path='/contact' element={<Contact/>} />
      <Route path='/Policy' element={<TermsandCondition/>} />
      <Route path='/' element={<Homescreen/>} />
      <Route path='/cart' element={<CartScreen/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />



    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
