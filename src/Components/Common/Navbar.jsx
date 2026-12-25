
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const navMenus = {
  solution: [
    { label: 'Distributor Operations Platform', href: '/distributor-operations-platform' },
    { label: 'Sales Team Automation', href: '/sales-team-automation' },
    { label: 'Retail Partner App', href: '/retail-partner-app' },
    { label: 'Rural Distribution Management', href: '/rural-distribution-management' },
    { label: 'Asset Tracking System', href: '/asset-tracking-system' },
    { label: 'AI & Data Intelligence', href: '/ai-and-data-intelligence' },
    { label: 'Brand Engagement Suite', href: '/brand-engagement-suite' },
  ],
  resources: [
    { label: 'Blogs', href: '/article' },
    { label: 'Customers Stories', href: '/#story' },
  ],
  about: [
    { label: 'About SalesFusion', href: '/about-us' },
    { label: 'Career', href: '/career' },
    { label: 'Contact Us', href: '/contact-us' },
    { label: 'Partners', href: '/partner' },
  ],
};

// Desktop Dropdown
function DesktopDropdown({ title, items }) {
  return (
    <div className="relative group h-20 flex items-center">
      <button
        type="button"
        className="flex items-center gap-1 text-gray-800 hover:text-sky-600 font-bold text-sm focus:outline-none cursor-pointer"
      >
        <span>{title}</span>

        <ChevronDown className="w-4 h-3 transition-transform duration-300 ease-in-out group-hover:rotate-180 text-sky-600" />
      </button>

      <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-sky-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
        <div className="py-2">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="flex items-center justify-between px-6 py-3 hover:bg-blue-50 transition-colors group/item"
            >
              <span className="text-sm text-gray-800 group-hover/item:text-sky-600">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mobile Dropdown
function MobileDropdown({ title, items }) {
  return (
    <div className="relative group flex flex-col my-2">
      <button
        type="button"
        className="flex items-center gap-1 text-gray-800 hover:text-sky-600 font-medium text-sm focus:outline-none"
      >
        <span>{title}</span>

        <ChevronDown className="w-4 h-3 transition-transform duration-300 ease-in-out group-hover:rotate-180 text-sky-600" />
      </button>

      <div className="hidden group-hover:block bg-white shadow-lg rounded-b-lg border-t-2 border-sky-600 mt-2 z-50">
        <div className="py-2">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-blue-50 transition-colors"
            >
              <span className="text-sm font-medium text-gray-700 hover:text-sky-700">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Main Navbar
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-xs sticky font-sans top-0 z-50">

      <div className="mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Navbar Container */}
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo & Subtitle */}
          <div className="shrink-0 flex items-center gap-2">
            <div className="relative h-12 flex items-center">
              <Link to="/">
                <img
                  src="/sitelogo.webp"
                  alt="Site Logo"
                  className="h-12 w-auto object-contain"
                />
              </Link>

              <h5 className="absolute bottom-0 text-black left-8 text-[10px] font-semibold pointer-events-none">
                Software <span className="text-[#45a4e4]">Company</span>
              </h5>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 items-center ">

            <nav className="ml-105 flex items-center gap-2 lg:gap-8">

              <Link
                to="/"
                className="text-gray-800 leading-1.5 hover:text-sky-600 font-bold text-sm transition-colors"
              >
                Home
              </Link>

              <DesktopDropdown title="Solution" items={navMenus.solution} />

              <DesktopDropdown title="Resources" items={navMenus.resources} />

              <DesktopDropdown title="About Us" items={navMenus.about} />

            </nav>

            {/* Desktop Action Buttons */}
            <div className="flex items-center ml-9 gap-4">

              <Link
                to="/contact-us"
                className="bg-[#DDEFFF] hover:bg-[#cbe6fe] text-sky-600 font-bold text-sm px-2 lg:px-6 py-3 rounded-sm transition-colors uppercase tracking-wide cursor-pointer"
              >
                Book a Demo
              </Link>

              <a
                href="https://user.salesfusion.online/login"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#DDEFFF] hover:bg-[#cbe6fe] text-sky-600 font-bold text-sm px-2 lg:px-6 py-3 rounded-sm transition-colors tracking-wide"
              >
                Log In
              </a>

            </div>
          </div>

          {/* Mobile Hamburger Button - RIGHT SIDE */}
          <div className="md:hidden flex items-center ml-auto">

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-sky-600 focus:outline-none p-2 cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-16 left-0 w-72 max-w-[85vw] bg-white shadow-xl z-50 transform transition-all duration-300 ease-in-out md:hidden ${
          mobileMenuOpen
            ? 'opacity-100 translate-x-0 pointer-events-auto'
            : 'opacity-0 -translate-x-full pointer-events-none'
        }`}
      >

        <div className="p-4 relative space-y-4">

          <nav className="flex flex-col gap-2">

            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-800 hover:text-sky-600 font-medium text-sm transition-colors"
            >
              Home
            </Link>

            <MobileDropdown title="Solution" items={navMenus.solution} />

            <MobileDropdown title="Resources" items={navMenus.resources} />

            <MobileDropdown title="About Us" items={navMenus.about} />

          </nav>

          {/* Mobile Action Buttons */}
          <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">

            <Link
              to="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#DDEFFF] hover:bg-[#cbe6fe] text-sky-600 font-bold text-sm px-4 py-3 rounded-sm transition-colors uppercase tracking-wide"
            >
              Book a Demo
            </Link>

            <a
              href="https://user.salesfusion.online/login"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center bg-[#DDEFFF] hover:bg-[#cbe6fe] text-sky-600 font-bold text-sm px-4 py-3 rounded-sm transition-colors tracking-wide"
            >
              Log In
            </a>

          </div>
        </div>
      </div>

    </header>
  );
}
