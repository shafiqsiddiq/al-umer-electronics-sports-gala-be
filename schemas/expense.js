export default {
  name: "expense",
  title: "Expense",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Expense Name",
      type: "string",
      validation: (Rule) => Rule.required().min(2),
    },
    {
      name: "totalCost",
      title: "Total Cost (PKR)",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
      initialValue: 0,
    },
    {
      name: "advance",
      title: "Advance Paid (PKR)",
      type: "number",
      validation: (Rule) => Rule.min(0),
      initialValue: 0,
    },
    {
      name: "pendingAmount",
      title: "Pending Amount (PKR)",
      type: "number",
      description: "Auto-calculated as Total Cost − Advance",
      initialValue: 0,
      readOnly: true,
    },
    {
      name: "notes",
      title: "Notes",
      type: "text",
      rows: 3,
    },
    {
      name: "date",
      title: "Expense Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    },
  ],
  orderings: [
    {
      title: "Newest first",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      totalCost: "totalCost",
      pendingAmount: "pendingAmount",
    },
    prepare({ title, totalCost, pendingAmount }) {
      return {
        title: title || "Untitled expense",
        subtitle: `Total: Rs. ${Number(totalCost || 0).toLocaleString()} · Pending: Rs. ${Number(pendingAmount || 0).toLocaleString()}`,
      };
    },
  },
};
