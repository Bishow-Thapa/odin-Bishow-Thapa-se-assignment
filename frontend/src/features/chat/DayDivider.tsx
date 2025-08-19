export default function DayDivider({ date }: { date: Date }) {
  return (
    <div
      className="day-divider"
      style={{ textAlign: "center", margin: "12px 0", fontWeight: "bold" }}
    >
      —{" "}
      {date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}{" "}
      —
    </div>
  );
}
