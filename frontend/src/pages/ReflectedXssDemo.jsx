import React from "react";

function ReflectedXssDemo() {
  // read the search value from the current page URL
  const searchValue = new URLSearchParams(window.location.search).get("search") || "";

  return (
    <div className="container py-5">
      <h2>Reflected XSS Test Page</h2>
      <p>This page displays the search value supplied in the URL.</p>

      {/* INSECURE: URL input is reflected into HTML without safe text rendering. */}
      <div dangerouslySetInnerHTML={{ __html: `Search results for: ${searchValue}` }} />
    </div>
  );
}

export default ReflectedXssDemo;
