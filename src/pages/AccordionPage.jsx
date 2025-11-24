import Accordion from "../components/Accordion";

const App = () => {
  const accordionItems = [
    {
      id: "fdsaghj",
      label: "What is your return policy?",
      content:
        "You can return any unopened item within 30 days for a full refund. Opened items may be eligible for partial refunds depending on their condition.",
    },
    {
      id: "wqueokj",
      label: "Do you offer international shipping?",
      content:
        "Yes, we ship to most countries worldwide. Shipping fees and delivery times vary depending on your region.",
    },
    {
      id: "qweipo",
      label: "How can I track my order?",
      content:
        "After your order ships, you’ll receive an email with a tracking link. You can also view tracking information in your account dashboard.",
    },
    {
      id: "opyuip",
      label: "Can I change or cancel my order?",
      content:
        "Orders can be modified or canceled within the first 2 hours after placing them. Contact support immediately for assistance.",
    },
  ];

  return (
    <div>
      <Accordion items={accordionItems} />
    </div>
  );
};
export default App;
