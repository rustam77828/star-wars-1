import NavItem from "./NavItem.jsx";
import {navItems} from "../utils/constants.js";

const Navigation = () => {
    return (
        <nav className="fixed-top">
            <ul className="nav mt-2 ms-5">
                {navItems.map((item) => <NavItem key={item} itemTitle={item}/>)}
            </ul>
        </nav>
    )
}

export default Navigation;