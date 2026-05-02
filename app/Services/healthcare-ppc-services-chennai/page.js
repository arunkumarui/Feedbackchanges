"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcarePPCPage() {

    const steps = [
        {
            title: "Audit & research",
            desc: "We analyse your existing campaigns, competitors, and patient search behaviour to identify gaps.  ",
        },
        {
            title: "Strategy & campaign structure",
            desc: "We build structured campaigns based on services, locations, and search intent.  ",
        },
        {
            title: "Ad creation & landing optimisation",
            desc: "We develop clear ad copy and align it with landing pages designed to convert enquiries. ",
        },
        {
            title: "Campaign launch & management ",
            desc: "Your campaigns are launched with precise targeting, budget control, and bidding strategies. ",
        },
        {
            title: "Optimisation & scaling",
            desc: "We continuously refine keywords, ads, and targeting to improve results and scale performance.  ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare advertising requires accuracy, intent-based targeting, and careful messaging. Our approach ensures your ads reach the right patients at the right time while maintaining trust and compliance.`,

        paragraphs: [
            `As a specialised <strong>hospital google ads agency</strong>, we create search campaigns that capture high-intent queries—patients actively looking for treatments, specialists, or nearby care. We structure campaigns around services, conditions, and location-based searches to maximise relevance and conversions.`,

            `<strong>Our clinic lead generation</strong> ads focus on driving enquiries through optimised landing pages, clear calls-to-action, and precise audience targeting. For individual practitioners, our <strong>doctor ads specialist</strong> services help position your expertise effectively, ensuring your ads communicate credibility and encourage bookings.`,

            `We also manage remarketing campaigns, ensuring you stay visible to users who have already shown interest. Every campaign is tracked and refined to improve performance over time.`,
        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare PPC services Chennai?",
            a: "Look for an agency that understands patient intent and healthcare compliance. The right healthcare PPC services Chennai will focus on targeted campaigns, clear messaging, and measurable outcomes rather than just increasing ad spend."
        },
        {
            q: "What does a hospital Google Ads agency do?",
            a: " A hospital Google Ads agency creates and manages campaigns targeting high-intent patient searches. This includes keyword research, ad creation, landing page optimisation, and continuous performance tracking to improve enquiries and reduce costs. "
        },
        {
            q: " Are clinic lead generation ads effective?",
            a: "Yes, when structured correctly. Clinic lead generation ads target patients actively searching for treatments, ensuring your ads appear at the right time and guide users toward booking appointments or making enquiries."
        },
        {
            q: "Why should I hire a doctor ads specialist?",
            a: " A doctor ads specialist understands how to position medical expertise while maintaining trust and compliance. They create ads that communicate clearly, attract the right audience, and encourage patients to take action."
        },
        {
            q: "How quickly can PPC campaigns show results?",
            a: "PPC campaigns can generate enquiries within days of launch. However, performance improves over a few weeks as campaigns are optimised based on data, leading to better targeting and lower cost per enquiry."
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
                            Healthcare PPC 
                        </h2>
                        {/* <p>Healthcare PPC services Chennai that drive real patient leads</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare PPC services Chennai that drive real patient leads</h1>
                <p className="font-13">
                    You’re running ads, but the enquiries are inconsistent or too expensive. With focused <strong>healthcare ppc services chennai,</strong> we help you turn ad spend into predictable patient enquiries. If your campaigns generate clicks but not bookings, the issue is usually poor targeting, messaging, or landing experience—not the demand for your services.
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
                                Healthcare decisions are often urgent and intent-driven. As a trusted provider of healthcare ppc services chennai, we focus on capturing that intent and converting it into real patient enquiries.                                    </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how patients search differently based on urgency, treatment type, and location. This allows us to refine targeting and messaging effectively.
                            </p>

                            <p className="">
                                We prioritise measurable outcomes. You’ll see clear data on cost per enquiry, conversion rates, and campaign performance. Instead of wasted spend, we build efficient campaigns that deliver consistent results while improving return on investment over time.
                            </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Healthcare advertising depends on trust and clarity. We’ve managed campaigns for hospitals handling multiple specialties, clinics focusing on specific treatments, and diagnostic centres serving local communities. For example, a dental clinic and a physiotherapy centre require different keyword targeting, yet both benefit from structured campaigns that connect with patients actively seeking care.                               </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you want your advertising to generate consistent patient enquiries, we’re ready to help. Work with a results-driven provider of <strong>healthcare ppc services chennai</strong> serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and get a clear plan to improve your ad performance and ROI.                               </p>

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