export const Navbar = () => {
    return (
        <nav
            className="navbar navbar-expand-lg pt-4 navbar-dark"

        >
            <div className="container">
                <a className="navbar-brand " href="#">
                    Brands
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto py-2  ">
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#features">
                                Features
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#testimonals">
                                Testimonals
                            </a>
                        </li>




                        <li className="nav-item">
                            <a className="nav-link" href="#blog">
                                Blog
                            </a>
                        </li>


                    </ul>
                    <button
                        type="button"
                        className="btn "
                    >
                        Get Started
                    </button>
                </div>
            </div>
        </nav>



    )
}