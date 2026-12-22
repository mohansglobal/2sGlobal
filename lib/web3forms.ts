"use client";

import { useState, type FormEvent } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "3b38e427-4670-4f01-ade4-79fa2a5cf455";

export type FormSubmitStatus = "idle" | "submitting" | "success" | "error";

interface UseWeb3FormOptions {
  subject: string;
  successMessage: string;
}

/**
 * Shared client hook for submitting inquiry forms through Web3Forms
 * with unified loading, success, and error state management.
 */
export function useWeb3Form({ subject, successMessage }: UseWeb3FormOptions) {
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
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", subject);
    formData.append("from_name", "2S Global Website");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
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
