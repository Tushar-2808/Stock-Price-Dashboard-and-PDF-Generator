// PDFEditor.jsx
import React, { useRef, useState } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import StockTable from "./StockTable"; // Import the StockTable component

function formatDate(d) {
  const dt = d ? new Date(d) : new Date();
  return dt.toLocaleDateString();
}

export default function PDFEditor() {
  const [title, setTitle] = useState("Monthly Report");
  const [author, setAuthor] = useState("Tushar");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [body, setBody] = useState(
    "This is a sample report created with jsPDF + html2canvas. Replace this text with your own content. Add multiple paragraphs to test multi-page PDF rendering."
  );
  const [loading, setLoading] = useState(false);
  const previewRef = useRef(null);

  const handleGenerate = async () => {
    // ... (rest of the handleGenerate function remains the same)
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
      {/* Left Panel: editor controls and StockTable */}
      <div className="col-span-4 flex flex-col gap-6">
        <div className="bg-slate-800 rounded-lg p-4 space-y-3 border border-slate-700">
          <h3 className="text-lg font-semibold">Document Settings</h3>
          <label className="text-sm text-slate-300">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded px-3 py-2 bg-slate-900 text-slate-100"
          />
          <label className="text-sm text-slate-300">Author</label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full rounded px-3 py-2 bg-slate-900 text-slate-100"
          />
          <label className="text-sm text-slate-300">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded px-3 py-2 bg-slate-900 text-slate-100"
          />
          <label className="text-sm text-slate-300">Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={10}
            className="w-full rounded px-3 py-2 bg-slate-900 text-slate-100 resize-y"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 rounded bg-emerald-500 px-3 py-2 font-medium hover:bg-emerald-600 disabled:opacity-60"
            >
              {loading ? "Generating..." : "Generate PDF"}
            </button>
            <button
              onClick={() => {
                // quick reset demo content
                setTitle("Monthly Report");
                setAuthor("Tushar");
                setDate(new Date().toISOString().slice(0, 10));
                setBody(
                  "This is a sample report created with jsPDF + html2canvas. Replace this text with your own content."
                );
              }}
              className="rounded bg-slate-700 px-3 py-2 font-medium hover:bg-slate-600"
            >
              Reset
            </button>
          </div>
        </div>
        {/* Stock Table is now part of the left panel */}
        <StockTable /> 
      </div>

      {/* Right Panel: PDF preview */}
      <div className="col-span-8">
        <div className="mb-3 text-sm text-slate-300">Preview (what will be printed)</div>
        <div
          id="pdf-preview"
          ref={previewRef}
          className="mx-auto w-[794px] bg-white text-slate-900 rounded shadow p-8"
        >
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-1">{title}</h1>
              <div className="text-sm text-slate-600">
                {author} • {formatDate(date)}
              </div>
            </div>
            <div className="text-right text-sm text-slate-500">
              <div>ValueGlance</div>
              <div className="text-xs mt-1">Confidential</div>
            </div>
          </div>
          <hr className="my-6" />
          <div className="prose max-w-none text-slate-800">
            {body.split("\n").map((para, idx) => (
              <p key={idx} className="mb-4">
                {para}
              </p>
            ))}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Summary</h3>
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="text-left pb-2">Metric</th>
                    <th className="text-right pb-2">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1">Revenue</td>
                    <td className="py-1 text-right">$12,345</td>
                  </tr>
                  <tr>
                    <td className="py-1">Expenses</td>
                    <td className="py-1 text-right">$4,321</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-8 text-xs text-slate-500">
            Generated by ValueGlance · {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </div>
  );
}