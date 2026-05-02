import Link from 'next/link';
import whitelogo from '../public/whitelogo.png';
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import Img from 'next/image';
import { FaFacebookF } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="footer">

            <div className="container">

                {/* GRID */}
                <div className="footer-grid">

                    {/* Company Info */}
                    <div className="footer-col">
                        <Img className='footerwhite-logo' src={whitelogo} alt="whitelogo Logo" />

                        <p className="footer-text font-12">
                            No 1, Murugambedu Rd, Kallikuppam,<br /> Ambattur, Chennai, Tamil Nadu 600053
                        </p>

                        <p className="footer-phone font-12">
                            <span className='font-14'>Phone : </span>
                            +91 72007 57271 </p>

                        <p className="footer-phone font-12 ">
                            <span className='font-14'>Email : </span>
                            infodigitalhype1@gmail.com <br />
                            <span className='font-14 mb-2'> </span>
                            sales.digitalhype@gmail.com                        </p>


                    </div>

                    {/* Company */}
                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li><Link href={"/"}>Home</Link></li>
                            <li><Link href="/about-us">About Us</Link></li>
                            <li><Link href="/case-studies">Case Studies</Link></li>
                            <li><Link href="/Portfolio">Portfolio</Link></li>
                            <li><Link href="/Blogpage">Blog</Link></li>
                            <li><Link href="/Contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul>
                            <li><Link href={"Services/seo-company-in-chennai"}>SEO</Link></li>
                            <li><Link href={"Services/social-media-marketing-agency-chennai"}>Social media marketing</Link></li>
                            <li><Link href={"Services/google-ads-agency-chennai"}>PPC advertising</Link></li>
                            <li><Link href={"Services/personal-branding-agency-chennai"}>Personal branding</Link></li>
                            <li><Link href={"Services/graphic-design-company-chennai"}>Graphic design & video editing</Link></li>
                            <li><Link href={"Services/video-production-company-chennai"}>Video production</Link></li>
                            <li><Link href={"Services/web-design-company-chennai"}>Web design & development</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="footer-col">
                        <ul className="">

                            <li><Link href={"Services/healthcare-seo-services-chennai"}>Healthcare SEO</Link></li>
                            <li><Link href={"Services/healthcare-social-media-marketing-chennai"}>Healthcare social media marketing</Link></li>
                            <li><Link href={"Services/healthcare-ppc-services-chennai"}>Healthcare PPC</Link></li>

                            <li><Link href={"Services/healthcare-video-editing-services-chennai"}>Healthcare video editing</Link></li>
                            <li><Link href={"Services/healthcare-video-production-company-chennai"}>Healthcare video production</Link></li>
                            <li><Link href={"Services/doctor-personal-branding-chennai"}>Doctor personal branding</Link></li>
                            <li><Link href={"Services/healthcare-website-development-chennai"}>Healthcare website design & development</Link></li>
                        </ul>
                    </div>

                </div>

                {/* BOTTOM */}
                <div className="footer-bottom">
                    <div className='row'>
                        <div className='col-md-6'>
                            <p className='font-12 text-start text-white mb-0'> <Link className='text-white' href={"/Privacypolicy"}>Privacy Policy</Link></p>

                        </div>

                        <div className='col-md-6'>
                            {/* social media links */}
                            <div className="social-links">
                                <a>
                                    <Link target='blank' href={"https://www.facebook.com/people/Digital-Hype-Digital-Marketing-Agency/61556804326809/"}><FaFacebookF /></Link>
                                </a>

                                <a >
                                    <Link target='blank' href={"https://www.instagram.com/digitalhypemarketing/?hl=en"}><FaInstagram /></Link>
                                </a>
                                <a >
                                    <Link target='blank' href={"https://in.linkedin.com/company/digital-hype-marketing-agency"}><FaLinkedinIn /></Link>
                                </a>
                            </div>

                        </div>

                    </div>

                </div>

                {/* copyright */}
                <div className="footer-copyright">
                    <p className="font-12 text-center mb-0">
                        &copy; {new Date().getFullYear()} digitalhype. All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}