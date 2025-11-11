import clsx from "clsx";

import {
  FaOilCan,
  FaTractor,
  FaIndustry,
  FaBuilding,
  FaLaptopCode,
  FaExchangeAlt,
  FaTruck,
  FaGraduationCap,
  FaUmbrellaBeach,
} from "react-icons/fa";

const iconClass = clsx(
  "icon-style",
  "text-valencia text-3xl text-secondary-blue"
);

export const sectors = [
  {
    id: 1,
    title: "Oil & Gas",
    description:
      "Providing innovative engineering, procurement, and project management services across the oil and gas value chain.",
    icon: <FaOilCan className={iconClass} />,
  },
  {
    id: 2,
    title: "Agriculture",
    description:
      "Delivering modern agricultural solutions to enhance productivity, food security, and sustainable farming practices.",
    icon: <FaTractor className={iconClass} />,
  },
  {
    id: 3,
    title: "Manufacturing",
    description:
      "Supporting industrial production and process optimization for manufacturing sectors including bakery and food processing.",
    icon: <FaIndustry className={iconClass} />,
  },
  {
    id: 4,
    title: "Real Estate",
    description:
      "Engaging in property development, facility management, and construction services using modern technology.",
    icon: <FaBuilding className={iconClass} />,
  },
  {
    id: 5,
    title: "ICT",
    description:
      "Offering digital transformation, IT consultancy, and systems integration solutions for various organizations.",
    icon: <FaLaptopCode className={iconClass} />,
  },
  {
    id: 6,
    title: "Trade & Commerce",
    description:
      "Facilitating local and international trade through procurement, logistics, and business consulting services.",
    icon: <FaExchangeAlt className={iconClass} />,
  },
  {
    id: 7,
    title: "Transportation & Logistics",
    description:
      "Delivering efficient logistics, haulage, and fleet management services to ensure seamless operations.",
    icon: <FaTruck className={iconClass} />,
  },
  {
    id: 8,
    title: "Education",
    description:
      "Providing training, research support, and consulting to strengthen educational institutions and workforce development.",
    icon: <FaGraduationCap className={iconClass} />,
  },
  {
    id: 9,
    title: "Tourism & Hospitality",
    description:
      "Promoting sustainable tourism and hospitality development through strategic consulting and service excellence.",
    icon: <FaUmbrellaBeach className={iconClass} />,
  },
];
