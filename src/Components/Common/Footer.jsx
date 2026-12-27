import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#f3f3f7] pt-5 sm:pt-8 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-8 lg:gap-4">
          
          {/* Logo & Social Icons */}
          <div>
            <div className="mb-2 sm:mb-4">
              <Link to="/">
                <img
                  src="/sitelogo.webp"
                  alt="Site Logo"
                  loading="lazy"
                  width="160"
                  height="48"
                  className="h-12 w-auto object-contain"
                />
              </Link>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/17p9NXtJsz/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-400/30 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-400/30 flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M5.3 8.4H2.1V21h3.2V8.4zM3.7 3A1.9 1.9 0 1 0 3.7 6.8 1.9 1.9 0 0 0 3.7 3zM21.9 13.8c0-3.8-2-5.6-4.7-5.6-2.2 0-3.2 1.2-3.7 2V8.4H10.3V21h3.2v-6.2c0-1.6.3-3.2 2.3-3.2 2 0 2 1.8 2 3.3V21h3.2l.9-7.2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 text-sm">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" />
              <p className="leading-relaxed text-[16px] text-gray-500">
                2nd Floor,Baneshwar, <br />
                B & S Complex, <br />
                Sankhamul - Balkumari Rd, <br />
                Kathmandu 44600
              </p>
            </div>
            <div className="space-y-1.5 sm:space-y-3">
              <a
                href="tel:+9779805600000"
                className="flex items-center space-x-3 text-gray-500 hover:text-sky-600 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>+977 9805600000</span>
              </a>
              <a
                href="mailto:sales@salesfusion.online"
                className="flex items-center space-x-3 text-gray-500 hover:text-sky-600 transition-colors"
              >
                <Mail className="w-5 h-5 shrink-0" />
                <span>sales@salesfusion.online</span>
              </a>
            </div>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="text-gray-900 font-bold mb-2 sm:mb-4">Solutions</h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm text-gray-500">
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/distributor-operations-platform">
                  Distributor Management System
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/sales-team-automation">
                  Salesforce Automation
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/retail-partner-app">
                  Retailer App
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/rural-distribution-management">
                  Rural DMS
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/asset-tracking-system">
                  Asset Management
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/ai-and-data-intelligence">
                  AI & Data Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-gray-900 font-bold mb-2 sm:mb-4">Resources</h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm text-gray-500">
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/article">
                  Blogs
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/#story">
                  Customer Stories
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="border-0 bg-transparent p-0 hover:text-sky-600 transition-colors cursor-pointer"
                >
                  Request A Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-gray-900 font-bold mb-2 sm:mb-4">Company</h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm text-gray-500">
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/about-us">
                  About Us
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/career">
                  Careers
                </Link>
              </li>
              <li>
                <Link className="hover:text-sky-600 transition-colors" to="/privacy-policy">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Divider */}
        <div className="mt-12 border-t border-gray-300" />
      </div>
    </footer>
  );
}