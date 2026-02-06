import { useState } from "react";

export default function QrGenerator() {
  const [text, setText] = useState("");
  const [qr, setQr] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQR = () => {
    if (!text.trim()) return;

    setLoading(true);
    setQr(
      `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${text}`
    );
  };

  return (
    <div className="min-h-[50vh] pb-40 pt-10 flex items-center justify-center px-4">
      <div
        className={`bg-[#222] rounded-lg shadow-[0px_4px_14px_#227fcb] w-full max-w-md p-6 transition-all duration-300 ${
          qr ? "h-132.5" : "h-66.25"
        }`}
      >
        <div>
          <h1 className="text-xl text-white font-medium">QR Code Generator</h1>
          <p className="text-gray-600 mt-1">
            Paste a url or enter text to create QR code
          </p>
        </div>

        <div className="mt-5">
          <input
            type="text"
            placeholder="Enter text or url"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-14 px-4 text-lg text-white border border-[#227fcb] rounded-md outline-none focus:shadow"
          />

          <button
            onClick={generateQR}
            className="w-full h-14 mt-4 bg-cyan-400 cursor-pointer text-[#222] text-lg rounded-md"
          >
            {loading ? "Generating QR Code..." : "Generate QR Code"}
          </button>
        </div>

        {qr && (
          <div className="mt-6 border rounded-md flex bg-white opacity-65 justify-center items-center py-8 transition-opacity">
            <img
              src={qr}
              alt="qr"
              className="w-44 bg-none"
              onLoad={() => setLoading(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
