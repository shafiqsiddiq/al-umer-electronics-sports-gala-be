export default {
  name: "captain",
  title: "Captain",
  type: "document",
  fields: [
    { name: "name", title: "Full Name", type: "string", validation: (Rule) => Rule.required() },
    { name: "fatherName", title: "Father Name", type: "string", validation: (Rule) => Rule.required() },
    {
      name: "cnic",
      title: "CNIC",
      type: "string",
      description: "Format: 35201-8511102-5",
      validation: (Rule) =>
        Rule.required().regex(/^\d{5}-\d{7}-\d{1}$/, {
          name: "cnic",
          invert: false,
        }),
    },
    { name: "villageOrCity", title: "Village/City Name", type: "string", validation: (Rule) => Rule.required() },
    { name: "phone", title: "Phone", type: "string" },
    {
      name: "whatsapp",
      title: "WhatsApp Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "profilePicture",
      title: "Profile Picture",
      type: "image",
      options: { hotspot: true },
    },
    { name: "cnicImage", title: "CNIC Upload", type: "image" },
    { name: "passwordHash", title: "Password Hash", type: "string", readOnly: true },
    {
      name: "team",
      title: "Team",
      type: "reference",
      to: [{ type: "team" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "whatsapp", media: "profilePicture" },
  },
};
