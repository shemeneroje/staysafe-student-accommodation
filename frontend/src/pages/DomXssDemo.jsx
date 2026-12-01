import React, { useEffect, useState } from "react";

function DomXssDemo() {
  const [userInput, setUserInput] = useState("");

  // read the text from the browser url
  useEffect(() => {
    const urlInput = decodeURIComponent(
      window.location.hash.slice(1)
    );

    // keep the url content as plain text
    setUserInput(urlInput);
  }, []);

  return (
    <div className="container py-5">
      <h2>DOM XSS Test Page</h2>

      <p>
        This page displays content taken from the browser URL.
      </p>

      <div id="dom-xss-output">
        {userInput || "No URL content has been entered"}
      </div>
    </div>
  );
}

export default DomXssDemo;
