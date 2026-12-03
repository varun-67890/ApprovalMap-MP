
import { useState } from "react";
import { requirementsBySector } from "./data/requirements";
import RequirementDetails from "./RequirementDetails";
import Chat from "./Chat";

const ArrowUpRight = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const initialProfile = {
  name: "",
  sector: "",
  type: "",
  location: "",
  district: "",
  locationType: "",
  scale: "",
  investment: "",
  turnover: "",
  employees: "",
  activity: "",
  foodHandling: "",
  lpgUsage: "",
  premises: "",
  vehicleUsage: "",
  hazardousMaterials: "",
  importExport: "",
  alcohol: "",
  tobacco: "",
  boilers: "",
  generators: "",
  groundwaterUse: "",
  wasteGeneration: "",
  manufacturingActivity: "",
  healthcareActivity: "",
  constructionActivity: "",
};

const features = [
  {
    number: "01",
    title: "Know what you need",
    description:
      "Discover registrations, licences and permissions relevant to your business.",
  },
  {
    number: "02",
    title: "Understand the process",
    description:
      "Find authorities, documents, fees and application steps in one place.",
  },
  {
    number: "03",
    title: "Access official sources",
    description:
      "Continue to the relevant government portals for applications and services.",
  },
];

const sectors = [
  "Food & Restaurants",
  "Retail & Grocery",
  "Street Vendors",
  "Food Processing",
  "Manufacturing",
  "Small Businesses",
];

const categoryStyles = {
  Required: {
    badge: "border-green-400/30 bg-green-400/10 text-green-300",
    label: "Potentially required",
    explanation:
      "This requirement may apply to your selected business category. Its legal applicability must be confirmed with the relevant authority.",
  },
  Conditional: {
    badge: "border-yellow-400/30 bg-yellow-400/10 text-yellow-300",
    label: "Conditional",
    explanation:
      "Applicability may depend on business activity, premises, equipment, location or scale.",
  },
  "Needs verification": {
    badge: "border-blue-400/30 bg-blue-400/10 text-blue-300",
    label: "Needs verification",
    explanation:
      "Additional business information or official confirmation is needed to determine whether this requirement applies.",
  },
  "Not applicable": {
    badge: "border-gray-400/30 bg-gray-400/10 text-gray-300",
    label: "Not applicable",
    explanation:
      "This requirement is currently marked as not applicable to the selected business profile.",
  },
};

const inputClass =
  "w-full rounded-lg border border-white/15 bg-[#101722] p-4 text-white outline-none transition focus:border-blue-400";

const labelClass = "mb-2 block text-sm text-gray-300";

function ProfileInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  min,
  step,
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        step={step}
        className={inputClass}
      />
    </div>
  );
}

function ProfileSelect({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={inputClass}
      >
        <option value="">Select an option</option>
        {options.map((option) => {
          const item =
            typeof option === "string"
              ? { label: option, value: option }
              : option;

          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}

const yesNoOptions = [
  { label: "Yes", value: "Yes" },
  { label: "No", value: "No" },
  { label: "Not sure", value: "Not sure" },
];

function App() {
  const [page, setPage] = useState("home");
  const [selectedRequirement, setSelectedRequirement] = useState(null);
  const [profile, setProfile] = useState(initialProfile);

  const updateField = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openProfile = (sector = "") => {
    setProfile((previous) => ({
      ...previous,
      sector: sector || previous.sector,
    }));

    setPage("profile");
    setSelectedRequirement(null);
    window.scrollTo(0, 0);
  };

  const resetProfile = () => {
    setProfile({ ...initialProfile });
    setSelectedRequirement(null);
    setPage("profile");
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPage("results");
    setSelectedRequirement(null);
    window.scrollTo(0, 0);
  };

  const goBack = (destination) => {
    setPage(destination);
    setSelectedRequirement(null);
    window.scrollTo(0, 0);
  };

  // Generate a preliminary requirements overview from profile answers.
  const displayedResults = (() => {
    const sourceResults =
      requirementsBySector[profile.sector] ||
      requirementsBySector["Small Businesses"];

    const results = sourceResults.map((result) => ({
      ...result,
      items: [...result.items],
      reasons: {},
    }));

    const findCategory = (category) =>
      results.find((result) => result.category === category);

    const removeRequirement = (name) => {
      results.forEach((result) => {
        result.items = result.items.filter((item) => item !== name);
        delete result.reasons[name];
      });
    };

    const addRequirement = (category, name, reason) => {
      const target = findCategory(category);

      if (!target) return;

      if (!target.items.includes(name)) {
        target.items.push(name);
      }

      if (reason) {
        target.reasons[name] = reason;
      }
    };

    // Requirements whose display depends on profile answers.
    const dynamicRequirements = [
      "Food Safety Registration",
      "LPG Usage and Safety Requirements",
      "Commercial LPG Requirements",
      "Street Vending Permissions",
      "Street Vendor Registration",
      "Landowner or Market Association NOC",
      "Commercial Vehicle Requirements",
      "Factory-related Approvals",
      "Consent to Establish",
      "Consent to Operate",
      "Pollution Control Consent",
      "Building and Land Permissions",
      "Additional Labour Registrations",
    ];

    dynamicRequirements.forEach(removeRequirement);

    // 1. Food handling
    if (profile.foodHandling === "Yes") {
      addRequirement(
        "Conditional",
        "Food Safety Registration",
        "Shown because you indicated that your business handles food. The applicable FSSAI registration or licence depends on the business activity and eligibility."
      );
    } else if (profile.foodHandling === "Not sure") {
      addRequirement(
        "Needs verification",
        "Food Safety Registration",
        "You are unsure whether your business handles food for regulatory purposes. Confirm the nature of your business activity before determining applicability."
      );
    }

    // 2. LPG usage
    if (
      profile.lpgUsage === "Commercial LPG" ||
      profile.lpgUsage === "Domestic LPG"
    ) {
      addRequirement(
        "Needs verification",
        "LPG Usage and Safety Requirements",
        `Shown because you selected ${profile.lpgUsage}. Applicable connection, usage and safety requirements need confirmation from the relevant authority.`
      );
    }

    // 3. Business premises
    if (profile.premises === "Public space") {
      addRequirement(
        "Needs verification",
        "Street Vending Permissions",
        "Shown because you selected public space as your business premises. Vending permissions depend on the applicable local vending plan and municipal authority."
      );
    }

    if (profile.premises === "Private land") {
      addRequirement(
        "Needs verification",
        "Landowner or Market Association NOC",
        "Shown because you selected private land or market premises. Written permission may be required depending on ownership and local conditions."
      );
    }

    // 4. Street vendor registration
    // This remains Needs verification until an official rule is verified.
    if (profile.sector === "Street Vendors") {
      addRequirement(
        "Needs verification",
        "Street Vendor Registration",
        "You selected the Street Vendors sector. Registration eligibility and the applicable process must be confirmed with the concerned municipal authority and Town Vending Committee."
      );
    }

    // 5. Vehicle or cart
    if (
      ["Motorized cart", "Food truck"].includes(profile.vehicleUsage)
    ) {
      addRequirement(
        "Needs verification",
        "Commercial Vehicle Requirements",
        `Shown because you selected ${profile.vehicleUsage}. Vehicle registration, permits, insurance and other applicable requirements must be verified for the specific vehicle.`
      );
    }

    // 6. Manufacturing activity
    if (
      profile.manufacturingActivity === "Yes" ||
      profile.sector === "Manufacturing" ||
      profile.sector === "Food Processing"
    ) {
      addRequirement(
        "Needs verification",
        "Factory-related Approvals",
        "Shown because your selected sector or activity involves manufacturing or processing. Factory-related applicability depends on the actual process, premises, machinery and applicable thresholds."
      );
    }

    if (profile.manufacturingActivity === "Yes") {
      addRequirement(
        "Needs verification",
        "Consent to Establish",
        "Shown because you indicated manufacturing activity. Confirm whether prior environmental consent is applicable to your specific activity and site."
      );

      addRequirement(
        "Needs verification",
        "Consent to Operate",
        "Shown because you indicated manufacturing activity. Applicability and timing must be confirmed with the Madhya Pradesh Pollution Control Board."
      );
    }

    // 7. Hazardous materials and waste
    if (
      profile.hazardousMaterials === "Yes" ||
      profile.wasteGeneration === "Yes"
    ) {
      addRequirement(
        "Needs verification",
        "Pollution Control Consent",
        "Shown because you indicated hazardous materials or waste generation. Environmental permissions depend on the type of activity, material and waste involved."
      );
    }

    // 8. Construction activity
    if (profile.constructionActivity === "Yes") {
      addRequirement(
        "Needs verification",
        "Building and Land Permissions",
        "Shown because you indicated construction-related activity. Applicable building, land-use and local permissions depend on the project and location."
      );
    }

    // 9. Employees
    if (
      profile.employees !== "" &&
      Number(profile.employees) > 0
    ) {
      addRequirement(
        "Needs verification",
        "Additional Labour Registrations",
        "Shown because you entered an employee count. Applicable labour registrations depend on the number of workers, employment arrangement and current rules."
      );
    }

    return results.filter((result) => result.items.length > 0);
  })();

  return (
    <main className="min-h-screen bg-[#090d13] text-white">
      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12 lg:px-20">
        <button
          onClick={() => goBack("home")}
          className="text-xl font-semibold tracking-tight"
        >
          ApprovalMap<span className="text-blue-400">.</span>
          <span className="ml-1 text-xs font-normal tracking-widest text-gray-400">
            MP
          </span>
        </button>

        {page === "home" ? (
          <>
            <div className="hidden items-center gap-9 text-sm text-gray-300 md:flex">
              <a href="#about" className="transition hover:text-white">
                About
              </a>
              <a href="#sectors" className="transition hover:text-white">
                Business sectors
              </a>
              <a href="#process" className="transition hover:text-white">
                How it works
              </a>
            </div>

            <button onClick={() => setPage("chat")} className="mr-3 rounded-full border border-blue-400/40 px-5 py-2.5 text-sm text-blue-300 transition hover:bg-blue-500/10">AI Assistant</button>
<button
              onClick={() => openProfile()}
              className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm transition hover:bg-white hover:text-black"
            >
              Explore platform <ArrowUpRight />
            </button>
          </>
        ) : (
          <span className="text-xs tracking-widest text-gray-400">
            {page === "chat" ? "AI ASSISTANT" : "BUSINESS REQUIREMENTS"}
          </span>
        )}
      </nav>

      {/* Homepage */}
      {page === "home" && (
        <>
          {/* Hero */}
          <section className="relative min-h-[720px] overflow-hidden md:min-h-[790px]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#090d13] via-[#090d13]/90 to-[#090d13]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090d13] via-transparent to-[#090d13]/30" />

            <div className="relative mx-auto grid min-h-[720px] max-w-[1500px] items-center gap-16 px-6 py-24 md:min-h-[790px] md:grid-cols-[1.3fr_0.7fr] md:px-12 lg:px-20">
              <div className="max-w-3xl">
                <div className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-blue-300">
                  <span className="h-px w-10 bg-blue-400" />
                  Business approvals, made clearer
                </div>

                <h1 className="text-5xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[86px]">
                  Build your
                  <br />
                  business.
                  <br />
                  <span className="text-blue-300">Know the way.</span>
                </h1>

                <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
                  Understand the registrations, licences and compliance
                  requirements for setting up and running a business in
                  Madhya Pradesh — without getting lost in complicated
                  information.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <button onClick={() => setPage("chat")} className="mr-3 rounded-full border border-blue-400/40 px-5 py-2.5 text-sm text-blue-300 transition hover:bg-blue-500/10">AI Assistant</button>
<button
                    onClick={() => openProfile()}
                    className="flex items-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-sm font-medium transition hover:bg-blue-400"
                  >
                    Explore requirements <ArrowUpRight />
                  </button>

                  <a
                    href="#process"
                    className="flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm transition hover:bg-white/10"
                  >
                    How it works
                  </a>
                </div>

                <p className="mt-12 text-xs tracking-wide text-gray-400">
                  INDEPENDENT INFORMATION PLATFORM · MADHYA PRADESH
                </p>
              </div>

              <div className="space-y-7 border-l border-white/20 pl-7 md:pl-10">
                <p className="mb-9 text-xs uppercase tracking-[0.25em] text-gray-400">
                  One place to understand
                </p>

                {features.map((feature) => (
                  <div
                    key={feature.number}
                    className="border-b border-white/15 pb-7"
                  >
                    <div className="mb-3 text-xs text-blue-300">
                      {feature.number}
                    </div>
                    <h3 className="text-xl font-medium">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About */}
          <section id="about" className="px-6 py-24 md:px-12 lg:px-20">
            <div className="mx-auto grid max-w-[1300px] gap-12 md:grid-cols-2 md:items-end">
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-blue-300">
                  The idea behind ApprovalMap
                </p>
                <h2 className="text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                  Less confusion.
                  <br />
                  More clarity.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-gray-400">
                Business owners often have to search across multiple websites
                and departments to understand which approvals apply to them.
                ApprovalMap MP aims to bring this information together in a
                structured, understandable way, with links to official sources.
              </p>
            </div>
          </section>

          {/* Business sectors */}
          <section
            id="sectors"
            className="border-y border-white/10 bg-[#0d131d] px-6 py-24 md:px-12 lg:px-20"
          >
            <div className="mx-auto max-w-[1300px]">
              <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.25em] text-blue-300">
                    Find your business category
                  </p>
                  <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
                    Where do you want to begin?
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-7 text-gray-400">
                  Explore the types of businesses the platform is designed to
                  support.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sectors.map((sector, index) => (
                  <button
                    onClick={() => openProfile(sector)}
                    key={sector}
                    className="group flex min-h-32 items-center justify-between border border-white/10 bg-white/[0.025] p-6 text-left transition duration-300 hover:border-blue-400/60 hover:bg-blue-500/10"
                  >
                    <div>
                      <p className="mb-3 text-xs text-blue-300">
                        0{index + 1}
                      </p>
                      <h3 className="text-lg font-medium">{sector}</h3>
                    </div>
                    <span className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-300">
                      <ArrowUpRight />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Process */}
          <section id="process" className="px-6 py-24 md:px-12 lg:px-20">
            <div className="mx-auto max-w-[1300px]">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-blue-300">
                A simpler approach
              </p>
              <h2 className="mb-14 text-4xl font-medium tracking-tight md:text-5xl">
                How ApprovalMap works
              </h2>

              <div className="grid gap-10 md:grid-cols-3">
                {[
                  [
                    "01",
                    "Tell us about your business",
                    "Select your business type, location, scale and other relevant details.",
                  ],
                  [
                    "02",
                    "Understand your requirements",
                    "Review potentially applicable approvals, conditions and explanations.",
                  ],
                  [
                    "03",
                    "Continue through official sources",
                    "Find relevant authorities, documents, process information and official links.",
                  ],
                ].map(([number, title, description]) => (
                  <div key={number} className="border-t border-white/20 pt-6">
                    <p className="mb-8 text-sm text-blue-300">{number}</p>
                    <h3 className="mb-4 text-2xl font-medium">{title}</h3>
                    <p className="text-sm leading-7 text-gray-400">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="px-6 pb-20 md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-6 border border-white/10 bg-white/[0.025] p-8 md:flex-row md:items-center md:p-12">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-blue-300">
                  Our commitment
                </p>
                <h2 className="text-2xl font-medium">
                  Information you can understand.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
                  ApprovalMap MP is an independent information platform. It is
                  not a government website and does not issue approvals or
                  submit applications on behalf of businesses.
                </p>
              </div>
              <a
                href="#"
                className="flex shrink-0 items-center gap-2 text-sm text-blue-300 hover:text-white"
              >
                Back to top <ArrowUpRight />
              </a>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/10 px-6 py-8 md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-4 text-sm text-gray-500 md:flex-row">
              <p className="font-medium text-white">
                ApprovalMap<span className="text-blue-400">.</span> MP
              </p>
              <p>Making business approval information easier to understand.</p>
              <p>© {new Date().getFullYear()} ApprovalMap MP</p>
            </div>
          </footer>
        </>
      )}

      {/* Business profile */}
      {page === "profile" && (
        <section className="mx-auto max-w-5xl px-6 py-16">
          <button
            onClick={() => goBack("home")}
            className="mb-10 text-sm text-blue-300 hover:text-white"
          >
            ← Back to homepage
          </button>

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-blue-300">
            Business profile
          </p>

          <h1 className="text-4xl font-medium md:text-6xl">
            Tell us about your <span className="text-blue-300">business.</span>
          </h1>

          <p className="mt-5 text-gray-400">
            Share some details so we can prepare a more relevant preliminary
            requirements overview.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-12 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:grid-cols-2 md:p-10"
          >
            <div className="md:col-span-2">
              <ProfileInput
                label="Business name"
                name="name"
                value={profile.name}
                onChange={updateField}
                placeholder="Your business name"
              />
            </div>

            <ProfileSelect
              label="Business sector"
              name="sector"
              value={profile.sector}
              onChange={updateField}
              required
              options={sectors}
            />

            <ProfileSelect
              label="Business type"
              name="type"
              value={profile.type}
              onChange={updateField}
              required
              options={[
                "Proprietorship",
                "Partnership",
                "Private Limited Company",
                "LLP",
                "One Person Company",
                "Cooperative Society",
                "Other",
              ]}
            />

            <ProfileInput
              label="Business location"
              name="location"
              value={profile.location}
              onChange={updateField}
              placeholder="e.g. Bhopal"
              required
            />

            <ProfileInput
              label="District"
              name="district"
              value={profile.district}
              onChange={updateField}
              placeholder="e.g. Bhopal district"
            />

            <ProfileSelect
              label="Location type"
              name="locationType"
              value={profile.locationType}
              onChange={updateField}
              options={[
                "Urban",
                "Rural",
                "Industrial Area",
                "Commercial Area",
                "Other",
              ]}
            />

            <ProfileSelect
              label="Business scale"
              name="scale"
              value={profile.scale}
              onChange={updateField}
              required
              options={["Micro", "Small", "Medium", "Large", "Not sure"]}
            />

            <div className="md:col-span-2">
              <p className="mb-4 border-b border-white/10 pb-3 text-sm font-medium text-blue-300">
                Business size and financial details
              </p>
            </div>

            <ProfileInput
              label="Approximate investment (₹)"
              name="investment"
              type="number"
              min="0"
              step="any"
              value={profile.investment}
              onChange={updateField}
              placeholder="Enter approximate investment"
            />

            <ProfileInput
              label="Approximate annual turnover (₹)"
              name="turnover"
              type="number"
              min="0"
              step="any"
              value={profile.turnover}
              onChange={updateField}
              placeholder="Enter annual turnover"
            />

            <ProfileInput
              label="Number of employees / workers"
              name="employees"
              type="number"
              min="0"
              step="1"
              value={profile.employees}
              onChange={updateField}
              placeholder="Enter number of workers"
            />

            <div className="md:col-span-2">
              <ProfileInput
                label="What does your business do?"
                name="activity"
                value={profile.activity}
                onChange={updateField}
                placeholder="e.g. Preparing food, selling groceries, manufacturing"
              />
            </div>

            <div className="md:col-span-2">
              <p className="mb-4 border-b border-white/10 pb-3 text-sm font-medium text-blue-300">
                Business operations
              </p>
            </div>

            <ProfileSelect
              label="Does your business handle or prepare food?"
              name="foodHandling"
              value={profile.foodHandling}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business use LPG?"
              name="lpgUsage"
              value={profile.lpgUsage}
              onChange={updateField}
              options={[
                "Commercial LPG",
                "Domestic LPG",
                "No LPG",
                "Other fuel",
              ]}
            />

            <ProfileSelect
              label="Where does your business operate?"
              name="premises"
              value={profile.premises}
              onChange={updateField}
              options={[
                { label: "Owned property", value: "Owned" },
                { label: "Rented property", value: "Rented" },
                { label: "Public space / roadside", value: "Public space" },
                { label: "Private land / market", value: "Private land" },
              ]}
            />

            <ProfileSelect
              label="Does your business use a vehicle or cart?"
              name="vehicleUsage"
              value={profile.vehicleUsage}
              onChange={updateField}
              options={[
                "Stationary cart",
                "Handcart",
                "Motorized cart",
                "Food truck",
                "Other vehicle",
                "No vehicle or cart",
              ]}
            />

            <div className="md:col-span-2">
              <p className="mb-2 border-b border-white/10 pb-3 text-sm font-medium text-blue-300">
                Additional business factors
              </p>
              <p className="mb-4 text-xs leading-6 text-gray-500">
                These questions help identify activities that may need
                additional departmental or technical verification. Select
                "Not sure" if you do not know.
              </p>
            </div>

            <ProfileSelect
              label="Does your business use or store hazardous materials?"
              name="hazardousMaterials"
              value={profile.hazardousMaterials}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business import or export goods?"
              name="importExport"
              value={profile.importExport}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business deal with alcohol?"
              name="alcohol"
              value={profile.alcohol}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business manufacture or sell tobacco products?"
              name="tobacco"
              value={profile.tobacco}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business use boilers?"
              name="boilers"
              value={profile.boilers}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business use generators?"
              name="generators"
              value={profile.generators}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business extract or use groundwater?"
              name="groundwaterUse"
              value={profile.groundwaterUse}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business generate industrial or hazardous waste?"
              name="wasteGeneration"
              value={profile.wasteGeneration}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business carry out manufacturing or processing?"
              name="manufacturingActivity"
              value={profile.manufacturingActivity}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business provide healthcare or medical services?"
              name="healthcareActivity"
              value={profile.healthcareActivity}
              onChange={updateField}
              options={yesNoOptions}
            />

            <ProfileSelect
              label="Does your business involve construction activity?"
              name="constructionActivity"
              value={profile.constructionActivity}
              onChange={updateField}
              options={yesNoOptions}
            />

            <button
              type="submit"
              className="mt-4 rounded-full bg-blue-500 p-4 font-medium transition hover:bg-blue-400 md:col-span-2"
            >
              View preliminary requirements →
            </button>
          </form>
        </section>
      )}

      {/* Requirements overview */}
      {page === "results" && !selectedRequirement && (
        <section className="mx-auto max-w-5xl px-6 py-16">
          <button
            onClick={() => goBack("profile")}
            className="mb-10 text-sm text-blue-300 hover:text-white"
          >
            ← Back to profile
          </button>

          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-blue-300">
            Requirements overview
          </p>

          <h1 className="text-4xl font-medium md:text-6xl">
            Your business <span className="text-blue-300">overview.</span>
          </h1>

          {/* Business profile summary */}
          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-400">Business profile</p>
                <h2 className="mt-2 text-xl font-medium">
                  {profile.name || "Unnamed business"}
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => goBack("profile")}
                  className="rounded-full border border-white/20 px-5 py-2 text-sm text-blue-300 transition hover:border-blue-400 hover:bg-blue-500/10"
                >
                  Edit profile ↗
                </button>

                <button
                  onClick={resetProfile}
                  className="rounded-full border border-white/20 px-5 py-2 text-sm text-gray-400 transition hover:border-red-400/50 hover:text-red-300"
                >
                  Start new profile ↗
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 text-sm text-gray-400 sm:grid-cols-2">
              <p>Sector: {profile.sector || "Not provided"}</p>
              <p>Business type: {profile.type || "Not provided"}</p>
              <p>Location: {profile.location || "Not provided"}</p>
              <p>District: {profile.district || "Not provided"}</p>
              <p>Location type: {profile.locationType || "Not provided"}</p>
              <p>Scale: {profile.scale || "Not provided"}</p>
              <p>Investment: {profile.investment ? `₹${profile.investment}` : "Not provided"}</p>
              <p>Annual turnover: {profile.turnover ? `₹${profile.turnover}` : "Not provided"}</p>
              <p>Employees: {profile.employees || "Not provided"}</p>
              <p>Activity: {profile.activity || "Not provided"}</p>
              <p>Food handling: {profile.foodHandling || "Not provided"}</p>
              <p>LPG usage: {profile.lpgUsage || "Not provided"}</p>
              <p>Premises: {profile.premises || "Not provided"}</p>
              <p>Vehicle/cart: {profile.vehicleUsage || "Not provided"}</p>
              <p>Hazardous materials: {profile.hazardousMaterials || "Not provided"}</p>
              <p>Import/export: {profile.importExport || "Not provided"}</p>
              <p>Alcohol: {profile.alcohol || "Not provided"}</p>
              <p>Tobacco: {profile.tobacco || "Not provided"}</p>
              <p>Boilers: {profile.boilers || "Not provided"}</p>
              <p>Generators: {profile.generators || "Not provided"}</p>
              <p>Groundwater use: {profile.groundwaterUse || "Not provided"}</p>
              <p>Waste generation: {profile.wasteGeneration || "Not provided"}</p>
              <p>Manufacturing: {profile.manufacturingActivity || "Not provided"}</p>
              <p>Healthcare: {profile.healthcareActivity || "Not provided"}</p>
              <p>Construction: {profile.constructionActivity || "Not provided"}</p>
            </div>
          </div>

          {/* Preliminary information notice */}
          <div className="mt-8 border border-yellow-400/20 bg-yellow-400/[0.04] p-5">
            <p className="text-sm font-medium text-yellow-200">
              Preliminary requirements overview
            </p>
            <p className="mt-2 text-sm leading-7 text-gray-400">
              These results are initial suggestions based on your selected
              business sector and profile details. Final applicability must
              be verified against current government rules and official
              sources. Financial and employee details are collected for
              future threshold-based rule matching; this version does not
              independently determine statutory thresholds.
            </p>
          </div>

          {/* Requirement categories */}
          <div className="mt-10 grid gap-5">
            {displayedResults.map((result) => {
              const style =
                categoryStyles[result.category] ||
                categoryStyles["Needs verification"];

              return (
                <article
                  key={result.category}
                  className="rounded-xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-white/20 md:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className={`text-2xl font-medium ${result.color}`}>
                      {result.category}
                    </h2>

                    <span
                      className={`rounded-full border px-4 py-2 text-xs ${style.badge}`}
                    >
                      {style.label}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {result.description}
                  </p>

                  <div className="mt-5 border-l-2 border-blue-400/50 pl-4">
                    <p className="text-xs uppercase tracking-widest text-blue-300">
                      Why is this shown?
                    </p>
                    <p className="mt-2 text-sm leading-7 text-gray-400">
                      {style.explanation}
                    </p>
                  </div>

                  <div className="mt-7 space-y-3">
                    {result.items.map((item) => (
                      <button
                        key={item}
                        onClick={() =>
                          setSelectedRequirement({
                            title: item,
                            category: result.category,
                            sector: profile.sector,
                            businessType: profile.type,
                            location: profile.location,
                            district: profile.district,
                            locationType: profile.locationType,
                            scale: profile.scale,
                            investment: profile.investment,
                            turnover: profile.turnover,
                            employees: profile.employees,
                            activity: profile.activity,
                            foodHandling: profile.foodHandling,
                            lpgUsage: profile.lpgUsage,
                            premises: profile.premises,
                            vehicleUsage: profile.vehicleUsage,
                            hazardousMaterials: profile.hazardousMaterials,
                            importExport: profile.importExport,
                            alcohol: profile.alcohol,
                            tobacco: profile.tobacco,
                            boilers: profile.boilers,
                            generators: profile.generators,
                            groundwaterUse: profile.groundwaterUse,
                            wasteGeneration: profile.wasteGeneration,
                            manufacturingActivity: profile.manufacturingActivity,
                            healthcareActivity: profile.healthcareActivity,
                            constructionActivity: profile.constructionActivity,
                          })
                        }
                        className="group flex w-full items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-blue-400/40 hover:bg-blue-500/[0.05]"
                      >
                        <div>
                          <h3 className="text-sm font-medium text-gray-200 transition group-hover:text-blue-300">
                            {item}
                          </h3>

                          {result.reasons?.[item] ? (
                            <p className="mt-2 text-xs leading-relaxed text-gray-400">
                              {result.reasons[item]}
                            </p>
                          ) : (
                            <p className="mt-1 text-xs text-gray-500">
                              View requirement information
                            </p>
                          )}
                        </div>

                        <span className="shrink-0 text-sm text-blue-400 transition group-hover:translate-x-1">
                          View details →
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-xs leading-7 text-gray-500">
            ApprovalMap MP is an independent information platform. These
            results are illustrative and do not constitute legal advice or
            confirmation of statutory applicability.
          </p>
        </section>
      )}

      {/* Requirement details */}
      {page === "results" && selectedRequirement && (
        <section className="mx-auto max-w-5xl px-6 py-16">
          <RequirementDetails
            requirement={selectedRequirement}
            onBack={() => setSelectedRequirement(null)}
          />
        </section>
      )}
      {page === "chat" && (
        <Chat onBack={() => goBack("home")} />
      )}
    </main>
  );
}

export default App;
