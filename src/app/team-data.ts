export type TeamMember = {
  name: string;
  role: string;
  photo?: string;
  bio?: string;
};

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Bhim Gurung",
    role: "Global CEO - Global Business Management Investment Company",
    photo: "/Bhim-gurung1.jpeg",
    bio: "Leads Global Business Management Investment Company with a focus on business strategy, investment planning, operations, and community-centered growth.",
  },
  {
    name: "Dr. Kumar Gurung",
    photo: "/teams/team0-kumar.jpeg",
    role: "CEO - Tokma Digital Corporation, (Ph.D., MS., MCEC., LLB.)",
    bio: "Omaha-based entrepreneur, lawyer, executive coach, and leader who serves as CEO of Tokma Digital Corporation and leads a multi-sector portfolio spanning AI, software, real estate, and nonprofit initiatives across the Globe.",
  },
  {
    name: "Dr. Karna Gurung",
    photo: "/teams/team1-karna.jpeg",
    role: "Chairman @ Global Business Management & Investment Co.",
    bio: "Leads strategic direction and oversight of Global Business Management & Investment Co., fostering growth across diverse business sectors and investment opportunities.",
  },
  {
    name: "Kharka Gajmer",
    photo: "/teams/team2-kharka.jpeg",
    role: "CEO at United Family Home Health Care LLC",
    bio: "Leads United Family Home Health Care LLC with a focus on providing quality healthcare services and supporting family-centered care initiatives.",
  },
  {
    name: "Treva Patterson",
    photo: "/teams/team3-treva.jpeg",
    role: "Program Director at UFHHC",
    bio: "Oversees program operations and strategic initiatives at United Family Home Health Care Center, ensuring quality care delivery and community impact.",
  },
  {
    name: "Diane Praseuth-Goss",
    photo: "/teams/team4-diane.jpeg",
    role: "Program Director, United Nebraska Home Care Revival, LLC",
    bio: "Directs program excellence and operations at United Nebraska Home Care Revival, supporting comprehensive healthcare services across Nebraska.",
  },
  {
    name: "Ryan Scheetz",
    photo: "/teams/team5-ryan.jpeg",
    role: "AAI, TRIP - Agency Owner, Farmers Union Midwest Agency, Scheetz Insurance Group, LLC",
    bio: "Leads Scheetz Insurance Group, LLC and Farmers Union Midwest Agency, providing comprehensive insurance solutions and professional guidance to clients.",
  },
  {
    name: "Ms. Kamala Gurung",
    photo: "/teams/team7-kamala.jpeg",
    role: "Manager at Great Events Movie Theater, Restaurant & Bar",
    bio: "Manages operations at Great Events Movie Theater, Restaurant & Bar, ensuring exceptional customer experiences and smooth business operations.",
  },
  {
    name: "Manoj Biswa",
    photo: "/teams/team8-manoj.jpeg",
    role: "IT Manager at Great Events Movie Theater",
    bio: "Oversees IT infrastructure and technology solutions at Great Events Movie Theater, supporting digital operations and system reliability.",
  },
  {
    name: "Tony Terp",
    photo: "/teams/team9-tony.jpeg",
    role: "Milford Real Estate - Broker & Realtor",
    bio: "Provides expert real estate brokerage and realtor services in Milford, helping clients navigate property transactions and investments with professional guidance.",
  },
  {
    name: "Yam Gurung",
    photo: "/teams/team10-yam.jpeg",
    role: "Photographer & Videographer at Great Events Center",
    bio: "Creates compelling visual content through photography and videography at Great Events Center, capturing moments and telling stories through visual media.",
  },
  {
    name: "Suman Pokhrel",
    role: "Chief Finance Officer",
    photo: "/teams/suman-pokhrel.jpeg",
    bio: "Oversees financial planning, budgeting, investments, and overall financial management in Dubai, supporting sustainable growth and informed business decisions.",
  },
  {
    name: "Arjun Uprety",
    role: "Chief Executive Officer at GMIC",
    photo: "/teams/Arjun-Uprety.jpeg",
    bio: "Leads the overall strategy, business development, investment initiatives, and operations of Global Business Management and Investment Company Nepal (GMIC Nepal), focusing on growth opportunities and strategic partnerships.",
  },
  {
    name: "Adesh Sangroula",
    role: "Secretary to Bhim Sir",
    photo: "/teams/adesh.jpeg",
    bio: "Provides trusted executive support to Bhim Gurung, coordinating strategic priorities, high-level communications, engagements, and daily operations with professionalism and discretion.",
  },
  {
    name: "Binita Neupane",
    role: "Realtor",
    photo: "/teams/2.jpg",
    bio: "Supports clients throughout the real-estate process, helping them explore opportunities and make informed property decisions.",
  },
  {
    name: "Muna Basnet",
    role: "Realtor",
    photo: "/teams/3.jpg",
    bio: "Works closely with buyers, sellers, and investors to provide attentive guidance across their real-estate needs.",
  },
  {
    name: "Yamuna Achariya",
    role: "Accountant at GMAS",
    photo: "/teams/4.jpg",
    bio: "Supports accurate financial records, reporting, and day-to-day accounting operations at GMAS.",
  },
  {
    name: "Yubaraj Katuwal",
    role: "CEO of Realty Karma Nepal",
    photo: "/teams/5.jpg",
    bio: "Leads Realty Karma Nepal with a focus on real-estate growth, client relationships, and new property opportunities.",
  },
  {
    name: "Khagendra Khusi",
    role: "Nepali Sahitya News Editor",
    photo: "/teams/6.jpg",
    bio: "Guides editorial work for Nepali Sahitya, helping shape and present literary and community-focused content.",
  },
  {
    name: "Sahil Kafle",
    role: "Senior Video Editor at E-Global",
    photo: "/teams/7.jpg",
    bio: "Leads video post-production at E-Global, shaping visual stories through thoughtful editing and creative execution.",
  },
  {
    name: "Binam Pokhrel",
    role: "Senior Accountant at GMAS",
    photo: "/teams/9.jpg",
    bio: "Oversees accounting workflows and supports dependable financial reporting and recordkeeping at GMAS.",
  },
  {
    name: "Bidya Rasaily",
    role: "Receptionist / Realtor",
    photo: "/teams/11.png",
    bio: "Welcomes clients, coordinates inquiries, and supports smooth communication across the real-estate team.",
  },
];

// Initials shown in place of a photo when a member has none.
export function getInitials(name: string) {
  const words = name.split(" ").filter((word) => !word.endsWith("."));
  return `${words[0]?.[0] ?? ""}${words[words.length - 1]?.[0] ?? ""}`.toUpperCase();
}
