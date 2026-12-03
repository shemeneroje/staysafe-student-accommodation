import React, { useEffect, useState } from "react";

function DomXssDemo() {
  const [userInput, setUserInput] = useState("");

  // read the text from the browser url
  useEffect(() => {
    const urlInput = decodeURIComponent(window.location.hash.slice(1));

    // INSECURE: URL content is treated as HTML instead of plain text
    // this creates a DOM-based XSS vulnerability for the assignment demonstration
    setUserInput(urlInput);
  }, []);

  return (
    <div className="container py-5">
      <h2>DOM XSS Test Page</h2>
      <p>This page displays content taken from the browser URL.</p>

      {/* INSECURE: do not use dangerouslySetInnerHTML with untrusted URL content */}
      <div
        id="dom-xss-output"
        dangerouslySetInnerHTML={{ __html: userInput || "No URL content has been entered" }}
      />
    </div>
  );
}

export default DomXssDemo;
