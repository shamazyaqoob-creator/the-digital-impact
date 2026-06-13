import React from "react";
import dd from "../../assets/s.jpg"
import bb from "../../assets/a.jpg"
import mm from "../../assets/b.jpg"
import as from "../../assets/r.jpg"
import ty from "../../assets/k.jpg"
import lo from "../../assets/ww.jpg"

import "./services.css"
const Services = () => {
    return (
        <>
            <center>
                <h1 className="dd">We <span > Provide </span>The Best <br />
                    Services With <span>  Our <br />
                        Developers</span></h1>
            </center>

            <div className="run">
                <div className="npm"><center> <p className="fr" ><br /><br /> <strong>Digital Marketing </strong><br /><br /> <br /><br />
                    The <span> Digital Impacts</span> have <br /> compiled a list of the best <br /> digital marketing companies <br /> in the world.</p>
                </center>
                </div>

                <div className="npm">
                    <center>
                        <p className="fr"> <br /><br /><strong>Web Development </strong><br /><br /> <br /><br />
                            Web design services comprise <br /> the process of user interface <br /> <span>(UI)</span> and user experience <span> (UX) </span> <br /> design of any web-based <br /> solution.</p></center>
                </div>
                <div className="npm">
                    <center>
                        <p className="fr"><br /><br /> <strong>Graphic Designing</strong><br /><br /> <br /><br />
                            Create visual concepts to <br /> communicate ideas that  <br /> inspire and captivate <br /> consumers, creative thinking,<br />  an aptitude towards art and<br />  design</p>
                    </center>
                </div>

            </div>
            <div className="ren">
                <div className="npm">
                    <center>
                        <p className="fr"> <br /><br /><strong>Content Writter</strong><br /><br /><br /><br />
                            That <span>content</span> can include <br /> blog posts, video or podcast scripts,<br />  ebooks or whitepapers, press<br />  releases, product category <br /> descriptions, landing page <br /> or social media</p>
                    </center>
                </div>
                <div className="npm">
                    <center>
                        <p className="fr"><br /><br /><strong>SEO</strong><br /><br /><br /> <br />
                            Help search engines find,<br />  crawl, and index your <br /> content efficiently. The website<br />  can become easily findable,<br />  more relevant and popular <br /> towards user search querie.</p>
                    </center>

                </div>
            </div>
            <center className="ss">
                <h1>Industries We <br />
                    <span>  Work With</span></h1>
                <p>We work as a technology partner for various industries <br />
                    Our expertise can be applied to the specific demands
                    <br />
                    and nuances in your industry</p>
            </center>
            <div className="hall">
                <div className="cal">
                    <img src={dd} alt="s" height={250} width={250} /><br />

                    <img src={bb} alt="a" height={250} width={250} />

                    <img src={mm} alt="b" height={250} width={250} />



                </div >
                <div className="dol">
                    <h4>COMMERCE</h4>
                    <h4>REAL ESTATE</h4>
                    <h4>EDUCATION</h4>
                </div>
                <div className="dol">
                    <img src={as} alt="r" height={250} width={250} />
                    <img src={ty} alt="k" height={250} width={250} />
                    <img src={lo} alt="ww" height={250} width={250} />


                </div>
                <div className="dol">
                    <h4>COMMERCE</h4>
                    <h4>REAL ESTATE</h4>
                    <h4>EDUCATION</h4>
                </div>
            </div>













        </>
    )
}
export default Services;