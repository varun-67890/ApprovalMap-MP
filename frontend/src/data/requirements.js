
export const requirementsBySector = {
  "Food & Restaurants": [
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Food-related registration may apply depending on the activities and eligibility of the business.",
      items: ["Food Safety Registration"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Safety and local permissions may depend on the premises, building and business operations.",
      items: [
        "Fire Safety Clearance",
        "Local Municipal Permissions",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Applicability depends on local rules, premises and additional business activities.",
      items: [
        "Signage Permissions",
        "Additional Departmental Approvals",
      ],
    },
  ],

  "Retail & Grocery": [
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Business and premises-related compliance depends on the establishment and applicable rules.",
      items: ["Shop and Establishment Compliance"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "These may apply depending on products sold, food handling and premises conditions.",
      items: [
        "Food Safety Registration",
        "Fire Safety Clearance",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Local permissions may vary according to the location and type of establishment.",
      items: [
        "Local Municipal Permissions",
        "Signage Permissions",
      ],
    },
  ],

  "Street Vendors": [
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Vendor registration and vending permissions depend on the vending location and applicable local process.",
      items: ["Street Vendor Registration"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Food and fuel-related requirements depend on the products sold and equipment used.",
      items: [
        "Food Safety Registration",
        "LPG Usage and Safety Requirements",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Additional permissions depend on the vending location and local authority.",
      items: [
        "Street Vending Permissions",
        "Additional Local Approvals",
      ],
    },
  ],

  "Food Processing": [
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "The applicable food safety registration or licence depends on the processing activity and eligibility.",
      items: ["Food Safety Licence"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Factory and fire-related approvals may depend on the unit, workforce, premises and operations.",
      items: [
        "Factory-related Approvals",
        "Fire Safety Clearance",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Environmental and land-related clearances depend on the project, site and applicable regulations.",
      items: [
        "Pollution Control Consent",
        "Building and Land Permissions",
      ],
    },
  ],

  Manufacturing: [
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "The appropriate business structure and registrations depend on the legal form and nature of the unit.",
      items: ["Business Registration"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Factory and fire-related approvals depend on the manufacturing process, premises and applicable thresholds.",
      items: [
        "Factory-related Approvals",
        "Fire Safety Clearance",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Environmental and industrial land requirements depend on the project and site-specific conditions.",
      items: [
        "Pollution Control Consent",
        "Industrial Land Permissions",
      ],
    },
  ],

  "Small Businesses": [
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Business registration requirements depend on the selected legal structure and activities.",
      items: ["Business Registration"],
    },
    {
      category: "Conditional",
      color: "text-yellow-400",
      description:
        "Trade and fire-related permissions may depend on the business activity and premises.",
      items: [
        "Trade-related Permissions",
        "Fire Safety Clearance",
      ],
    },
    {
      category: "Needs verification",
      color: "text-blue-400",
      description:
        "Local and departmental requirements depend on the business location and activities.",
      items: [
        "Local Municipal Permissions",
        "Additional Departmental Approvals",
      ],
    },
  ],
};
