export default function Howwework() {
    const steps = [
        {
            title: "Discovery call",
            desc: "We understand your business, audience, and current challenges to identify gaps and opportunities that impact your growth.",
        },
        {
            title: " Strategy & audit",
            desc: "You receive a clear plan covering SEO, ads, content, and website improvements aligned with your business goals.",
        },
        {
            title: "Execution",
            desc: "Campaigns are launched across search, social, and web platforms with structured implementation and ongoing adjustments.",
        },
        {
            title: "Reporting & growth",
            desc: "Performance is tracked continuously, and strategies are refined to improve results and scale what works.",
        },
    ];

    return (
        <section className="how-section py-5">
            <div className="container">
                

                 <div className="section-titile pb-0">
                    <ul>
                        <li><span>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                        </span>HOW WE WORK (PROCESS)</li>
                    </ul>
                    <h2 className="text-center mb-5">A clear process that turns strategy into measurable growth</h2>
                 </div> 

               

                <div className="mt-4">
                    {steps.map((step, index) => (
                        <div key={index} className="card mb-3 p-3 how-card">
                            <div className="d-flex gap-3">

                                <div className="step-circle">
                                    {index + 1}
                                </div>

                                <div>
                                    <h5 className="fw-bold">{step.title}</h5>
                                    <p className="text-muted mb-0">
                                        {step.desc}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}