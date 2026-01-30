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
 <div className="min-h-screen bg-[#121418]">
  <div
    data-frame
    className="
      min-h-screen
      w-full
      px-4 sm:px-6 lg:px-8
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
