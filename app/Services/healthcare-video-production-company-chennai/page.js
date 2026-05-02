"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcarePBAPage() {

    const steps = [
        {
            title: "Concept & planning",
            desc: "We understand your goals, audience, and message to define a clear video direction.   ",
        },
        {
            title: "Script & storyboard ",
            desc: "Your video is structured into a clear narrative that keeps viewers engaged.  ",
        },
        {
            title: "Production & shoot",
            desc: "We handle filming with professional equipment, direction, and attention to detail.   ",
        },
        {
            title: "Editing & post-production",
            desc: "Your footage is refined with editing, sound, and visual enhancements. ",
        },
        {
            title: "Delivery & optimisation",
            desc: "Final videos are delivered in formats suited for websites, social media, and ads. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare videos need clarity, professionalism, and a structured narrative. Our approach ensures every video reflects your expertise while remaining easy for patients to understand.`,

        paragraphs: [
            `Our medical video production services cover everything from concept development to final delivery. We plan scripts, visuals, and messaging so your videos communicate effectively across platforms. As specialists in hospital video production chennai, we create brand films, patient education videos, and service explainers that build trust and credibility. `,

            ` We also offer doctor video shoot services, helping you present your expertise through clear, engaging video formats. For promotional needs, our healthcare ad video production focuses on short-form, high-impact videos designed for social media and paid campaigns.`,
            ` Additionally, our clinic promotional video production ensures your services are presented in a way that is both informative and approachable. Every video is created with purpose—whether it’s to educate, engage, or convert.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare video production company Chennai?",
            a: "Look for a company that understands healthcare communication and patient trust. The right healthcare video production company Chennai will focus on clarity, storytelling, and compliance while ensuring your videos align with your business goals."
        },
        {
            q: " What is included in medical video production services?",
            a: "Medical video production services include concept planning, scripting, shooting, editing, and final delivery. These videos can be used for patient education, branding, or promotional campaigns across digital platforms. "
        },
        {
            q: "Do doctor video shoot services help build trust? ",
            a: "Yes, doctor video shoot services allow you to present your expertise clearly and personally. Patients are more likely to trust and connect with you when they can see and understand your approach through video content."
        },
        {
            q: " What types of videos are used in healthcare ad video production?",
            a: " Healthcare ad video production includes short-form ads, awareness videos, and promotional clips designed for platforms like Google and social media. These videos focus on capturing attention quickly and encouraging patient enquiries."
        },
        {
            q: "How long does it take to produce a healthcare video?",
            a: "Most healthcare videos take 2 to 4 weeks depending on complexity. This includes planning, shooting, editing, and revisions to ensure the final video meets quality and communication standards."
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
                            Healthcare video production
                        </h2>
                        {/* <p>Healthcare video production company Chennai that builds patient trust</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare video production company Chennai that builds patient trust</h1>
                <p className="font-13">
                    You know video can explain treatments and build trust, but your current content isn’t making the impact it should. As a focused healthcare video production company chennai, we create videos that communicate clearly, engage patients, and support your growth. If your videos feel unclear, inconsistent, or fail to hold attention, the issue is usually storytelling and execution—not the subject itself.                </p>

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
                                Video helps patients understand your services before they even step into your facility. As a trusted healthcare video production company chennai, we focus on creating content that builds trust and drives engagement.                            </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets allows us to understand how patients consume healthcare content. This helps us create videos that feel relevant, clear, and trustworthy.                            </p>

                            <p className="">
                                We focus on clarity and consistency. Instead of generic visuals, we create structured narratives that guide viewers from awareness to action. This improves engagement, strengthens your brand, and supports patient acquisition over time.                                                    </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Healthcare communication requires both clarity and sensitivity. We’ve created videos for hospitals managing multiple specialties, clinics offering focused treatments, and diagnostic centres explaining services. For example, a cosmetic centre and a physiotherapy clinic require different storytelling approaches, yet both benefit from structured videos that simplify information and build confidence.                                      </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want videos that clearly communicate your expertise and connect with patients, we’re here to help. Work with a reliable healthcare video production company chennai serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and start creating videos that deliver real impact.                                                              </p>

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