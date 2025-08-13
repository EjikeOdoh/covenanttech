import Header from "@/components/Header";
import React from "react";
import Link from "next/link";

import { SiCrowdsource } from "react-icons/si";
import { RiScalesLine } from "react-icons/ri";
import { HiOutlineLightBulb } from "react-icons/hi";
import { FaRegHandshake } from "react-icons/fa";
import { MdOutlineConnectWithoutContact } from "react-icons/md";
import { AiOutlineTeam } from "react-icons/ai";

import Cta from "@/components/Cta";
import MiniNav from "@/components/MiniNav";

const about = () => {
  return (
    <div>
      <Header label="About Us" />

      <MiniNav page="About Us" url="/about" />

      <div className="p-4 sm:px-32 pb-16 grid gap-10 leading-normal dark:bg-neutral-950 dark:text-white">
        <div className=" text-left sm:text-justify grid gap-2">
          <p>
            At our organization, we're passionate about fostering an innovative
            transformation that positively impacts the world. We believe in
            responsibly harnessing the power of ICT-enabled solutions to drive
            meaningful change. Through our commitment to cutting-edge
            technologies, we aim to reshape industries and make a lasting
            difference. With unwavering dedication and a focus on excellence, we
            strive to create a better future in today's dynamic global market.
          </p>
        </div>

        <div>
          <h2 className="text-center text-2xl font-bold  text-sky-400">
            Vision
          </h2>
          <p className="text-center sm:text-justify">
            Our company exists to understand, analyze, and proffer exceptional
            solutions to every ICT related challenges.
          </p>
        </div>
        <div>
          <h2 className="text-center text-2xl font-bold text-sky-400">
            Mission
          </h2>
          <p className="text-center sm:text-justify">
            To Develop and maintain highly effective, reliable, secure,
            innovative information systems and solutions to support
            instructional, administrative and research functions. We will
            Facilitate the collection, storage, security, and integrity of
            electronic data while ensuring appropriate access.
          </p>
          <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
            <li className="">
              Create and increase intelligent solutions for users across Africa
              and the world at large.
            </li>
            <li>
              Build strategic partnership with organizations especially in the
              ICT industry.
            </li>
            <li>
              Develop grassroot individuals through training and learning as
              well as conferencing.
            </li>
            <li>
              Train individuals and organizations both locally and
              internationally.
            </li>
            <li>
              To ensure proper engagement as a community of professional in
              various tech and I.T related fields, as well as creating awareness
              about solutions from our core areas to other areas.
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-center text-2xl font-bold heading text-sky-400">
            Our Values
          </h2>
          <ul className="grid lg:grid-cols-2 marker:text-sky-400 gap-x-4">
            <li className="m-auto p-4 my-4 border-2 dark:border-gray-900 dark:bg-sky-950">
              <RiScalesLine
                size={150}
                className="float-left sm:clear-right p-4 text-sky-400 dark:text-white"
              />
              <h3 className="font-bold text-xl sm:clear-right">Probity</h3>
              <p className=" sm:clear-right">
                At Covenant Technologies, we value moral integrity and upholding
                the highest standards of conduct. We operate with such trust and
                accountability that we anticipate seeing a satisfied smile on
                your face at the conclusion of every assignment. Covenant
                Technologies suggests a high level of moral character.
              </p>
            </li>
            <li className=" m-auto p-4 my-4 border-2 dark:border-gray-900 dark:bg-sky-950">
              <SiCrowdsource
                size={150}
                className="float-left p-4 text-sky-400 dark:text-white"
              />

              <h3 className="font-bold sm:clear-right text-xl">
                Customer Centric
              </h3>
              <p className="sm:clear-right">
                We not only share the "C" with customer centric, but focus on
                creating a positive experience for the customer by maximizing
                the value of the products and services that we offer. Covenant
                technologies aim to build long term relationships with our
                customers and increase their loyalty and retention.
              </p>
            </li>
            <li className=" m-auto p-4 my-4 border-2 dark:border-gray-900 dark:bg-sky-950">
              <HiOutlineLightBulb
                size={150}
                className="float-left p-4 text-sky-400 dark:text-white"
              />

              <h3 className="font-bold sm:clear-right text-xl">Innovation</h3>
              <p className="sm:clear-right">
                At Covenant Technologies, we are always a step ahead. Our
                clients receive improved products, thanks to the application of
                cutting-edge concepts, methods, or technology to problems or
                opportunities that may arise now or in the future.
              </p>
            </li>
            <li className=" m-auto p-4 my-4 border-2 dark:border-gray-900  dark:bg-sky-950">
              <FaRegHandshake
                size={150}
                className="float-left p-4 text-sky-400 dark:text-white"
              />

              <h3 className="font-bold sm:clear-right text-xl">
                Respect for Individuals
              </h3>
              <p className="sm:clear-right">
                Respect for the individual guides all of our decisions and
                activities. Regardless of their history, beliefs, or ideas, we
                treat everyone fairly and with decency. We listen to different
                perspectives and learn from each other. We foster a culture of
                inclusion and collaboration, where everyone can contribute and
                grow.
              </p>
            </li>
            <li className=" m-auto p-4 my-4 border-2 dark:border-gray-900  dark:bg-sky-950">
              <MdOutlineConnectWithoutContact
                size={150}
                className="float-left p-4 text-sky-400 dark:text-white"
              />

              <h3 className="font-bold sm:clear-right text-xl">
                Communication
              </h3>
              <p className="sm:clear-right">
                We believe in the concept of exchanging data or information
                between two or more parties in a clear and concise manner that
                is understood by all participants. At covenant technologies, we
                understand that effective communication skills are crucial for
                success in any field or profession.
              </p>
            </li>
            <li className=" m-auto p-4 my-4 border-2 dark:border-gray-900 dark:bg-sky-950">
              <AiOutlineTeam
                size={150}
                className="float-left p-4 text-sky-400 dark:text-white"
              />

              <h3 className="font-bold sm:clear-right text-xl">Team-Bonding</h3>
              <p className="sm:clear-right">
                At Covenant Technologies, we rely on employee communication,
                cooperation, and trust to function. Our company places a high
                value on team building, and as a result, employees are more
                motivated, productive, and creative.
              </p>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-center text-2xl font-bold text-sky-400">
            What we do
          </h2>
          <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
            <li>
              Software Development and Deployment – Core developing on
              solutions.
            </li>
            <li>Modern Workspace – M365, Power Platform (Power BI, etc.…)</li>
            <li>
              Voice and Enterprise Solutions – Azure, Create tenant for M365,
              Power Platform and DATA)
            </li>
            <li>Voice and Enterprise Solutions</li>
            <li>DATA – A.I and Data platform.</li>
            <li>IT Procurement and Consultancy.</li>
            <li>
              Training and Capacity Building – We build our learning spectrum by
              training….
            </li>
          </ul>
          <Link
            href="/services"
            className="text-xs font-bold text-sky-400 text-center p-4 m-auto"
          >
            To learn more about our services, click here...
          </Link>
        </div>
      </div>
      <Cta />
    </div>
  );
};

export default about;
