
export default function Portfolio() {

    return (
        <section className="section container">

            <h2 className="center">Featured Projects</h2>

            <div className="grid3" style={{ marginTop: '50px' }}>

                <div className="card">
                    <img src="/p1.jpg" style={{ width: '100%', borderRadius: '12px' }} />
                    <h3 style={{ marginTop: '10px' }}>Digital Campaign</h3>
                </div>

                <div className="card">
                    <img src="/p2.jpg" style={{ width: '100%', borderRadius: '12px' }} />
                    <h3 style={{ marginTop: '10px' }}>Marketing Strategy</h3>
                </div>

                <div className="card">
                    <img src="/p3.jpg" style={{ width: '100%', borderRadius: '12px' }} />
                    <h3 style={{ marginTop: '10px' }}>Brand Boost</h3>
                </div>

            </div>

        </section>
    )
}
