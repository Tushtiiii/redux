import {Logo} from "../../assets/index"
import { Link } from "react-router-dom";

function Header(){
    return(
        <header className="w-full h-16 flex  px-10 py-2 gap-14">
            <img src={Logo} alt="Shoes Logo" className="rounded-lg" />
            <nav className="flex h-full items-center gap-8 text-xl ">
                <Link to="/" >Home</Link>
                <p >Categories</p>
                <p >About Us</p>
            </nav>
        </header>
    )
}

export default Header;