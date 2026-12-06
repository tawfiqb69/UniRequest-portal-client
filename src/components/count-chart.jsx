"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Shorten long names so they fit on the axis
const shorten = (text) => (text.length > 18 ? `${text.slice(0, 17)}…` : text);

// One simple bar chart for "name + number" data.
// data = [{ name, value }]. horizontal = bars go sideways (good for long names).
export default function CountChart({ title, description, data, horizontal = false }) {
  const hasData = data.some((item) => item.value > 0);

  const tick = { fill: "var(--muted-foreground)", fontSize: 12 };
  const tooltipStyle = {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    color: "var(--foreground)",
    fontSize: 12,
  };

  return (
    <section className="rounded-xl border bg-card p-5 shadow-card sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}

      {!hasData ? (
        <p className="mt-6 text-sm text-muted-foreground">No data yet.</p>
      ) : (
        <>
          <div className="mt-4" aria-hidden="true">
            <ResponsiveContainer width="100%" height={horizontal ? Math.max(220, data.length * 40) : 260}>
              <BarChart
                data={data}
                layout={horizontal ? "vertical" : "horizontal"}
                margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                {horizontal ? (
                  <>
                    <XAxis type="number" allowDecimals={false} tick={tick} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={130}
                      tick={tick}
                      tickFormatter={shorten}
                    />
                  </>
                ) : (
                  <>
                    <XAxis dataKey="name" tick={tick} />
                    <YAxis allowDecimals={false} tick={tick} />
                  </>
                )}
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
                <Bar dataKey="value" name="Requests" fill="var(--primary)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Screen readers get the same numbers as text (the SVG chart is hidden from them) */}
          <ul className="sr-only">
            {data.map((item) => (
              <li key={item.name}>
                {item.name}: {item.value}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}