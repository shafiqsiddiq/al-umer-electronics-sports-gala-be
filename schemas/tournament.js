export default {
  name: "tournament",
  title: "Tournament",
  type: "document",
  fields: [
    { name: "name", title: "Tournament Name", type: "string", validation: (Rule) => Rule.required() },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: ["registration", "main_knockout", "loser_bracket", "final_eight", "completed"],
      },
      initialValue: "registration",
    },
    { name: "totalTeams", title: "Total Teams", type: "number", initialValue: 48 },
    { name: "teamsPerSection", title: "Teams Per Section", type: "number", initialValue: 16 },
    { name: "mainQualifiersPerSection", title: "Main Qualifiers Per Section", type: "number", initialValue: 4 },
    { name: "loserBracketQualifiers", title: "Loser / Knockout Qualifiers (total)", type: "number", initialValue: 4 },
    { name: "finalStageTeams", title: "Final Stage Teams (Top 16)", type: "number", initialValue: 16 },
    {
      name: "finalStageFormat",
      title: "Final Stage Format",
      type: "string",
      options: {
        list: [
          { title: "Quarter Finals", value: "quarter_finals" },
          { title: "Groups then Knockout", value: "groups" },
        ],
      },
      initialValue: "quarter_finals",
    },
  ],
};
