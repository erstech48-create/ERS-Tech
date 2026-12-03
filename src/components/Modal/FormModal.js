import React from "react";
import { styled } from "@mui/material/styles";
import MuiModal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import * as Yup from "yup";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineCloudUpload } from "react-icons/ai";
import { HiXMark } from "react-icons/hi2";
import { AddUserForm } from "../../redux/features/form/formSlice";
import SpinnerLoader from "@/utils/SpinnerLoader";

const StyledModal = styled(MuiModal)`
  position: fixed;
  z-index: 1300;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

function FormModal({ open, onClose, data }) {
  const { loading } = useSelector((state) => state.form);
  const dispatch = useDispatch();

  return (
    <StyledModal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={open}
      onClose={() => onClose(false)}
      closeAfterTransition
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(5, 11, 31, 0.65)",
            backdropFilter: "blur(4px)",
          },
        },
      }}
    >
      <Fade in={open}>
        <div className="modal-content-slide-up relative w-full max-w-[540px] max-h-[90dvh] overflow-y-auto rounded-[20px] bg-white border border-ers-border shadow-[0_24px_60px_rgba(5,11,31,0.3)] p-6 sm:p-8 text-ers-ink outline-none">
          <button
            type="button"
            onClick={() => onClose(false)}
            aria-label="Close application modal"
            className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center text-ers-muted hover:text-ers-ink hover:bg-ers-soft transition-colors cursor-pointer"
          >
            <HiXMark size={22} />
          </button>

          <div className="text-center mb-6 pr-8 pl-8">
            <h2
              id="transition-modal-title"
              className="text-2xl font-bold text-ers-ink"
            >
              Job Application
            </h2>
            <p
              id="transition-modal-description"
              className="text-sm text-ers-muted mt-1"
            >
              {data && data !== "other" && data.title
                ? `Applying for ${data.title}`
                : "Please fill the form"}
            </p>
          </div>

          <Formik
            enableReinitialize
            initialValues={{
              email: "",
              Name: "",
              Contact: "",
              Message: "",
              Subject: data === "other" ? "" : data?.title || "",
              file: null,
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
              Message: Yup.string().required("Message is required"),
              Subject:
                data === "other"
                  ? Yup.string().required("Subject is required")
                  : Yup.string(),
              file: Yup.mixed()
                .nullable()
                .test("fileType", "Only PDF files are allowed", (value) => {
                  return (
                    value === null ||
                    (value && value.type === "application/pdf")
                  );
                })
                .required("Resume is required"),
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
                formData.append(
                  "subject",
                  data === "other"
                    ? values.Subject
                    : data?.title || values.Subject || "Job Application"
                );
                formData.append("message", values.Message);
                if (values.file) {
                  formData.append("resume", values.file);
                }
                const result = await dispatch(AddUserForm(formData));
                if (result.payload?.message === "success") {
                  setStatus({ success: true });
                  resetForm();
                  onClose(!open);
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
              <form
                autoComplete="off"
                noValidate
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[14px] font-medium text-ers-text mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="modal-name"
                    name="Name"
                    type="text"
                    placeholder="Your Name"
                    value={values.Name}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    className={`ers-input ${
                      touched.Name && errors.Name ? "ers-input--error" : ""
                    }`}
                  />
                  {touched.Name && errors.Name && (
                    <p className="text-[13px] text-rose-600 mt-1">{errors.Name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[14px] font-medium text-ers-text mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="modal-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    className={`ers-input ${
                      touched.email && errors.email ? "ers-input--error" : ""
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p className="text-[13px] text-rose-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    data === "other" ? "sm:grid-cols-2" : ""
                  } gap-4`}
                >
                  <div>
                    <label
                      htmlFor="modal-contact"
                      className="block text-[14px] font-medium text-ers-text mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="modal-contact"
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
                      <p className="text-[13px] text-rose-600 mt-1">
                        {errors.Contact}
                      </p>
                    )}
                  </div>

                  {data === "other" && (
                    <div>
                      <label
                        htmlFor="modal-subject"
                        className="block text-[14px] font-medium text-ers-text mb-1.5"
                      >
                        Subject
                      </label>
                      <input
                        id="modal-subject"
                        name="Subject"
                        type="text"
                        placeholder="Role or field"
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
                        <p className="text-[13px] text-rose-600 mt-1">
                          {errors.Subject}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-message"
                    className="block text-[14px] font-medium text-ers-text mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="modal-message"
                    name="Message"
                    rows={3}
                    placeholder="Tell us about your experience..."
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
                    <p className="text-[13px] text-rose-600 mt-1">
                      {errors.Message}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-[14px] font-medium text-ers-text mb-1.5">
                    Resume* <span className="text-xs text-ers-muted">(PDF Only)</span>
                  </span>
                  <div
                    className="border-2 border-dashed border-ers-border rounded-[14px] p-5 text-center cursor-pointer bg-ers-light hover:border-ers-blue/50 transition-colors"
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file && file.type === "application/pdf") {
                        setFieldValue("file", file);
                      }
                    }}
                    onDragOver={(e) => e.preventDefault()}
                  >
                    <input
                      type="file"
                      id="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file && file.type === "application/pdf") {
                          setFieldValue("file", file);
                        }
                      }}
                      accept="application/pdf"
                    />
                    <label htmlFor="file" className="cursor-pointer block">
                      <div className="ers-icon-tile mx-auto mb-2">
                        <AiOutlineCloudUpload size={24} />
                      </div>
                      <p className="text-sm text-ers-muted">
                        Drag &amp; Drop or{" "}
                        <span className="font-semibold text-ers-blue underline">
                          Upload file
                        </span>
                      </p>
                    </label>
                    {values.file && (
                      <p className="text-sm font-medium text-ers-ink mt-2">
                        {values.file.name}
                      </p>
                    )}
                  </div>
                  {touched.file && errors.file && (
                    <p className="text-[13px] text-rose-600 mt-1">
                      {errors.file}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    disabled={loading}
                    type="submit"
                    className="ers-btn w-full"
                  >
                    {loading ? <SpinnerLoader /> : "Submit"}
                  </button>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </Fade>
    </StyledModal>
  );
}

FormModal.displayName = "FormModal";
export default FormModal;
