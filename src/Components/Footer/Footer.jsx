import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
    return (
        <div className="footer" id="footer">
            <div className="className footer-content">
                <div className="className footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>"Bringing the city's best flavors straight to your door, quickly and with a smile. Thank you for choosing us! We hope every meal brings you joy."</p>
                    <div className="className footer-social-icons">
                        <img src={assets.facebook_icon} alt="" className="src" />
                        <img src={assets.twitter_icon} alt="" className="src" />
                        <img src={assets.linkedin_icon} alt="" className="src" />
                    </div>

                </div>
                <div className="className footer-content-center">
                    <h2 className="footer-title">COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>

                </div>


                <div className="className footer-content-right">
                   <h2 className="footer-title">GET IN TOUCH</h2>
                   <ul>
                    <li>+1-234-567-890</li>
                    <li>contact@tomato.com</li>
                   </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">Copyright 2025 © Tomato.com - All Right Reserved. </p>


        </div>
    )
}

export default Footer