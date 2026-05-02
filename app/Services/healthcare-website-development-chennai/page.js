"use client";
import { useState } from "react";
import abtimg from "../../../Public/serv-img.jpg";
import Image from "next/image";

export default function HealthcareWDPage() {

    const steps = [
        {
            title: "Discovery & planning",
            desc: "We understand your services, audience, and goals to define a clear website structure. ",
        },
        {
            title: "Wireframing & design",
            desc: "We create layouts focused on usability, clarity, and patient experience. ",
        },
        {
            title: "Development",
            desc: "Your website is built using scalable technologies with clean and reliable code.  ",
        },
        {
            title: "Testing & optimisation",
            desc: "We test speed, responsiveness, and functionality across devices and browsers.  ",
        },
        {
            title: "Launch & support",
            desc: "Your site goes live with ongoing support to ensure smooth performance and updates.  ",
        },
    ];

    const whatWeOfferContent = {
        intro: `Healthcare websites need to balance clarity, trust, and usability. Our approach ensures your website communicates your expertise while making it simple for patients to navigate and book.`,

        paragraphs: [
            `We specialise in <strong>hospital website design chennai</strong>, creating structured websites that present multiple specialties, services, and information clearly. From department pages to appointment flows, everything is organised to guide patients efficiently.`,

            ` Our clinic <strong>website design</strong> focuses on simplicity and local visibility, helping patients quickly find treatments, contact details, and booking options. For individual practitioners, our <strong>doctor website development</strong> ensures your profile, experience, and services are presented clearly, building trust before the first consultation.`,

            `Every website is designed to be fast, mobile-responsive, and SEO-ready, ensuring it performs well across devices and search platforms. We also integrate essential features like appointment forms, call tracking, and patient enquiry systems.`,

        ],
    };

    // FAQ
    const faqs = [
        {
            q: "How do I choose the right healthcare website development service in Chennai?",
            a: "Look for a team that understands patient behaviour and healthcare communication. The right healthcare website development Chennai service will focus on usability, speed, and clear structure to ensure your website converts visitors into enquiries."
        },
        {
            q: "What is included in hospital website design Chennai?",
            a: "Hospital website design Chennai includes structuring multiple departments, service pages, appointment systems, and clear navigation. It ensures patients can easily find information and book consultations without confusion."
        },
        {
            q: "Do I need a separate clinic website design?",
            a: " Yes, clinic website design focuses on simplicity and local search visibility. It ensures patients can quickly understand your services, contact you, and book appointments without unnecessary steps."
        },
        {
            q: " Why is doctor website development important?",
            a: " Doctor website development helps showcase your qualifications, experience, and services clearly. It builds trust and makes it easier for patients to choose you for consultations."
        },
        {
            q: "How long does it take to develop a healthcare website?",
            a: " Most healthcare websites take 3 to 6 weeks depending on complexity. This includes planning, design, development, testing, and final launch to ensure everything works smoothly."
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
                            Healthcare website development
                        </h2>
                        {/* <p>Healthcare website development Chennai that converts patients</p> */}
                    </div>
                </div>
            </section>

            {/* What we offer */}

            <section className="container whatwe-offert-servicepage">
                <h1 className="hd-text">Healthcare website development Chennai that converts patients</h1>
                <p className="font-13">
                    Patients often visit your website before booking an appointment—but if your site is slow, unclear, or outdated, they leave. With focused <strong>healthcare website development chennai,</strong> we build websites that make it easy for patients to understand your services and take action. If your website isn’t generating enquiries, the issue is usually structure and user experience—not your expertise.                </p>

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
                                Your website is often the first interaction patients have with your brand. With focused <strong>healthcare website development chennai,</strong> we ensure that interaction builds trust and encourages action.                            </p>

                            <p className="">
                                Our experience across Chennai, Tamil Nadu, and pan-India markets helps us understand how patients search for healthcare services and what they expect from a website. This allows us to design experiences that feel clear and reliable.                            </p>

                            <p className="">
                                We focus on usability and performance. Instead of cluttered layouts, we build structured websites that guide patients from information to booking. This improves engagement, reduces drop-offs, and increases patient enquiries consistently.                                </p>

                            {/* SUB SECTION */}
                            <div className="mt-4">
                                <h5 className="">Built for your industry</h5>
                                <p className="">
                                    Healthcare websites need to simplify complex information. We’ve built platforms for hospitals managing multiple specialties, clinics offering focused treatments, and diagnostic centres serving local communities. For example, a dental clinic and a physiotherapy centre require different layouts, yet both benefit from clear navigation and structured content that helps patients make decisions confidently.                                       </p>
                            </div>

                        </div>

                        {/* RIGHT CTA CARD */}
                        <div className="col-lg-4">
                            <div className="cta-card">

                                <h5 className="mb-3">Let’s get started</h5>

                                <p className="small">
                                    If your website needs to attract, inform, and convert patients effectively, we’re here to help. Partner with a trusted provider of <strong>healthcare website development chennai</strong> serving Chennai, Tamil Nadu, and pan-India clients. Book a consultation and build a website that supports your growth.                                                       </p>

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