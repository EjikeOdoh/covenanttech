import { slides } from "@/components/pictures";
import Slider from "@/components/Slider";
import Image from "next/image";

import bridge from "../public/bridge.jpeg";
import choice from "../public/choose.jpeg";

import Card from "@/components/Card";
import Counter from "@/components/Counter";
import Link from "next/link";

import { homeStats, services } from "@/data";
import { MdSystemSecurityUpdateGood } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import { MdEventAvailable } from "react-icons/md";
import { FaHandshake } from "react-icons/fa";
import { RiCustomerService2Fill } from "react-icons/ri";

export default function Home() {
  return (
    <div>
      <div
        className={`bg-[url('../public/background-img.jpg')] h-[600px] bg-cover bg-center bg-blend-overlay flex`}
      >
        <div className="w-full h-full flex bg-black/80 ">
          <div className="flex flex-col justify-center items-center sm:items-start text-white gap-1 p-2 sm:px-32">
            <h2 className="text-white text-xl">Welcome to</h2>
            <h1 className="text-5xl sm:text-6xl text-white text-center mt-4 sm:text-start">
              Covenant <span className="text-sky-400">Technologies</span>
            </h1>
            <p className="text-xs tracking-wide">
              Innovative Solutions with Efficiency
            </p>
          </div>
        </div>
      </div>
      <div className="dark:bg-neutral-950 dark:text-white ease-in duration-300">
        <div className="py-16 p-2 sm:px-32">
          <div className="grid gap-[3rem]">
            <h2 className="text-center text-xl sm:text-2xl font-bold m-auto sm:p-4">
              Building an innovative world through responsible use of ICT
              enabled transformation.
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {homeStats.map((stat, index) => {
                return (
                  <div key={index} className="w-[300px]  sm:w-full m-auto">
                    <Counter value={stat.stat} label={stat.label} />
                  </div>
                );
              })}
            </div>
            <div className=" items-center leading-normal">
              <h2 className="font-bold text-xl sm:text-2xl text-center mb-4 heading">
                Bridging the Gap
              </h2>
              <p className=" mb-8">
                At CONVENANT TECHNOLOGIES, we possess the expertise to identify
                gaps and provide tailored recommendations that enhance your
                infrastructure, elevating the effectiveness of your solutions.
                Our approach not only streamlines deployment processes but also
                significantly reduces costs and timeframes. With our seamless
                solution integration, we ensure a smooth transition that aligns
                with your unique business needs.
              </p>
              <div className="grid gap-5 lg:grid-cols-2">
                <p className="">
                  With a keen focus on delivering exceptional results, our team
                  of dedicated professionals is committed to optimizing your
                  technological landscape. We understand the importance of a
                  human touch in this digital age, and our approach combines
                  technical expertise with a genuine understanding of your
                  organization's goals.
                  <br />
                  <br /> Partnering with CONVENANT TECHNOLOGIES means embracing
                  innovation that drives tangible outcomes. Let us empower your
                  business with customized solutions that propel growth,
                  efficiency, and success. Experience the transformative power
                  of our expertise as we work together to shape a future of
                  limitless possibilities <br />
                  <Link
                    href="/about"
                    className="text-xs font-bold text-sky-400 "
                  >
                    Click to learn more about Covenant technologies.
                  </Link>
                </p>
                <div className="p-4 ">
                  <Image
                    src={bridge}
                    width={"300px"}
                    className="w-[100%] object-cover"
                    alt="bridging the gap"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid justify-center items-center gap-8 sm:my-16 bg-sky-400 p-2 sm:px-32 py-16 text-white leading-normal">
          <h2 className="font-bold text-xl sm:text-2xl text-center heading">
            Our Services
          </h2>
          <p className="text-center">
            At CONVENANT TECHNOLOGIES, we pride ourselves on delivering a
            comprehensive suite of services tailored to meet your organization's
            specific needs. Our expertise spans across various domains, enabling
            us to create and maintain cohesive IT solutions that drive success.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 ">
            {services.map((e, index) => {
              return (
                <div key={index} className="w-[300px] sm:w-full m-auto">
                  <Card Icon={e.icon} title={e.label} path={e.path} />
                </div>
              );
            })}
          </div>
          <p className="sm:text-justify">
            From crafting cutting-edge computing platforms to developing robust
            system and security frameworks, we empower your organization to
            thrive in the digital landscape. Our networking infrastructure
            solutions facilitate seamless connectivity, while our voice and
            enterprise offerings optimize communication and collaboration.
            <br />
            <br />
            With our IT procurement and consultancy services, we guide you in
            selecting the right technologies and solutions that align with your
            business objectives. Additionally, our software development and
            deployment expertise ensures the creation and implementation of
            tailor-made software solutions that streamline your operations.
            <br />
            <br />
            At CONVENANT TECHNOLOGIES, we combine technical excellence with a
            human touch. Our dedicated team is committed to understanding your
            unique requirements and delivering solutions that propel your
            organization forward. Experience the power of our expertise as we
            work together to build an IT ecosystem designed for your success.
          </p>
        </div>
        <div className="grid gap-4 p-2 sm:px-32">
          <h2 className="text-center font-bold text-xl sm:text-2xl  mt-8">
            Our Recent Projects
          </h2>

          <Slider data={slides} />
        </div>
        <div className="grid my-16 p-2 sm:px-32 gap-8">
          <h2 className="font-bold text-xl sm:text-2xl text-center heading">
            Why Choose Us
          </h2>
          <ul className="grid lg:grid-cols-3 gap-8">
            <li className="leading-normal">
              <MdSystemSecurityUpdateGood
                size={50}
                className="float-left text-sky-400 mx-4"
              />
              <h3 className="font-semibold">Unmatched Expertise</h3>
              Our team of highly skilled and certified professionals sets us
              apart. With their extensive knowledge and experience, we deliver
              unparalleled solutions tailored to your unique requirements.
            </li>
            <li className="leading-normal">
              <BiSupport size={50} className="float-left text-sky-400 mx-4" />
              <h3 className="font-semibold ">Comprehensive Support </h3>
              As a multi-vendor service provider, we offer a single point of
              responsibility for all your technology needs. From infrastructure
              design to implementation and ongoing management, we handle it all,
              ensuring seamless operations.
            </li>
            <li className="leading-normal">
              <MdEventAvailable
                size={50}
                className="float-left mx-4 text-sky-400"
              />
              <h3 className="font-semibold "> Round-the-Clock Availability</h3>
              We understand the importance of uninterrupted service. That's why
              our dedicated team operates 24/7, ready to assist you whenever you
              need support or encounter challenges.
            </li>
            <li className="leading-normal">
              <RiCustomerService2Fill
                size={50}
                className="float-left mx-4 text-sky-400"
              />
              <h3 className="font-semibold ">Service Excellence</h3>
              We prioritize delivering exceptional service, and our commitment
              is backed by comprehensive Service Level Agreement (SLA)
              management. We hold ourselves accountable to meet and exceed your
              expectations, ensuring optimal performance and customer
              satisfaction.
            </li>

            <li className="leading-normal">
              <FaHandshake size={50} className="float-left mx-4 text-sky-400" />
              <h3 className="font-semibold "> Strategic Partnerships</h3>
              As proud partners of Microsoft and Kaspersky, we leverage these
              collaborations to bring you cutting-edge solutions. Our strong
              alliances enable us to provide you with the latest technologies
              and best-in-class security measures.
            </li>
          </ul>
        </div>
        <div className="grid sm:grid-cols-2 py-16 p-2 sm:px-32 gap-8">
          <div className="hidden md:block">
            <Image
              src={choice}
              width={"300px"}
              className="w-[100%] object-cover"
              alt="wjy choose us"
            />
          </div>

          <div className="grid gap-8 items-center justify-center">
            <p className="leading-normal">
              By choosing us, you're selecting more than just a service
              provider. You're gaining a trusted partner dedicated to your
              success. Experience our unique blend of technical expertise,
              personalized support, and unwavering commitment to excellence.
              Together, let's propel your business forward in this ever-evolving
              digital landscape
            </p>

            <Link
              href="/contact"
              className="bg-sky-400 m-auto p-2 text-white font-bold hover:text-sky-400 hover:bg-white rounded-md ease-in duration-300 hover:border border-sky-400 border-6"
            >
              Send Us a message
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
