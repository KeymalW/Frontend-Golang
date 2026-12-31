//import FC from react
import { FC } from "react";

//import Link from react router dom
import { Link } from "react-router";

//import custom hook useLogout
import { useLogout } from "../hooks/auth/useLogout";

const SidebarMenu: FC = () => {

    //initialize useLogout
    const logout = useLogout();

    return (
        <div className="card border-0 rounded-0 shadow-sm bg-white h-100" style={{ minHeight: 'calc(100vh - 56px)' }}>
            <div className="card-header bg-white fw-bold rounded-0 px-3">
                MAIN MENU
            </div>
            <div className="card-body p-0">
                <div className="list-group list-group-flush rounded-0">
                    <Link to="/admin/dashboard" className="list-group-item list-group-item-action">Dashboard</Link>

                    <Link to="/admin/users" className="list-group-item list-group-item-action">Users</Link>
                    <a onClick={logout} className="list-group-item list-group-item-action" style={{ cursor: 'pointer' }}>Logout</a>
                </div>
            </div>
        </div>
    )
}

export default SidebarMenu;
