import { Link } from "react-router-dom";

export const NotFound = () => (
  <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center gap-4">
    <h1 className="text-6xl font-bold text-primary">404</h1>
    <p className="text-muted-foreground">This page doesn't exist.</p>
    <Link to="/" className="cosmic-button">
      Back to home
    </Link>
  </section>
);
