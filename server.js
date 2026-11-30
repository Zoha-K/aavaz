const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const schemes = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    category: "Farmers",
    description: "Eligible landholding farmer families can receive financial assistance of ₹6,000 per year in three instalments.",
    eligibility: "Generally intended for eligible landholding farmer families, subject to scheme exclusions and official verification.",
    keywords: ["farmer", "farmers", "agriculture", "kisan", "crop", "land", "రైతు", "వ్యవసాయం", "किसान", "खेती", "शेतकरी", "விவசாயி", "ರೈತ", "কৃষক", "ખેડૂત", "کسان"],
    url: "https://pmkisan.gov.in/"
  },
  {
    id: "ayushman-bharat",
    name: "Ayushman Bharat PM-JAY",
    category: "Healthcare",
    description: "Provides eligible families with health coverage for specified hospitalisation services, subject to scheme rules.",
    eligibility: "Eligibility is based on the applicable government beneficiary database and current scheme rules.",
    keywords: ["health", "hospital", "medical", "treatment", "healthcare", "ayushman", "ఆరోగ్యం", "వైద్యం", "स्वास्थ्य", "अस्पताल", "आरोग्य", "रुग्णालय", "மருத்துவம்", "ಆರೋಗ್ಯ", "স্বাস্থ্য", "આરોગ્ય"],
    url: "https://pmjay.gov.in/"
  },
  {
    id: "scholarships",
    name: "National Scholarship Portal",
    category: "Education",
    description: "A government portal for discovering and applying for scholarships offered through participating central and state schemes.",
    eligibility: "Eligibility, income limits, academic requirements and deadlines vary by scholarship.",
    keywords: ["student", "students", "school", "college", "education", "scholarship", "study", "fees", "విద్య", "విద్యార్థి", "చదువు", "छात्र", "शिक्षा", "छात्रवृत्ति", "शिक्षण", "विद्यार्थी", "மாணவர்", "கல்வி", "ವಿದ್ಯಾರ್ಥಿ", "শিক্ষা", "વિદ્યાર્થી"],
    url: "https://scholarships.gov.in/"
  },
  {
    id: "nsap",
    name: "National Social Assistance Programme",
    category: "Social support",
    description: "Social assistance programmes include support for eligible elderly people, widows and persons with disabilities.",
    eligibility: "Eligibility and benefit amounts depend on the specific programme and applicable central or state rules.",
    keywords: ["pension", "elderly", "old age", "widow", "disability", "senior", "పెన్షన్", "వృద్ధులు", "వితంతువు", "पेंशन", "वृद्ध", "विधवा", "निवृत्ती", "முதியோர்", "ஓய்வூதியம்", "ಪಿಂಚಣಿ", "বিধবা", "પેન્શન"],
    url: "https://nsap.nic.in/"
  },
  {
    id: "pmay",
    name: "Pradhan Mantri Awas Yojana",
    category: "Housing",
    description: "Government housing programmes support eligible households under applicable rural and urban guidelines.",
    eligibility: "Eligibility depends on the rural or urban programme, household circumstances and current government criteria.",
    keywords: ["house", "home", "housing", "shelter", "construction", "ఇల్లు", "గృహం", "ఇంటి", "घर", "आवास", "मकान", "घरकुल", "வீடு", "வீட்டுவசதி", "ಮನೆ", "বাড়ি", "મકાન"],
    url: "https://pmaymis.gov.in/"
  },
  {
    id: "ujjwala",
    name: "Pradhan Mantri Ujjwala Yojana",
    category: "Women and household support",
    description: "Supports eligible women from poor households in accessing LPG connections under scheme guidelines.",
    eligibility: "Eligibility is subject to the current scheme criteria and required documentation.",
    keywords: ["gas", "cooking", "cylinder", "lpg", "women", "महिला", "గ్యాస్", "మహిళ", "వంట", "சமையல்", "பெண்கள்", "ಅಡುಗೆ", "ಮಹಿಳೆ", "রান্না", "મહિલા"],
    url: "https://www.pmuy.gov.in/"
  },
  {
    id: "mudra",
    name: "Pradhan Mantri MUDRA Yojana",
    category: "Business and self-employment",
    description: "Provides institutional credit support for eligible micro and small business activities through participating lenders.",
    eligibility: "Loan approval and terms are decided by the participating lending institution.",
    keywords: ["business", "shop", "loan", "startup", "small business", "self employed", "వ్యాపారం", "రుణం", "దుకాణం", "व्यवसाय", "कर्ज", "उद्योग", "கடன்", "வணிகம்", "ವ್ಯಾಪಾರ", "ঋণ", "ધંધો"],
    url: "https://www.mudra.org.in/"
  },
  {
    id: "jan-dhan",
    name: "Pradhan Mantri Jan-Dhan Yojana",
    category: "Banking access",
    description: "Promotes access to basic banking services, including eligible basic savings bank accounts.",
    eligibility: "Account opening and associated benefits are subject to bank procedures and scheme rules.",
    keywords: ["bank", "account", "banking", "savings", "financial inclusion", "బ్యాంకు", "ఖాతా", "बैंक", "खाता", "வங்கி", "கணக்கு", "ಬ್ಯಾಂಕ್", "খাতা", "બેંક"],
    url: "https://pmjdy.gov.in/"
  }
];

const languages = [
  { name: "English", code: "en-IN", script: "Latin" },
  { name: "Hindi", code: "hi-IN", script: "Devanagari" },
  { name: "Telugu", code: "te-IN", script: "Telugu" },
  { name: "Tamil", code: "ta-IN", script: "Tamil" },
  { name: "Kannada", code: "kn-IN", script: "Kannada" },
  { name: "Malayalam", code: "ml-IN", script: "Malayalam" },
  { name: "Bengali", code: "bn-IN", script: "Bengali" },
  { name: "Marathi", code: "mr-IN", script: "Devanagari" },
  { name: "Gujarati", code: "gu-IN", script: "Gujarati" },
  { name: "Punjabi", code: "pa-IN", script: "Gurmukhi" },
  { name: "Odia", code: "or-IN", script: "Odia" },
  { name: "Urdu", code: "ur-IN", script: "Arabic" }
];

function detectLanguage(text) {
  const tests = [
    ["Telugu", /[\u0C00-\u0C7F]/],
    ["Tamil", /[\u0B80-\u0BFF]/],
    ["Kannada", /[\u0C80-\u0CFF]/],
    ["Malayalam", /[\u0D00-\u0D7F]/],
    ["Bengali", /[\u0980-\u09FF]/],
    ["Gujarati", /[\u0A80-\u0AFF]/],
    ["Punjabi", /[\u0A00-\u0A7F]/],
    ["Odia", /[\u0B00-\u0B7F]/],
    ["Devanagari", /[\u0900-\u097F]/],
    ["Urdu", /[\u0600-\u06FF]/]
  ];

  for (const [name, regex] of tests) {
    if (regex.test(text)) return name;
  }
  return "English or unsupported script";
}

function searchSchemes(question) {
  const q = question.toLowerCase().trim();
  if (!q) return [];

  const words = q.split(/[\s,?.!;:]+/).filter(w => w.length > 1);

  return schemes
    .map(scheme => {
      let score = 0;
      const searchable = [
        scheme.name,
        scheme.category,
        scheme.description,
        ...scheme.keywords
      ].join(" ").toLowerCase();

      for (const keyword of scheme.keywords) {
        if (q.includes(keyword.toLowerCase())) score += 4;
      }

      for (const word of words) {
        if (searchable.includes(word)) score += 1;
      }

      if (q.includes(scheme.id.replaceAll("-", " "))) score += 5;

      return { ...scheme, score };
    })
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ score, ...scheme }) => scheme);
}

function send(res, status, data, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(type.startsWith("application/json") ? JSON.stringify(data) : data);
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  if (req.method === "GET" && req.url === "/api/health") {
    return send(res, 200, { status: "ok", app: "Aavaz", version: "1.0.0" });
  }

  if (req.method === "GET" && req.url === "/api/languages") {
    return send(res, 200, { languages });
  }

  if (req.method === "GET" && req.url === "/api/schemes") {
    return send(res, 200, { schemes });
  }

  if (req.method === "POST" && req.url === "/api/ask") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
      if (body.length > 10000) req.destroy();
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const question = String(data.question || "").slice(0, 1000);
        const location = String(data.location || "").slice(0, 100);

        if (!question.trim()) {
          return send(res, 400, { error: "Please enter a question." });
        }

        const detectedScript = detectLanguage(question);
        const results = searchSchemes(question);

        return send(res, 200, {
          question,
          location,
          detectedScript,
          results,
          message: results.length
            ? "These schemes may be relevant. Please verify eligibility and current details on the official government website."
            : "I could not find a close match in this prototype's limited scheme catalogue. Try a different description or check the official government portals.",
          disclaimer: "Aavaz is a prototype, not a government service. Search results are suggestions, not confirmation of eligibility."
        });
      } catch (error) {
        return send(res, 400, { error: "Invalid request. Please try again." });
      }
    });
    return;
  }

  const requested = req.url === "/" ? "/public/index.html" : req.url;
  const filePath = path.join(ROOT, requested.replace(/^\/+/, ""));

  if (!filePath.startsWith(ROOT)) {
    return send(res, 403, { error: "Forbidden" });
  }

  fs.readFile(filePath, (err, content) => {
    if (err) return send(res, 404, "Not found", "text/plain; charset=utf-8");

    const ext = path.extname(filePath);
    const types = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8"
    };

    send(res, 200, content, types[ext] || "application/octet-stream");
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Aavaz running at http://localhost:${PORT}`);
});
