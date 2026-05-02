"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareGDCPage() {

    const steps = [
        {
            title: "Positioning & clarity",
            desc: "We define your niche, audience, and key message so your communication becomes focused. ",
        },
        {
            title: "Profile optimisation",
            desc: "Your social profiles and online presence are refined to reflect expertise and credibility. ",
        },
        {
            title: "Content strategy",
            desc: " We create a structured plan covering topics, formats, and posting consistency.  ",
        },
        {
            title: "Content creation & publishing",
            desc: "Our team supports content creation and posting to maintain quality and regularity. ",
        },
        {
            title: "Monitoring & improvement",
            desc: "We track engagement, audience response, and visibility to refine your strategy over time. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Personal branding in healthcare is about building trust before the first consultation. Our approach ensures your expertise is visible, understandable, and consistent across platforms.`,

        paragraphs: [
            `We specialise in doctor instagram marketing, helping you create educational content, short-form videos, and patient-focused messaging that builds familiarity and engagement. Your content is designed to answer common questions, explain treatments, and showcase your approach clearly.`,

            `Our medical branding services focus on defining your positioning, tone, and communication style so your presence remains consistent across platforms. From profile optimisation to content planning, everything is aligned with your professional goals.`,

            `We also provide reputation management for doctors, ensuring your online reviews, search presence, and content reflect credibility and trust. This helps patients feel confident in choosing you, even before meeting you in person.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right doctor personal branding Chennai service?",
            a: "Look for a service that focuses on positioning, content strategy, and reputation management. The right doctor personal branding Chennai approach will build trust, improve visibility, and ensure your online presence reflects your expertise accurately."
        },
        {
            q: "What is included in doctor Instagram marketing?",
            a: " Doctor Instagram marketing includes content creation, reels, educational posts, and engagement strategies. It helps you connect with patients, explain treatments, and build familiarity through consistent, informative content."
        },
        {
            q: " Why are medical branding services important for doctors?",
            a: "Medical branding services help define your positioning, tone, and communication style. This ensures your online presence is clear and consistent, making it easier for patients to understand your expertise and choose you confidently."
        },
        {
            q: "How does reputation management for doctors work?",
            a: "Reputation management for doctors involves monitoring reviews, improving online visibility, and ensuring accurate information is presented across platforms. This builds trust and helps patients feel confident in selecting your services."
        },
        {
            q: "How long does personal branding take to show results?",
            a: "Personal branding typically shows engagement improvements within a few weeks, but strong visibility and patient trust build over a few months with consistent content and clear positioning."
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
                            Doctor personal branding
                        </h2>
                        {/* <p>Doctor personal branding Chennai that builds patient trust</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Doctor personal branding Chennai that builds patient trust</h1>
                <p className="font-13">
                    Patients often search online before choosing a doctor, but your presence may not reflect your expertise. With focused doctor personal branding chennai, we help you build a strong, credible identity that attracts the right patients. If your profiles feel inactive, inconsistent, or unclear, the issue is usually positioning and communication—not your experience.                                   </p>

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
                                Healthcare decisions are built on trust, and your personal brand plays a major role in that trust. With focused doctor personal branding chennai, we help you build visibility that attracts patients who value your expertise.                                                             </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets allows us to understand how patients evaluate doctors online. This helps us create communication that feels clear, reliable, and relevant.                                                   </p>

                            <p className="">
                                We focus on consistency and credibility. Instead of occasional posts, you get a structured system that builds authority over time. This leads to stronger patient confidence, better engagement, and more enquiries without relying only on paid promotions.                                                      </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Healthcare branding requires sensitivity and clarity. We’ve worked with doctors in multi-specialty hospitals, independent clinics, and specialised centres where patient trust is critical. For example, a dermatologist and a physiotherapist require different communication styles, yet both benefit from clear positioning, consistent content, and a visible online presence that builds confidence.
                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want your online presence to reflect your expertise and attract the right patients, we’re here to help. Work with a trusted provider of doctor personal branding chennai serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and get a clear roadmap to build your personal brand with purpose.                                                                                                                                     </p>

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