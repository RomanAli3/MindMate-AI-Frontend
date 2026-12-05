import { Routes,Route, Outlet} from 'react-router-dom'
import  HomePage  from './pages/homePage';
import LoginPage  from './pages/loginPage'
import AboutPage from './pages/aboutPage'
import OutletPage from './pages/OutletPage';
import SignupPage from './pages/signupPage';
import ProfilePage from './pages/profilePage';
import ChatPage from './pages/chatPage';
function Router(){
    return(

        <Routes>
            <Route path='/' element={<OutletPage/>}>
            <Route index element={<HomePage/>}/>
            <Route path='/about' element={<AboutPage/>}/>
            <Route path='/chat/:conversetionId' element={<ChatPage/>}/>

            </Route>
            <Route path='/login' element={<LoginPage/>}/>
            <Route path='/signup' element={<SignupPage/>}/>
            <Route path='/profile' element={<ProfilePage/>}/>



        </Routes>
   
    )
}

export default Router