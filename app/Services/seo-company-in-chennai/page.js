"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareSEOchennaipage() {

    const steps = [
        {
            title: "Discovery & audit",
            desc: " We begin with a full audit of your website, competitors, and keyword landscape to identify what’s holding you back. ",
        },
        {
            title: "Strategy planning",
            desc: " You get a tailored roadmap covering technical fixes, content priorities, and ranking opportunities. ",
        },
        {
            title: "Execution",
            desc: " Our team implements on-page changes, creates content, and builds links systematically—not randomly. ",
        },
        {
            title: "Tracking & reporting",
            desc: "We track rankings, traffic, and conversions, giving you clear insights—not vanity metrics. ",
        },
        {
            title: "Continuous optimisation",
            desc: "SEO is never static. We refine strategies based on performance and algorithm updates.  ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Our SEO services are designed to grow your visibility, traffic, and revenue together—not in isolation. As a team delivering seo services chennai, we start by understanding your market, your buyers, and how search intent maps to your offerings.`,

        paragraphs: [
            ` We handle technical SEO to ensure your website is fast, crawlable, and structured correctly. Then we build a keyword strategy that targets both high-intent and long-tail opportunities. On-page optimisation aligns your pages with what users expect to see, while content strategy helps you publish pages that actually rank and convert.`,

            ` For businesses targeting nearby customers, our local <strong>seo services chennai</strong> strengthen your presence on maps, directories, and location-based searches. We also manage authority-building through high-quality backlinks, ensuring your brand earns trust with search engines and users alike. Everything is tracked, measured, and continuously improved.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right SEO company in Chennai?",
            a: "Look for a company that explains their process clearly, shows real results, and aligns SEO with business goals—not just rankings. A reliable SEO company in Chennai will offer audits, transparent reporting, and strategies tailored to your market, not generic packages."
        },
        {
            q: "How long does SEO take to show results?",
            a: "Most businesses start seeing measurable improvements within 3 to 6 months, depending on competition and current website health. Strong strategies build momentum over time, delivering consistent growth rather than short-term spikes."
        },
        {
            q: "What’s included in SEO services Chennai?",
            a: "SEO services Chennai typically include technical optimisation, keyword research, on-page SEO, content creation, and link building. Many agencies also provide local SEO, analytics tracking, and regular performance reports to measure progress and ROI."
        },
        {
            q: " Do I need local SEO services Chennai if I serve multiple cities?",
            a: "Yes, local SEO helps you rank in specific geographic searches, even if you operate across multiple locations. It ensures your business appears in map results and location-based queries where users are ready to take action."
        },
        {
            q: "Is SEO better than paid ads for long-term growth?",
            a: " SEO and paid ads serve different purposes. SEO builds long-term, sustainable traffic and brand authority, while ads provide immediate visibility. A strong strategy often combines both, but SEO delivers better cost efficiency over time."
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
                            SEO
                        </h2>
                        {/* <p>SEO company in Chennai that drives real business growth</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1>SEO company in Chennai that drives real business growth</h1>
                <p className="font-13">
                    Getting found online shouldn’t feel unpredictable. As an experienced <strong>seo company in chennai</strong>, we help your business attract qualified traffic, not just clicks that go nowhere. If your rankings fluctuate, leads are inconsistent, or your competitors dominate search results, it’s usually a strategy gap—not a budget issue. We fix that with clear, measurable SEO built around how your customers actually search.                </p>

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
                                SEO only works when it aligns with business outcomes. As a trusted <strong>seo expert in chennai</strong>, we focus on what drives measurable growth—qualified leads, higher conversion rates, and sustainable rankings.                            </p>

                            <p className="">
                                Our team has experience working across Chennai, Tamil Nadu, and pan-India markets, understanding how regional search behaviour differs from national trends. That means your strategy isn’t generic—it’s tailored to how your customers actually search.
                            </p>

                            <p className="">
                                We don’t chase shortcuts or outdated tactics. Instead, we build long-term visibility through strong technical foundations, relevant content, and ethical link-building. You’ll always know what we’re doing and why, with reporting that connects SEO efforts directly to business results.                                                           </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Your SEO strategy needs to reflect how your customers search, whether they’re browsing products, comparing services, or researching decisions. We’ve worked with e-commerce brands, SaaS platforms, and real estate firms where search intent varies widely—from product discovery to high-value conversions. For example, a clothing brand and a CRM software company require entirely different keyword approaches, yet both benefit from structured SEO that captures demand at the right stage.                                      </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you’re ready to turn search into a consistent growth channel, we’re here to help. Work with a results-driven <strong>seo company in chennai</strong> that understands both local and pan-India markets. Book a consultation, get a clear audit, and see exactly how your SEO can improve—before you commit.                                                             </p>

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