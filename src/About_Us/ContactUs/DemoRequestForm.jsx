const SOLUTIONS = [
  "DMS",
  "Sales Force Automation",
  "Retailer Application",
  "Rural DMS",
  "Asset Management",
  "AI & Data Analytics",
];

function Field({ id, label, required = false, ...inputProps }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-base font-semibold text-slate-800"
      >
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        {...inputProps}
        className="h-14 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 text-base text-slate-800 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
      />
    </div>
  );
}

export default function DemoRequestForm({ className = "" }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const selectedSolutions = formData.getAll("solutions");
    if (selectedSolutions.length === 0) {
      const firstSolution = event.currentTarget.querySelector(
        'input[name="solutions"]',
      );
      firstSolution.setCustomValidity("Select at least one solution.");
      firstSolution.reportValidity();
      return;
    }

    const message = [
      `First Name: ${formData.get("firstName")}`,
      `Last Name: ${formData.get("lastName") || "Not provided"}`,
      `Company Name: ${formData.get("companyName")}`,
      `Phone Number: ${formData.get("phoneNumber")}`,
      `City: ${formData.get("city") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Solutions: ${formData.getAll("solutions").join(", ")}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:sales@salesfusion.online?subject=${encodeURIComponent(
      "SalesFusion demo request",
    )}&body=${encodeURIComponent(message)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full rounded-xl bg-white ${className}`}
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field
          id="firstName"
          label="First Name"
          placeholder=" "
          autoComplete="given-name"
          required
        />
        <Field
          id="lastName"
          label="Last Name"
          placeholder="Last Name"
          autoComplete="family-name"
        />
        <Field
          id="companyName"
          label="Company Name"
          placeholder="Company Name"
          autoComplete="organization"
          required
        />
        <Field
          id="phoneNumber"
          label="Phone Number"
          placeholder="Phone Number"
          type="tel"
          autoComplete="tel"
          required
        />
        <Field
          id="city"
          label="City"
          placeholder="City"
          autoComplete="address-level2"
        />
        <Field
          id="email"
          label="Email"
          placeholder="Email Address"
          type="email"
          autoComplete="email"
          required
        />

        <fieldset aria-required="true" className="sm:col-span-2">
          <legend className="mb-3 text-base font-semibold text-slate-800">
            Which solution are you interested in?
            <span className="text-red-500"> *</span>
          </legend>
          <div className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-6">
            {SOLUTIONS.map((solution) => (
              <label
                key={solution}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
              >
                <input
                  type="checkbox"
                  name="solutions"
                  value={solution}
                  onChange={(event) => {
                    const checkboxes =
                      event.currentTarget.form.querySelectorAll(
                        'input[name="solutions"]',
                      );
                    const hasSelection = Array.from(checkboxes).some(
                      (checkbox) => checkbox.checked,
                    );
                    checkboxes[0].setCustomValidity(
                      hasSelection ? "" : "Select at least one solution.",
                    );
                  }}
                  className="h-4.5 w-4.5 rounded border-slate-400 accent-sky-600"
                />
                {solution}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-2 block text-base font-semibold text-slate-800"
          >
            Your Message<span className="text-red-500"> *</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder=""
            className="h-40 w-full resize-y rounded-lg border border-slate-400 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
        </div>
      </div>

      <div className="mt-7 flex justify-start">
        <button
          type="submit"
          className="min-w-44 rounded-lg bg-[#f56568] px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-[#e65255] focus:outline-none focus:ring-2 focus:ring-[#f56568] focus:ring-offset-2"
        >
          Submit Form
        </button>
      </div>
    </form>
  );
}
