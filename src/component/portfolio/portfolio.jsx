import React from "react";
import dress from "../../assets/wear.jpg"
import "./portfolio.css"
const Portfolio = () => {
    return (
        <>
        <div className="kom">
            <h1>Projects We've Deliverd</h1>
            <p className="work">Over the past 10 years, we have designed and built a wide range of high-quality products from scratch. Our team has finished <br /> various web and mobile apps related to various spheres including e-learning, healthcare, e-commerce, advertising, augmented <br /> reality, action sports, finance and sharing economy.

                INDUSTRY</p>
                </div>
            <div className="wear">
                <div className="dress">
                   <h6> INDUSTRY</h6>

                   <h2> REVIVE</h2> 
                    <h6> Revive Beauty Salon & Institute</h6>

                    <h6> WEB DEVELOPMENT</h6>

                    <h6> QUALITY ASSURANCE</h6>
                </div>
                <img src={dress} alt="wear" height={400} width={400}/>

            </div>
             <div className="wear">
                <img src={dress} alt="wear" height={400} width={400}/>
                <div className="dress">
                   <h6> INDUSTRY</h6>

                   <h2> REVIVE</h2> 
                    <h6> Revive Beauty Salon & Institute</h6>

                    <h6> WEB DEVELOPMENT</h6>

                    <h6> QUALITY ASSURANCE</h6>
                </div>
                

            </div>
            <div className="wear">
                <div className="dress">
                   <h6> INDUSTRY</h6>

                   <h2> REVIVE</h2> 
                    <h6> Revive Beauty Salon & Institute</h6>

                    <h6> WEB DEVELOPMENT</h6>

                    <h6> QUALITY ASSURANCE</h6>
                </div>
                <img src={dress} alt="wear" height={400} width={400}/>

            </div>
            <div className="wear">
                <img src={dress} alt="wear" height={400} width={400}/>
                <div className="dress">
                   <h6> INDUSTRY</h6>

                   <h2> REVIVE</h2> 
                    <h6> Revive Beauty Salon & Institute</h6>

                    <h6> WEB DEVELOPMENT</h6>

                    <h6> QUALITY ASSURANCE</h6>
                </div>
                

            </div>
        </>
    )
}
export default Portfolio;