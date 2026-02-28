import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo background remover.png";


const Footer = () => {
  const currentYear = new Date().getFullYear();


  return (
    <footer className="bg-white text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="Destiview Logo" className="h-32 w-auto" />
          </div>


          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Home
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/resources" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Resources
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  About
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Contact
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
            </ul>
          </div>


          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/tour-packages" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Tour Packages
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/flight-booking" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Flight Booking
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/visa-services" 
                  className="group inline-block transition-all duration-300"
                  style={{ color: '#2a805d' }}
                >
                  Visa Services
                  <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
                </Link>
              </li>
            </ul>
          </div>


          {/* Social */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all duration-300 hover:scale-110"
                style={{ color: '#2a805d' }}
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/destiview_"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-all duration-300 hover:scale-110"
                style={{ color: '#2a805d' }}
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>


        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center text-sm text-gray-600">
          <p className="sm:flex-1">&copy; {currentYear} Destiview. All rights reserved.</p>
          <a
            href="https://www.jpworks.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-2 sm:mt-0 hover:opacity-80 transition-opacity duration-300"
          >
            Built by
            <span className="font-bold">
              <span style={{ color: '#2a805d' }}>JP</span>
              <span style={{ color: '#1a1a2e' }}>works</span>
              <span style={{ color: '#1a1a2e' }}>.</span>
              <span style={{ color: '#2a805d' }}>_</span>
            </span>
          </a>
          <div className="flex items-center gap-4 mt-2 sm:mt-0 sm:flex-1 sm:justify-end">
            <Link
              to="/terms-and-conditions"
              className="group inline-block transition-all duration-300"
              style={{ color: '#2a805d' }}
            >
              Terms & Conditions
              <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
            </Link>
            <Link
              to="/privacy-policy"
              className="group inline-block transition-all duration-300"
              style={{ color: '#2a805d' }}
            >
              Privacy Policy
              <span className="block max-w-0 group-hover:max-w-full group-active:max-w-full transition-all duration-500 h-0.5" style={{ backgroundColor: '#2a805d' }}></span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};


export default Footer;
