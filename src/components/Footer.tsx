export function Footer() {
  return (
    <footer className="py-10 text-center border-t border-dark-border space-y-3">
      <p className="text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Medhanye Gebremedhin. All rights reserved.
      </p>
      <p className="text-xs text-gray-600">
        All trademarks, logos and brand names are the property of their respective owners. Used for identification purposes only.
      </p>
    </footer>
  );
}
