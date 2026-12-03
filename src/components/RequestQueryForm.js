import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { Formik } from "formik";
import { FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaSquarePhone } from "react-icons/fa6";
import book from "@/../public/assets/icons/request-quote.webp";
import { AddUserForm } from "../redux/features/form/formSlice";
import SectionHeader from "@/components/ui/SectionHeader";
import SpinnerLoader from "@/utils/SpinnerLoader";

function RequestQueryForm() {
  const router = useRouter();
  const queryEmail =
    typeof router.query?.email === "string" ? router.query.email : "";
  const { loading } = useSelector((state) => state.form);
  const dispatch = useDispatch();

  const openWhatsApp = () => {
    const phoneNumber = "923001420033";
    const message = `ERS TECH: Delivering innovative, scalable, and secure software solutions tailored to your needs. Let's transform your ideas into reality!`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section
      id="contact"
      className="ers-section ers-section--light scroll-mt-28"
    >
      <div className="ers-container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Have a Question or Need a Quote?"
          highlight="Need a Quote?"
          subtitle="We’re here to help you bring your ideas to life! Whether you’re looking for custom software development or technical consulting, our team is just a message away."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Illustration & Sales Contact Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="ers-card ers-card--accent p-6 sm:p-7 flex flex-col items-center text-center">
              <div className="w-full max-w-[240px] mx-auto mb-5">
                <Image
                  src={book}
                  className="w-full h-auto object-contain"
                  alt="Consultation illustration"
                  loading="lazy"
                />
              </div>
              <p className="text-[15px] text-ers-muted leading-[1.65]">
                Fill out the form with your details, and we’ll get back to you
                as soon as possible. Your journey to innovative solutions starts
                here!
              </p>
            </div>

            <div className="ers-card p-6 sm:p-7 flex-1 flex flex-col items-center text-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ers-blue">
                  Talk To Our
                </p>
                <h3 className="ers-h3 text-ers-ink mt-1">Sales Team!</h3>
                <div className="mt-4 mx-auto w-[132px] h-[132px] rounded-full overflow-hidden border-2 border-ers-border bg-ers-soft">
                  <Image
                    src="/assets/images/sales-team.webp"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                    alt="Khizar Mughal - Head of Sales"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-lg font-semibold text-ers-ink mt-3">
                  Khizar Mughal
                </h4>
                <p className="text-sm font-medium text-ers-blue">
                  Head of Sales
                </p>
                <p className="text-sm text-ers-muted leading-[1.65] mt-3">
                  With extensive experience in the software development and
                  fintech industries, Khizar Mughal is committed to providing
                  tailored solutions that meet your unique needs.
                </p>
              </div>

              <div className="flex items-center justify-center gap-4 mt-5 pt-4 border-t border-ers-border w-full">
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/company/erstech/mycompany"
                  aria-label="ERS TECH LinkedIn"
                  className="w-11 h-11 rounded-full bg-ers-soft hover:bg-ers-blue/15 flex items-center justify-center text-ers-blue transition-colors"
                >
                  <FaLinkedin size={20} />
                </Link>
                <Link
                  href="mailto:info@erstech.org"
                  aria-label="Email ERS TECH"
                  className="w-11 h-11 rounded-full bg-ers-soft hover:bg-ers-blue/15 flex items-center justify-center text-ers-blue transition-colors"
                >
                  <IoIosMail size={22} />
                </Link>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  aria-label="Contact Khizar Mughal on WhatsApp"
                  className="w-11 h-11 rounded-full bg-ers-soft hover:bg-ers-blue/15 flex items-center justify-center text-ers-blue transition-colors cursor-pointer"
                >
                  <FaSquarePhone size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 flex">
            <div className="ers-card ers-card--accent p-6 sm:p-8 lg:p-10 w-full flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="ers-h3 text-ers-ink">Send Us a Message</h3>
                <p className="text-sm text-ers-muted mt-1">
                  Tell us about your project timeline, goals, or technical needs.
                </p>
              </div>

              <Formik
                enableReinitialize
                initialValues={{
                  email: queryEmail || "",
                  Name: "",
                  Contact: "",
                  Subject: "",
                  Message: "",
                }}
                validationSchema={Yup.object().shape({
                  Name: Yup.string()
                    .min(2, "Too Short!")
                    .max(50, "Too Long!")
                    .required("Name is required"),
                  email: Yup.string()
                    .email("Invalid email")
                    .required("Email is Required"),
                  Contact: Yup.string()
                    .min(5, "Too Short!")
                    .max(15, "Too Long!")
                    .required("Phone Number is required"),
                  Subject: Yup.string().required("Subject is required"),
                  Message: Yup.string().required("Message is required"),
                })}
                onSubmit={async (
                  values,
                  { setSubmitting, setErrors, setStatus, resetForm }
                ) => {
                  try {
                    setStatus({ success: true });
                    setSubmitting(false);
                    const formData = new FormData();
                    formData.append("name", values.Name);
                    formData.append("email", values.email);
                    formData.append("contact", values.Contact);
                    formData.append("subject", values.Subject);
                    formData.append("message", values.Message);
                    const result = await dispatch(AddUserForm(formData));
                    if (result.payload?.message === "success") {
                      setStatus({ success: true });
                      resetForm();
                    }
                  } catch (err) {
                    console.error(err);
                    setStatus({ success: false });
                    setErrors({ submit: err.message });
                    setSubmitting(false);
                  }
                }}
              >
                {({
                  errors,
                  handleBlur,
                  handleChange,
                  handleSubmit,
                  touched,
                  values,
                  setFieldValue,
                }) => (
                  <form autoComplete="off" noValidate onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[14px] font-medium text-ers-text mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="Name"
                          type="text"
                          placeholder="Your Name"
                          value={values.Name}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          autoComplete="name"
                          className={`ers-input ${
                            touched.Name && errors.Name ? "ers-input--error" : ""
                          }`}
                        />
                        {touched.Name && errors.Name && (
                          <p className="text-[13px] text-rose-600 mt-1.5">
                            {errors.Name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[14px] font-medium text-ers-text mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@company.com"
                          value={values.email}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          autoComplete="email"
                          className={`ers-input ${
                            touched.email && errors.email
                              ? "ers-input--error"
                              : ""
                          }`}
                        />
                        {touched.email && errors.email && (
                          <p className="text-[13px] text-rose-600 mt-1.5">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[14px] font-medium text-ers-text mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="Contact"
                          type="tel"
                          inputMode="numeric"
                          placeholder="Phone Number"
                          value={values.Contact}
                          onBlur={handleBlur}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (/^\d*$/.test(value) && value.length <= 15) {
                              setFieldValue("Contact", value);
                            }
                          }}
                          maxLength={15}
                          className={`ers-input ${
                            touched.Contact && errors.Contact
                              ? "ers-input--error"
                              : ""
                          }`}
                        />
                        {touched.Contact && errors.Contact && (
                          <p className="text-[13px] text-rose-600 mt-1.5">
                            {errors.Contact}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-[14px] font-medium text-ers-text mb-2"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="Subject"
                          type="text"
                          placeholder="Project or inquiry subject"
                          value={values.Subject}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          className={`ers-input ${
                            touched.Subject && errors.Subject
                              ? "ers-input--error"
                              : ""
                          }`}
                        />
                        {touched.Subject && errors.Subject && (
                          <p className="text-[13px] text-rose-600 mt-1.5">
                            {errors.Subject}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-[14px] font-medium text-ers-text mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="Message"
                          rows={4}
                          placeholder="Tell us about your project..."
                          value={values.Message}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          className={`ers-input ers-textarea ${
                            touched.Message && errors.Message
                              ? "ers-input--error"
                              : ""
                          }`}
                        />
                        {touched.Message && errors.Message && (
                          <p className="text-[13px] text-rose-600 mt-1.5">
                            {errors.Message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        disabled={loading}
                        type="submit"
                        className="ers-btn w-full sm:w-auto"
                      >
                        {loading ? <SpinnerLoader /> : "Send Message"}
                      </button>
                    </div>
                  </form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RequestQueryForm;
