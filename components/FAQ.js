"use client";
import { useState } from "react";

export default function FAQ() {

    const faqs = [
        {
            q: "What does a digital marketing agency in Chennai do?",
            a: "A digital marketing agency in Chennai helps you grow online through SEO, social media, paid ads, and website optimisation. The goal is to attract the right audience and convert them into leads or customers consistently."
        },
        {
            q: "How much does it cost to hire a digital marketing agency in Chennai?",
            a: "Pricing depends on your goals, competition, and required services. Most businesses start with ₹30,000 to ₹75,000 per month, depending on the scale of campaigns and platforms involved."
        },
        {
            q: "How long does it take to see results?",
            a: "Paid ads can generate leads within days, while SEO typically takes 3–6 months. Consistent optimisation improves results over time, making marketing more efficient and scalable."
        },
        {
            q: "Which industries do you work with?",
            a: "Strategies are built based on how your customers search and decide. Experience includes working with healthcare, e-commerce, SaaS, and service-based businesses with different growth goals."
        },
        {
            q: "Do you work with businesses outside Chennai?",
            a: "Yes, while based in Chennai, campaigns are managed across Tamil Nadu and pan-India markets. Strategies are adapted based on local and national audience behaviour."
        }
    ];

    // split into 2 columns
    const leftFaqs = faqs.slice(0, 3);
    const rightFaqs = faqs.slice(3, 6);

    const [openLeft, setOpenLeft] = useState(null);
    const [openRight, setOpenRight] = useState(null);

    return (
        <>
            <section className="faq-section">

                <div className="container">

                    {/* HEADER */}
                    <div className="section-titile pb-0">
                    <ul>
                        <li><span>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                        </span>HAVE QUESTIONS?</li>
                    </ul>
                    <h2 className="text-center mb-5">Frequently Asked Questions</h2>
                    <p> Get answers to common questions about our digital marketing services.</p>
                </div>                

                    <div className="faq-grid">

                        {/* LEFT COLUMN */}
                        <div>
                            {leftFaqs.map((item, i) => (
                                <div key={i} className="faq-item">
                                    <div
                                        className="faq-title"
                                        onClick={() => setOpenLeft(openLeft === i ? null : i)}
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