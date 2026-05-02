export default function Clientslogo() {

    const logos = [
        "/BLUEMOON CONSTRUC.png",
        "/DEEP POCKET.png",
        "/KID'S LOVE.png",
        "/NEXUS DENTAL.png",
        "/THE LAMECH.png",
        "/WALA WALL.png",
    ];

    return (
        <section className="clients-section">

            <div className="container">

                <div className="section-titile pb-0">
                    <ul>
                        <li><span>
                            <svg aria-hidden="true" class="e-font-icon-svg e-fas-dot-circle" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm80 248c0 44.112-35.888 80-80 80s-80-35.888-80-80 35.888-80 80-80 80 35.888 80 80z"></path></svg>
                        </span>CLIENTS</li>
                    </ul>
                    <h2 className="text-center mb-5">Brands that trust us</h2>
                    <p>Working with businesses across healthcare, e-commerce, SaaS, and service industries,
                        helping them turn digital marketing into measurable growth.</p>
                </div>

                {/* Logo Grid */}
                <div className="logo-grid">
                    {logos.map((logo, i) => (
                        <div key={i} className="logo-box">
                            <img src={logo} alt="client logo" />
                        </div>
                    ))}
                </div>

            </div>

        </section>
    );
}