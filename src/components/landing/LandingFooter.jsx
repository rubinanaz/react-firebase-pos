export default function LandingFooter() {
  return (
    <footer className="border-t border-gray-100 py-10 text-center">
      <p className="text-sm text-body mb-4">© 2026 POS System. All rights reserved.</p>
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm px-4">
        <a href="#privacy" className="text-body hover:text-accent transition-colors">
          Privacy Policy
        </a>
        <a href="#terms" className="text-body hover:text-accent transition-colors">
          Terms of Service
        </a>
      </div>
    </footer>
  );
}
