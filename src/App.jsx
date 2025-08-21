// App.jsx
import React from "react";
import PDFEditor from "./components/ui/PDFEditor";

export default function App() {
  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-slate-900 text-slate-100">
      {/* The PDFEditor component will now handle the entire layout */}
      <div className="w-full max-w-6xl">
        <PDFEditor />
      </div>
    </div>
  );
}