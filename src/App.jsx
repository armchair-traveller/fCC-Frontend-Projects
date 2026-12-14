import { Routes, Route, Navigate } from "react-router";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import QuoteBox from "./components/QuoteBox";
import MdPreviewer from "./components/MdPreviewer";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <div
        className="center-contents"
        style={{ margin: "0 auto", textAlign: "center" }}
      >
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/quotes" replace />} />
            <Route path="/quotes" element={<QuoteBox />} />
            <Route path="/previewer" element={<MdPreviewer />} />
            <Route path="*" element={<Navigate to="/quotes" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
