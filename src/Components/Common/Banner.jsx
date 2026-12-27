import { useDemoRequest } from "./DemoRequestContext";

export default function CtaBanner() {
  const { openDemoRequest } = useDemoRequest();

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
            <button
              type="button"
              onClick={openDemoRequest}
              className="inline-block bg-red-500 text-white py-1.5 px-2.5 sm:p-1 rounded-sm sm:rounded-md text-sm sm:text-base hover:bg-red-600 transition-colors"
            >
              CONTACT US
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}