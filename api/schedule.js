module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const url = "https://raw.githubusercontent.com/MINJOOOONG/kr-market-team-calendar/main/schedule-data.json?v=" + Date.now();
    const response = await fetch(url, { cache: "no-store" });
    if (response.status === 404) return res.status(200).json({});
    if (!response.ok) throw new Error("Could not read the shared schedule.");
    const data = await response.json();
    return res.status(200).json(data && typeof data === "object" ? data : {});
  } catch (error) {
    return res.status(502).json({ error: "공유 일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요." });
  }
};
