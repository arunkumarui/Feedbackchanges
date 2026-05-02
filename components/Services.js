"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { useRef } from "react";

import "swiper/css";
import "swiper/css/navigation";

export default function Services() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const services = [
        { title: "Video production", description: "Tell your brand story through videos that engage and convert viewers" },
        { title: "SEO", description: "Rank higher and attract people actively searching for your services" },
        { title: "Social media marketing", description: "Turn content into engagement, trust, and consistent inbound enquiries." },
        { title: "PPC advertising", description: "Generate immediate leads through targeted and optimised ad campaigns " },
        { title: "Personal branding", description: "Build authority that attracts clients before conversations even begin " },
        { title: "Graphic design & video editing", description: "Create visuals that capture attention and communicate your value clearly " },
    ];

    return (
        <section className="services-section homepage-service-section">
            <div className="services-wrapper">

                {/* LEFT SIDE */}
                <div className="services-left">

                    <div className="section-titile pb-0">
                        <ul>
                            <li><span>
                                <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                            </span>WHAT WE OFFER</li>
                        </ul>
                        <h2 className="text-center mb-5">Marketing services designed to generate leads and real growth</h2>
                        <p className="mb-0">                        From SEO to paid ads, your entire
                            growth system is built to work together across industries and platforms—not in silos.</p>
                    </div>
                </div>

                {/* RIGHT SIDE SLIDER */}
                <div className="services-right">

                    {/* Custom Arrow Buttons */}
                    <button ref={prevRef} className="custom-prev">&#8592;</button>
                    <button ref={nextRef} className="custom-next">&#8594;</button>

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={20}
                        slidesPerView={2.5}
                        loop={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onSwiper={(swiper) => {
                            // Re-init navigation after refs are attached
                            setTimeout(() => {
                                if (swiper.params?.navigation) {
                                    swiper.params.navigation.prevEl = prevRef.current;
                                    swiper.params.navigation.nextEl = nextRef.current;
                                    swiper.navigation.destroy();
                                    swiper.navigation.init();
                                    swiper.navigation.update();
                                }
                            });
                        }}
                    >
                        {services.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="service-card-new">
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                    <button>View More</button>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </div>
        </section>
    );
}