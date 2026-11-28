/**
 * Vercel Serverless Function: GET /api/status
 * Tự động được Vercel triển khai thành endpoint serverless khi deploy repo này.
 * Không cần cấu hình Express, Docker hay thuê server riêng!
 */
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const now = new Date();
  const vnTime = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(now);

  const regionMap = {
    sin1: "sin1 (Singapore — Đông Nam Á)",
    hkg1: "hkg1 (Hong Kong)",
    hnd1: "hnd1 (Tokyo, Nhật Bản)",
    iad1: "iad1 (Washington, D.C., Mỹ)",
    sfo1: "sfo1 (San Francisco, Mỹ)",
    fra1: "fra1 (Frankfurt, Đức)",
    syd1: "syd1 (Sydney, Úc)",
  };

  const rawRegion = process.env.VERCEL_REGION || "local";
  const cityHeader = req.headers["x-vercel-ip-city"];
  const decodedCity = cityHeader ? decodeURIComponent(cityHeader) : "Không xác định";

  const payload = {
    ok: true,
    runtime: "Vercel Serverless Function (Node.js)",
    nodeVersion: process.version,
    environment: process.env.VERCEL_ENV || "development",
    region: regionMap[rawRegion] || rawRegion,
    vercelId: req.headers["x-vercel-id"] || "local-dev-session",
    git: {
      branch: process.env.VERCEL_GIT_COMMIT_REF || "main",
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA
        ? process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
        : "local",
      commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || "Chạy thử nghiệm tại máy cục bộ",
    },
    visitor: {
      country: req.headers["x-vercel-ip-country"] || "VN (Local)",
      city: decodedCity,
    },
    serverTimeVN: vnTime,
    isoTimestamp: now.toISOString(),
    memoryMB: Math.round((process.memoryUsage().rss / 1024 / 1024) * 10) / 10,
  };

  res.status(200).json(payload);
};
