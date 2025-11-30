export const Blog = () => {

    const blogPosts = [
        {

            title: "The Future of Web Development",
            description:
                "Explore emerging technologies and frameworks that are shaping the future of web development. From AI-powered tools to edge computing, discover what's next.",
            image: "img/technology.jpg",
            category: "Technology",
            date: "Dec 15, 2025",
            readTime: "5 min read",
        },
        {

            title: "Mastering React Performance",
            description:
                "Learn advanced optimization techniques to build lightning-fast React applications. We cover code splitting, memoization, and lazy loading best practices.",
            image: "img/development.jpg",
            category: "Development",
            date: "Dec 12, 2025",
            readTime: "8 min read",
        },



        {

            title: "TypeScript Best Practices",
            description:
                "Master TypeScript with advanced patterns and best practices. Improve code quality and catch bugs before they reach production.",
            image: "img/web_development.jpg",
            category: "Development",
            date: "Dec 1, 2025",
            readTime: "10 min read",
        },
    ]

    return (

        <section className="margin-top" id="features">
            <div className="heading">
                <h2>Blog Post</h2>
                <p>Everything you need to succeed, built into one seamless platform.</p>
            </div>
            <div className="container">
                <div className="row mb-4">
                    {blogPosts.map((curElem, index) => {
                        const { title, description, image, category, date, readTime } = curElem;

                        return (
                            <div className="col-md-6 col-lg-4  margin-top" key={index} id="blog">
                                <div className="card blog-content ">
                                    <img src={image} alt={title} />
                                    <div className="card-body">
                                        <div className="info">
                                            <h6 >{title}</h6>
                                            <p>{date}</p>
                                        </div>
                                        <h3 >{category}</h3>
                                        <p >{description}</p>
                                        <div className="info mt-4">
                                            <p >{readTime}</p>
                                            <button className="btn1">Read More</button>
                                        </div>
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