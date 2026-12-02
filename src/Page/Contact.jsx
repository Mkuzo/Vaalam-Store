import GooGleMap from "../Componet/GooGleMap"
import Nav from "../Componet/Nav"
export default function Contact(){
    return(
        <div>
            <Nav></Nav>
            <div className="contact-container">
                <div className="contact-card">
                    <div className="contact-text">
                        <div className="contact-text-card">
                            <h1>Contact Us</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                        </div>                        
                        <div className="contact-text-card">
                            <h1>Contact Us</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                        </div>
                        <div className="contact-text-card">
                            <h1>Contact Us</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                        </div>
                        <div className="contact-text-card">
                            <h1>Contact Us</h1>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                        </div>
                    </div>
                    <div className="contact-image">
                        <GooGleMap></GooGleMap>
                        {/* <h1>gafvt76cea</h1> */}
                    </div>
                </div>
            </div>
        </div>
    )
}