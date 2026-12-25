import { CAREER_PAGE_DATA } from "../../data/solutionPagesDataSection";
import { Link } from "react-router-dom";

export default function OpenPositonsSection({
  title = "Open Positions",
  description = "Hey, you! To sum it up: we believe in people's power to contribute to the greater good and make their time worth it. So, scroll through our open positions, and if you recognize a place where you can belong, do feel free to apply.",
  onSelectRole = null
}){

  return (
    <section className="w-full bg-[#F5F7FA] px-3 py-5 sm:px-6 sm:py-8 md:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-4 text-center sm:mb-12">
          <h2 className="mb-2 text-3xl font-bold text-slate-900 sm:mb-4 sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-500">
            {description}
          </p>
        </div>

        {/* Positions Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_PAGE_DATA.Vales.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between rounded-lg bg-blue-900 p-3 shadow-sm transition-shadow duration-300 hover:shadow-md sm:min-h-35 sm:p-6"
            >
              <div>
                <h3 className="mb-6 text-lg font-bold text-white">
                  {role.title}
                </h3>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm font-medium text-gray-400">
                  {role.postedDate}
                </span>

                {onSelectRole ? (
                  <button
                    type="button"
                    onClick={() => onSelectRole(role)}
                    className="cursor-pointer text-sm font-semibold text-green-400 transition-colors hover:text-green-300"
                  >
                    Apply Now
                  </button>
                ) : (
                  <Link
                    to={role.href}
                    className="text-sm font-semibold text-green-400 transition-colors hover:text-green-300"
                  >
                    Apply Now
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}