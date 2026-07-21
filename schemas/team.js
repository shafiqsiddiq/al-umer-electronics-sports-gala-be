export default {
  name: "team",
  title: "Team",
  type: "document",
  fields: [
    { name: "name", title: "Team Name", type: "string", validation: (Rule) => Rule.required() },
    {
      name: "section",
      title: "Section",
      type: "string",
      options: {
        list: [
          { title: "Section A", value: "A" },
          { title: "Section B", value: "B" },
          { title: "Section C", value: "C" },
          { title: "Unassigned", value: "unassigned" },
        ],
      },
      initialValue: "unassigned",
    },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Active", value: "active" },
          { title: "Eliminated", value: "eliminated" },
          { title: "Qualified Main", value: "qualified_main" },
          { title: "Qualified Loser", value: "qualified_loser" },
          { title: "Final Eight", value: "final_eight" },
        ],
      },
      initialValue: "pending",
    },
    {
      name: "captain",
      title: "Captain",
      type: "reference",
      to: [{ type: "captain" }],
    },
    {
      name: "players",
      title: "Players",
      type: "array",
      of: [{ type: "reference", to: [{ type: "player" }] }],
    },
    { name: "wins", title: "Wins", type: "number", initialValue: 0 },
    { name: "losses", title: "Losses", type: "number", initialValue: 0 },
    { name: "points", title: "Points", type: "number", initialValue: 0 },
    { name: "runsScored", title: "Runs Scored", type: "number", initialValue: 0 },
    { name: "runsConceded", title: "Runs Conceded", type: "number", initialValue: 0 },
    {
      name: "entryFeeImage",
      title: "Entry Fee Receipt",
      type: "image",
      description: "Payment proof uploaded by captain",
    },
    {
      name: "entryFeeVerified",
      title: "Entry Fee Verified",
      type: "boolean",
      description: "Admin confirms entry fee payment",
      initialValue: false,
    },
    {
      name: "entryFeeRejected",
      title: "Entry Fee Rejected",
      type: "boolean",
      description: "Admin rejected the uploaded receipt; captain must re-upload",
      initialValue: false,
    },
  ],
  preview: {
    select: { title: "name", subtitle: "section" },
  },
};
