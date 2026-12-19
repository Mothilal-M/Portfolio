/**
 * IndexNow submission script.
 * Notifies Microsoft Bing, Yandex, and other search engines immediately
 * of new content / site updates.
 */

async function submitIndexNow() {
  const payload = {
    host: "mothilal.dev",
    key: "9F2259B03F5318EEEC2602EE64499BAF",
    keyLocation: "https://mothilal.dev/9F2259B03F5318EEEC2602EE64499BAF.txt",
    urlList: [
      "https://mothilal.dev/",
      "https://mothilal.dev/resume",
      "https://mothilal.dev/writing",
      "https://mothilal.dev/writing/architecting-scalable-fastapi-microservices-gcp",
      "https://mothilal.dev/writing/building-interactive-3d-portfolio-nextjs-r3f-gsap",
    ],
  };

  console.log("Submitting URLs to IndexNow...");
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    console.log(`IndexNow response status: ${res.status} ${res.statusText}`);
    // IndexNow answers 200 (OK) or 202 (accepted, key validation pending).
    // Anything else (400 bad request, 403 key invalid, 422 URLs not on host,
    // 429 too many requests) means search engines were NOT notified.
    if (res.status === 200 || res.status === 202) {
      console.log("✓ Successfully submitted mothilal.dev to IndexNow! Search engines notified.");
    } else {
      const text = await res.text();
      console.error("IndexNow response body:", text);
      process.exitCode = 1;
    }
  } catch (err) {
    console.error("IndexNow submission failed:", err);
    process.exitCode = 1;
  }
}

submitIndexNow();
