import { useState, useEffect, useRef } from "react";
import { DAY_COLORS } from "../App";
import { toHebrewDaf, toSeferiaRef } from "../data/mesechtos";
import "./DafTab.css";
import { haptic } from "../utils/haptics";

// shas.org masechta name map
const SHAS_NAMES = {
  "Berachos":"berachos","Shabbos":"shabbos","Eruvin":"eruvin",
  "Pesachim":"pesachim","Shekalim":"shekalim","Yoma":"yoma",
  "Sukkah":"sukkah","Beitzah":"beitzah","Rosh Hashanah":"rosh-hashanah",
  "Taanis":"taanis","Megillah":"megillah","Moed Katan":"moed-katan",
  "Chagigah":"chagigah","Yevamos":"yevamos","Kesubos":"kesubos",
  "Nedarim":"nedarim","Nazir":"nazir","Sotah":"sotah",
  "Gittin":"gittin","Kiddushin":"kiddushin","Bava Kamma":"bava-kamma",
  "Bava Metzia":"bava-metzia","Bava Basra":"bava-basra",
  "Sanhedrin":"sanhedrin","Makkos":"makkos","Shevuos":"shevuos",
  "Avoda Zarah":"avodah-zarah","Horayos":"horayos","Zevachim":"zevachim",
  "Menachos":"menachos","Chullin":"chullin","Bechoros":"bechoros",
  "Erchin":"arachin","Temurah":"temurah","Kereisos":"kereisos",
  "Meilah":"meilah","Niddah":"niddah",
};

function getShasName(mesechta) {
  return SHAS_NAMES[mesechta] || mesechta.toLowerCase().replace(/ /g,"-");
}

// Proxy — server-side fetch avoids CORS
function getProxyUrl(mesechta, daf, amud) {
  const name = getShasName(mesechta);
  return `/api/daf-pdf?masechta=${name}&daf=${daf}&amud=${amud}`;
}

// Direct browser link — always works as fallback
function getShasDirectUrl(mesechta, daf, amud) {
  const name = getShasName(mesechta);
  return `https://www.shas.org/daf-pdf/api/?masechta=${name}&daf=${daf}&amud=${amud}`;
}

async function fetchSeferiaText(sefaria, daf, amud) {
  const ref = toSeferiaRef(sefaria, daf, amud);
  const url = `https://www.sefaria.org/api/texts/${encodeURIComponent(ref)}?lang=both&commentary=1&context=0`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Sefaria fetch failed");
  return res.json();
}

function stripHtml(str) {
  if (!str) return "";
  return str.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").trim();
}

export default function DafTab({ amudim, displayIndex, setDisplayIndex, completed, toggleComplete, getDateForIndex }) {
  const [view, setView] = useState("tzura");
  const [seferiaData, setSeferiaData] = useState(null);
  const [textLoading, setTextLoading] = useState(false);
  const [textError, setTextError] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState(false);
  const prevBlobUrl = useRef(null);

  const amud = amudim[displayIndex];
  const date = getDateForIndex(displayIndex);
  const dow = date.getDay();
  const colors = DAY_COLORS[dow];
  const isDone = !!completed[displayIndex];

  // Reset on amud change
  useEffect(() => {
    setSeferiaData(null);
    setTextError(null);
    setPdfError(false);
    if (prevBlobUrl.current) {
      URL.revokeObjectURL(prevBlobUrl.current);
      prevBlobUrl.current = null;
    }
    setPdfBlobUrl(null);
    setPdfLoading(false);
  }, [displayIndex]);

  // Fetch PDF as blob when on tzura view
  useEffect(() => {
    if (view !== "tzura" || pdfBlobUrl || pdfLoading || pdfError) return;
    setPdfLoading(true);
    fetch(getProxyUrl(amud.mesechta, amud.daf, amud.amud))
      .then(res => {
        if (!res.ok) throw new Error("failed");
        return res.blob();
      })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        prevBlobUrl.current = url;
        setPdfBlobUrl(url);
        setPdfLoading(false);
      })
      .catch(() => {
        setPdfError(true);
        setPdfLoading(false);
      });
  }, [view, amud, pdfBlobUrl, pdfLoading, pdfError]);

  // Fetch Sefaria text
  useEffect(() => {
    if (view !== "text" || seferiaData || textLoading) return;
    setTextLoading(true);
    setTextError(null);
    fetchSeferiaText(amud.sefaria, amud.daf, amud.amud)
      .then(d => { setSeferiaData(d); setTextLoading(false); })
      .catch(e => { setTextError(e.message); setTextLoading(false); });
  }, [view, amud, seferiaData, textLoading]);

  const navigate = dir => {
    haptic("light");
    const next = displayIndex + dir;
    if (next >= 0 && next < amudim.length) setDisplayIndex(next);
  };

  function buildParagraphs(data) {
    const heArr = Array.isArray(data.he) ? data.he : [];
    const enArr = Array.isArray(data.text) ? data.text : [];
    let rashiArr = [];
    if (data.commentary) {
      const rashi = data.commentary.find(c =>
        c.collective_title === "Rashi" || c.collectiveTitle === "Rashi"
      );
      if (rashi && Array.isArray(rashi.he)) rashiArr = rashi.he;
    }
    const maxLen = Math.max(heArr.length, enArr.length);
    const out = [];
    for (let i = 0; i < maxLen; i++) {
      const he = stripHtml(heArr[i] || "");
      const en = stripHtml(enArr[i] || "");
      const rashi = stripHtml(rashiArr[i] || "");
      if (he || en) out.push({ he, en, rashi });
    }
    return out;
  }

  return (
    <div className="daf-tab">
      {/* Top bar */}
      <div className="daf-topbar" style={{ background: colors.light, borderBottomColor: colors.dark }}>
        <div className="daf-nav-row">
          <button className="daf-nav-btn" onClick={() => navigate(-1)} disabled={displayIndex === 0}>‹</button>
          <div className="daf-title">
            <span className="daf-mesechta">{amud.mesechta}</span>
            <span className="daf-mesechta-he hebrew">{amud.hebrew}</span>
            <div className="daf-num-row">
              <span className="daf-num-en">{amud.daf}{amud.amud}</span>
              <span className="daf-num-he hebrew">{toHebrewDaf(amud.daf, amud.amud)}</span>
            </div>
          </div>
          <button className="daf-nav-btn" onClick={() => navigate(1)} disabled={displayIndex === amudim.length - 1}>›</button>
        </div>

        <div className="view-toggle">
          <button
            className={`toggle-btn ${view === "tzura" ? "active" : ""}`}
            style={view === "tzura" ? { background: colors.dark, color: "white" } : {}}
            onClick={() => { haptic("select"); setView("tzura"); }}
          >צורת הדף</button>
          <button
            className={`toggle-btn ${view === "text" ? "active" : ""}`}
            style={view === "text" ? { background: colors.dark, color: "white" } : {}}
            onClick={() => { haptic("select"); setView("text"); }}
          >Text & Translation</button>
        </div>

        <button
          className={`daf-done-btn ${isDone ? "checked" : ""}`}
          style={isDone ? {} : { borderColor: colors.dark, color: colors.dark }}
          onClick={() => { haptic("medium"); toggleComplete(displayIndex); }}
        >
          {isDone ? "✓ Completed" : "Mark Complete"}
        </button>
      </div>

      {/* Content */}
      <div className="daf-content">
        {view === "tzura" ? (
          <div className="tzura-container">
            <div className="tzura-info">
              <span>Daf {amud.daf} · Amud {amud.amud === "a" ? "Aleph (א)" : "Beis (ב)"}</span>
              <a
                href={getShasDirectUrl(amud.mesechta, amud.daf, amud.amud)}
                target="_blank" rel="noreferrer"
                className="tzura-source-link"
                style={{ color: colors.dark }}
              >shas.org ↗</a>
            </div>

            {pdfLoading && (
              <div className="tzura-loading">
                <div className="spinner" style={{ borderTopColor: colors.dark }} />
                <div>Loading tzuras hadaf…</div>
              </div>
            )}

            {pdfError && (
              <div className="tzura-error">
                <div style={{ fontSize: 32 }}>📄</div>
                <div>Tzuras hadaf unavailable in-app.</div>
                <div className="tzura-error-sub">Tap below to open the daf on shas.org.</div>
                <a
                  href={getShasDirectUrl(amud.mesechta, amud.daf, amud.amud)}
                  target="_blank" rel="noreferrer"
                  className="tzura-open-btn"
                  style={{ background: colors.dark }}
                >Open Tzuras HaDaf →</a>
              </div>
            )}

            {pdfBlobUrl && (
              <>
                <iframe
                  src={`${pdfBlobUrl}#page=1`}
                  className="tzura-iframe"
                  title={`${amud.mesechta} ${amud.daf}${amud.amud}`}
                />
                <div className="tzura-fallback-row">
                  <a
                    href={getShasDirectUrl(amud.mesechta, amud.daf, amud.amud)}
                    target="_blank" rel="noreferrer"
                    className="tzura-link"
                    style={{ color: colors.dark }}
                  >Open full PDF on shas.org →</a>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="text-container">
            {textLoading && (
              <div className="text-loading">
                <div className="spinner" style={{ borderTopColor: colors.dark }} />
                <div>Loading from Sefaria…</div>
              </div>
            )}
            {textError && (
              <div className="text-error">
                <div>Could not load text.</div>
                <a
                  href={`https://www.sefaria.org/${toSeferiaRef(amud.sefaria, amud.daf, amud.amud)}`}
                  target="_blank" rel="noreferrer"
                  style={{ color: colors.dark }}
                >Open on Sefaria →</a>
              </div>
            )}
            {seferiaData && buildParagraphs(seferiaData).map((p, i) => (
              <div key={i} className="mesivta-block">
                {p.he && <div className="gemara-he hebrew">{p.he}</div>}
                {p.rashi && (
                  <div className="rashi-block">
                    <div className="rashi-label">רש״י</div>
                    <div className="rashi-he hebrew">{p.rashi}</div>
                  </div>
                )}
                {p.en && <div className="gemara-en">{p.en}</div>}
                <div className="block-divider" />
              </div>
            ))}
            {seferiaData && (
              <div className="sefaria-credit">
                Text from{" "}
                <a href={`https://www.sefaria.org/${toSeferiaRef(amud.sefaria, amud.daf, amud.amud)}`}
                  target="_blank" rel="noreferrer" style={{ color: colors.dark }}>
                  Sefaria.org
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
