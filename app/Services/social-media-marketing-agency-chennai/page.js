"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSEOchennaipage() {

    const steps = [
        {
            title: "Audit &amp; insights",
            desc: "We review your current profiles, competitors, and audience behaviour to identify gaps and opportunities.",
        },
        {
            title: "Strategy &amp; planning",
            desc: "  You get a clear roadmap covering content themes, posting frequency, and campaign direction.",
        },
        {
            title: "Content &amp; creatives",
            desc: " Our team produces high-quality visuals, videos, and captions aligned with your brand voice. ",
        },
        {
            title: " Campaign execution",
            desc: " We manage organic and paid campaigns with precise targeting and budget control.",
        },
        {
            title: "Performance tracking",
            desc: "We monitor engagement, leads, and conversions, refining strategies based on real data.",
        },
    ];

    const whatWeOfferContent = {
        intro: `Our approach to social media goes beyond posting and hoping for results. Through structured smm services chennai, we align your content, ads, and audience targeting with clear business goals.`,

        paragraphs: [
            ` We handle end-to-end social media management chennai, including content planning, creative
production, posting schedules, and community engagement. Every post is built with
intent—whether it’s to educate, convert, or build brand recall. For performance-driven growth, we
design and manage paid campaigns that optimise for leads, purchases, or app installs.`,

            `As an experienced instagram marketing agency chennai, we focus on platform-specific
strategies—short-form video, storytelling formats, and creator collaborations that increase visibility
and engagement. We also analyse performance continuously, so your campaigns improve over time
instead of staying static.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right social media marketing agency Chennai?",
            a: "Look for an agency that focuses on business results, not just content output. A good social media marketing agency Chennai will show clear strategies, measurable outcomes, and transparent reporting so you understand how your investment drives growth."
        },
        {
            q: "What services are included in smm services Chennai?",
            a: "SMM services Chennai usually include content creation, posting, ad campaign management, audience targeting, and performance tracking. Some agencies also offer influencer collaborations and video production to enhance engagement and reach."
        },
        {
            q: " How long does it take to see results from social media marketing?",
            a: " Organic growth can take a few months to build momentum, while paid campaigns can deliver faster results. The key is consistency and optimisation, as performance improves over time with better data and refined strategies."
        },
        {
            q: " Do I need an Instagram marketing agency Chennai specifically?",
            a: "If your audience is active on Instagram, working with an Instagram marketing agency Chennai can help you use platform-specific features like reels, stories, and collaborations effectively, improving both reach and engagement."
        },
        {
            q: "Is social media marketing suitable for all businesses?",
            a: " Yes, but the strategy differs. A social media marketing agency Chennai will tailor content and campaigns based on your audience, whether you’re selling products, generating leads, or building brand awareness."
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
                            Social media marketing agency Chennai
                        </h2>
                        {/* <p>Social media marketing agency Chennai that drives real engagement</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Social media marketing agency Chennai that drives real engagement</h1>
                <p className="font-13">
                    Posting regularly but seeing no real engagement or leads? As a results-focused <strong>social media
                        marketing agency chennai</strong>, we help your brand turn content into measurable growth. If your reach
                    is inconsistent, ads feel expensive, or followers don’t convert, the issue is usually strategy—not
                    effort. We bring clarity to what works, what doesn’t, and how to build a system that consistently
                    attracts the right audience.                           </p>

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
                                Social media only delivers results when it’s tied to business outcomes, not vanity metrics. As a

                                trusted social media marketing agency chennai, we focus on building systems that generate
                                consistent engagement, qualified leads, and repeat visibility.                                                </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how
                                audience behaviour varies across regions and platforms. This allows us to create campaigns that feel
                                relevant, not generic.                            </p>

                            <p className="">
                                We prioritise clarity and accountability. You’ll know what content is working, how your ads are
                                performing, and where your growth is coming from. Instead of chasing trends blindly, we build a
                                sustainable strategy that compounds results over time.                                                                                        </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Social media behaviour differs depending on how your customers discover and evaluate your
                                    offering. We’ve worked with e-commerce brands launching new collections, SaaS companies
                                    explaining complex products, and real estate firms generating high-intent leads. For instance, a
                                    beauty brand and a fintech app require entirely different messaging, yet both benefit from
                                    structured content and targeted campaigns that match audience intent at each stage.                                                                   </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you’re ready to turn search into a consistent growth channel, we’re here to help. Work with a results-driven <strong>seo company in chennai</strong> that understands both local and pan-India markets. Book a consultation, get a clear audit, and see exactly how your SEO can improve—before you commit.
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