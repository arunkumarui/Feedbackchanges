"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareGDCPage() {

    const steps = [
        {
            title: "Brand understanding",
            desc: "We start by understanding your brand, audience, and goals to define a clear design direction. ",
        },
        {
            title: "Concept development",
            desc: " Our team creates initial concepts aligned with your positioning and visual identity.  ",
        },
        {
            title: "Design execution",
            desc: "We produce high-quality designs across formats—static, motion, and digital assets.  ",
        },
        {
            title: "Feedback & refinement",
            desc: "Your feedback is incorporated to refine designs and ensure alignment with your expectations. ",
        },
        {
            title: "Delivery & consistency",
            desc: "Final assets are delivered in formats ready for use, with guidelines to maintain consistency. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Design is not just about aesthetics—it’s about clarity, consistency, and impact. As a full-service branding design agency chennai, we create visual systems that strengthen how your brand is perceived across touchpoints.`,

        paragraphs: [
            `As a specialised <strong>hospital google ads agency</strong>, we create search campaigns that capture high-intent queries—patients actively looking for treatments, specialists, or nearby care. We structure campaigns around services, conditions, and location-based searches to maximise relevance and conversions.`,

            `We design everything from brand identities and marketing materials to high-performing social media creatives design that capture attention and drive engagement. Each visual is aligned with your messaging, ensuring consistency across platforms and campaigns.`,

            `Our team also provides video editing services chennai, creating short-form videos, ads, and promotional content designed for digital platforms. Whether it’s reels, ads, or explainer videos, we focus on storytelling that holds attention and communicates value quickly. Every asset is built with purpose—whether it’s to inform, engage, or convert your audience.`,
        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right graphic design company Chennai?",
            a: "Look for a company that understands both design and business goals. A good graphic design company Chennai will focus on clarity, consistency, and how visuals support conversions—not just aesthetics or trends."
        },
        {
            q: "What services are included in a branding design agency Chennai?",
            a: " A branding design agency Chennai typically offers logo design, brand identity systems, marketing materials, and digital creatives. Many also provide guidelines to ensure your brand stays consistent across platforms and campaigns."
        },
        {
            q: "Do I need video editing services Chennai for my business?",
            a: "Video content is highly effective for engagement and conversions. Video editing services Chennai help you create professional reels, ads, and promotional videos that capture attention quickly and communicate your message clearly."
        },
        {
            q: "How important are social media creatives design for growth?",
            a: " Social media creatives design plays a key role in engagement. Well-designed visuals increase visibility, improve brand recall, and encourage users to interact with your content, making your campaigns more effective."
        },
        {
            q: "Can a graphic design company Chennai improve my conversions?",
            a: "Yes, when design aligns with strategy. A graphic design company Chennai focuses on creating visuals that guide user attention, communicate value clearly, and support your marketing goals, leading to better engagement and conversions."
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
                            GDC
                        </h2>
                        {/* <p>Graphic design company Chennai that elevates your brand identity</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Graphic design company Chennai that elevates your brand identity</h1>
                <p className="font-13">
                    Your visuals are often the first impression your brand makes—and if they don’t stand out, you lose attention instantly. As a creative <strong>graphic design company chennai, </strong> we help you communicate clearly, professionally, and consistently across every platform. If your designs feel outdated, inconsistent, or fail to convert, the issue is usually not creativity, but a lack of strategic direction.
                </p>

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
                                Strong design builds recognition and trust instantly. As a reliable graphic design company chennai, we focus on creating visuals that not only look good but also support your business objectives—whether that’s engagement, conversions, or brand recall.</p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how visual preferences and communication styles vary across audiences. This allows us to create designs that feel relevant and effective.
                            </p>

                            <p className="">
                                We prioritise consistency and scalability. Instead of one-off designs, we build systems that ensure your brand looks cohesive across all platforms. You’ll see the difference in how your audience responds—more engagement, better recall, and stronger perception.                            </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Design requirements vary depending on how your audience interacts with your brand. We’ve worked with e-commerce brands creating product visuals, SaaS companies simplifying complex interfaces, and real estate firms showcasing properties effectively. For example, a fashion brand and a fintech platform require entirely different visual approaches, yet both benefit from structured, consistent design that enhances clarity and trust.                                                          </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If your brand needs visuals that truly represent its value, we’re here to help. Work with a results-driven graphic design company chennai serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and get a clear plan to elevate your brand’s visual identity with purpose.                                                                </p>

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