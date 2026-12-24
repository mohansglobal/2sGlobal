"use client";

import { useState, type FormEvent } from "react";

const EMAIL_API_ENDPOINT = "/api/send-email";

export type FormSubmitStatus = "idle" | "submitting" | "success" | "error";

interface UseContactFormOptions {
  subject: string;
  successMessage: string;
}

function formatSubmissionText(fields: Record<string, string>): string {
  return Object.entries(fields)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

/**
 * Shared client hook for submitting inquiry forms to the Next.js Nodemailer API route
 * with unified loading, success, and error state management.
 */
export function useContactForm({ subject, successMessage }: UseContactFormOptions) {
  const [status, setStatus] = useState<FormSubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  function resetStatus() {
    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setFeedback("");

    const formData = new FormData(form);
    const fields: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        fields[key] = value;
      }
    });

    try {
      const response = await fetch(EMAIL_API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          replyTo: fields.email || undefined,
          message: formatSubmissionText(fields),
        }),
      });
      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setFeedback(successMessage);
        form.reset();
        return;
      }

      setStatus("error");
      setFeedback(
        data.message || "Unable to send your request right now. Please try again."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending. Please check your connection and try again."
      );
    }
  }

  return {
    status,
    feedback,
    isSubmitting: status === "submitting",
    handleSubmit,
    resetStatus,
  };
}
