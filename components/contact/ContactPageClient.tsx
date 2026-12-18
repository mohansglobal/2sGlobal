"use client";

import { useState } from "react";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactMapSection } from "@/components/contact/ContactMapSection";
import { GlobalOfficesSection } from "@/components/contact/GlobalOfficesSection";
import { CONTACT_HUBS, type ContactHubId } from "@/data/site-content";

export function ContactPageClient() {
  const [selectedHubId, setSelectedHubId] = useState<ContactHubId>("usa");
  const activeHub = CONTACT_HUBS.find((hub) => hub.id === selectedHubId) ?? CONTACT_HUBS[0];

  return (
    <>
      <ContactMapSection
        selectedHubId={selectedHubId}
        activeHub={activeHub}
        onSelectHub={setSelectedHubId}
      />
      <ContactFormSection selectedHubId={selectedHubId} onSelectHub={setSelectedHubId} />
      <GlobalOfficesSection />
    </>
  );
}
