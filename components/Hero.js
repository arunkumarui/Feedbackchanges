import hero from "../Public/wh1.webp"
import Image from "next/image";


export default function Hero() {
    return (
        <>
            <section className="container hero">

                <div>
                    <h1>

                         Digital <span>Marketing Agency </span>in Chennai focused on real business growth
                    </h1>

                    <p>
                        Get leads, sales, and growth with a data-driven marketing team</p>

                    <div style={{ marginTop: '30px', display: 'flex', gap: '20px' }}>
                        <button className="btn1">Get a free strategy call</button>
                        <button className="btn2">See our work</button>
                    </div>

                    <p>Built for businesses that want results—not just marketing activity
                        Trusted by 5+ growing brands across Tamil Nadu
                    </p>

                </div>

                <Image src={hero} className="h-auto" alt="Digital marketing strategy dashboard showing growth metrics" style={{ width: '100%', borderRadius: '20px' }} />

            </section>
        </>
    )
}
