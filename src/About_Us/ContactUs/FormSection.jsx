
import { MapPin, Phone, Mail } from "lucide-react";
import DemoRequestForm from "./DemoRequestForm";

const FormSection = () => {
  return (
    <div className="w-full bg-sky-100 px-4 py-10 md:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

        <DemoRequestForm className="p-5 sm:p-8 md:p-10" />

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
              src="https://maps.google.com/maps?q=M8PP%2B437%20B%26S%20Building%2C%20Sankhamul%2C%20Kathmandu%2044600%2C%20Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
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