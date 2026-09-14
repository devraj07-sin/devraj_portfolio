export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-transparent py-8 text-center text-[var(--muted)] transition-colors duration-300">
      <p>
        © {new Date().getFullYear()} Devraj Singh Chouhan. All Rights Reserved.
      </p>
    </footer>
  );
}