import Cta from "@/components/Cta";
import Header from "@/components/Header";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { BsFacebook, BsLinkedin, BsTwitter } from "react-icons/bs";
import MiniNav from "@/components/MiniNav";

import emailjs from "emailjs-com";

const Loader = () => {
  return (
    <div
      type="button"
      class=" flex items-center px-4 py-2 rounded-md w-fit mx-auto dark:bg-neutral-950  dark:text-white"
    >
      <svg
        class="animate-spin h-5 w-5 mr-2 dark:bg-neutral-950  dark:text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v8h8a8 8 0 11-16 0z"
        ></path>
      </svg>
      Sending...
    </div>
  );
};

const contact = () => {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!form.current) {
      console.error("Form reference is not set.");
      return;
    }

    try {
      setLoading(true);
      const result = await emailjs.sendForm(
        "service_rh1dfpp",
        "template_2tbf94y",
        form.current,
        "wKpduplXQfMKSBzok"
      );
      console.log("Email sent successfully:", result.text);
      alert("Your message has been sent!");
    } catch (error) {
      console.error("Error sending email:", error.text);
      alert("There was an error sending your message. Please try again.");
    } finally {
      setLoading(false);
    }

    e.target.reset();
  };

  return (
    <div>
      <Header label="Contact Us" />
      <MiniNav page="Contact Us" url="/contact" />
      <div className="dark:bg-neutral-950  dark:text-white min-h-[400px]">
        {/* Contact form */}
        <div className="p-2 sm:px-32 pb-16 leading-normal">
          <h1 className="text-2xl font-bold text-center heading p-4">
            Let's work together
          </h1>

          {loading ? (
            <Loader />
          ) : (
            <form
              className="max-w-[600px] m-auto grid gap-5 mb-5 p-2"
              ref={form}
              onSubmit={sendEmail}
            >
              <div className="grid sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Name"
                  className="border-2 dark:border-sky-400 shadow-lg p-3 dark:bg-gray-950"
                  name="name"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="border-2 dark:border-sky-400 shadow-lg p-3 dark:bg-gray-950"
                  name="email"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 shadow-lg dark:border-sky-400 my-2 border-2 dark:bg-gray-950"
                name="subject"
                required
              />
              <textarea
                cols="30"
                row={50}
                className="w-full p-3 border-2 dark:border-sky-400 shadow-lg h-24 dark:bg-gray-950"
                name="body"
                required
              ></textarea>
              <button className="w-[50%] sm:w-full m-auto font-bold bg-sky-400 p-3 rounded-md text-white hover:bg-transparent hover:border-sky-400 hover:border-2 hover:text-black">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Info for mobile devices */}
        <div className="sm:hidden text-center grid gap-6">
          <h2 className="font-bold text-xl heading">Contact Info</h2>
          <div>
            <address className="">
              <a href="mailto:soluwawumiju@covenanttechs.com" className=" ">
                soluwawumiju@covenanttechs.com
              </a>
              <br />
              <br />
              <a href="tel: +234-8032178453" className=" ">
                +234-8032178453{" "}
              </a>{" "}
              <br />
              <a href="tel:+234-7070024875" className=" ">
                +234-7070024875{" "}
              </a>
            </address>
          </div>
          <div>
            <h3 className="font-semibold heading">Address</h3>
            <address className="p-4">
              24, Lawanson Road <br />
              Itire, Lawanson
              <br />
              Surulere, Lagos
            </address>
          </div>
          <div className="mb-8">
            <h3 className="font-semibold heading">Follow us on our socials</h3>
            <div className="flex justify-evenly p-10">
              <Link href="https://www.facebook.com">
                <BsFacebook size={30} />
              </Link>
              <Link href="https://www.linkedin.com/company/convenant-technologies/">
                <BsLinkedin size={30} />
              </Link>
              <Link href="http://www.twitter.com">
                {" "}
                <BsTwitter size={30} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default contact;
