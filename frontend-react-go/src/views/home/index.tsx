// import FC from react
import { FC } from 'react';

// import Link from react-router
import { Link } from 'react-router';

const Home: FC = () => {
    return (
        <div className="p-5 mb-4 bg-light rounded-5 shadow-sm">
            <div className="container-fluid py-5">
                <h1 className="display-5 fw-bold">FULLSTACK DEVELOPER</h1>
                <h5 className="col-md-12 fs-4">Belajar FullStack Developer dengan Golang dan React TypeScript di SantriKoding.com</h5>
                <p className="col-md-12 fs-5">Belajar membuat aplikasi web dengan Golang sebagai backend dan React TypeScript sebagai frontend. Materi yang diajarkan mulai dari dasar hingga deployment ke server.</p>
                <hr />
                <Link to="/register" className="btn btn-primary btn-lg me-3">REGISTER</Link>
                <Link to="/login" className="btn btn-secondary btn-lg">LOGIN</Link>
            </div>
        </div>
    )
}

export default Home;
