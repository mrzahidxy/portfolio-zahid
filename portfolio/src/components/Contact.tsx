"use client";

import React, { useState } from "react";

import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import emailjs from "emailjs-com";
import FormInput from "./common/FormInput";
import type {
  ProfileContactContent,
  ProfileContactDetails,
  ProfileLinks,
} from "@/lib/profile-types";

interface FormValues {
  name: string;
  subject: string;
  email: string;
  message: string;
}

const formFields = [
  {
    label: "Name",
    type: "text",
    id: "name",
    name: "name",
    placeholder: "Your name",
  },
  {
    label: "Project / Role",
    type: "text",
    id: "subject",
    name: "subject",
    placeholder: "Project, role, or collaboration",
  },
  {
    label: "Email",
    type: "email",
    id: "email",
    name: "email",
    placeholder: "Your email",
  },
  {
    label: "Brief",
    type: "text",
    id: "message",
    name: "message",
    placeholder: "What are you building, and where do you need help?",
  },
];

interface ContactProps {
  contactDetails: ProfileContactDetails;
  links: ProfileLinks;
  content: ProfileContactContent;
}

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const getEmailErrorMessage = (error: unknown): string => {
  const errorText =
    typeof error === "object" && error !== null && "text" in error
      ? String((error as { text?: unknown }).text ?? "")
      : typeof error === "object" && error !== null && "message" in error
        ? String((error as { message?: unknown }).message ?? "")
        : "";

  const normalizedText = errorText.toLowerCase();

  if (normalizedText.includes("service id not found")) {
    return "Email service is misconfigured. Please update NEXT_PUBLIC_EMAILJS_SERVICE_ID with a valid EmailJS service ID.";
  }
  if (normalizedText.includes("template id not found")) {
    return "Email template is misconfigured. Please update NEXT_PUBLIC_EMAILJS_TEMPLATE_ID with a valid EmailJS template ID.";
  }
  if (
    normalizedText.includes("public key is invalid") ||
    normalizedText.includes("user id is invalid")
  ) {
    return "Email public key is invalid. Please update NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.";
  }

  return "Message could not be sent right now. Please try again in a moment.";
};

const Contact: React.FC<ContactProps> = ({
  contactDetails,
  links,
  content,
}) => {
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const quickActions = [
    {
      href: contactDetails.email ? `mailto:${contactDetails.email}` : "",
      label: content.email_action_label,
    },
    {
      href: links.linkedin,
      label: content.linkedin_action_label,
    },
    {
      href: links.github,
      label: content.github_action_label,
    },
  ];
  const initialValues: FormValues = {
    name: "",
    subject: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters"),
    subject: Yup.string().required("Subject is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    message: Yup.string()
      .required("Message is required")
      .min(20, "Message must be at least 20 characters"),
  });

  const handleSubmit = async (
    values: FormValues,
    { resetForm, setSubmitting }: FormikHelpers<FormValues>,
  ) => {
    try {
      setFormError(null);
      setIsFormSubmitted(false);

      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        setFormError(
          "Email service is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
        );
        return;
      }

      const templateParams: Record<string, unknown> = { ...values };
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY,
      );
      setIsFormSubmitted(true);
      resetForm();
    } catch (error) {
      setFormError(getEmailErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
      <div className="grid gap-6 border-b border-slate-300 py-7 sm:py-9 md:grid-cols-[.85fr_1.15fr] dark:border-slate-700">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{content.heading}</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{content.intro}</p>
          <ul className="mt-4 max-w-sm divide-y divide-slate-300 dark:divide-slate-700">
            {quickActions.filter(({ href, label }) => href && label).map(({ href, label }) => (
              <li key={href}>
                <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="flex min-h-11 items-center justify-between gap-4 font-semibold text-blue-700 hover:underline dark:text-cyan-300">
                  {label}<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:border-l md:border-slate-300 md:pl-6 dark:md:border-slate-700">
          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {({ isSubmitting }) => (
              <Form id="email-form" className="space-y-4">
                <div className="grid gap-3">
                  {formFields.map((data) => {
                    const isMessage = data.id === "message";
                    return (
                      <div key={data.id}>
                        <label
                          htmlFor={data.id}
                          className="mb-2 block text-[13px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {data.label}
                        </label>
                        <FormInput
                          type={data.type}
                          id={data.id}
                          name={data.name}
                          placeholder={data.placeholder}
                          as={isMessage ? "textarea" : "input"}
                          rows={isMessage ? 4 : undefined}
                          className={
                            isMessage ? "min-h-[112px] resize-none" : ""
                          }
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="w-full">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-[#1645df] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-70 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
                  >
                    {isSubmitting
                      ? "Sending..."
                      : content.submit_button_label}
                  </button>
                </div>

                {formError && (
                  <div className="rounded-[18px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                    {formError}
                  </div>
                )}

                {isFormSubmitted && !formError && (
                  <div className="rounded-[18px] border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-300">
                    {content.success_message}
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default Contact;
