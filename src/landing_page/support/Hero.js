import React from 'react'

function Hero() {
    return ( 
        <section id='supportHero'>

            <div className="support-container d-flex justify-content-between">
                <h5>Support Portal</h5>
                <a href=''>Track Tickets</a>
            </div>

            <div className="support-container row mt-5">

                <div className='col-md-7'>
                    <h1 className='hero-title'>
                        Search for an answer or browse help topics to create a ticket
                    </h1>

                    <input 
                        className="search-box"
                        placeholder='Eg: how do I activate F&O, why is my order getting rejected..'
                    />

                    <div className="quick-links">
                        <a href="">Track account opening</a>
                        <a href="">Track segment activation</a>
                        <a href="">Intraday margins</a>
                        <a href="">Kite user manual</a>
                    </div>
                </div>

                <div className='col-md-5'>
                    <h2 className='featured-title'>Featured</h2>
                    <ol>
                        <li><a href=''>Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href=''>Latest Intraday leverages - MIS & CO</a></li>
                    </ol> 
                </div>

            </div>
        </section>
     );
}

export default Hero;