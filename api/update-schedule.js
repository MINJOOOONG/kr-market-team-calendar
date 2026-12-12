const crypto = require("crypto");

const REPOSITORY = "MINJOOOONG/kr-market-team-calendar";
const BRANCH = "main";
const TEAM = [
  { name: "Minjoo SUH", email: "minjoo.suh@aithoth.com" },
  { name: "Jisun YOO", email: "ji-seon.yoo@aithoth.com" },
  { name: "Yun-seon PAK", email: "yun-seon.pak@aithoth.com" },
  { name: "Min-jeong KIM", email: "min-jeong.kim@aithoth.com" },
  { name: "Yoon-joo KWAK", email: "yoon-joo.kwak@aithoth.com" }
];
const ALLOWED = new Set(["Work", "OFF", "Training", "Nesting", null]);

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.GITHUB_TOKEN;
  const expectedPassword = process.env.SCHEDULE_UPDATE_PASSWORD;
  if (!token || !expectedPassword) {
    return res.status(503).json({
      error: "일정 자동 반영 설정이 아직 완료되지 않았습니다. Vercel 환경변수 GITHUB_TOKEN과 SCHEDULE_UPDATE_PASSWORD를 먼저 등록해 주세요."
    });
  }

  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) {
        return res.status(403).json({ error: "허용되지 않은 요청입니다." });
      }
    } catch (_) {
      return res.status(403).json({ error: "허용되지 않은 요청입니다." });
    }
  }

  const body = typeof req.body === "string" ? (() => {
    try { return JSON.parse(req.body); } catch (_) { return {}; }
  })() : (req.body || {});
  if (Buffer.byteLength(JSON.stringify(body)) > 40000) {
    return res.status(413).json({ error: "붙여넣은 일정표가 너무 큽니다." });
  }

  const suppliedPassword = Buffer.from(String(body.password || ""));
  const passwordBuffer = Buffer.from(expectedPassword);
  if (suppliedPassword.length !== passwordBuffer.length ||
      !crypto.timingSafeEqual(suppliedPassword, passwordBuffer)) {
    return res.status(401).json({ error: "업데이트 비밀번호가 올바르지 않습니다." });
  }

  const year = Number(body.year);
  const month = Number(body.month);
  if (!Number.isInteger(year) || year < 2026 || year > 2100 ||
      !Number.isInteger(month) || month < 1 || month > 12) {
    return res.status(400).json({ error: "연도 또는 월 형식이 올바르지 않습니다." });
  }

  const dayCount = new Date(year, month, 0).getDate();
  if (!Array.isArray(body.members) || body.members.length !== TEAM.length) {
    return res.status(400).json({ error: "팀원 5명의 일정이 모두 필요합니다." });
  }

  const members = [];
  for (let index = 0; index < TEAM.length; index++) {
    const input = body.members[index] || {};
    const expected = TEAM[index];
    if (String(input.name || "").trim().toLowerCase() !== expected.name.toLowerCase() ||
        String(input.email || "").trim().toLowerCase() !== expected.email.toLowerCase()) {
      return res.status(400).json({ error: "팀원 이름 또는 이메일 순서가 기준 명단과 일치하지 않습니다." });
    }
    if (!Array.isArray(input.statuses) || input.statuses.length !== dayCount ||
        input.statuses.some(status => !ALLOWED.has(status))) {
      return res.status(400).json({ error: expected.name + "의 날짜별 일정이 " + dayCount + "일 기준으로 올바르지 않습니다." });
    }
    const workdays = input.statuses.filter(status => status !== null && status !== "OFF").length;
    if (input.workdays !== undefined && input.workdays !== null &&
        Number(input.workdays) !== workdays) {
      return res.status(400).json({
        error: expected.name + "의 근무일 합계가 날짜별 Work/Training/Nesting 수와 일치하지 않습니다."
      });
    }
    members.push({ name: expected.name, email: expected.email, statuses: input.statuses, workdays });
  }

  const apiBase = "https://api.github.com/repos/" + REPOSITORY + "/contents/schedule-data.json";
  const headers = {
    "Accept": "application/vnd.github+json",
    "Authorization": "Bearer " + token,
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json"
  };

  try {
    const currentResponse = await fetch(apiBase + "?ref=" + BRANCH, { headers });
    let data = {};
    let sha;
    if (currentResponse.status === 200) {
      const currentFile = await currentResponse.json();
      sha = currentFile.sha;
      const decoded = Buffer.from(String(currentFile.content || "").replace(/\s/g, ""), "base64").toString("utf8");
      data = decoded ? JSON.parse(decoded) : {};
    } else if (currentResponse.status !== 404) {
      const detail = await currentResponse.text();
      throw new Error("GitHub read failed: " + currentResponse.status + " " + detail.slice(0, 240));
    }

    const key = String(year) + "-" + String(month).padStart(2, "0");
    data[key] = {
      year,
      month,
      updatedAt: new Date().toISOString(),
      members
    };

    const payload = {
      message: "Update KR Market schedule " + key,
      content: Buffer.from(JSON.stringify(data, null, 2) + "\n", "utf8").toString("base64"),
      branch: BRANCH
    };
    if (sha) payload.sha = sha;

    const writeResponse = await fetch(apiBase, {
      method: "PUT",
      headers,
      body: JSON.stringify(payload)
    });
    const writeResult = await writeResponse.json();
    if (!writeResponse.ok) {
      throw new Error("GitHub write failed: " + writeResponse.status + " " + JSON.stringify(writeResult).slice(0, 300));
    }

    return res.status(200).json({
      success: true,
      key,
      updatedAt: data[key].updatedAt,
      commit: writeResult.commit && writeResult.commit.sha
    });
  } catch (error) {
    return res.status(502).json({
      error: "GitHub에 일정을 저장하지 못했습니다. 토큰 권한과 저장소 설정을 확인해 주세요.",
      detail: String(error.message || error).slice(0, 300)
    });
  }
};
