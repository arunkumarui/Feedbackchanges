"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareVideoEditingservicePage() {

    const steps = [
        {
            title: "Content review & planning",
            desc: "We analyse your raw footage, goals, and platform requirements to define a clear editing direction. ",
        },
        {
            title: "Story structuring",
            desc: "Your video is organised into a clear narrative that keeps viewers engaged. ",
        },
        {
            title: "Editing & enhancement",
            desc: "We refine visuals, audio, transitions, and pacing for a polished output. ",
        },
        {
            title: "Brand alignment",
            desc: "Your videos are styled to match your brand identity, tone, and messaging. ",
        },
        {
            title: "Delivery & optimisation",
            desc: "Final videos are delivered in formats optimised for social media, websites, and ads. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare videos need clarity, accuracy, and strong visual flow. Our editing approach ensures your content is easy to understand, visually engaging, and aligned with your professional image.`,

        paragraphs: [
            `Through expert <strong>medical video editing services chennai</strong>, we refine your footage into structured, high-quality videos suitable for websites, social media, and ads. We focus on pacing, clarity, and messaging so your videos communicate effectively within seconds.`,

            ` Our <strong>doctor reel editing services</strong> help you create short-form videos that capture attention quickly. From educational reels to quick tips, we optimise your content for platforms like Instagram, ensuring better reach and engagement.`,

            `We also provide <strong>clinic video editing services and hospital video editing</strong>, covering everything from patient education videos to promotional content. With complete <strong>healthcare content editing services</strong>, we ensure your visuals, subtitles, and messaging stay consistent and professional across all platforms.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare video editing services Chennai?",
            a: "Look for a service that understands healthcare communication and patient expectations. The right healthcare video editing services Chennai will focus on clarity, accuracy, and structured storytelling rather than just visual effects."
        },
        {
            q: "What is included in medical video editing services Chennai?",
            a: "Medical video editing services Chennai include cutting, structuring, adding subtitles, improving audio, and enhancing visuals. The goal is to make your content clear, engaging, and suitable for platforms like social media and websites."
        },
        {
            q: " Are doctor reel editing services effective for engagement?",
            a: "Yes, short-form videos are highly effective. Doctor reel editing services help create concise, engaging videos that capture attention quickly and communicate key information in a way that is easy for patients to understand."
        },
        {
            q: " Do clinic video editing services help with patient education?",
            a: " Absolutely. Clinic video editing services ensure your videos are structured and clear, making it easier for patients to understand treatments, procedures, and advice, which builds trust and confidence."
        },
        {
            q: "How long does it take to edit a healthcare video?",
            a: "Editing timelines vary based on complexity, but most videos are completed within a few days to a week. More detailed projects may take longer to ensure quality and accuracy."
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
                            Video Editing service
                        </h2>
                        {/* <p>Healthcare video editing services Chennai that drive patient engagement</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare video editing services Chennai that drive patient engagement</h1>
                <p className="font-13">
                    You’re creating videos, but they’re not holding attention or driving engagement. With focused <strong>healthcare video editing services chennai</strong>, we turn raw footage into clear, professional content that connects with patients. If your videos feel unstructured, too long, or unclear, the issue is usually editing and storytelling—not the content itself.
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
Video is one of the most effective ways to educate and engage patients. With focused healthcare video editing services chennai, we ensure your content communicates clearly and builds trust.                                                   </p>

                            <p className="">
Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how patients engage with healthcare content online. This allows us to create videos that feel relevant and easy to follow.                                                          </p>

                            <p className="">
We prioritise clarity and consistency. Instead of unstructured content, you get videos that guide viewers from attention to understanding. This improves engagement, increases retention, and helps patients connect with your expertise more effectively.                                                                                </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
Healthcare content requires both professionalism and simplicity. We’ve worked with hospitals presenting complex procedures, clinics sharing treatment insights, and diagnostic centres explaining services. For example, a dental clinic and a physiotherapy centre need different video styles, yet both benefit from clear, structured editing that improves patient understanding and trust.                                                                 </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
If your videos need to be clearer, more engaging, and aligned with your brand, we’re here to help. Work with a trusted provider of <strong>healthcare video editing services chennai</strong> serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and turn your raw footage into impactful video content.                                                                                  </p>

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