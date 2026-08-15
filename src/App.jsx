import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import About from './pages/About'
import Users from './pages/Users'
import Oldbook from './pages/Oldbook'
import Newbook from './pages/Newbook'
import ShowUsers from './pages/ShowUsers'
import ViewAllEmp from './pages/ViewAllEmp'
import Fetchempid from './pages/Fetchempid'
import SearchPage from './pages/UseTransition'
import UseTransition from './pages/UseTransition'
import { Suspense } from 'react'
import { Provider } from 'react-redux'
import store from './pages/Store'
import Counter from './pages/Counter'
function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//      <h1>im the app</h1>
//      <Link to={'/'}>Home</Link>
//      <Link to={'/dashboard'}>Dashboard</Link>
//      <Link to={'/about'}>AboutUs</Link>
//       <Link to={'/users/1'}>User1</Link>
//       <Link to={'/users/2'}>User2</Link>
//       <Link to={'/showusers'}>Show User</Link>
//       <Link to={'/book/oldbook'}>oldbook</Link>
//       <Link to={'/book/newbook'}>newbook</Link>
//       <Link to={'/fetchall'}View All></Link>
//       <Link to={'/empno'}>View The Employee</Link>
//      <Routes>

//       <Route path='/dashboard' element={<Dashboard/>}> </Route>

// <Route path='/' element={<Home/>}> </Route>
// <Route path='/about' element={<About/>}> </Route>
// <Route path='/users/:a' element={<Users/>}> </Route>
// <Route path='/empno/:number' element={<Fetchempid/>}></Route>
// <Route path='book'>
//       <Route path='oldbook' element={<Oldbook/>}> </Route>

//       <Route path='newbook' element={<Newbook/>}> </Route>
//  </Route>
//       <Route path='/fetchall' element={<ViewAllEmp/>}></Route>
//       <Route path='/showusers' element={<ShowUsers/>}></Route>
//      </Routes>
      /* <Suspense fallback={<h1>Loading......</h1>}>
      <UseTransition/>
      </Suspense> */
    return (
    <>
      <Provider store = {store}>
        <Counter/>
      </Provider>
    </>


  )
}

export default App
