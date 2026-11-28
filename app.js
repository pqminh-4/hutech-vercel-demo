// ============================================================
// HUTECH Cloud Lab — Vercel Live Deployment Demo
// ============================================================

const els = {
  envBadge: document.getElementById("envBadge"),
  envBadgeText: document.getElementById("envBadgeText"),
  latencyBadge: document.getElementById("latencyBadge"),
  btnFetchApi: document.getElementById("btnFetchApi"),
  mRegion: document.getElementById("mRegion"),
  mEnv: document.getElementById("mEnv"),
  mNode: document.getElementById("mNode"),
  mTime: document.getElementById("mTime"),
  mGit: document.getElementById("mGit"),
  mVisitor: document.getElementById("mVisitor"),
  apiStatusNote: document.getElementById("apiStatusNote"),
  btnSimulateCicd: document.getElementById("btnSimulateCicd"),
  pipelineSteps: document.querySelectorAll("#pipelineSteps .step"),
  pipelineLog: document.getElementById("pipelineLog"),
  quizContainer: document.getElementById("quizContainer"),
  quizScore: document.getElementById("quizScore"),
};

async function fetchServerlessStatus() {
  els.btnFetchApi.disabled = true;
  els.btnFetchApi.textContent = "⏳ Đang gọi /api/status...";
  const start = performance.now();

  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    const latency = Math.round(performance.now() - start);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    els.latencyBadge.textContent = `Độ trễ: ${latency} ms`;
    els.mRegion.textContent = data.region;
    els.mEnv.textContent = `${data.environment.toUpperCase()} (${data.runtime})`;
    els.mNode.textContent = `${data.nodeVersion} · RAM ${data.memoryMB} MB`;
    els.mTime.textContent = data.serverTimeVN;
    els.mGit.textContent = `${data.git.branch} @ ${data.git.commitSha}`;
    els.mVisitor.textContent = `${data.visitor.city}, ${data.visitor.country}`;

    const isCloud = data.environment === "production" || data.environment === "preview";
    els.envBadge.classList.toggle("local", !isCloud);
    els.envBadgeText.textContent = isCloud
      ? `LIVE ON VERCEL · ${data.environment.toUpperCase()}`
      : "VERCEL DEV (LOCAL)";

    els.apiStatusNote.className = "status-note ok";
    els.apiStatusNote.textContent = `✓ Kết nối thành công tới Vercel Serverless Function! Request ID: ${data.vercelId}`;
  } catch (err) {
    const latency = Math.round(performance.now() - start);
    els.latencyBadge.textContent = `Local mode (${latency} ms)`;
    els.envBadge.classList.add("local");
    els.envBadgeText.textContent = "LOCAL STATIC PREVIEW";

    els.mRegion.textContent = "Localhost (chưa deploy lên Cloud)";
    els.mEnv.textContent = "Static File / Local Server";
    els.mNode.textContent = "Sẽ chạy Node.js khi deploy Vercel";
    els.mTime.textContent = new Date().toLocaleString("vi-VN");
    els.mGit.textContent = "Chưa gắn Git Webhook";
    els.mVisitor.textContent = "Máy cá nhân (127.0.0.1)";

    els.apiStatusNote.className = "status-note warn";
    els.apiStatusNote.textContent =
      "ℹ Bạn đang mở bản tĩnh trên máy cục bộ nên endpoint /api/status chưa chạy. Hãy chạy 'npx vercel dev' hoặc deploy lên Vercel để xem dữ liệu Serverless thực tế!";
  } finally {
    els.btnFetchApi.disabled = false;
    els.btnFetchApi.textContent = "⚡ Kiểm tra Serverless API (/api/status)";
  }
}

// CI/CD Pipeline Interactive Simulation
const cicdMessages = [
  "$ code index.html  # Sửa tiêu đề từ v1.0 -> v2.0 trên máy cá nhân",
  "$ git add . && git commit -m 'demo: update v2.0' && git push origin main",
  "[Vercel Webhook] Nhận commit mới từ GitHub → Tự động cài đặt & build dự án...",
  "[Vercel Edge] Phân phối static assets & Serverless API /api/status tới 100+ Edge PoPs...",
  "✓ Production Ready! HTTPS SSL tự động cấp — Link live đã cập nhật không downtime!",
];

let cicdTimer = null;
function simulateCicd() {
  if (cicdTimer) clearInterval(cicdTimer);
  let idx = 0;

  const update = () => {
    els.pipelineSteps.forEach((el, i) => {
      el.classList.remove("active", "done");
      if (i < idx) el.classList.add("done");
      if (i === idx) el.classList.add("active");
    });
    els.pipelineLog.textContent = cicdMessages[idx];
    idx++;
    if (idx >= cicdMessages.length) {
      clearInterval(cicdTimer);
      cicdTimer = null;
    }
  };

  update();
  cicdTimer = setInterval(update, 1100);
}

// Classroom Quick Quiz (aligned with Bài 8)
const quizData = [
  {
    q: "1. Vercel thuộc mô hình dịch vụ đám mây nào trong 3 mô hình IaaS – PaaS – SaaS?",
    options: ["IaaS", "PaaS", "SaaS"],
    answer: 1,
    explain: "Chính xác! Vercel là PaaS (Platform as a Service) — lập trình viên chỉ cần viết code, nền tảng tự động lo server và deploy.",
  },
  {
    q: "2. Trong mô hình PaaS (như Vercel, Render), quy trình Deploy ứng dụng hoạt động như thế nào?",
    options: [
      "Copy file thủ công qua FTP vào server vật lý",
      "Tự động (Auto Deploy) mỗi khi push code lên Git",
      "Không thể deploy code của riêng mình",
    ],
    answer: 1,
    explain: "Chính xác! Kết nối GitHub với Vercel giúp tự động hóa hoàn toàn CI/CD mỗi lần git push.",
  },
  {
    q: "3. Nền tảng nào sau đây KHÔNG phù hợp chạy trực tiếp 24/7 cho server WebSocket dài hạn trên Vercel?",
    options: [
      "Website React / Next.js & Landing Page",
      "Serverless API ngắn xử lý trong vài giây",
      "Game Server / Socket chạy ngầm liên tục không ngắt",
    ],
    answer: 2,
    explain: "Chính xác! Vercel dùng Serverless Functions có giới hạn thời gian chạy (timeout), nên dịch vụ chạy nền liên tục 24/7 phù hợp hơn với Render, Railway hoặc VPS (IaaS).",
  },
];

let score = 0;
const answered = new Set();

function renderQuiz() {
  els.quizContainer.innerHTML = "";
  quizData.forEach((item, qIdx) => {
    const card = document.createElement("div");
    card.className = "quiz-item";

    const title = document.createElement("div");
    title.className = "quiz-q";
    title.textContent = item.q;
    card.appendChild(title);

    const optWrap = document.createElement("div");
    optWrap.className = "quiz-options";

    const feedback = document.createElement("div");
    feedback.className = "quiz-feedback";

    item.options.forEach((optText, oIdx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        if (answered.has(qIdx)) return;
        answered.add(qIdx);

        const siblings = optWrap.querySelectorAll("button");
        siblings.forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add("correct");
        });

        if (oIdx === item.answer) {
          score++;
          els.quizScore.textContent = `Điểm: ${score} / ${quizData.length}`;
          feedback.textContent = `✓ ${item.explain}`;
          feedback.style.color = "#6ee7b7";
        } else {
          btn.classList.add("wrong");
          feedback.textContent = `✕ Chưa đúng. ${item.explain}`;
          feedback.style.color = "#fca5a5";
        }
      });
      optWrap.appendChild(btn);
    });

    card.appendChild(optWrap);
    card.appendChild(feedback);
    els.quizContainer.appendChild(card);
  });
}

// Init
els.btnFetchApi.addEventListener("click", fetchServerlessStatus);
els.btnSimulateCicd.addEventListener("click", simulateCicd);
renderQuiz();
fetchServerlessStatus();
