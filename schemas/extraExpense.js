export default {
  name: "extraExpense",
  title: "Extra Expense",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Expense Name",
      type: "string",
      validation: (Rule) => Rule.required().min(2),
    },
    {
      name: "amount",
      title: "Amount (PKR)",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
      initialValue: 0,
    },
    {
      name: "notes",
      title: "Note",
      type: "text",
      rows: 3,
    },
    {
      name: "date",
      title: "Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    },
  ],
  preview: {
    select: {
      title: "name",
      amount: "amount",
    },
    prepare({ title, amount }) {
      return {
        title: title || "Untitled",
        subtitle: `Rs. ${Number(amount || 0).toLocaleString()}`,
      };
    },
  },
};
