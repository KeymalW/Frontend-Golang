//import FC from react
import { FC } from "react";

//import SidebarMenu
import SidebarMenu from '../../../components/SidebarMenu';

//import custom hook useAuthUser
import { useAuthUser } from '../../../hooks/auth/useAuthUser';

const Dashboard: FC = () => {

    // get user from useAuthUser
    const user = useAuthUser();

    return (
        <div className="container fluid p-0">
            <div className="row g-0">
                <div className="col-md-3 col-lg-2 px-0">
                    <SidebarMenu />
                </div>
                <div className="col-md-9 col-lg-10 p-4">
                    <div className="card border-0 rounded-4 shadow-sm">
                        <div className="card-header">
                            DASHBOARD
                        </div>
                        <div className="card-body">
                        {user ? (
                            <p>Selamat datang di Halaman Dashboard, <strong>{user.name}</strong>!</p>
                        ) : (
                            <p>Kamu belum login.</p>
                        )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard