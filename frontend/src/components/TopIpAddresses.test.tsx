import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import TopIpAddresses from "./TopIpAddresses";

describe("top IP address presentation", () => {
  it("distinguishes an unconnected field from an empty filtered result", () => {
    const unavailable = renderToStaticMarkup(<TopIpAddresses />);
    expect(unavailable).toContain("IP ranking is not available yet");
    expect(unavailable).not.toContain("192.0.2.");
    expect(renderToStaticMarkup(<TopIpAddresses rows={[]} />)).toContain(
      "No addresses match the selected traffic filters.",
    );
  });
  it("ranks existing counts without mutating input and shows only five addresses", () => {
    // Synthetic reserved documentation addresses used only in this test.
    const rows = [2, 6, 1, 5, 3, 4].map((n) => ({
      ip: `192.0.2.${n}`,
      count: n * 10,
    }));
    const before = JSON.stringify(rows);
    const html = renderToStaticMarkup(<TopIpAddresses rows={rows} />);
    expect(html.indexOf("192.0.2.6")).toBeLessThan(html.indexOf("192.0.2.5"));
    expect(html.indexOf("192.0.2.5")).toBeLessThan(html.indexOf("192.0.2.4"));
    expect(html).not.toContain("192.0.2.1");
    expect(html.match(/<li>/g)).toHaveLength(5);
    expect(JSON.stringify(rows)).toBe(before);
  });
  it("handles IPv6, tied counts and zero counts without unsafe HTML", () => {
    const html = renderToStaticMarkup(
      <TopIpAddresses
        rows={[
          { ip: "2001:db8::2", count: 0 },
          { ip: "2001:db8::1", count: 0 },
          { ip: "<script>bad</script>", count: 0 },
        ]}
      />,
    );
    expect(html.indexOf("2001:db8::1")).toBeLessThan(
      html.indexOf("2001:db8::2"),
    );
    expect(html).toContain("width:0%");
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("<script>");
  });
});
