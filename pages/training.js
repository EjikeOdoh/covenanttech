import Header from "@/components/Header"
import MiniNav from "@/components/MiniNav"
import Link from "next/link"
import img from "@/public/training.jpeg"
import Image from "next/image"

const training = () => {
    return (
        <div>
            <Header label="Capacity Building/Training" />
            <MiniNav page="Services" url="/services" />
            <div className="p-4 sm:px-32 pb-16 grid gap-10 leading-normal dark:bg-neutral-950 dark:text-white">

                <div>
                <Image
                    src={img}
                    // width={"300px"}
                    className="w-[100%] object-cover"
                    alt="bridging the gap"
                  />
                </div>

                <div className=" text-left sm:text-justify grid gap-2">
                    <p>
                        The effectiveness of training programs is vital in today's workplace, and trainers are under pressure to prove their worth. An intense three-day program calFor pre-registration, contact info@covenanttechs.com and complete the registration form below:led the MCT Instructional Skills Certification (ISC) is intended to give seasoned trainers the know-how to conduct engaging and effective training sessions. This program, which is taught by leading industry professionals and is based on the principles of experiential learning, guarantees that participants acquire useful skills and insights.
                    </p>
                </div>

                <div>
                    <h2 className="text-left text-2xl font-bold  text-sky-400">
                        Course Objectives
                    </h2>
                    <p className="text-left sm:text-justify">
                        By the end of the course, participants will:
                    </p>
                    <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                        <li className="">
                            Promote learner participation using effective questioning techniques
                        </li>
                        <li>
                            Evaluate personal training strengths and areas for improvement
                        </li>
                        <li>
                            Understand factors that promote learning and differentiate between training and presenting
                        </li>
                        <li>
                            Use recognized success measures to assess effective learning
                        </li>
                        <li>
                            Define and provide effective feedback
                        </li>
                        <li>Understand different learning domains and apply them practically</li>
                        <li>Effectively use various teaching methods and recognize their advantages/disadvantages</li>
                        <li>Implement reflection as a learning tool</li>
                        <li>Develop session planning skills using structured templates</li>
                        <li>Tailor content to different audiences</li>
                        <li>Deliver training sessions with constructive feedback</li>
                        <li>Implement improvements to enhance learning</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Course Outline
                    </h2>
                    <ol className="list-decimal grid gap-4">
                        <li>
                            Introductions and Objectives
                        </li>
                        <li>How Adults Learn
                            <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                                <li>Characteristics of adult learners</li>
                                <li>Learning styles and models for adult learning</li>
                            </ul>
                        </li>
                        <li>Preparing for a Class
                            <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                                <li>Lesson planning and structuring information</li>
                                <li>Icebreakers and presentation methods</li>
                                <li>Use of examples, analogies, and humor</li>
                                <li>Visual aids selection and usage</li>
                                <li>Addressing varying skill levels</li>
                                <li>Creating an effective learning environment</li>
                            </ul>
                        </li>
                        <li>Delivering the Class
                            <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                                <li>Communication skills and body language</li>
                                <li>Building rapport and eye contact</li>
                                <li>Developing voice modulation and vocabulary</li>
                                <li>Overcoming barriers to effective communication</li>
                                <li>Engaging questioning techniques</li>
                                <li>Managing difficult behaviors and audience interaction</li>
                            </ul>
                        </li>
                        <li>Feedback and Evaluation
                            <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                                <li>Types and guidelines for feedback</li>
                                <li>Encouraging participant feedback and self-assessment</li>
                                <li>Preparation of training assessment materials</li>
                            </ul>
                        </li>
                    </ol>
                 
                </div>

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Needs Assessment
                    </h2>
                    <p>Before training, a needs assessment is conducted to identify underperforming areas within an organization, allowing for targeted training solutions.</p>
                </div>

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Target Audience
                    </h2>
                    <p>This course is tailored for IT professionals seeking to become Microsoft Certified Trainers (MCTs). No prior training qualifications are required, but candidates must demonstrate proficiency in Microsoft technologies.</p>
                </div>

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Instructional Skills Certification (ISC) for MCTs
                    </h2>
                    <p>Recognized by Microsoft as a prerequisite for MCT certification, the ISC course prepares participants to deliver technical and non-technical content effectively. It incorporates theoretical learning, practical exercises, peer reviews, and feedback from experienced MCT professionals.</p>
                </div>

                {/* Pre-requisites */}

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Prerequisites
                    </h2>
                    <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                        <li>No prerequisites for the instructional skills component</li>
                        <li>Candidates must complete their technical certifications per Microsoft’s guidelines before enrolling</li>
                    </ul>
                </div>

                {/* Assessment */}

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Assessment and Certification
                    </h2>
                    <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                        <li>Certified instructors gain authorization to teach Microsoft Official Courseware</li>
                        <li>Training includes instructional design, skill development, teaching methodology, and training efficiency maximization</li>
                        <li>
                            Standardized assessment criteria evaluate presentation skills, emphasizing effectiveness over technical accuracy
                        </li>
                    </ul>
                </div>

                {/* Delivery Method */}
                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Delivery Method
                    </h2>
                    <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                        <li>Online</li>
                        <li>In-person</li>
                        <li>
                            Hybrid
                        </li>
                    </ul>
                </div>

                {/* Training */}
                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Delivery Method
                    </h2>
                    <p>ISC classes are held quarterly with a minimum of four candidates per session. Additional classes are arranged based on demand.</p>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Training Structure
                    </h2>
                    <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                        <li>9 sessions over 3 days</li>
                        <li>6 sessions on soft skills</li>
                        <li>
                            3 sessions on technical content
                        </li>
                    </ul>
                </div>

                {/* Regional */}

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        Regional Focus
                    </h2>
                    <p>The ISC program primarily targets West Africa and English-speaking African countries, but online training is open to participants worldwide. All sessions are conducted in English.</p>
                </div>

                {/* ISC Training Content */}

                <div>
                    <h2 className="text-left text-2xl font-bold text-sky-400">
                        ISC Training Content
                    </h2>
                    {/* Soft skills */}

                    <div>
                        <h2 className="text-left text-xl font-bold text-sky-400">
                            Soft Skills Topics
                        </h2>
                        <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                            <li>
                                Role and mission of a trainer
                            </li>
                            <li>
                                Effective trainer styles and smart skills
                            </li>
                            <li>
                                Principles of adult education
                            </li>
                            <li>
                                Educational design methodology
                            </li>
                            <li>
                                Training for diverse learning styles
                            </li>
                            <li>
                                Enhancing communication and body language
                            </li>
                            <li>
                                Voice modulation and online presentation skills
                            </li>
                        </ul>
                    </div>

                    {/* Technical */}
                    <div>
                        <h2 className="text-left text-xl font-bold text-sky-400">
                            Technical Topics
                        </h2>
                        <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                            <li>
                                Overview of Microsoft Certifications and Related Exams
                            </li>
                            <li>
                                Utilizing the Microsoft Learn platform
                            </li>


                            <li>
                                Understanding the MCT Program and its benefits
                            </li>
                            <li>
                                Collaboration with Learning Partners
                            </li>
                            <li>
                                Microsoft software integration in training
                            </li>
                            <li>
                                Copyright compliance and digital courseware
                            </li>
                            <li>
                                Lab environment setup and management
                            </li>
                            <li>
                                Registration for MTM and MCT enrollment
                            </li>
                            <li>
                                Technical troubleshooting strategies
                            </li>
                        </ul>
                    </div>

                </div>

                    {/* Payment Terms */}
                    <div className="">
                        <h2 className="text-left text-2xl font-bold text-sky-400">
                            Payment Terms
                        </h2>
                        <ul className="list-disc marker:text-sky-400 p-4 grid gap-4">
                            <li>
                                Training Fee: $500 (excluding taxes)
                            </li>
                            <li>
                                Early Registration Discount: 5% off
                            </li>
                        </ul>
                        <p>
                        For pre-registration, contact <Link className="text-sky-400" href="mailto:info@covenanttechs.com ">info@covenanttechs.com</Link>
                    </p>
                    </div>
            </div>


        </div>
    )
}

export default training