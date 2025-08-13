import {
  FaMicrosoft,
  FaLaptopCode,
  FaPeopleCarry,
} from "react-icons/fa";
import { BiUserVoice } from "react-icons/bi";
import { BsPersonBoundingBox } from "react-icons/bs";
import { AiOutlineLineChart } from "react-icons/ai";

export const services = [
  {
    icon: <FaLaptopCode size={50} />,
    label: "Software Development and Deployment",
    path: "software",
  },
  {
    icon: <FaPeopleCarry size={50} />,
    label: "Training and Capacity Building",
    path: "training",
  },
  {
    icon: <AiOutlineLineChart size={50} />,
    label: "Business Analytics",
    path: "analytics",
  },
  {
    icon: <BiUserVoice size={50} />,
    label: "Voice and Enterprise Solutions",
    path: "platform",
  },
  {
    icon: <BsPersonBoundingBox size={50} />,
    label: "IT Procurement and Consultancy",
    path: "procurement",
  },
  {
    icon: <FaMicrosoft size={50} />,
    label: "Modern Workspace",
    path: "m365",
  },
];

export const homeStats = [
  {
    label: "Years of Experience",
    stat: 20,
  },
  {
    label: "Partners",
    stat: 50,
  },
  {
    label: "Satisfied Customers",
    stat: 100,
  },
];
