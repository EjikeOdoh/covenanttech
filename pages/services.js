import Header from "@/components/Header";
import Image from "next/image";
import React from "react";

import procurement from "../public/procurement.jpg";
import software from "../public/software.jpg";
import analytics from "../public/analytics.jpg";
import m365 from "../public/m365.jpg";
import training from "../public/training.jpg";
import platform from "../public/platform.jpg";

import Cta from "@/components/Cta";
import MiniNav from "@/components/MiniNav";
import Link from "next/link";

const services = () => {
  return (
    <div>
      <Header label="Services" />
      <MiniNav page="services" url="/services" />
      <div className="p-2 sm:px-32 py-16 grid gap-20 leading-normal dark:bg-neutral-950 dark:text-white">
        <div
          id="procurement"
          className="grid lg:grid-cols-2 gap-5 border-2 dark:bg-gray-900 dark:border-none p-4 items-center"
        >
          <div className="">
            <Image src={procurement} alt="img" className="" />
          </div>
          <div className="m-auto sm:p-4">
            <h3 className="text-xl font-semibold mb-2 text-sky-400">
              IT Procurement and Consultancy
            </h3>
            <p className="">
              We provide total and fully managed I.T services for client
              Organizations to enable them concentrate on what needs more
              attention in their businesses. With our IT procurement and
              consultancy services, we guide you in selecting the right
              technologies and solutions that align with your business
              objectives.
            </p>
          </div>
        </div>
        <div
          id="software"
          className="grid lg:grid-cols-2 gap-5 dark:bg-gray-900 dark:border-none  border-2 p-4 items-center"
        >
          <div className="">
            <Image src={software} alt="img" className="object-cover w-[100%]" />
          </div>
          <div className="m-auto">
            <h3 className="text-xl font-semibold mb-2 text-sky-400 ">
              Software Development and Deployment
            </h3>
            <p className="">
              From building, to programming, deployment, to designing apps and
              software; we understand the hassle involved during the upgrade and
              maintenance period that is why we don’t just hand your projects
              over when it is done but stick with you through with your
              permission to help make those periods effortless and without the
              challenges it promises.
            </p>
          </div>
        </div>
        <div
          id="m365"
          className="grid lg:grid-cols-2 gap-5 dark:bg-gray-900 dark:border-none border-2 p-4 items-center"
        >
          <div className="">
            <Image src={m365} alt="img" className="object-fit w-[100%]" />
          </div>
          <div className="m-auto">
            <h3 className="text-xl font-semibold mb-2 text-sky-400">
              Modern Workspace – M365
            </h3>
            <p className="">
              Looking to migrate from your present workspace to the Microsoft
              M356 Workspace? We’ve got you covered. Giving you a quick and
              seamless migration and leaving you with even more comfort in your
              new working environment like it’s second nature to you.
            </p>
          </div>
        </div>
        <div
          id="analytics"
          className="grid lg:grid-cols-2 gap-5 dark:bg-gray-900 dark:border-none  border-2 p-4 items-center"
        >
          <div className="">
            <Image src={analytics} alt="img" className="object-fit" />
          </div>
          <div className="m-auto">
            <h3 className="text-xl font-semibold mb-2 text-sky-400">
              Business Analytics – Power BI
            </h3>
            <p className="">
              Breaking down complex data, connecting disparate data sets,
              cleaning & transforming data into data model formats, providing
              great visuals for your data with graphs and charts can be quite a
              handful and sometimes overwhelming. Covenant Technologies, we ease
              you of all that, leaving you smiling with satisfaction after our
              team of data analysts and engineer experts work on your job.
            </p>
          </div>
        </div>
        <div
          id="training"
          className="grid lg:grid-cols-2 gap-5 dark:bg-gray-900 dark:border-none border-2 p-4 items-center"
        >
          <div className="">
            <Image src={training} alt="img" className="object-cover" />
          </div>
          <div className="m-auto">
            <h3 className="text-xl font-semibold mb-2 text-sky-400">
              Capacity Building/Training{" "}
            </h3>
            <p className="">
              Covenant Technologies is a leading capacity building IT company,
              recognized for its role in providing customer driven programmes
              that equip the IT industry with the skills, knowledge and
              acquisition, networking projects to drive the implementation of
              Integrated Info Tech network, practices, for online and
              institutional context. Our partnerships promote industry sharing
              and collaboration. We have valuable connections with local, state
              and federal government parastatals, research institutions and
              commercial organizations. These partnerships enable us to bring
              the latest technical and scientific knowledge, behavioral research
              and policy development from the forefront of sustainable IT
              management perspective and ideology.
            </p>
            <Link className="text-sky-400 italic" href='/training'>Learn more...</Link>
          </div>
        </div>
        <div
          id="platform"
          className="grid lg:grid-cols-2 gap-5 dark:bg-gray-900 dark:border-none border-2 p-4 items-center"
        >
          <div className="">
            <Image src={platform} alt="img" className="object-cover" />
          </div>
          <div className="m-auto">
            <h3 className="text-xl font-semibold mb-2 text-sky-400">
              Computing Platform Development
            </h3>
            <p className="">
              At Covenant Technologies, we provide an integrated and
              continuously updated view of core business processes using common
              databases maintained by a database management system tagged ERP
              systems which help in tracking business resources i.e. cash, raw
              materials, production capacity—and the status of business
              commitments: orders, purchase orders, and payroll. From crafting
              cutting-edge computing platforms to developing robust system and
              security frameworks, we empower your organization to thrive in the
              digital landscape.
            </p>
          </div>
        </div>
      </div>

      <Cta />
    </div>
  );
};

export default services;
