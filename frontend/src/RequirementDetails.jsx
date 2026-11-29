
import { requirementDetails } from "./data/requirementDetails";

export default function RequirementDetails({ requirement, onBack }) {
  const details =
    requirementDetails[requirement.title] || requirementDetails.default;

  const displayValue = (value) => {
    if (Array.isArray(value)) {
      return value.length > 0 ? value : ["To be verified"];
    }

    return value ? [value] : ["To be verified"];
  };

  const source = details.officialSource;

  const sourceUrl =
    typeof source === "object" && source !== null
      ? source.url || source.href
      : typeof source === "string" && /^https?:\/\//i.test(source)
        ? source
        : null;

  const sourceLabel =
    typeof source === "object" && source !== null
      ? source.label || source.name || source.url || "Official source"
      : source || "Official source link pending verification";

  const sections = [
    {
      title: "Responsible authority",
      description:
        "The government department or authority responsible for this requirement.",
      value: details.authority,
    },
    {
      title: "Applicability",
      description:
        "Who needs this requirement and under what conditions?",
      value: details.applicability,
    },
    {
      title: "Required documents",
      description:
        "Documents that may be requested during the application.",
      value: details.documents,
      list: true,
    },
    {
      title: "Application process",
      description:
        "Steps involved in applying through the relevant authority.",
      value: details.process,
      list: true,
    },
    {
      title: "Government fees",
      description:
        "Applicable government fees. Actual charges should be confirmed with the authority.",
      value: details.fees,
    },
    {
      title: "Processing timeline",
      description:
        "Expected processing time, where officially verified.",
      value: details.timeline,
    },
    {
      title: "Validity and renewal",
      description:
        "Validity period and renewal requirements.",
      value: details.validity,
    },
  ];

  const verificationStatus =
    details.verificationStatus || "Verification pending";

  return (
    <div className="text-white">
      <button
        onClick={onBack}
        className="mb-12 text-sm text-blue-300 transition hover:text-white"
      >
        ← Back to requirements
      </button>

      {/* Requirement heading */}
      <div className="mb-12">
        <p className="mb-5 text-xs uppercase tracking-[0.25em] text-blue-300">
          Requirement information
        </p>

        <h1 className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
          {requirement.title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
          Understand the purpose, applicability and application information
          associated with this requirement.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs text-blue-300">
            {requirement.category}
          </span>

          <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-xs text-yellow-200">
            {verificationStatus}
          </span>
        </div>
      </div>

      {/* Introduction */}
      <div className="mb-8 border-y border-white/10 py-7">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-gray-500">
          About this requirement
        </p>

        <p className="max-w-3xl text-sm leading-8 text-gray-300">
          This page provides information about the selected business
          requirement. Its applicability and official details must be
          confirmed using the relevant government sources.
        </p>
      </div>

      {/* Information sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section, index) => (
          <article
            key={section.title}
            className="border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/30"
          >
            <p className="mb-4 text-xs tracking-widest text-blue-300">
              {String(index + 1).padStart(2, "0")}
            </p>

            <h2 className="text-xl font-medium">
              {section.title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              {section.description}
            </p>

            <div className="mt-5 border-t border-white/10 pt-4">
              {section.list ? (
                <ul className="space-y-3">
                  {displayValue(section.value).map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex gap-3 text-sm leading-7 text-gray-200"
                    >
                      <span className="mt-0.5 text-blue-300">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-7 text-gray-200">
                  {displayValue(section.value).join(", ")}
                </p>
              )}
            </div>
          </article>
        ))}

        {/* Official source */}
        <article className="border border-white/10 bg-white/[0.025] p-6 transition hover:border-blue-400/30 md:col-span-2">
          <p className="mb-4 text-xs tracking-widest text-blue-300">
            08
          </p>

          <h2 className="text-xl font-medium">
            Official source
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Government portal or official department information.
          </p>

          <div className="mt-5 border-t border-white/10 pt-4">
            {sourceUrl ? (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-300 transition hover:text-white"
              >
                {sourceLabel}
                <span>↗</span>
              </a>
            ) : (
              <p className="text-sm leading-7 text-gray-200">
                {sourceLabel}
              </p>
            )}
          </div>
        </article>
      </div>

      {/* Verification notice */}
      <div className="mt-8 border border-yellow-400/20 bg-yellow-400/[0.04] p-6">
        <div className="flex items-start gap-3">
          <span className="text-lg text-yellow-300">ⓘ</span>

          <div>
            <p className="text-sm font-medium text-yellow-200">
              Information verification notice
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Official applicability, documents, fees, timelines and
              procedures must be verified before being presented as
              confirmed information. Information marked as pending
              verification should not be treated as confirmed government
              guidance.
            </p>
          </div>
        </div>
      </div>

      {/* Platform disclaimer */}
      <p className="mt-8 text-xs leading-6 text-gray-500">
        ApprovalMap MP is an independent information platform. It is not a
        government website and does not issue approvals. Final applications
        and approvals are handled by the respective authorities.
      </p>
    </div>
  );
}
