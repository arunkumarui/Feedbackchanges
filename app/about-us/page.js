"use client";

import abtimg from "/app/about-image.webp";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io";
import { useEffect, useState } from "react";
import { FaChartLine, FaLayerGroup, FaComments } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { IoMdPhonePortrait } from "react-icons/io";
import { CgWebsite } from "react-icons/cg";
import { SiGoogletagmanager } from "react-icons/si";
import { IoMagnet } from "react-icons/io5";
import { GrDocumentPerformance } from "react-icons/gr";
import { HiOutlineChatBubbleOvalLeftEllipsis } from "react-icons/hi2";








export default function AboutUs() {

    const faqs = [
        {
            q: "Who is Digital Hype and what do they specialise in?",
            a: "Digital Hype is a performance-focused agency known as the best digital marketing agency in Chennai for businesses seeking measurable growth. The focus is on SEO, paid ads, content, and lead generation systems that drive real results—not just marketing activity."
        },
        {
            q: "Where is Digital Hype based and do they work outside Chennai?",
            a: "Digital Hype is based in Chennai and works with businesses across Tamil Nadu and pan-India markets. Campaigns are adapted to both local and national audiences depending on your business goals."
        },
        {
            q: "How long has Digital Hype been in business?",
            a: "Digital Hype was founded in 2024 and has 2+ years of experience working with growing businesses. Despite being relatively new, the focus on measurable results has helped build strong client relationships quickly."
        },
        {
            q: "What industries does Digital Hype work with?",
            a: " Digital Hype works with businesses across industries including e-commerce, SaaS, healthcare, real estate, and service-based businesses, adapting strategies based on how each audience searches and makes decisions."
        },
        {
            q: "What makes Digital Hype different from other agencies?",
            a: "As the best digital marketing agency in Chennai, Digital Hype focuses on measurable outcomes, transparent reporting, and structured strategies. Every campaign is tracked, optimised, and aligned with business results rather than just impressions or clicks."
        }
    ];

    // split into 2 columns
    const leftFaqs = faqs.slice(0, 3);
    const rightFaqs = faqs.slice(3, 6);

    const [openLeft, setOpenLeft] = useState(null);
    const [openRight, setOpenRight] = useState(null);

    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const testimonials = [
        {
            name: "Karthikeyan Nagarajan",
            location: "Local Guide",
            img: "/Team-7.jpg",
            text: "I recently had the opportunity to work with Digital Hype, and I am thoroughly impressed with their professionalism and results-driven approach..."
        },
        {
            name: "SriJith",
            location: "Local Guide",
            img: "/Team-7.jpg",
            text: "Last 6 month working for my promotion in social media, services and cost are best..."
        },
        {
            name: "William Hall",
            location: "Bandung",
            img: "/Team-7.jpg",
            text: "Working with Webobuzz was smooth from start to finish..."
        },
        {
            name: "John Doe",
            location: "Chennai",
            img: "/Team-7.jpg",
            text: "Working with Webobuzz was smooth from start to finish..."
        }
    ];

    const stats = [
        { value: 2, suffix: "+", label: "Years Experience" },
        { value: 5, suffix: "+", label: "Businesses Supported" },
        { value: 6, suffix: "", label: "Team Members" },
        { value: 150, suffix: "+", label: "Campaigns Managed" },
        { value: 3, suffix: "+", label: "Industries Served" },
    ];

    const [counts, setCounts] = useState(stats.map(() => 0));

    useEffect(() => {
        const interval = setInterval(() => {
            setCounts((prev) =>
                prev.map((count, i) =>
                    count < stats[i].value ? count + 1 : count
                )
            );
        }, 20);

        return () => clearInterval(interval);
    }, []);

    const teamData = [
        {
            name: "James Weathers",
            role: "Founder & Strategist",
            img: "/Team4.webp",
        },
        {
            name: "Helen McKelvey",
            role: "SEO & Performance",
            img: "/Team3.webp",
        },
        {
            name: "George Gonzalez",
            role: "Advertising Specialist",
            img: "/Team2.webp",
        },
    ];

    const services = [
        {
            title: "SEO",
            description: "Improve visibility and attract high-intent traffic that converts into consistent enquiries.",
            variant: "light",
            icon: <IoIosSearch />,
        },
        {
            title: "Social media marketing",
            description: "Turn content into engagement, trust, and inbound leads across platforms.",
            variant: "dark",
             icon: <IoMdPhonePortrait />,
        },
        {
            title: "Google Ads management",
            description: "Generate immediate leads through targeted campaigns built for conversions, not clicks.",
            variant: "dark",
            icon: <SiGoogletagmanager />,
        },
        {
            title: "Website development",
            description: "Build fast, structured websites designed to convert visitors into enquiries.",
            variant: "dark",
           icon: <CgWebsite />,
            
        },
        {
            title: "Lead generation systems",
            description: "Create predictable pipelines that bring in qualified leads consistently.",
            variant: "dark",
            icon: <IoMagnet />,
        },
        {
            title: "Performance marketing",
            description: "Optimise campaigns continuously to improve ROI and reduce wasted spend.",
            variant: "dark",
            icon: <GrDocumentPerformance />,
        },
        {
            title: "Creative services",
            description: "Design visuals and videos that communicate clearly and capture attention.",
            variant: "dark",
            icon: <HiOutlineChatBubbleOvalLeftEllipsis />,
        }
    ];

    const uspData = [
        {
            icon: <FaChartLine />,
            title: "Results you can measure",
            desc: "Every campaign is built around tracking real outcomes—leads, conversions, and ROI. You don’t just see activity; you see what’s working and what needs improvement, with clear performance insights.",
        },
        {
            icon: <FaLayerGroup />,
            title: "Experience across industries",
            desc: "From e-commerce and SaaS to healthcare and real estate, strategies are adapted to how your audience searches, evaluates, and makes decisions—ensuring relevance across different business models.",
        },
        {
            icon: <FaComments />,
            title: "Transparent communication",
            desc: "You know exactly what’s being done, why it’s being done, and what results it is producing. No unclear reports or hidden work—just clear, consistent updates.",
        },
    ];

    const processData = [
        {
            step: "01",
            title: "Discovery & Audit",
            desc: "Your business, audience, and current marketing are analysed to identify gaps, opportunities, and areas affecting performance. You get clarity on what needs to change and why.",
        },
        {
            step: "02",
            title: "Strategy & Planning",
            desc: "A structured plan is created covering SEO, ads, content, and website improvements—aligned with your business goals and growth targets.",
        },
        {
            step: "03",
            title: "Execution & Delivery",
            desc: "Campaigns are launched and managed across platforms with continuous adjustments to improve performance and efficiency.",
        },
        {
            step: "04",
            title: "Reporting & Optimisation",
            desc: "You receive clear reports showing what’s working, with ongoing improvements to scale results and reduce wasted spend.",
        },
    ];


    return (

        <>
            {/* banner section */}

            <section className="contact-banner">

                <div className="banner-overlay">

                    <div className="banner-content">

                        <span className="badge"> About Us</span>

                        <h2>

                            About Digital Hype — best digital marketing agency in Chennai

                        </h2>

                    </div>

                </div>

            </section>

            <section className="about-section pb-5">

                <div className="about-top">

                    {/* IMAGE */}
                    <div className="about-img">
                        <Image className="h-100" src={abtimg} alt="team" />
                    </div>

                    {/* CONTENT */}
                    <div className="about-text">

                        <div className="section-titile pb-0">
                            <ul>
                                <li><span>
                                    <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                                </span>Who We Are</li>
                            </ul>
                        </div>

                        <p className="font-12">
                            Your business doesn’t need more marketing activity—it needs measurable growth. As the <strong>best digital marketing agency in chennai</strong>, Digital Hype helps you turn your online presence into a consistent source of leads, sales, and visibility. Based in Chennai and working across Tamil Nadu & Pan India, you work with <strong>digital marketing experts in chennai, a results driven marketing agency chennai,</strong> and a <strong>performance marketing agency chennai</strong> focused on outcomes you can track
                        </p>

                        <p className="font-12">With 2+ years of experience, 5+ businesses supported, and a team of 6, your campaigns are handled <strong>by lead generation experts chennai and a creative marketing agency chennai</strong> that prioritises clarity, execution, and results.</p>


                    </div>

                </div>

            </section>

            <section class="mv-section">
                <div class="container">

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Mission & Vision</li>
                        </ul>
                        <h2 className="text-center mb-5">
                            Driven by purpose. <br />Defined by accountability.
                        </h2>
                    </div>



                    <div class="row g-4">

                        <div class="col-md-6">
                            <div class="mv-card h-100">
                                <span class="mv-tag text-primary">Mission</span>
                                <h3 class="mv-title">Result-Focused Growth</h3>
                                <p class="font-12">
                                    To deliver result-focused digital marketing that drives measurable
                                    growth for businesses across Chennai, Tamil Nadu & Pan India,
                                    ensuring every strategy, decision, and rupee invested is transparent,
                                    accountable, and aligned with real outcomes.
                                </p>
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="mv-card h-100">
                                <span class="mv-tag text-purple">Vision</span>
                                <h3 class="mv-title">Trusted Growth Partner</h3>
                                <p class="font-12">
                                    To become the agency businesses trust for consistent results—where
                                    Digital Hype is the first call for growth, driven by proven outcomes
                                    across Chennai and beyond.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            <section class="story-section">
                <div class="container">


                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Our story / Journey</li>
                        </ul>
                        <h2 className="text-center mb-5">
                            Built from the need for real <br />marketing results
                        </h2>
                    </div>

                    <div class="story-timeline">

                        <div class="story-item">
                            <div class="story-number">01</div>
                            <div class="story-content">
                                <p>
                                    Digital Hype started in 2024 with a simple observation—most businesses
                                    were spending on marketing without knowing what it was actually delivering.
                                    Campaigns looked active, but leads were inconsistent, and results were unclear.
                                </p>
                            </div>
                        </div>

                        <div class="story-item">
                            <div class="story-number">02</div>
                            <div class="story-content">
                                <p>
                                    Our founder built Digital Hype to change that. Instead of offering more services, the focus was on building systems that track, measure, and improve performance continuously. Early projects were small but focused—helping businesses fix gaps in visibility, targeting, and conversions.
                                </p>
                            </div>
                        </div>

                        <div class="story-item mb-0">
                            <div class="story-number">03</div>
                            <div class="story-content">
                                <p>
                                    Today, with a growing team of 6 and clients across Chennai, Tamil Nadu & pan-India, Digital Hype continues to operate with the same principle: if it can’t be measured, it shouldn’t be done.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            <section className="services-section aboutpage-service-section">

                <div className="services-container container">
                    {/* Header */}

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>SERVICES OVERVIEW</li>
                        </ul>
                        <h2 className="text-center mb-5">Performance-focused services built by digital marketing experts in chennai</h2>

                        <p className="font-12">Your growth system is built across SEO, ads, content, and websites—aligned to generate leads, improve conversions, and scale sustainably.</p>
                    </div>

                    {/* Services Grid */}
                    <div className="services-grid mt-4 mb-0">
                        {services.map((service, index) => (
                            <div className="service-border">
                                <div key={index} className={`service-card ${service.variant}`}>
                                    <div className="service-card-shape">
                                        <div className="service-icon">{service.icon}</div>
                                    </div>

                                    <div>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>

                                    {/* Hide button for last 3 cards */}
                                    {index < services.length - 3 && (
                                        <button className="learn-btn">Learn More →</button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="usp-section py-5">
                <div className="container text-center">



                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Why Choose Us</li>
                        </ul>
                        <h2 className="text-center mb-5">
                            What makes your marketing <br />actually deliver results
                        </h2>
                    </div>

                    <div className="row g-4 mt-3">
                        {uspData.map((item, i) => (
                            <div className="col-md-4" key={i}>
                                <div className="usp-card">
                                    <div className="usp-icon">{item.icon}</div>
                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="team-section">
                <div className="container text-center">

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>MEET OUR EXPERTS</li>
                        </ul>
                        <h2 className="text-center mb-5">The people behind your growth strategy</h2>
                        <p className="font-12">
                            A focused team that works closely with you to build, execute, and improve your marketing consistently.
                        </p>
                    </div>



                    <div className="row g-4">
                        {teamData.map((member, i) => (
                            <div className="col-md-4" key={i}>
                                <div className="team-card">

                                    <div className="team-img">
                                        <img src={member.img} alt={member.name} />

                                        <div className="team-overlay">
                                            <div className="social-icons">
                                                <span><FaFacebookF /></span>
                                                <span><FaXTwitter /></span>
                                                <span><IoLogoInstagram /></span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="team-info">
                                        <h5>{member.name}</h5>
                                        <p>{member.role}</p>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="stats-section">
                <div className="container text-center">


                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Achievements & Stats</li>
                        </ul>
                        <h2 className="text-center mb-5">Numbers that reflect real progress</h2>

                    </div>

                    <div className="row g-4 justify-content-center">
                        {stats.map((item, i) => (
                            <div className="col-6 col-md-3 col-lg-2" key={i}>
                                <div className="stat-card">
                                    <h3>
                                        {counts[i]}
                                        {item.suffix}
                                    </h3>
                                    <p>{item.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="process-section py-5">
                <div className="container text-center">

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>Our process</li>
                        </ul>
                        <h2 className="text-center mb-5"> A clear process that <br />drives consistent growth</h2>

                    </div>

                    <div className="row g-4 mt-3">
                        {processData.map((item, i) => (
                            <div className="col-md-6" key={i}>
                                <div className="process-card">

                                    <div className="process-number">{item.step}</div>

                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="container testimonials-section test-abt-section">

                <div className="testimonial-layout">

                    {/* RIGHT CONTENT */}
                    <div>
                        <div className="section-titile pb-0">
                            <ul>
                                <li><span>
                                    <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                                </span>Testimonials</li>
                            </ul>
                            <h2 className="text-center mb-5"> Results our clients actually<br /> experience</h2>

                        </div>

                        {/* 🔥 CAROUSEL */}
                        <div
                            id="testimonialCarousel"
                            className="carousel slide"
                            data-bs-ride="carousel"
                            data-bs-interval="3000"
                        >

                            <div className="carousel-inner">

                                {testimonials.map((t, i) => (
                                    <div
                                        key={i}
                                        className={`carousel-item ${i === 0 ? "active" : ""}`}
                                    >
                                        <div className="testimonial-row">
                                            <TestimonialCard t={t} />
                                        </div>
                                    </div>
                                ))}

                            </div>

                            {/* ✅ ARROWS */}
                            <button
                                className="carousel-control-prev custom-arrow"
                                type="button"
                                data-bs-target="#testimonialCarousel"
                                data-bs-slide="prev"
                            >
                                ‹
                            </button>

                            <button
                                className="carousel-control-next custom-arrow"
                                type="button"
                                data-bs-target="#testimonialCarousel"
                                data-bs-slide="next"
                            >
                                ›
                            </button>

                        </div>

                    </div>

                </div>

            </section>

            <section className="container call-section call-abt-section">

                <div className="parent">

                    <div>
                        <h2 className="mb-2">Ready to turn your marketing into a growth system?</h2>
                        <p className="font-12">Free consultation · No commitment · Response within 24 hours</p>
                    </div>
                    <div className="d-flex gap-2">
                        <button className="btn purple white-space">Get your growth plan</button>
                        <button className="btn purple white-space">View our case studies</button>
                    </div>

                </div>

            </section>

            <section className="faq-section">

                <div className="container">

                    {/* HEADER */}
                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>FAQ </li>
                        </ul>
                        <h2 className="text-center mb-5">Frequently Asked Questions</h2>
                        {/* <p> Get answers to common questions about our digital marketing services.</p> */}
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
    )
}


/* 🔥 CARD */
function TestimonialCard({ t }) {
    return (
        <div className="testimonial-card">

            <div className="stars">★★★★★</div>

            <p>"{t.text}"</p>

            <div className="user">
                <img src={t.img} alt="user" />
                <div>
                    <strong>{t.name}</strong>
                    <br />
                    <span>{t.location}</span>
                </div>
            </div>

        </div>
    );
}