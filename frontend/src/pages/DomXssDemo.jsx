import React, { useEffect } from "react";

function DomXssDemo() {
  // read the text from the browser url
  useEffect(() => {
    const userInput = decodeURIComponent(
      window.location.hash.slice(1)
    );

    const output = document.getElementById("dom-xss-output");

    // display the url text as html
    if (output && userInput) {
      output.innerHTML = userInput;
    }
  }, []);

  return (
    <div className="container py-5">
      <h2>DOM XSS Test Page</h2>

      <p>
        This page displays content taken from the browser URL.
      </p>

      <div id="dom-xss-output">
        No URL content has been entered
      </div>
    </div>
  );
}

export default DomXssDemo;
