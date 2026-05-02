"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcarePBAPage() {

    const steps = [
        {
            title: "Positioning & clarity",
            desc: "We define your niche, audience, and personal brand message so your communication becomes focused.  ",
        },
        {
            title: "Profile optimisation ",
            desc: "Your LinkedIn and Instagram profiles are refined to reflect authority and credibility. ",
        },
        {
            title: "Content strategy",
            desc: "We create a structured plan covering topics, formats, and posting consistency.  ",
        },
        {
            title: "Content execution",
            desc: "Our team supports writing, design, and publishing to maintain quality and regularity. ",
        },
        {
            title: "Growth & refinement",
            desc: "We track engagement, audience response, and inbound opportunities to improve your strategy. ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Personal branding is not about posting more—it’s about saying the right things to the right audience. We build your positioning, messaging, and content system so your presence consistently communicates expertise and trust.`,

        paragraphs: [
            `Our <strong>linkedin branding services</strong> focus on optimising your profile, creating authority-driven content, and building a network that supports your goals. From thought leadership posts to strategic storytelling, your content is designed to attract attention and start conversations that matter.`,

            ` For visual platforms, we structure your <strong>instagram personal branding</strong> with content themes, reels strategy, and audience engagement that builds recognition over time. As a branding consultant chennai, we also define your tone, niche positioning, and content direction, ensuring your voice stays consistent across platforms. Everything is aligned with your business goals—whether that’s leads, partnerships, or visibility.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right personal branding agency Chennai?",
            a: "Look for an agency that focuses on strategy, not just content creation. A good personal branding agency Chennai will define your positioning, messaging, and audience clearly, ensuring your brand attracts the right opportunities instead of just increasing visibility."
        },
        {
            q: "What is included in LinkedIn branding services?",
            a: "LinkedIn branding services typically include profile optimisation, content strategy, post creation, and audience engagement. The goal is to position you as a credible authority in your field while attracting meaningful connections and business opportunities."
        },
        {
            q: "How long does personal branding take to show results?",
            a: "Personal branding is a long-term investment. You may start seeing engagement within weeks, but consistent authority and inbound opportunities usually build over a few months with regular, high-quality content and clear positioning."
        },
        {
            q: " Is Instagram personal branding useful for professionals?",
            a: " Yes, especially for visually driven industries or personal storytelling. Instagram personal branding helps you build relatability and reach a wider audience through reels, stories, and consistent content themes that support your professional image."
        },
        {
            q: "Can a personal branding agency Chennai help generate leads?",
            a: " Yes, when done correctly. A personal branding agency Chennai aligns your content and positioning with your business goals, helping you attract inbound leads, partnerships, and opportunities through consistent visibility and trust-building."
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
                            PBA
                        </h2>
                        {/* <p>Personal branding agency Chennai that builds trust and authority</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Personal branding agency Chennai that builds trust and authority</h1>
                <p className="font-13">
                    You know your expertise has value, but your online presence doesn’t reflect it. As a strategic <strong>personal branding agency chennai,</strong> we help you turn your experience into a clear, credible, and visible personal brand. If your content feels inconsistent, your profile lacks direction, or you’re not attracting the right opportunities, the issue is usually positioning—not effort.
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
                                A strong personal brand builds trust before any conversation begins. As a reliable personal branding agency chennai, we focus on creating visibility that attracts the right audience—clients, investors, or collaborators—without relying on constant outreach.
                            </p>

                            <p className="">
                                Our experience working across Chennai, Tamil Nadu, and pan-India markets helps us understand how professional audiences engage with content differently across platforms. This allows us to tailor your messaging so it resonates clearly.
                            </p>

                            <p className="">
                                We focus on consistency and clarity. Instead of random posts, you get a structured content system that builds authority over time. You’ll see how your presence evolves—from low visibility to becoming a recognised voice in your space.                            </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Your personal brand needs to reflect how your audience evaluates expertise. We’ve worked with founders, consultants, and professionals across e-commerce, SaaS, and finance, where credibility plays a key role in decision-making. For example, a real estate consultant and a fintech founder communicate differently, yet both benefit from clear positioning, structured content, and consistent visibility that builds trust.   </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If you’re ready to build a personal brand that attracts real opportunities, we can help. Partner with a focused <strong>personal branding agency chennai</strong> working across Chennai, Tamil Nadu, and pan-India markets. Book a consultation and get a clear roadmap to strengthen your online presence with purpose.                               </p>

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