import { Link } from "react-router-dom";

export default function CtaBanner() {
  return (
    <div className="bg-black">
      <div className="container mx-auto px-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 sm:py-8 items-center">
          <div>
            <p className="text-white text-sm sm:text-2xl">
              Looking for a First-Class <span className="font-bold">Distribution</span> Solution?
            </p>
          </div>
          <div className="text-center">
            <Link
              to="/contact-us"
              className="inline-block bg-red-500 text-white py-1 px-2 sm:p-2 rounded-sm sm:rounded-md text-sm sm:text-base hover:bg-red-600 transition-colors"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}