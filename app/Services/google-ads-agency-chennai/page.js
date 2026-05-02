"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareGDCPage() {

    const steps = [
        {
            title: "Account audit & research",
            desc: "We analyse your existing campaigns, competitors, and audience behaviour to identify gaps and inefficiencies. ",
        },
        {
            title: "Strategy & campaign structure",
            desc: " We build a clear structure for keywords, audiences, and ad groups, ensuring better control and targeting. ",
        },
        {
            title: "Ad creation & landing optimisation",
            desc: " We write high-converting ad copy and align it with landing pages designed to drive action. ",
        },
        {
            title: "Campaign launch & management",
            desc: "Your campaigns are launched with precise targeting, budget allocation, and bidding strategies. ",
        },
        {
            title: "Optimisation & scaling",
            desc: "We continuously refine keywords, creatives, and bids to improve performance and scale what works. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Our advertising approach focuses on outcomes, not just impressions. Through data-backed ppc services chennai, we build campaigns that target the right audience at the right stage of their buying journey.`,

        paragraphs: [
            `We manage search ads, display campaigns, shopping ads, and remarketing funnels to capture demand and convert it efficiently. As a performance-focused lead generation ads agency, we design landing page strategies, ad copy, and keyword targeting that align with your conversion goals. Every campaign is structured to minimise wasted spend while improving quality scores and return on investment.`,

            `Alongside Google campaigns, we also operate as a meta ads agency chennai, running targeted ads across Facebook and Instagram. This allows you to build awareness, retarget interested users, and drive conversions through a multi-channel strategy. Performance is tracked in detail, so your campaigns evolve based on real results, not assumptions.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right Google Ads agency Chennai?",
            a: "Look for an agency that focuses on conversions, not just clicks. A good Google Ads agency Chennai will provide clear strategy, transparent reporting, and continuous optimisation, ensuring your ad spend delivers measurable business results."
        },
        {
            q: "What is included in PPC services Chennai?",
            a: " PPC services Chennai typically include keyword research, campaign setup, ad creation, bid management, and performance tracking. Many agencies also optimise landing pages and run remarketing campaigns to improve conversions and reduce cost per lead."
        },
        {
            q: " How quickly can I see results from Google Ads?",
            a: "Google Ads can generate results quickly, often within days of launching campaigns. However, consistent performance improvement takes a few weeks as data is collected and campaigns are optimised for better targeting and conversions."
        },
        {
            q: "Do I need a Meta Ads agency Chennai along with Google Ads?",
            a: "Yes, combining both can improve results. While Google captures active search intent, a Meta Ads agency Chennai helps build awareness and retarget users, creating a full-funnel strategy that increases conversions and reduces overall acquisition costs."
        },
        {
            q: "Is Google Ads suitable for all types of businesses?",
            a: "Most businesses can benefit from Google Ads if campaigns are structured correctly. A Google Ads agency Chennai will tailor targeting and messaging based on your audience, ensuring ads align with your specific goals and industry dynamics."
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
                            Google Ads
                        </h2>
                        {/* <p>Google Ads agency Chennai focused on real lead generation</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Google Ads agency Chennai focused on real lead generation</h1>
                <p className="font-13">
                    Running ads but not seeing consistent leads or sales? As a performance-driven <strong>google ads agency chennai,</strong> we help you turn ad spend into predictable revenue. If your campaigns bring clicks but not conversions, or your cost per lead keeps rising, the problem is usually poor targeting or weak strategy. We fix that with structured campaigns built around intent, data, and continuous optimisation.                </p>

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
                                Paid advertising only delivers value when every click has intent behind it. As a reliable <strong>google ads agency chennai,</strong> we focus on driving qualified traffic that converts into leads or sales, not just traffic volume.                                </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how user behaviour changes across regions and industries. This allows us to refine targeting and messaging so your ads feel relevant and timely.                            </p>

                            <p className="">
                                We maintain full transparency in reporting. You’ll see where your budget is going, which campaigns are performing, and how your cost per acquisition improves over time. Instead of chasing short-term wins, we build scalable systems that deliver consistent returns.                                  </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Ad performance depends heavily on how your audience searches and decides. We’ve managed campaigns for e-commerce brands launching products, SaaS platforms acquiring trial users, and real estate firms generating high-value enquiries. For example, a fashion brand and a fintech app require completely different keyword intent and messaging, yet both benefit from structured campaigns that guide users from discovery to conversion.                                                                                </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If your goal is to turn advertising into a reliable growth channel, we can help. Partner with a results-focused <strong>google ads agency chennai</strong> working across Chennai, Tamil Nadu, and pan-India markets. Book a consultation to review your campaigns and get a clear plan to improve performance and ROI.                                                                                                 </p>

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