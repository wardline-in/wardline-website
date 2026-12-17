/**
 * Draft legal documents. Text in [[double brackets]] is a placeholder for business or legal
 * information that has not been supplied; it renders highlighted. Nothing here has been reviewed
 * by a lawyer. Do not fill a placeholder with a guess.
 */
export type LegalBlock = string | { list: string[] };
export type LegalSection = { title: string; blocks: LegalBlock[] };
export type LegalDocument = {
  /** Shown in the status panel. Update when the text changes. */
  lastEdited: string;
  verified: string[];
  pending: string[];
  sections: LegalSection[];
};

const contactLine =
  "Questions about this document can be sent to wardline.in@gmail.com or through the contact page.";

export const privacyPolicy: LegalDocument = {
  lastEdited: "16 December 2026",
  verified: [
    "The website address (wardline.in) and contact email (wardline.in@gmail.com).",
    "The fields the demo request form collects, and that submitted requests are stored and emailed to Wardline.",
    "That the website loads its fonts from Google Fonts.",
  ],
  pending: [
    "Legal entity name and registered address of the organization responsible for this website.",
    "Applicable law and the rights it gives you.",
    "How long demo requests are kept.",
    "The complete list of service providers that handle website data.",
    "Whether visitor analytics are in use.",
    "Review and approval by a qualified legal adviser.",
  ],
  sections: [
    {
      title: "1. Who this policy covers",
      blocks: [
        "This policy describes how information is handled when you visit the Wardline website or send a demo request through it. It does not cover the Wardline software platform itself, which would be governed by a separate agreement with each customer organization.",
        "The organization responsible for this website is [[legal entity name]], [[registered address]].",
      ],
    },
    {
      title: "2. Information collected",
      blocks: [
        "When you submit the demo request form, the website collects what you type into it:",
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
        "As with most websites, the services that deliver this site receive technical information needed to serve pages, such as your IP address and browser type. [[what the hosting provider logs and for how long]].",
      ],
    },
    {
      title: "3. Why the information is used",
      blocks: [
        "Demo request details are used to respond to your request and to arrange and prepare a demo for your organization.",
        "[[any other purposes, such as follow-up communication, and the legal basis for each]].",
      ],
    },
    {
      title: "4. How information is handled and stored",
      blocks: [
        "Each demo request is stored in the website's database, and a notification containing the request is emailed to Wardline. Website visitors cannot read stored requests.",
        "[[Country or region where the data is stored]].",
      ],
    },
    {
      title: "5. Service providers",
      blocks: [
        "The website relies on outside services to operate. Those known from how the site is currently built are:",
        {
          list: [
            "Cloudflare, which hosts the website and its database and sends the notification email.",
            "Google Fonts, which supplies the typefaces. Your browser contacts Google to download them.",
          ],
        },
        "[[complete list of service providers and their roles]].",
      ],
    },
    {
      title: "6. How long information is kept",
      blocks: ["[[Retention period for demo requests and the criteria used to decide it]]."],
    },
    {
      title: "7. Security",
      blocks: [
        "Demo requests are sent over an encrypted connection and stored where the public website cannot read them. No method of transmission or storage is completely secure, and this draft makes no guarantee of security.",
        "[[description of organizational security practices]].",
      ],
    },
    {
      title: "8. Your choices and how to contact Wardline",
      blocks: [
        "You can ask what information Wardline holds from your demo request, or ask for it to be corrected or deleted, by writing to wardline.in@gmail.com.",
        "[[Rights available under applicable law and how requests are handled, including response times]].",
      ],
    },
    {
      title: "9. Cookies and analytics",
      blocks: [
        "The website's own code does not set advertising cookies. [[whether visitor analytics are enabled and, if so, what they record]].",
      ],
    },
    {
      title: "10. Changes to this policy",
      blocks: [
        "This policy may be updated. The date of the latest edit is shown at the top of this page.",
        contactLine,
      ],
    },
  ],
};

export const termsOfService: LegalDocument = {
  lastEdited: "16 December 2026",
  verified: [
    "The website address (wardline.in) and contact email (wardline.in@gmail.com).",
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
