import abtimg from "../app/about-image.webp";
import Image from "next/image";
import { VscTools } from "react-icons/vsc";
import { HiOutlineDocument } from "react-icons/hi2";
import { RxPeople } from "react-icons/rx";



export default function About() {
    return (
        <>
            <section className="about-section">

                <div className="about-top">

                    {/* IMAGE */}
                    <div className="about-img">
                        <Image className="h-100" src={abtimg} alt="team" />

                        <div className="badge">
                            <div className="badge-inner">
                                <h2>2+</h2>
                            </div>

                            <svg viewBox="0 0 200 200" className="badge-svg">
                                <defs>
                                    <path
                                        id="circlePath"
                                        d="
        M 100,100
        m -65,0
        a 65,65 0 1,1 130,0
        a 65,65 0 1,1 -130,0
      "
                                    />
                                </defs>

                                <text fill="#fff" fontSize="12" letterSpacing="3">
                                    <textPath href="#circlePath">
                                        YEARS OF EXPERIENCE • YEARS OF EXPERIENCE •
                                    </textPath>
                                </text>
                            </svg>
                        </div>
                    </div>

                    {/* CONTENT */}
                    <div className="about-text">

                        <div className="section-titile pb-0">
                            <ul>
                                <li><span>
                                    <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                                </span>Who We Are</li>
                            </ul>
                            <h2 className="text-center mb-5">Your business doesn’t need more marketing activity—it needs measurable growth. </h2>
                        </div>
                        <p className="font-12">As a digital marketing agency in chennai, Digital Hype focuses on turning your online presence into a consistent source of leads, sales, and visibility.</p>

                        <p className="font-12">
                            Based in Chennai and working across Tamil Nadu & pan-India, you work with digital marketing experts in chennai who build strategies around performance and accountability. As a results driven marketing agency chennai and performance marketing agency chennai, every decision is aligned with outcomes you can track.                    </p>

                        <p className="font-12">
                            With 2+ years of experience, 5+ businesses supported, and a team of 6, your campaigns are managed by lead generation experts chennai and a creative marketing agency chennai focused on clarity, execution, and measurable results.                    </p>

                        <button className="btn">More About Us</button>
                    </div>

                </div>

                {/* FEATURES */}
                <div className="features">

                    <div className="feature">
                        <div className="icon">
                            <VscTools />
                        </div>
                        <div>
                            <h4>Results-Driven Strategy</h4>
                            <p>Every campaign is built to generate leads and measurable business growth—not just traffic or engagement.

                            </p>
                        </div>
                    </div>

                    <div className="feature">
                        <div className="icon">
                            <HiOutlineDocument />

                        </div>
                        <div>
                            <h4>Performance-Focused Execution</h4>
                            <p>Your budget is tracked, optimised, and scaled continuously to improve ROI and reduce wasted spend.</p>
                        </div>
                    </div>

                    <div className="feature">
                        <div className="icon">
                            <RxPeople />
                        </div>
                        <div>
                            <h4>Clear & Transparent Reporting</h4>
                            <p>You always know what’s working, what’s not, and how your marketing is driving real results.
                            </p>
                        </div>
                    </div>

                </div>

            </section>
        </>
    );
}