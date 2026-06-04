export default {
  name: "player",
  title: "Player",
  type: "document",
  fields: [
    { name: "name", title: "Player Name", type: "string", validation: (Rule) => Rule.required() },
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
    { name: "address", title: "Address", type: "text", validation: (Rule) => Rule.required() },
    {
      name: "profilePicture",
      title: "Profile Picture",
      type: "image",
      options: { hotspot: true },
    },
    { name: "cnicImage", title: "CNIC Upload", type: "image" },
    {
      name: "role",
      title: "Role",
      type: "string",
      options: {
        list: [
          { title: "Main Player", value: "main" },
          { title: "Reserved", value: "reserved" },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "team",
      title: "Team",
      type: "reference",
      to: [{ type: "team" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "cnic", media: "profilePicture" },
  },
};
