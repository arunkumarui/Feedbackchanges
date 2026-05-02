import { FaCircleCheck } from "react-icons/fa6";
import { MdOutlineArrowOutward } from "react-icons/md";

export default function Pricing() {
    const pricingData = [
        {
            name: "Build Your Presence",
            price: "₹30,000",
            description:
                "For new practices, clinics, and businesses ready to establish a strong digital foundation.",
            buttonColor: "success",
            headerBg: "primary",
            recommended: false,
            features: {
                SEO: [
                    "On-page SEO (up to 8 pages)",
                    "Keyword research & mapping",
                    "Monthly SEO performance report",
                    "Technical SEO audit",
                ],
                "SOCIAL MEDIA (SMM)": [
                    "8 posts/month (Instagram + Facebook)",
                    "6 reel edits/month (footage by client)",
                    "Monthly content calendar",
                    "Engagement & comment handling",
                ],
                "PPC – META & GOOGLE ADS": [
                    "2 campaign strategy, setup & launch",
                    "Audience targeting",
                    "Monthly ad performance report",
                    "A/B testing",
                ],
                "GOOGLE BUSINESS PROFILE": [
                    "Profile setup & optimisation",
                    "Weekly posts (2/week)",
                    "Review management",
                ],
            },
        },
        {
            name: "Growth Plan",
            price: "₹45,000",
            description:
                "For growing clinics, hospitals & brands ready to scale visibility and accelerate acquisition.",
            buttonColor: "primary",
            headerBg: "success",
            recommended: true,
            features: {
                SEO: [
                    "On-page SEO (up to 15 pages)",
                    "Keyword research & mapping",
                    "Technical SEO audit & fixes",
                    "Monthly SEO performance report",
                ],
                "SOCIAL MEDIA (SMM)": [
                    "12 posts/month (Instagram, Facebook, LinkedIn)",
                    "8 reel edits/month",
                    "Content calendar + strategy",
                    "Engagement & comment handling",
                ],
                "PPC – META & GOOGLE ADS": [
                    "3 campaign setup & launch",
                    "A/B testing",
                    "Performance optimisation",
                    "Bi-weekly reporting",
                ],
                "GOOGLE BUSINESS PROFILE": [
                    "Profile optimisation",
                    "Weekly posts (3/week)",
                    "Review management & responses",
                ],
            },
        },
        {
            name: "Full Scale Dominance",
            price: "₹55,000",
            description:
                "For established brands that demand full-funnel digital dominance.",
            buttonColor: "success",
            headerBg: "primary",
            recommended: false,
            features: {
                SEO: [
                    "Unlimited pages SEO",
                    "Competitor analysis",
                    "Full technical SEO",
                    "Weekly reporting",
                ],
                "SOCIAL MEDIA (SMM)": [
                    "15 posts/month",
                    "10 reel edits",
                    "Content calendar",
                    "Community growth",
                ],
                "PPC – META & GOOGLE ADS": [
                    "5 campaigns",
                    "Advanced A/B testing",
                    "Performance optimisation",
                    "Dedicated manager",
                ],
                "GOOGLE BUSINESS PROFILE": [
                    "Full optimisation",
                    "Daily posts",
                    "Reputation management",
                ],
            },
        },
    ];

    return (
        <section className="container py-5 pricing-section">

            <div className="section-titile pb-0">
                <ul>
                    <li><span>
                        <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                    </span>Pricing Plans</li>
                </ul>
                <h2 className="text-center mb-5"> Flexible pricing built around your<br />
                    business growth goals</h2>

                <p>Choose a plan that matches your stage. Every plan focuses on measurable outcomes and scalable growth.</p>

                <p>No hidden fees. Clear reporting. Cancel anytime.</p>
            </div>

            <div className="row g-4">
                {pricingData.map((plan, index) => (
                    <div className="col-md-4" key={index}>
                        <div
                            className={`card h-100 p-3 pricing-card ${plan.recommended ? "recommended border-success" : ""
                                }`}
                        >
                            {/* Badge */}
                            {plan.recommended && (
                                <span className="badge bg-success mb-2">Recommended</span>
                            )}

                            {/* Header */}
                            <div className={`bg-${plan.headerBg} text-white p-3 rounded`}>
                                <h5>{plan.name}</h5>
                                <p className="small">{plan.description}</p>
                            </div>

                            {/* Price */}
                            <h2 className="mt-3">
                                {plan.price} <small>/month</small>
                            </h2>
                            <p className="small text-muted">Ad spend not included</p>

                            {/* FEATURES */}
                            <div className="mt-2">
                                {Object.entries(plan.features).map(([category, items], i) => (
                                    <div key={i} className="mb-3">
                                        <h6 className="category-title">{category}</h6>

                                        <ul className="list-unstyled">
                                            {items.map((item, j) => (
                                                <li key={j} className="d-flex gap-2">
                                                    <FaCircleCheck className="text-success mt-1" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            {/* Button */}
                            <button
                                className={`btn btn-${plan.buttonColor} mt-auto rounded-pill`}
                            >
                                Get Started <MdOutlineArrowOutward />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div>
                <p className="font-12 mt-3">Important: Ad spend (Meta & Google ad recharge) is not included in any plan and will be charged separately. Video production & professional shoots are also not included and billed separately.</p>
            </div>
        </section>
    );
}