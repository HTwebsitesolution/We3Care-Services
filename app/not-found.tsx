import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="shell w3-missing">
      <h1>That page is not here</h1>
      <p>The address may have changed, or the page was never published.</p>
      <p>
        <Link className="w3-button" href="/">
          Back to the home page
        </Link>
      </p>
    </main>
  );
}
