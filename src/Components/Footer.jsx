import { MapPin, Phone, Mail, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#f3f3f7] pt-5 sm:pt-8 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-8 lg:gap-4">
          
          {/* Logo & Social Icons */}
          <div>
            <div className="mb-2 sm:mb-4">
              <a href="/">
                <img
                  src="/sitelogo.webp"
                  alt="Site Logo"
                  loading="lazy"
                  width="160"
                  height="48"
                  className="h-12 w-auto object-contain"
                />
              </a>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/17p9NXtJsz/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-400/30 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-400/30 flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 text-sm">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" />
              <p className="leading-relaxed text-gray-500">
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
                <a className="hover:text-sky-600 transition-colors" href="/distributor-operations-platform">
                  Distributor Management System
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/sales-team-automation">
                  Salesforce Automation
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/retail-partner-app">
                  Retailer App
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/rural-distribution-management">
                  Rural DMS
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/asset-tracking-system">
                  Asset Management
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/aI-and-data-intelligence">
                  AI & Data Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-gray-900 font-bold mb-2 sm:mb-4">Resources</h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm text-gray-500">
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/article">
                  Blogs
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/#story">
                  Customer Stories
                </a>
              </li>
              <li>
                <button 
                  type="button" 
                  className="border-0 bg-transparent p-0 hover:text-sky-600 transition-colors cursor-pointer"
                >
                  Request A Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-gray-900 font-bold mb-2 sm:mb-4">Company</h3>
            <ul className="space-y-1.5 sm:space-y-3 text-sm text-gray-500">
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/about-us">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/career">
                  Careers
                </a>
              </li>
              <li>
                <a className="hover:text-sky-600 transition-colors" href="/privacy-policy">
                  Privacy Policy
                </a>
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