"use client";

import { useEffect } from "react";
import Image from "next/image";
import testleft from "../app/test-left.webp";

export default function Testimonials() {

    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const testimonials = [
        {
            name: "Karthikeyan Nagarajan",
            location: "Local Guide",
            img: "/Team-7.jpg",
            text: "I recently had the opportunity to work with Digital Hype, and I am thoroughly impressed with their professionalism and results-driven approach. The team is knowledgeable, creative, and always up-to-date with the latest digital marketing trends. They helped us improve our online presence significantly, with a noticeable increase in traffic and conversions. I highly recommend Digital Hype to anyone looking for reliable and effective digital marketing services!"
        },
        {
            name: "SriJith",
            location: "Local Guide",
            img: "/Team-7.jpg",
            text: "Last 6 month working for my promotion in social media,services and cost r best ,takecare leads generate, I am fully satisfied for paid amount"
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

    return (
        <section className="container testimonials-section">

            <div className="testimonial-layout">

                {/* LEFT IMAGE */}
                <div className="left-col">
                    <Image
                        src={testleft}
                        alt="test"
                        width={500}
                        height={400}
                    />
                </div>

                {/* RIGHT CONTENT */}
                <div>

                     
                    <div className="section-titile pb-0">
                    <ul>
                        <li><span>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                        </span>Testimonials</li>
                    </ul>
                    <h2 className="text-center mb-5"> Results that businesses actually see</h2>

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
    );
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