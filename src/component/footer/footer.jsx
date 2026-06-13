import React from "react";
import "./footer.css"
import flag from "../../assets/usa flag.jpg"
import kamal from "../../assets/uk flag.jpg"
import nam from "../../assets/canada flag.jpg"



const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="div1">

                    <div className="sy">
                        <ul>
                            <li className="jj">COMPANY</li><br /><br />
                            <li><a href="">About Us</a></li><br /><br />
                            <li><a href="">Why Choose Us</a></li><br /><br />
                            <li><a href="">Team</a></li><br /><br />
                            <li><a href="">Pricing & Plans</a></li><br /><br />
                            <li><a href="">Contacts</a></li><br /><br />
                            <li><a href="">Investors</a></li><br /><br /> <br />
                            <img src={flag} alt="usa flag" height={100} width={100} className="img" />
                            <h1 className="de">USA</h1>
                            <p className="bn">1st Avenue, SW, Hickory,NC, USA <br />

                                Email: info@thedigitalimpacts.com</p>
                        </ul>

                    </div>

                    <div className="sy">
                        <ul>
                            <li className="jj">SERVICES</li><br /><br />
                            <li><a href="">Web Design & Development</a></li><br /><br />
                            <li><a href="">Why Choose Us</a></li><br /><br />
                            <li><a href="">Specialized SEO Services</a></li><br /><br />
                            <li><a href="">Specialized Social Services</a></li><br /><br />
                            <li><a href="">Specialized Graphics Services</a></li><br /><br />
                            <li><a href="">Investors</a></li><br /><br /><br />
                            <img src={kamal} alt="uk flag" height={100} width={100} className="img" />
                            <h1 className="de">UK</h1>
                            <p className="bn">Oldham Greater Manchester, United Kingdom <br />

                                Email: info@thedigitalimpacts.com</p>
                        </ul>

                    </div>
                    <div className="sy">
                        <ul>
                            <li className="jj">RESOURCES</li><br /><br />
                            <li className="jj"><a href="">Portfolio</a></li><br />
                            <li><a href="">Terms of Services</a></li><br />
                            <li><a href="">Terms of Services</a></li><br />
                            <li><a href="">Contact Us</a></li><br /><br />
                            <li><a href="">Site map</a></li><br /><br />
                            <li><a href="">Investors</a></li><br /><br />
                            <li> <button>Fellow us</button></li><br /><br /><br />
                            <img src={nam} alt="canada flag" height={100} width={100} className="img" />
                            <h1 className="de"> CANADA</h1>
                            <p className="bn">92 Avenue, Surrey, BC, Canada <br />

                                Email: info@thedigitalimpacts.com</p>
                        </ul>
                       
                    </div>
                
                </div>
               
               

            </footer>
              <div className="div6">
                <hr  className="hr3"/>
                <center>
                <p>Copyright © 2022 The Digital Impacts. All rights reserved</p>
                </center>
                </div>

        </>
    )
}
export default Footer;