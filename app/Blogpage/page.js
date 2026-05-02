import Link from "next/link";
import { CgProfile } from "react-icons/cg";
import { FaCalendarAlt } from "react-icons/fa";
import { IoIosArrowDroprightCircle } from "react-icons/io";

export default function Blogpage() {
    const posts = [
        {
            slug: "Singleblog",
            img: "/blog1.webp",
            tag: "SEO",
            title: "Choosing the Right Digital Marketing Agency to...",
            desc: " Learn how to choose the right digital marketing agency to maximize ROI and achieve better marketing results. Suspendisse venenatis nostra etiam…",
        },
        {
            slug: "Singleblog",
            img: "/blog2.webp",
            tag: "Strategy",
            title: "From Strategy to Execution How Agencies Drive...",
            desc: "See how agencies turn strategy into execution to drive consistent and measurable online business growth. Suspendisse venenatis nostra etiam platea fermentum…",
        },
        {
            slug: "Singleblog",
            img: "/blog3.webp",
            tag: "Analytics",
            title: "Using Data Analytics to Improve Digital Marketing...",
            desc: "Explore how data analytics improves campaign performance and supports smarter marketing decisions. Suspendisse venenatis nostra etiam platea fermentum proin neque ipsum.…",
        },
    ];

    return (

        <>
            <section className="contact-banner">

                <div className="banner-overlay">

                    <div className="banner-content">

                        <span className="badge">Blog</span>

                        <h2>
                            Insights and Updates <br />Shared by Our Experts

                        </h2>

                    </div>

                </div>

            </section>

            <section className="blog-section">

                <div className="container">
                    {/* Header */}
                    <div className="blog-header">
                        <div className="section-titile float-left">
                            <ul>
                                <li><span>
                                    <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                                </span>Insight & Trends</li>
                            </ul>
                            <h2 className="text-center mb-5">Insights that help<br /> you grow faster
                            </h2>
                        </div>

                        <div>
                            <p className="font-12">Learn what works in digital marketing<br /> with practical, actionable insights.</p>

                            <a href="#" className="blog-link font-12">

                                View Portfolio <IoIosArrowDroprightCircle />

                            </a>
                        </div>

                    </div>

                    {/* Cards */}
                    <div className="blog-grid">
                        {posts.map((post, i) => (
                            <Link href={`/${post.slug}`} key={i}>
                                <div className="blog-card">

                                    <div className="blog-image">
                                        <img src={post.img} alt={post.title} />
                                        <span className="blog-tag">{post.tag}</span>
                                    </div>

                                    <div className="blog-content">
                                        <h3>{post.title}</h3>
                                        <p>{post.desc}</p>

                                        <div className="blog-footer">
                                            <span><CgProfile /> Naomi</span>
                                            <span><FaCalendarAlt /> Aug 15, 2024</span>
                                        </div>
                                    </div>

                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </section>

        </>
    );
}