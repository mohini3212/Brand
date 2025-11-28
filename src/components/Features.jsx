import { FiZap } from "react-icons/fi";
import { FiShield } from "react-icons/fi";
import { MdOutlineRocketLaunch } from "react-icons/md";
import { LuGauge } from "react-icons/lu";
import { IoLockClosedOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";

export const Features = () => {

    const features = [
        {
            icon: <FiZap />,
            title: "Lightning Fast",
            description: "Optimized performance that loads in milliseconds, delivering the best user experience.",
        },
        {
            icon: <FiShield />,
            title: "Secure by Default",
            description: "Enterprise-grade security with encryption, compliance, and multi-layer protection.",
        },
        {
            icon: <MdOutlineRocketLaunch />,
            title: "Scalable",
            description: "From startup to enterprise, scale effortlessly without any performance degradation.",
        },
        {
            icon: <LuGauge />,
            title: "Real-time Analytics",
            description: "Monitor everything in real-time with comprehensive analytics and detailed insights.",
        },
        {
            icon: <IoLockClosedOutline />,
            title: "Privacy First",
            description: "Your data stays private. Full compliance with GDPR, CCPA, and other regulations.",
        },
        {
            icon: <FiUsers />,
            title: "Collaboration",
            description: "Work together seamlessly with built-in collaboration tools and team management.",
        },
    ]
    return (


        <section className="margin-top" id="features">
            <div className="heading">
                <h2>Powerful Features</h2>
                <p>Everything you need to succeed, built into one seamless platform.</p>
            </div>
            <div className="container">
                <div className="row mb-4">
                    {features.map((curElem, index) => {
                        const { icon, title, description } = curElem;

                        return (
                            <div className="col-md-4  margin-top" key={index}>
                                <div className="card content ">
                                    <div className="icon">{icon}</div>
                                    <div className="card-body">
                                        <h3 >{title}</h3>
                                        <p >{description}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}