import { IoLocationSharp } from "react-icons/io5";
import { IoIosMailUnread } from "react-icons/io";
import { MdOutlineAddIcCall } from "react-icons/md";

export default function Contact() {
    return (
        <>
            {/* banner section */}

            <section className="contact-banner">

                <div className="banner-overlay">

                    <div className="banner-content">

                        <span className="badge">CONTACT</span>

                        <h2>
                            Let’s Talk & Build Better <br />
                            Business Together
                        </h2>

                    </div>

                </div>

            </section>

            <section className="contact-section container">

                <div className="contact-container">

                    {/* LEFT SIDE */}
                    <div className="contact-left">

                        <div className="section-titile pb-0">
                            <ul>
                                <li><span>
                                    <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                                </span>Get in touch</li>
                            </ul>
                            <h2 className="text-center mb-5">Let’s understand your goals and build a clear growth plan</h2>
                            <p>Tell us about your business, your challenges, and what you want to achieve. You’ll get a practical strategy focused on improving visibility, generating leads, and driving measurable results.</p>
                        </div>


                        {/* ITEM 1 */}
                        <div className="contact-item">
                            <div>
                                <h4>Head Office</h4>
                                <p>No.1, Murugambedu Rd,<br /> West Balaji Nagar Extension,<br /> Kallikuppam, Ambattur,<br /> Chennai, Tamil Nadu 600053</p>
                            </div>
                            <div className="icon"><IoLocationSharp /></div>
                        </div>

                        {/* ITEM 2 */}
                        <div className="contact-item">
                            <div>
                                <h4>Let's Talk</h4>
                                <p>P1 : +91 94453 24806<br />P2 : +91 72007 57271</p>
                            </div>
                            <div className="icon">
                                <MdOutlineAddIcCall />
                            </div>
                        </div>

                        {/* ITEM 3 */}
                        <div className="contact-item border-0">
                            <div>
                                <h4>Email Support</h4>
                                <p>infodigitalhype1@gmail.com<br />sales.digitalhype@gmail.com</p>
                            </div>
                            <div className="icon"><IoIosMailUnread /></div>
                        </div>

                    </div>

                    {/* RIGHT SIDE FORM */}
                    <div className="contact-form">

                        <form>
                            <div className="form-grid">
                                <div>
                                    <label htmlFor="">Name <span className="color-red">*</span></label>
                                    <input required placeholder="e.g. John" />
                                </div>

                                <div>
                                    <label htmlFor="">Email <span className="color-red">*</span></label>
                                    <input placeholder="e.g. johndoe@yourmail.com" />
                                </div>

                                <div>
                                      <label htmlFor="">Brand Name <span className="color-red">*</span></label>
                                    <input required placeholder="e.g. John" />
                                   
                                </div>

                                <div>
                                    <label htmlFor="">Mobile <span className="color-red">*</span></label>
                                    <input placeholder="e.g. (+1) 234-567-8910" />
                                </div>
                            </div>

                            {/* DROPDOWN */}
                            <div className="mt-3">
                                <label>Services Interested <span className="color-red">*</span></label>
                                <select required className="full">
                                    <option value="">Select Service</option>

                                    <option>Digital Marketing</option>
                                    <option>Search Engine Optimization</option>
                                    <option>Social Media Marketing</option>
                                    <option>Pay-Per-Click Advertising</option>
                                    <option>Personal Branding</option>
                                    <option>Creative Design & Video Editing</option>
                                    <option>Video Production</option>
                                    <option>Web Design & Development</option>

                                    <option>Healthcare Digital Marketing</option>
                                    <option>Healthcare SEO</option>
                                    <option>Healthcare Social Media Marketing</option>
                                    <option>Healthcare PPC Advertising</option>
                                    <option>Doctor Personal Branding</option>
                                    <option>Healthcare Video Editing</option>
                                    <option>Healthcare Video Production</option>
                                    <option>Healthcare Website Development</option>
                                </select>
                            </div>

                            <div className="mt-3">
                                <label htmlFor="">Message</label>
                                <textarea placeholder="Write your message..."></textarea>
                            </div>

                            <button className="btn">Submit</button>
                        </form>

                    </div>

                </div>

            </section>

            {/* map section */}
            <section className="map-section container">
                <div className="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.411390875035!2d80.1688807!3d13.1364305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263d25553bac5%3A0x9b9bbda3c9f2c9ff!2sDigital%20Hype!5e0!3m2!1sen!2sin!4v1776525028640!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>                </div>
            </section>

        </>

    );
}