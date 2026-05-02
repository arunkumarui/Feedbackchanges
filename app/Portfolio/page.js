import Image from "next/image";
import comingsoon from "/Public/coomingsoon.jpg"
export default function Portfoliopage() {
    return (
        <>
            <section className="Aboutus-page portfolio-section">
                {/* banner section */}
                {/* <section className="contact-banner">

                    <div className="banner-overlay">

                        <div className="banner-content">

                            <span className="badge">Portfolio</span>

                            <h2>
                                Take the Next Step into <br />Digital Success

                            </h2>

                        </div>

                    </div>

                </section> */}

                <section className="portfolio-section-child">
                    <Image src={comingsoon} className="coomingsoon-img" alt="Hero" />
                </section>
            </section>
        </>
    )
}
