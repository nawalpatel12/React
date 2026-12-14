import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const FormSection = () => {
  return (
    <div className="w-full bg-sky-100 px-4 py-10 md:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

        {/* LEFT SIDE - FORM */}
        <form className="w-full rounded-xl bg-white p-5 sm:p-8 md:p-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                First Name <span className="text-red-500">*</span>
              </h3>
              <input type="text" required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Last Name
              </h3>
              <input type="text"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Company Name <span className="text-red-500">*</span>
              </h3>
              <input type="text" required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </h3>
              <input type="tel" required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                City
              </h3>
              <input type="text"
                className="w-full rounded-lg border border-gray-300 bg-gray-50px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </h3>
              <input type="email" required
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-2.5 py-3 outline-none focus:border-sky-500"
              />
            </div>

          </div>

          {/* SOLUTIONS */}
          <div className="mt-8">

            <h3 className="font-semibold text-gray-700 mb-5">
              Which solution are you interested in? *
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                DMS
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                Sales Force Automation
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                Retailer Application
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                Rural DMS
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                Asset Management
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-5 w-5 accent-blue-500" />
                AI & Data Analytics
              </label>

            </div>
          </div>

          {/* MESSAGE */}
          <div className="mt-8">

            <h3 className="font-semibold text-gray-700 mb-2">
              Your Message <span className="text-red-500">*</span>
            </h3>

            <textarea
              required
              rows="5"
              className="w-full rounded-lg border border-gray-400 bg-gray-50  outline-none focus:border-sky-500 resize-y"
            ></textarea>

          </div>

          {/* SUBMIT BUTTON */}
          <div className="mt-6">
            <button
              type="submit"
              className="rounded-md bg-red-500 px-10 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Submit Form
            </button>
          </div>

        </form>


        {/* RIGHT SIDE - CONTACT DETAILS */}
        <div className="w-full flex flex-col items-center justify-center px-2 py-8 lg:px-4">

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10">
            Let's Meet
          </h1>

          {/* ADDRESS */}
          <div className="flex items-start justify-center gap-1 text-gray-600 text-center mb-5">

            <MapPin size={20} className="shrink-0 mt-1" />

            <p className="text-base sm:text-lg">
              2nd Floor, Baneshwar, M8PP+437 B&S Building,
              Sankhamul - Balkumari Rd, Kathmandu 44600
            </p>

          </div>

          {/* PHONE AND EMAIL */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-5 mb-12">

            <a href="tel:+9779805600000"
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
              <Phone size={23} />
              <span>+977 9805600000</span>
            </a>

            <a href="mailto:sales@salesfusion.online"
              className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
              <Mail size={23} />
              <span>sales@salesfusion.online</span>
            </a>

          </div>

          {/* GOOGLE MAP */}
          <div className="w-full overflow-hidden rounded-2xl border-8 border-white shadow-sm">

            <iframe
              title="B&S Building Location"
              src="https://www.google.com/maps?q=B%26S%20Building%2C%20Sankhamul%2C%20Kathmandu%2C%20Nepal&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

          </div>

        </div>

      </div>
    </div>
  );
};

export default FormSection;