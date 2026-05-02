"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSEOchennaipage() {

    const steps = [
        {
            title: "Concept & planning",
            desc: "We understand your objectives, audience, and message to develop a strong creative direction. ",
        },
        {
            title: "Script & storyboard",
            desc: "  Your video is mapped out clearly, ensuring every scene serves a purpose. ",
        },
        {
            title: "Production",
            desc: " Our team handles shooting with professional equipment, direction, and attention to detail. ",
        },
        {
            title: " Editing & post-production",
            desc: " We refine footage with editing, sound design, and visual enhancements for a polished final output. ",
        },
        {
            title: "Delivery & optimisation",
            desc: "Final videos are delivered in multiple formats, ready for use across platforms and campaigns. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Video content works when it communicates clearly and connects quickly. Our promotional video services are designed to help your brand tell stories that people remember and act on.`,

        paragraphs: [
            `We handle everything from concept development to final delivery, ensuring your video aligns with your business goals. Our corporate video production chennai services include brand films, explainer videos, and internal communication videos that simplify complex ideas and strengthen your brand image.`,

            `As an experienced ad shoot company chennai, we produce high-quality commercials and performance-driven video ads for digital platforms. From scripting and storyboarding to shooting and post-production, every stage is managed with precision. We also optimise videos for different formats—social media, websites, and paid campaigns—so your content performs effectively wherever it’s used.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right video production company Chennai?",
            a: "Look for a company that focuses on storytelling and business goals, not just visuals. A good video production company Chennai will guide you from concept to execution, ensuring your video connects with your audience and drives measurable results."
        },
        {
            q: "What is included in corporate video production Chennai?",
            a: "Corporate video production Chennai typically includes scripting, shooting, editing, and post-production. These videos can be used for brand storytelling, internal communication, or explaining services in a clear and professional way."
        },
        {
            q: "How long does it take to produce a video?",
            a: " Timelines vary based on complexity, but most projects take 2 to 6 weeks from planning to final delivery. This includes concept development, shooting, editing, and revisions to ensure the final output meets your expectations."
        },
        {
            q: " Do I need an ad shoot company Chennai for digital ads?",
            a: "Yes, especially if you want high-quality, performance-driven ads. An ad shoot company Chennai helps create videos tailored for platforms like Google and social media, improving engagement and conversion rates."
        },
        {
            q: "Can video production help generate leads?",
            a: " Absolutely. A video production company Chennai creates content designed to capture attention, explain your offering, and encourage action, making it an effective tool for lead generation and brand building."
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
                            Video production company
                        </h2>
                        {/* <p>Social media marketing agency Chennai that drives real engagement</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Video production company Chennai that brings your brand to life</h1>
                <p className="font-13">
                    Struggling to capture attention with your content? As a creative video production company chennai, we help you turn ideas into videos that engage, explain, and convert. If your current videos feel inconsistent, lack clarity, or fail to hold attention, the problem is rarely the camera—it’s the storytelling and execution behind it.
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
                                Video is one of the most effective ways to communicate value quickly. As a trusted video production company chennai, we focus on creating content that not only looks professional but also delivers results—whether that’s engagement, leads, or brand awareness.  </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets allows us to create videos that resonate with diverse audiences. We understand how messaging, tone, and visuals need to adapt depending on your target market.    </p>

                            <p className="">
                                We prioritise clarity and purpose. Instead of generic visuals, we create structured narratives that guide viewers from attention to action. This ensures your investment in video translates into measurable outcomes.                                                                                      </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Different industries require different storytelling approaches. We’ve created videos for e-commerce brands showcasing products, SaaS companies explaining platforms, and real estate firms presenting properties effectively. For instance, a hospitality brand and a fintech service need entirely different tones, yet both benefit from clear, engaging videos that communicate value quickly and build trust.
                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want videos that do more than just look good, we’re ready to help. Work with a results-driven video production company chennai serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and bring your ideas to life with a clear, strategic approach to video.                                </p>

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