import React from "react";
import zz from "../../assets/civi.jpg"
import "./home.css"
import About from "../about/about";
import Services from "../services/services";
import Portfolio from "../portfolio/portfolio";




const Home = () => {
    return (
        <>
            <div className="port">
                <img src={zz} alt="civi" width={550} height={500} />
                <div className="rr">
                    <h1 className="ee" >We are full Services</h1>
                    <h1>Digital Marketing Agency</h1>
                    <br />
                    <h2>Welcome to the Digital Impact</h2>
                    <br />
                    <hr className="hr" />
                    <br />
                    <p>We partner with our clients with a team of professionals, we are able to provide <br />
                        the best on our side. We strive to be leaders in digital marketing services worldwid <br />
                        by revolutionizing the industry and setting new standards of professionalism and success. </p>
                        <button className="mm">Massage Us Now</button>
                </div>
            </div>
             <Services/>
             <About/>  
              < Portfolio/>
             
            

        </>
    )
}

export default Home;