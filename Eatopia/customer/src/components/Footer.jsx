import "../styles/Footer.css";
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';


const currentYear = new Date().getFullYear();


export default function Footer() {
 return (
 <footer className="footer">
 <div className="footer-content">
 <div className="footer-links">
 <h4>Quick Links</h4>
 <ul>
 <li><a href="/menu">Menu</a></li>
 <li><a href="/about">About Us</a></li>
 <li><a href="/contact">Contact</a></li>
 <li><a href="/privacy">Privacy Policy</a></li>
 <li><a href="/terms">Terms of Service</a></li>
 </ul>
 </div>


 <div className="social-icons">
 <h4>Follow Us</h4>
 <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
 <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
 <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
 </div>


 <div className="contact-info">
 <h4>Contact Us</h4>
 <p><FaEnvelope /> Email: eatopia@example.com</p>
 <p><FaPhone /> Phone: +91 9876543210</p>
 <p> India</p>
 </div>
 </div>


 <div className="copyright">
 <p>&copy; {currentYear} Eatopia. All rights reserved.</p>
 <p>Designed & Developed with ❤️</p>
 </div>
 </footer>
 );
}