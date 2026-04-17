export const contactContent = {
  title: "Contact Us",
  description:
    "Whether you are exploring Platter or need support, reach out and we will get back to you.",
  formEyebrow: "Send a message",
  formTitle: "Start the conversation",
  formDescription:
    "Fill in the form and we will get back to you as soon as possible.",
  info: {
    eyebrow: "Get in touch",
    heading: "We'd love to hear from you.",
    subtext:
      "Reach out for product questions, implementation help, or anything else. We are here to help.",
    details: [
      {
        label: "Email",
        value: "hello@platter.com",
        icon: "mail",
      },
      {
        label: "Phone",
        value: "+1 (555) 000-1234",
        icon: "phone",
      },
      {
        label: "Address",
        value: "123 Restaurant Row, San Francisco, CA 94103",
        icon: "mapPin",
      },
      {
        label: "Hours",
        value: "Mon – Fri, 9 AM – 6 PM PST",
        icon: "clock",
      },
    ],
  },
  fields: {
    name: {
      label: "Full Name",
      placeholder: "Your full name",
      emptyError: "Please enter your name.",
      shortError: "Name must be at least 2 characters.",
    },
    email: {
      label: "Email Address",
      placeholder: "you@example.com",
      emptyError: "Please enter your email address.",
      invalidError: "Please enter a valid email address.",
    },
    message: {
      label: "Message",
      placeholder: "Tell us what you need help with...",
      emptyError: "Please enter your message.",
      shortError: "Message must be at least 15 characters long.",
    },
  },
  status: {
    successTitle: "Message sent!",
    errorTitle: "Submission issue",
    invalidForm: "Please fix the highlighted fields before submitting.",
    successMessage: "Thanks for reaching out. We will get back to you shortly.",
    failureMessage: "Something went wrong. Please try again later.",
    submitting: "Sending...",
    submit: "Send Message",
  },
};
