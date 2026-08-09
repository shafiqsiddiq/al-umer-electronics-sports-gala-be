export default {
  name: "match",
  title: "Match",
  type: "document",
  fields: [
    { name: "title", title: "Match Title", type: "string" },
    {
      name: "team1",
      title: "Team 1",
      type: "reference",
      to: [{ type: "team" }],
    },
    {
      name: "team2",
      title: "Team 2",
      type: "reference",
      to: [{ type: "team" }],
    },
    {
      name: "section",
      title: "Section",
      type: "string",
      options: {
        list: [
          "A",
          "B",
          "C",
          "loser",
          "loser_ab",
          "knockout",
          "final",
        ],
      },
    },
    {
      name: "bracketType",
      title: "Bracket Type",
      type: "string",
      options: {
        list: [
          { title: "Main Knockout", value: "main" },
          { title: "Loser Bracket", value: "loser" },
          { title: "Round of 16", value: "round16" },
          { title: "Quarter Final", value: "quarter" },
          { title: "Semi Final", value: "semi" },
          { title: "Final", value: "final" },
        ],
      },
    },
    { name: "round", title: "Round", type: "number" },
    { name: "matchNumber", title: "Match Number", type: "number" },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: ["scheduled", "live", "completed"],
      },
      initialValue: "scheduled",
    },
    { name: "team1Score", title: "Team 1 Score", type: "string" },
    { name: "team2Score", title: "Team 2 Score", type: "string" },
    { name: "team1Runs", title: "Team 1 Runs", type: "number" },
    { name: "team2Runs", title: "Team 2 Runs", type: "number" },
    {
      name: "liveScoreJson",
      title: "Live Score JSON",
      type: "text",
      description: "Ball-by-ball scoreboard state for OBS overlay (managed by scorer)",
      rows: 4,
    },
    {
      name: "winner",
      title: "Winner",
      type: "reference",
      to: [{ type: "team" }],
    },
    {
      name: "loser",
      title: "Loser",
      type: "reference",
      to: [{ type: "team" }],
    },
    { name: "venue", title: "Venue", type: "string" },
    { name: "scheduledAt", title: "Scheduled At", type: "datetime" },
    {
      name: "nextMatch",
      title: "Next Match (Winner)",
      type: "reference",
      to: [{ type: "match" }],
    },
    {
      name: "loserNextMatch",
      title: "Loser Bracket Next Match",
      type: "reference",
      to: [{ type: "match" }],
    },
  ],
  preview: {
    select: {
      team1Name: "team1.name",
      team2Name: "team2.name",
      status: "status",
    },
    prepare({ team1Name, team2Name, status }) {
      return {
        title: `${team1Name || "TBD"} vs ${team2Name || "TBD"}`,
        subtitle: status,
      };
    },
  },
};
