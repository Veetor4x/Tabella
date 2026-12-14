import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Landing } from "./landing/Landing";
import { CardsPage } from "./me/CardsPage";
import { CardPage } from "./me/CardPage";
import { JoinPage } from "./join/JoinPage";
import { OpenPage } from "./open/OpenPage";
import { GuardianPage } from "./me/GuardianPage";
import { MePage } from "./me/MePage";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./styles.css";
import { initSiteMusic } from "./lib/siteMusic";
import { initTheme } from "./lib/theme";
import { inject } from "@vercel/analytics";

// Vercel Web Analytics: counts visits, visible only in the owner's Vercel dashboard.
// Query strings and hashes can carry letter ids or keys, so only the bare path is sent.
inject({
  beforeSend: (event) => {
    const url = new URL(event.url);
    return { ...event, url: url.origin + url.pathname };
  },
});

initTheme();
initSiteMusic();
const container = document.getElementById("root");
if (!container) throw new Error("Root element #root not found");
const root = createRoot(container);

// /#spike is the developer test page (QoreX registration and a seal-and-open check). Loaded only when asked for.
window.addEventListener("hashchange", () => window.location.reload());
if (window.location.hash === "#spike") {
  void import("./spike/KemSpike").then(({ KemSpike }) => root.render(<KemSpike />));
} else {
  // "/" is the front page; "/write" is the owner's flow
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = path === "/write" ? <App /> : path === "/test" ? <App test /> : path === "/me" || path.startsWith("/me/") ? <MePage /> : path === "/guardian" ? <GuardianPage /> : path === "/cards" ? <CardsPage /> : path === "/card" ? <CardPage /> : path === "/join" ? <JoinPage /> : path === "/open" ? <OpenPage /> : <Landing />;
  root.render(<React.StrictMode>{page}</React.StrictMode>);
}
