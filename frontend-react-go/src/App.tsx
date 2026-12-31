// import FC from react
import { FC } from 'react';

//import router
import AppRoutes from './routes';

//import Link from react router
import { Link } from "react-router";

const App: FC = () => {

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold">HOME</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a href="https://github.com/KeymalW" target="_blank" className="nav-link active fw-bold" aria-current="page">KeymalW</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid p-0">
        <AppRoutes />
      </div>
    </div>
  )
}

export default App;