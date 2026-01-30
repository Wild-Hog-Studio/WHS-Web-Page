import React from "react"
import Header from "./components/Header"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./react-pages/Home"
import TCG from "./react-pages/TCG"
import Kodem from "./react-pages/Kodem"

// ⬇️ nuevo import
import { I18nLiteProvider } from "./i18n-lite"

export default function Main() {
  return (
    <I18nLiteProvider>
      <BrowserRouter>
        <Header /> {/* ⬅️ único */}
        <div className="bg-black">
          {/* negro en rieles */}
          <div
            data-frame
            className="
              mx-auto min-h-screen
              max-w-[1440px]
              bg-[#121418]
              px-4 sm:px-6 lg:px-8
              shadow-[0_0_0_1px_rgba(255,255,255,0.06)]
            "
          >
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tcg/league" element={<TCG />} />
  <Route path="/kodem" element={<Kodem />} />
</Routes>
          </div>
        </div>
      </BrowserRouter>
    </I18nLiteProvider>
  )
}
