"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSEOPage() {

    const steps = [
        {
            title: "Audit & analysis",
            desc: "We review your website, competitors, and patient search behaviour to identify gaps and opportunities.",
        },
        {
            title: "Strategy development",
            desc: "You receive a clear roadmap covering technical improvements, keyword targeting, and content priorities.",
        },
        {
            title: "On-page optimisation",
            desc: "We refine your website structure, service pages, and content to align with patient intent.",
        },
        {
            title: "Local SEO & authority building",
            desc: "We optimise your local presence and build credibility through trusted backlinks and listings.",
        },
        {
            title: "Tracking & improvement",
            desc: "We monitor performance and continuously refine strategies to improve visibility and enquiries.",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare SEO requires precision, trust, and compliance—not generic tactics. Our approach is built specifically for medical businesses, ensuring your online presence reflects credibility while attracting the right patients.`,

        paragraphs: [
            `As a specialised <strong>hospital seo company chennai,</strong> we optimise your website structure, service pages, and local listings so patients can easily find and trust your services. We focus on search intent—whether someone is looking for symptoms, treatments, or nearby specialists—and align your content accordingly.`,

            `Our <strong>clinic seo services</strong> include local SEO, Google Business Profile optimisation, and content strategies that improve visibility in location-based searches. For professionals building their digital presence, we also enhance <strong>doctor website seo</strong>.ensuring your expertise is clearly communicated through well-structured pages, content, and technical optimisation.`,

            `We track everything—from rankings to patient enquiries—so your SEO efforts translate into measurable growth.`,
        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare SEO services Chennai?",
            a: "Look for an agency that understands healthcare regulations and patient behaviour. The right healthcare SEO services Chennai will focus on trust, accurate content, and local visibility, ensuring your website attracts relevant patients while maintaining credibility."
        },
        {
            q: "What does a hospital SEO company Chennai typically do?",
            a: "A hospital SEO company Chennai optimises your website structure, service pages, and local listings. They also create content aligned with patient search intent and improve technical performance to help your hospital rank higher and attract more enquiries."
        },
        {
            q: "Are clinic SEO services different from general SEO?",
            a: "Yes, clinic SEO services focus more on local search, patient intent, and treatment-specific keywords. The goal is to ensure your clinic appears in nearby searches when patients are looking for immediate care or consultations."
        },
        {
            q: "Why is doctor website SEO important?",
            a: "Doctor website SEO helps showcase your expertise, qualifications, and services clearly. It improves your visibility in search results and builds trust, making it easier for patients to choose you for consultations and treatments."
        },
        {
            q: "How long does healthcare SEO take to show results?",
            a: "SEO typically shows measurable improvements within 3 to 6 months. With consistent optimisation and content updates, your visibility and patient enquiries continue to grow over time, creating a reliable long-term channel."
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
                            Healthcare SEO
                        </h2>
                        {/* <p>Healthcare SEO services Chennai that drive real patient enquiries</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare SEO services Chennai that drive real patient enquiries</h1>
                <p className="font-13">
                    Patients are searching for treatments, specialists, and nearby care—but if your website doesn't appear, those opportunities go elsewhere. With focused <strong>healthcare seo services chennai,</strong> we help you show up when it matters most. If your rankings are low, enquiries are inconsistent, or your competitors dominate search results, the issue is usually strategy and visibility—not the quality of care you provide.                </p>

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
                                Healthcare decisions are built on trust. As a reliable provider of <strong>healthcare seo services chennai,</strong> we focus on building that trust through visibility, clarity, and consistency.
                            </p>

                            <p className="">
                                Our experience working across Chennai, Tamil Nadu, and pan-India markets helps us understand how patients search differently based on location, urgency, and treatment type. This allows us to create strategies that connect you with the right audience at the right time.
                            </p>

                            <p className="">
                                We prioritise accuracy and compliance. Your content is structured to be informative, clear, and aligned with healthcare standards, ensuring both users and search engines trust your website. Instead of chasing rankings alone, we focus on generating genuine patient enquiries and long-term visibility.
                            </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Search behaviour in healthcare is driven by urgency, trust, and clarity. We’ve worked with hospitals managing multiple specialties, clinics offering focused treatments, and diagnostic centres serving local communities. For example, a dental clinic and a physiotherapy centre require different keyword strategies, yet both benefit from structured SEO that helps patients find the right care quickly and confidently.
                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want your practice to be visible when patients are actively searching, we’re ready to help. Partner with a trusted provider of <strong>healthcare seo services chennai</strong> serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and get a clear plan to improve your search visibility and patient enquiries.
                                </p>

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