import { TbWorld } from "react-icons/tb";
import { IoMdPhonePortrait } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { FaUserTag } from "react-icons/fa6";
import { GrSystem } from "react-icons/gr";
import { CgWebsite } from "react-icons/cg";
import { IoVideocamOutline } from "react-icons/io5";
import { LiaPhotoVideoSolid } from "react-icons/lia";
import { FaUserDoctor } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";


export default function Services() {
    const services = [
        {
            title: "SEO",
            description: "Rank higher and attract people actively searching for your services",
            variant: "light",
            icon: <IoIosSearch />,
        },
        {
            title: "Social media marketing",
            description: "Turn content into engagement, trust, and consistent inbound enquiries",
            variant: "dark",
            icon: <IoMdPhonePortrait />,
        },
        {
            title: "PPC advertising",
            description: "Generate immediate leads through targeted and optimised ad campaigns",
            variant: "dark",
            icon: <IoSettingsOutline />,
        },
        {
            title: "Personal branding",
            description: "Build authority that attracts clients before conversations even begin",
            variant: "dark",
            icon: <FaUserTag />,
        },
        {
            title: "Graphic design & video editing",
            description: "Create visuals that capture attention and communicate your value clearly",
            variant: "dark",
            icon: <GrSystem />,
        },
        {
            title: "Video production",
            description: "Tell your brand story through videos that engage and convert viewers",
            variant: "dark",
            icon: <IoVideocamOutline />,
        },
        {
            title: "Web Design & Development",
            description: "Build websites that guide visitors toward action and increase conversions",
            variant: "dark",
            icon: <CgWebsite />,
        },
        {
            title: "Healthcare SEO",
            description: "Help patients find your services when they search for treatments",
            variant: "dark",
            icon: <TbWorld />,
        },
        {
            title: "Healthcare Social Media Marketing",
            description: "Build trust through educational and consistent healthcare content",
            variant: "dark",
            icon: <IoMdPhonePortrait />,
        },
        {
            title: "Healthcare PPC Advertising",
            description: "Drive patient enquiries through high-intent ad campaigns",
            variant: "dark",
            icon: <IoSettingsOutline />,
        },
        {
            title: "Healthcare Video Editing",
            description: "Turn raw footage into clear, engaging patient-focused videos.",
            variant: "dark",
            icon: <LiaPhotoVideoSolid />,
        },
        {
            title: "Healthcare Video Production",
            description: "Create professional videos that build trust and explain treatments",
            variant: "dark",
            icon: <LiaPhotoVideoSolid />,
        },
        {
            title: "Doctor Personal Branding",
            description: "Position your expertise to attract the right patients",
            variant: "dark",
            icon: <FaUserDoctor />,
        },
        {
            title: "Healthcare Website Development",
            description: "Build patient-friendly websites that convert visits into bookings",
            variant: "dark",
            icon: <CgWebsite />,
        }
    ];

    return (
        <section className="services-section">

            <div className="services-container container pb-0">
                {/* Header */}

                <div className="section-titile pb-0">
                    <ul>
                        <li><span>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                        </span>What We Offer</li>
                    </ul>
                    <h2 className="text-center mb-5">Marketing services designed to<br /> generate leads and real growth</h2>

                    <p className="font-12">From SEO to paid ads, your entire <br />growth system is built to work together across industries and platforms—not in silos.</p>
                </div>

                {/* Services Grid */}
                <div className="services-grid mt-4">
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

                                <button className="learn-btn">Learn More →</button>
                            </div>
                        </div>
                    ))}
                </div>


            </div>
        </section>
    );
}