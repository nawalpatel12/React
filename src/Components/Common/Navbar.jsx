
import { useCallback, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import DemoRequestModal from '../../About_Us/ContactUs/DemoRequestModal';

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

        <ChevronDown className="w-4 h-3 transition-transform duration-300 ease-in-out group-hover:rotate-180" />
      </button>

      <div className="invisible absolute top-full left-0 z-50 w-64 -translate-y-2 transform rounded-b-lg border-t-2 border-sky-500 bg-white opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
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
function MobileDropdown({ title, items, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col py-1">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-2 py-2 text-start text-sm font-medium text-gray-800 hover:text-sky-600 focus:outline-none"
      >
        <span>{title}</span>

        <ChevronDown
          className={`h-4 w-4 text-sky-600 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-1 rounded-md border-l-2 border-sky-600 bg-slate-50 py-1">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={onNavigate}
              className="flex items-center px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-sky-700"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// Main Navbar
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const closeDemoModal = useCallback(() => setDemoModalOpen(false), []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white font-sans shadow-xs">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">

        {/* Main Navbar Container */}
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">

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
          <div className="hidden min-w-0 flex-1 ml-50 items-center justify-center gap-4 lg:flex xl:gap-8">
            <nav className="flex min-w-0 items-center gap-3 xl:gap-8">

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
            <div className="flex shrink-0 items-center gap-2 xl:gap-4">

              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="whitespace-nowrap rounded-sm bg-[#DDEFFF] px-3 py-3 text-sm font-bold uppercase tracking-wide text-sky-600 transition-colors hover:bg-[#cbe6fe] xl:px-6"
              >
                Book a Demo
              </button>

              <a
                href="https://user.salesfusion.online/login"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-sm bg-[#DDEFFF] px-3 py-3 text-sm font-bold tracking-wide text-sky-600 transition-colors hover:bg-[#cbe6fe] xl:px-6"
              >
                Log In
              </a>

            </div>
          </div>

          {/* Mobile Hamburger Button - RIGHT SIDE */}
          <div className="ml-auto flex items-center lg:hidden">

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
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

      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-x-0 bottom-0 top-16 z-40 bg-slate-950/30 sm:top-20 lg:hidden"
        />
      )}

      {/* Mobile Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`fixed left-0 top-16 z-50 max-h-[calc(100dvh-4rem)] w-80 max-w-[calc(100vw-1rem)] overflow-y-auto bg-white shadow-xl transition-transform duration-300 ease-in-out sm:top-20 sm:max-h-[calc(100dvh-5rem)] lg:hidden ${
          mobileMenuOpen
            ? 'translate-x-0 pointer-events-auto'
            : '-translate-x-full pointer-events-none'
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

            <MobileDropdown
              title="Solution"
              items={navMenus.solution}
              onNavigate={() => setMobileMenuOpen(false)}
            />

            <MobileDropdown
              title="Resources"
              items={navMenus.resources}
              onNavigate={() => setMobileMenuOpen(false)}
            />

            <MobileDropdown
              title="About Us"
              items={navMenus.about}
              onNavigate={() => setMobileMenuOpen(false)}
            />

          </nav>

          {/* Mobile Action Buttons */}
          <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setDemoModalOpen(true);
              }}
              className="w-full bg-[#DDEFFF] hover:bg-[#cbe6fe] text-sky-600 font-bold text-sm px-4 py-3 rounded-sm transition-colors uppercase tracking-wide"
            >
              Book a Demo
            </button>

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

      <DemoRequestModal
        isOpen={demoModalOpen}
        onClose={closeDemoModal}
      />
    </header>
  );
}
