/**
 * Legal documents. In a draft, text in [[double brackets]] is a placeholder for business or legal
 * information that has not been supplied; it renders highlighted. Do not fill a placeholder with a
 * guess. The privacy policy was approved for publication by the owner on 17 December 2026; it has
 * not been reviewed by a lawyer.
 */
export type LegalBlock = string | { list: string[] };
export type LegalSection = { title: string; blocks: LegalBlock[] };
export type LegalDocument = {
  /** A draft shows the review status panel and stays out of search; a final document does not. */
  status: "draft" | "final";
  /** YYYY-MM-DD, shown at the top of the page. Update when the text changes. */
  lastEdited: string;
  verified: string[];
  pending: string[];
  sections: LegalSection[];
};

const contactLine = "Questions about this document can be sent through the contact page.";

export const privacyPolicy: LegalDocument = {
  status: "final",
  lastEdited: "2026-12-17",
  verified: [],
  pending: [],
  sections: [
    {
      title: "1. Who we are and what this policy covers",
      blocks: [
        "This website, wardline.in, is operated by Wardline Pvt. Ltd. (“Wardline”, “we”, “us”). For the personal data described here, Wardline is the Data Fiduciary under India's Digital Personal Data Protection Act, 2023.",
        "This policy explains what we collect when you visit the website or send a demo request through it, why we collect it, and the choices you have. It does not cover the Wardline software platform, which is governed by a separate agreement with each customer organization.",
      ],
    },
    {
      title: "2. Information we collect",
      blocks: [
        "When you submit the demo request form, we collect what you type into it:",
        {
          list: [
            "Full name",
            "Work email address",
            "Organization name and organization type",
            "Phone number",
            "Your message, if you write one",
          ],
        },
        "The website does not ask for patient information or health records. Please do not include any in your message.",
        "When you visit any page, the services that deliver the website receive the technical information needed to serve it, such as your IP address, browser type and the pages you request.",
      ],
    },
    {
      title: "3. Why we use it",
      blocks: [
        "We use demo request details only to respond to your request, to arrange and prepare a demo for your organization, and to follow up with you about that request. We process them on the basis of the consent you give by submitting the form.",
        "We use technical information only to deliver the website, keep it secure and prevent abuse, such as limiting repeated form submissions.",
        "We do not sell your personal data, and we do not use it for advertising.",
      ],
    },
    {
      title: "4. How we store and protect it",
      blocks: [
        "Each demo request is sent to us over an encrypted connection, stored in the website's database, and sent to Wardline's inbox as an email notification. Website visitors cannot read stored requests, and access is limited to the people at Wardline who handle demo requests.",
        "Our service providers may store or process data in data centres outside India. Where they do, we rely on their contractual and security commitments to protect it.",
        "No method of transmission or storage is completely secure, but we take reasonable security safeguards to prevent personal data breaches. If a breach affects your data, we will inform you and the Data Protection Board of India as the law requires.",
      ],
    },
    {
      title: "5. Service providers",
      blocks: [
        "We use outside services to run the website. They handle data only to provide their service to us:",
        {
          list: [
            "Cloudflare, which hosts the website and its database, records technical request logs, and sends the notification email.",
            "Google Fonts, which supplies the website's typefaces. Your browser contacts Google to download them, which shares your IP address with Google.",
            "The email provider Wardline uses to receive demo request notifications.",
          ],
        },
      ],
    },
    {
      title: "6. How long we keep it",
      blocks: [
        "We keep demo request details for 12 months after our last contact with you about the request, then delete them from the database and our inbox. If you ask us to delete them sooner, we will, unless the law requires us to keep them.",
        "Technical request logs are kept by Cloudflare for a short period under its own retention settings.",
      ],
    },
    {
      title: "7. Your rights",
      blocks: [
        "Under the Digital Personal Data Protection Act, 2023, you can:",
        {
          list: [
            "Ask for a summary of the personal data we hold about you and how we use it.",
            "Ask us to correct, complete or update it.",
            "Withdraw your consent and ask us to erase it.",
            "Nominate another person to exercise these rights on your behalf if you die or become unable to do so.",
            "Raise a grievance with us, and, if you are not satisfied with our response, complain to the Data Protection Board of India.",
          ],
        },
        "Withdrawing consent does not affect anything we did with your data before you withdrew it. To use any of these rights, contact us as described below. We may ask you to confirm your identity first.",
      ],
    },
    {
      title: "8. Cookies and analytics",
      blocks: [
        "The website's own code does not set cookies and does not use analytics, advertising or tracking tools.",
      ],
    },
    {
      title: "9. Children",
      blocks: [
        "The website is meant for healthcare organizations and their staff. It is not directed at children, and we do not knowingly collect personal data from anyone under 18.",
      ],
    },
    {
      title: "10. Contact and grievances",
      blocks: [
        "For questions about this policy, to use your rights, or to raise a grievance, contact Suresh Kumar, Chief Executive Officer, through the contact page or the email link at the bottom of this page. We will respond within the time required by applicable law.",
      ],
    },
    {
      title: "11. Changes to this policy",
      blocks: [
        "We may update this policy. The date of the latest change is shown at the top of this page.",
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  status: "draft",
  lastEdited: "2026-12-16",
  verified: [
    "The website address (wardline.in) and contact email.",
    "That product screens shown on this website use illustrative sample data.",
  ],
  pending: [
    "Legal entity name and registered address.",
    "Governing law and jurisdiction.",
    "Wording of the disclaimers and limitation of liability.",
    "Review and approval by a qualified legal adviser.",
  ],
  sections: [
    {
      title: "1. About these terms",
      blocks: [
        "These terms apply to your use of the Wardline website. They do not govern use of the Wardline software platform, which would be covered by a separate agreement with each customer organization.",
        "The website is operated by [[legal entity name]], [[registered address]].",
      ],
    },
    {
      title: "2. Using this website",
      blocks: [
        "You may browse this website and use its demo request form to enquire about Wardline for your organization.",
        "You agree not to:",
        {
          list: [
            "Submit false information or send requests on behalf of someone without their permission.",
            "Submit patient information or health records through the form.",
            "Attempt to disrupt the website, gain unauthorized access to it, or submit automated or bulk requests.",
            "Use the website in a way that breaks the law.",
          ],
        },
      ],
    },
    {
      title: "3. Product and service descriptions",
      blocks: [
        "This website describes the Wardline platform in general terms. Product screens shown here are previews with illustrative sample data, and the interactive ward demo is a simulation. They are not a commitment that any particular feature will be available.",
        "Nothing on this website is medical advice.",
      ],
    },
    {
      title: "4. Intellectual property",
      blocks: [
        "The Wardline name, logo, text, designs and interface previews on this website belong to Wardline or are used with permission. You may not copy or reuse them without permission, except as the law allows.",
        "[[ownership and any trademark status]].",
      ],
    },
    {
      title: "5. Third-party services and links",
      blocks: [
        "This website links to Wardline's profiles on other platforms. Those platforms have their own terms and privacy policies, which Wardline does not control.",
      ],
    },
    {
      title: "6. Disclaimers",
      blocks: [
        "[[Disclaimer wording to be provided by a legal adviser. Until then, the website is offered for general information only]].",
      ],
    },
    {
      title: "7. Limitation of liability",
      blocks: ["[[Limitation of liability wording to be provided by a legal adviser]]."],
    },
    {
      title: "8. Governing law",
      blocks: ["[[Governing law and jurisdiction]]."],
    },
    {
      title: "9. Changes to these terms",
      blocks: [
        "These terms may be updated. The date of the latest edit is shown at the top of this page.",
      ],
    },
    {
      title: "10. Contact",
      blocks: [contactLine],
    },
  ],
};
