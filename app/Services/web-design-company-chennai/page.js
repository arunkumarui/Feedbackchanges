"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSEOchennaipage() {

    const steps = [
        {
            title: "Discovery & planning",
            desc: "We understand your objectives, audience, and message to develop a strong creative direction. ",
        },
        {
            title: "Wireframing & design",
            desc: "  We create layouts and design concepts that focus on usability and user experience.",
        },
        {
            title: "Development",
            desc: " Our team builds your website using clean, scalable code and reliable platforms.",
        },
        {
            title: " Testing &amp; optimisation",
            desc: " We test performance, responsiveness, and functionality across devices and browsers. ",
        },
        {
            title: "Launch &amp; support",
            desc: "Your website goes live with ongoing support to ensure smooth performance and updates. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Your website should work as a business tool, not just an online presence. As a full-service website
development company chennai, we design and develop websites that are fast, responsive, and built
to convert.`,

        paragraphs: [
            `We handle everything from UI/UX design to backend development, ensuring your website is easy to
navigate and aligned with user behaviour. For online businesses, our ecommerce website
development chennai services focus on seamless product browsing, secure checkout, and
performance optimisation to increase conversions.`,

            `Our team of experienced wordpress developers chennai builds scalable, easy-to-manage websites
that allow your team to update content without technical complexity. Every website is designed with
SEO best practices, mobile responsiveness, and speed optimisation in mind, ensuring it performs
well across devices and search engines.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right web design company Chennai?",
            a: "Look for a company that focuses on both design and functionality. A good web design company Chennai will prioritise user experience, speed, and conversion-focused layouts, ensuring your website supports your business goals effectively."
        },
        {
            q: "What services are included in a website development company Chennai?",
            a: "A website development company Chennai typically offers design, development, testing, and maintenance. This includes responsive layouts, backend functionality, CMS integration, and performance optimisation to ensure your website runs smoothly."
        },
        {
            q: "Do I need ecommerce website development Chennai for my business?",
            a: " If you sell products online, ecommerce website development Chennai is essential. It ensures your site supports product listings, secure payments, and a smooth user experience that helps increase conversions and customer satisfaction."
        },
        {
            q: " Why should I choose WordPress developers Chennai?",
            a: "WordPress developers Chennai can build flexible, scalable websites that are easy to manage. It allows you to update content, add features, and maintain your site without needing extensive technical knowledge."
        },
        {
            q: "Can a web design company Chennai improve my conversions?",
            a: "Yes, a web design company Chennai focuses on user experience, layout, and clear calls-to-action, helping guide visitors toward taking action—whether that’s making a purchase, filling a form, or contacting your business."
        }
    ];

    // split into 2 columns
    const leftFaqs = faqs.slice(0, 3);
    const rightFaqs = faqs.slice(3, 6);

    const [openLeft, setOpenLeft] = useState(null);
    const [openRight, setOpenRight] = useState(null);


    return (
        <>
            {/* banner section */}
            <section className="contact-banner seo-section-bg">
                <div className="banner-overlay">
                    <div className="banner-content">
                        <h2>
                           Web design company Chennai
                        </h2>
                        {/* <p>Social media marketing agency Chennai that drives real engagement</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Web design company Chennai that builds websites for growth</h1>
                <p className="font-13">
                    A website that looks good but doesn’t convert is a missed opportunity. As a results-focused web
                    design company chennai, we build websites that not only represent your brand but also drive
                    action. If your site loads slowly, confuses users, or fails to generate leads or sales, the problem is
                    usually structure and strategy—not just design.                </p>

                <h3>What we offer</h3>

                <div className="row">

                    {/* LEFT */}
                    <div className="col-md-6">

                        <p className="font-13">{whatWeOfferContent.intro}</p>

                        {whatWeOfferContent.paragraphs.map((text, i) => (
                            <p
                                key={i}
                                className="font-13"
                                dangerouslySetInnerHTML={{ __html: text }}
                            />
                        ))}

                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="col-md-6">
                        <Image
                            className="servicei-col-img"
                            src={abtimg}
                            alt="service"
                        />
                    </div>

                </div>
            </section>

            {/* How we work */}

            <section className="how-work-section-page">
                <div className="container">

                    <div>
                        <h3>How we work</h3>
                    </div>

                    <div className="row g-4">

                        {steps.map((step, index) => (
                            <div key={index} className="col-md-6">
                                <div className="how-card d-flex">

                                    {/* NUMBER */}
                                    <div className="step-number">
                                        {index + 1}
                                    </div>

                                    {/* CONTENT */}
                                    <div>
                                        <h6 className=" mb-1">{step.title}</h6>
                                        <p className="text-muted small mb-0">
                                            {step.desc}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            <section className="whyit-works-servicepage">
                <div className="container">
                    <div className="row g-4 align-items-start">

                        {/* LEFT CONTENT */}
                        <div className="col-lg-8">

                            <h3 className="section-title mb-3">
                                Why it works for your business
                            </h3>

                            <p className="">
                                A well-built website directly impacts how users perceive and interact with your brand. As a trusted

                                web design company chennai, we focus on creating websites that guide users clearly from landing
                                to conversion.                                 </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us design websites that
                                cater to diverse user behaviours and expectations. This ensures your website feels relevant and
                                accessible to your audience.
                            </p>

                            <p className="">
                                We prioritise performance and clarity. Instead of cluttered designs, we build structured layouts that
                                improve user experience and engagement. You’ll see the impact in better retention, higher
                                conversions, and a stronger digital presence.                                                                                    </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Website requirements vary based on how your audience interacts with your business. We’ve built
                                    platforms for e-commerce brands managing product catalogues, SaaS companies explaining
                                    software solutions, and real estate firms showcasing properties. For example, a retail brand and a
                                    financial service provider require completely different user journeys, yet both benefit from
                                    structured design and seamless functionality that supports decision-making.                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If your website needs to do more than just exist, we’re here to help. Partner with a performance-
                                    driven web design company chennai serving Chennai, Tamil Nadu, and pan-India clients. Book a
                                    consultation and get a clear roadmap to build or improve your website for real business results.                                                                 </p>

                                <button className="btn btn-primary w-100 mt-3">
                                    Book Consultation
                                </button>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* FAQ Section */}

            <section className="faq-section faq-section-servicepage">

                <div className="container">

                    {/* HEADER */}
                    <div className="section-titile pb-0">

                        <h2 className="text-center mb-5">Frequently Asked Questions</h2>
                    </div>

                    <div className="faq-grid">

                        {/* LEFT COLUMN */}
                        <div>
                            {leftFaqs.map((item, i) => (
                                <div key={i} className="faq-item">
                                    <div
                                        className="faq-title"
                                        onClick={() => setOpenLeft(openLeft === i ? null : i)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                setOpenLeft(openLeft === i ? null : i);
                                            }
                                        }}
                                    >
                                        <span>{i + 1}. {item.q}</span>
                                        <span className={`icon ${openLeft === i ? "active" : ""}`}>
                                            {openLeft === i ? "−" : "+"}
                                        </span>
                                    </div>

                                    {openLeft === i && (
                                        <p className="faq-content">{item.a}</p>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* RIGHT COLUMN */}
                        <div>
                            {rightFaqs.map((item, i) => (
                                <div key={i} className="faq-item">
                                    <div
                                        className="faq-title"
                                        onClick={() => setOpenRight(openRight === i ? null : i)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                setOpenRight(openRight === i ? null : i);
                                            }
                                        }}
                                    >
                                        <span>{i + 4}. {item.q}</span>
                                        <span className={`icon ${openRight === i ? "active" : ""}`}>
                                            {openRight === i ? "−" : "+"}
                                        </span>
                                    </div>

                                    {openRight === i && (
                                        <p className="faq-content">{item.a}</p>
                                    )}
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

            </section>

        </>
    );
}