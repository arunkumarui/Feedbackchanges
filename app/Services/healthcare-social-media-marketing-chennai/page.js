"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSMMPage() {

    const steps = [
        {
            title: "Audit & insights",
            desc: "We analyse your current profiles, audience behaviour, and competitor activity to identify opportunities. ",
        },
        {
            title: "Strategy & planning",
            desc: "You receive a structured plan covering content themes, posting frequency, and campaign direction. ",
        },
        {
            title: "Content creation",
            desc: "We produce visuals, videos, and captions that are clear, informative, and aligned with your brand. ",
        },
        {
            title: "Publishing & engagement",
            desc: "Your content is posted consistently, with active management of comments and interactions. ",
        },
        {
            title: "Performance tracking",
            desc: "We monitor engagement, reach, and enquiries, refining strategies based on real data. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare communication needs clarity, sensitivity, and consistency. Our approach ensures your content educates, builds trust, and encourages patients to take action`,

        paragraphs: [
            `Through structured <strong>hospital social media marketing</strong>, we manage your content calendar, visuals, and messaging so your presence stays active and relevant. Each post is designed to answer patient questions, explain treatments, and reinforce credibility.`,

            `We also specialise in <strong>doctor instagram marketing</strong>, helping you build a professional yet approachable presence through reels, educational content, and patient-focused storytelling. This builds familiarity and trust even before the first consultation.`,

            `Our <strong>clinic branding services</strong> ensure your visuals, tone, and messaging stay consistent across platforms. From content creation to campaign execution, everything is aligned with your goals—whether that’s awareness, engagement, or patient enquiries.`,
        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare social media marketing Chennai?",
            a: "Look for an agency that understands healthcare communication and patient behaviour. The right healthcare social media marketing Chennai service will focus on trust-building content, clear messaging, and consistent engagement rather than just frequent posting."
        },
        {
            q: "What is included in hospital social media marketing?",
            a: "Hospital social media marketing includes content planning, post creation, video content, and community management. It focuses on educating patients, showcasing expertise, and building credibility across platforms like Instagram and Facebook."
        },
        {
            q: "Is doctor Instagram marketing effective for patient growth?",
            a: "Yes, doctor Instagram marketing helps build visibility and trust through educational reels, tips, and patient-focused content. It allows potential patients to understand your expertise before booking a consultation."
        },
        {
            q: "Do clinic branding services improve patient engagement?",
            a: "Yes, clinic branding services ensure consistent visuals, tone, and messaging across platforms. This helps patients recognise your brand easily and builds trust, leading to better engagement and more enquiries over time."
        },
        {
            q: "How long does social media marketing take to show results?",
            a: "Social media marketing typically shows engagement growth within a few weeks, but consistent patient enquiries build over time. With a structured approach, results improve steadily as your audience becomes more familiar with your brand."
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
                            SMM
                        </h2>
                        {/* <p>Healthcare social media marketing Chennai that builds patient trust</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare social media marketing Chennai that builds patient trust</h1>
                <p className="font-13">
                    You’re posting regularly, but it’s not translating into patient enquiries or trust. With focused <strong>healthcare social media marketing chennai,</strong> we help you turn your online presence into a reliable channel for visibility and patient engagement. If your content feels inconsistent or fails to connect, the problem is usually messaging and strategy—not effort.                                </p>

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
                                Healthcare decisions are built on trust, and social media plays a key role in shaping that trust. As a focused provider of <strong>healthcare social media marketing chennai,</strong> we create content that positions you as reliable, knowledgeable, and approachable.                            </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how patients engage with healthcare content online. This allows us to create communication that feels relevant and credible.                            </p>

                            <p className="">
                                We prioritise consistency and clarity. Instead of random posts, you get a structured system that builds familiarity over time. This leads to better engagement, stronger recall, and more patient enquiries without relying only on ads.                            </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Healthcare audiences look for clarity, reassurance, and expertise. We’ve worked with hospitals managing multiple specialties, clinics offering focused treatments, and diagnostic centres building local trust. For example, a dental clinic and a cosmetic centre require different messaging approaches, yet both benefit from clear, consistent content that educates patients and builds confidence.                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want your social media to build trust and attract patients consistently, we’re here to help. Partner with a results-driven provider of <strong>healthcare social media marketing chennai</strong> serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and get a clear strategy to improve your online presence.                                </p>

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