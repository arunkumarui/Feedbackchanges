import whychooseUsImage from "../Public/wh1.webp";
import Image from "next/image";


export default function WhyChooseUs() {
    return (
        <section className="why-section">

            <div className="container">
                <div className="why-container">

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Why Choose Us</li>
                        </ul>
                        <h2 className="text-center mb-5">Marketing built around ROI, not just activity</h2>
                        <p>Based in Chennai, with experience across Tamil Nadu and pan-India markets, we build strategies that perform across both local and national audiences.</p>

                     </div>



                    {/* RIGHT CARDS */}
                    <div className="why-grid">

                        {/* Card 1 */}
                        <div className="card purple">
                            <span className="num">01</span>
                            <h3>Results-focused execution</h3>
                            <p>
                                Every campaign is designed to generate leads, conversions, and measurable revenue. Your marketing is tied directly to business outcomes, not vanity metrics like impressions or clicks.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="card image-card p-0">
                            <Image
                                src={whychooseUsImage}
                                alt="whychooseUsImage"
                                width={300}
                                height={200}
                            />

                            <div className="overlay">
                                <span className="num">02</span>
                                <h3>Industry-aware strategies</h3>
                                <p>
                                    Whether you run a clinic, an e-commerce brand, or a SaaS product, your strategy is built around how your customers search and make decisions.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="card image-card p-0">
                            <Image
                                src={whychooseUsImage}
                                alt="whychooseUsImage"
                                width={300}
                                height={200}
                            />
                            <div className="overlay">
                                <span className="num">03</span>
                                <h3>Transparent reporting</h3>
                                <p>
                                    You see exactly where your budget goes and what results it delivers. Clear dashboards track traffic, leads, and conversions in real time.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="card purple">
                            <span className="num">04</span>
                            <h3>Dedicated support</h3>
                            <p>
                                You work with a focused team that understands your business goals and adapts quickly based on performance data and feedback.
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}