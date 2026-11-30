import SideBar from "../components/sideBar";
import HomePage from "./homePage";
 import {Outlet} from "react-router-dom"
function OutletPage(){
    return(
        <div className="flex">
        <SideBar/>
       <Outlet/> 
        </div>

    )
}
export default OutletPage;