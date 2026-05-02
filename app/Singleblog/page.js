import Image from "next/image";
import { CgProfile } from "react-icons/cg";
import { FaCalendarAlt } from "react-icons/fa";

export default function Blogpage() {
    return (
        <>
            <section className="contact-banner seo-section-bg single-bolg-banner">
                <div className="banner-overlay">
                    <div className="banner-content">
                        <h2>
                            From Strategy to Execution How Agencies Drive
                        </h2>

                        <div className="blog-footer">
                            <span><CgProfile /> Naomi</span>
                            <span><FaCalendarAlt /> Aug 15, 2024</span>
                        </div>

                    </div>
                </div>
            </section>
            <section className="blog-page single-blog-section container">



                {/* LEFT CONTENT */}
                <div className="blog-left">

                    <div className="blog-image">
                        <span className="tag">SEO</span>

                        <Image
                            src="/blog1.webp"   // put image in public folder
                            alt="blog"
                            width={800}
                            height={500}
                        />
                    </div>

                    <p className="font-12 mt-4">
                        Learn how to choose the right digital marketing agency to maximize ROI and achieve better marketing results. Nulla natoque ullamcorper facilisi interdum morbi ante libero sapien. Dapibus non inceptos vitae pharetra sem pretium amet nunc malesuada congue sed. Eu consectetur diam rhoncus ultricies odio. Sociosqu vulputate mauris urna cursus euismod consequat pretium aliquam nisl fringilla. Mattis dictumst imperdiet fermentum ut eu bibendum. Senectus adipiscing volutpat per facilisi vel consectetuer.
                    </p>

                    <p className="font-12">Integer mollis eleifend pulvinar odio aptent diam curae inceptos. Felis nec laoreet diam congue dignissim odio si magnis penatibus risus. Aliquam cubilia natoque dictumst ridiculus praesent risus aptent si tellus tempus. Commodo dis pellentesque ullamcorper egestas neque phasellus. Orci nostra lobortis consequat ante arcu sit platea porta si cursus sociosqu. Adipiscing ridiculus posuere eget torquent mi inceptos.</p>

                    <h3>The right result for your marketing strategy</h3>

                    <p className="font-12">Facilisis rutrum sagittis nunc eros nibh. Elit id vestibulum metus etiam ridiculus suscipit enim. Sagittis diam ipsum nunc dapibus dolor. Ornare feugiat tincidunt urna placerat rhoncus mi pretium dapibus.</p>

                    <p className="font-12">Ultrices natoque ultricies euismod porta quisque mollis laoreet commodo imperdiet. Congue vel volutpat consectetuer tristique bibendum cras. Interdum turpis maecenas letius dapibus facilisi eleifend taciti netus. Himenaeos sodales dictumst ornare ex efficitur metus. Eros risus mattis pulvinar justo lobortis torquent. Nascetur phasellus magnis facilisi vitae lectus duis.</p>
                </div>

                {/* RIGHT SIDEBAR */}
                <div className="blog-right">

                    {/* CATEGORIES */}
                    <div className="category-box">
                        <h3>Popular Categories</h3>
                        <ul>
                            <li><span className="hash-color">#</span> Management</li>
                            <li><span className="hash-color">#</span> SEO</li>
                            <li><span className="hash-color">#</span> Advertising</li>
                            <li><span className="hash-color">#</span> Analytics</li>
                            <li><span className="hash-color">#</span> Strategy</li>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fab-slack-hash" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M446.2 270.4c-6.2-19-26.9-29.1-46-22.9l-45.4 15.1-30.3-90 45.4-15.1c19.1-6.2 29.1-26.8 23-45.9-6.2-19-26.9-29.1-46-22.9l-45.4 15.1-15.7-47c-6.2-19-26.9-29.1-46-22.9-19.1 6.2-29.1 26.8-23 45.9l15.7 47-93.4 31.2-15.7-47c-6.2-19-26.9-29.1-46-22.9-19.1 6.2-29.1 26.8-23 45.9l15.7 47-45.3 15c-19.1 6.2-29.1 26.8-23 45.9 5 14.5 19.1 24 33.6 24.6 6.8 1 12-1.6 57.7-16.8l30.3 90L78 354.8c-19 6.2-29.1 26.9-23 45.9 5 14.5 19.1 24 33.6 24.6 6.8 1 12-1.6 57.7-16.8l15.7 47c5.9 16.9 24.7 29 46 22.9 19.1-6.2 29.1-26.8 23-45.9l-15.7-47 93.6-31.3 15.7 47c5.9 16.9 24.7 29 46 22.9 19.1-6.2 29.1-26.8 23-45.9l-15.7-47 45.4-15.1c19-6 29.1-26.7 22.9-45.7zm-254.1 47.2l-30.3-90.2 93.5-31.3 30.3 90.2-93.5 31.3z"></path></svg>

                        </ul>
                    </div>

                    {/* CTA */}
                    <div className="cta-box">
                        <h3>
                            Turning Digital Strategies into <span>Real Growth</span>
                        </h3>
                        <p>
                            Ante congue luctus turpis ridiculus netus a curae eget nunc.
                        </p>
                        <button>Get Started</button>
                    </div>

                    {/* LATEST POST */}
                    <div className="latest-post">
                        <h3>Latest Post</h3>

                        <div className="post-item mt-3">
                            <Image src="/blog2.webp" alt="post" width={80} height={60} />
                            <p>Choosing the Right Digital Marketing Agency to Maximize Your ROI Now</p>
                        </div>

                        <div className="post-item">
                            <Image src="/blog3.webp" alt="post" width={80} height={60} />
                            <p>From Strategy to Execution How Agencies Drive Business Growth Online</p>
                        </div>

                        <div className="post-item">
                            <Image src="/blog3.webp" alt="post" width={80} height={60} />
                            <p>From Strategy to Execution How Agencies Drive Business Growth Online</p>
                        </div>

                    </div>

                </div>

            </section>

        </>
    );
}