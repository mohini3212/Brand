import { FaStar } from "react-icons/fa";

export const Testimonals = () => {

    const testimonials = [
        {
            name: "Sarah Anderson",
            role: "CEO at TechFlow",
            content: "This platform transformed how we work. The integration is seamless and the support team is incredible.",
            stars: <FaStar />,
            img: "img/student3.jpg",
        },
        {
            name: "Marcus Chen",
            role: "Product Lead at InnovateLabs",
            content: "We saw a 40% improvement in productivity within the first week. Highly recommended for any team.",
            stars: <FaStar />,
            img: "img/student4.jpg",
        },
        {
            name: "Emily Rodriguez",
            role: "Founder of StartupHub",
            content: "Best investment we made. The ROI has been phenomenal and the team is extremely responsive.",
            stars: <FaStar />,
            img: "img/student5.jpg",
        },
    ]
    return (
        <section className="margin-top" id="testimonals">
            <div className="bg-color">
                <div className="container">
                    <div className="heading">
                        <h2 className="text-white">Loved by users worldwide</h2>
                        <p>  See what our customers are saying about their experience.</p>
                    </div>
                    <div className="row mb-4">
                        {testimonials.map((curElem, index) => {
                            const { name, role, content, stars, img } = curElem;

                            return (
                                <div className="col-md-6 col-lg-4   margin-top" key={index}>
                                    <div className="card testimonal ">
                                        <div className="star">{stars} {stars} {stars} {stars}</div>
                                        <div className="card-body">
                                            <p >{content}</p>

                                        </div>
                                        <div className="content-info">
                                            <img src={img} alt="" />
                                            <div>
                                                <h6>{name}</h6>
                                                <p>{role}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>

    )
}