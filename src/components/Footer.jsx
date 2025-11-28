import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";

export const Footer = () => {
    const product = [
        {
            "links": "Features"
        },
        {
            "links": "Pricing "
        },
        {
            "links": "Security"
        }


    ]

    const Company = [
        {
            "links": "About"
        },
        {
            "links": "Blog"
        },
        {
            "links": "Careersr"
        }



    ]



    return (
        <>
            {/* =================FOOTER SECTION  ================= */}
            <footer className="margin-top">
                <div className="container">

                    <div className="grid grid-four-cols">
                        <div className="footer-content">
                            {/* eduvest logo*/}
                            <div className="">
                                <h2 className="navbar-brand">Brand</h2>
                                <p>Building amazing products with cutting-edge technology.</p>
                                <div className="m-4 ms-0 me-0">
                                    <div className="footer-icon">
                                        <FaPhoneAlt />
                                        <h6>+91 9876543210</h6>
                                    </div>
                                    <div className="footer-icon">
                                        <FaEnvelope />
                                        <h6>hello@eduvest.com</h6>
                                    </div>
                                    <div className="footer-icon">
                                        <FaLocationDot />
                                        <h6>Mumbai, Maharashtra, India</h6>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-info">
                            <h5>Product</h5>
                            <ul

                            >
                                {product.map((curElem, index) => (
                                    <li key={index} >
                                        {curElem.links}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/*  */}

                        {/* Resources */}
                        <div className="footer-info">
                            <h5>Company</h5>
                            <ul

                            >
                                {Company.map((curElem, index) => {
                                    const { links } = curElem;
                                    return <li key={index} >
                                        {links}
                                    </li>
                                })}
                            </ul>

                        </div>


                        {/*Stay Updated */}
                        <div className="footer-info">
                            <h5>Legal</h5>
                            <ul>
                                <li>Privacy</li>
                                <li>Terms</li>
                                <li>Contact</li>
                            </ul>

                        </div>
                    </div>
                </div>
                {/*copy right  */}
                <div className="custom-border margin-top">
                    <div className="container">
                        <div className="footer-bottom grid-two-colscontainer">
                            <p>© 2025 Brand. All rights reserved.</p>
                            <ul>
                                <li><a href="">Privacy Policy</a></li>
                                <li><a href="">Term Service</a></li>
                                <li><a href="">Cookie Policy</a></li>
                                <li><a href="">Disclaimer</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer >
        </>
    )
}