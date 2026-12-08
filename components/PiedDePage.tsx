export default function PiedDePage() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex min-h-20 max-w-6xl flex-col items-center justify-center gap-1 px-4 py-4 text-sm text-slate-400">
        <p>
          © 2026 <span className="font-bold text-red-500">Didier Mathieu</span>.
          Tous droits réservés.
        </p>

        <p className="text-xs text-slate-500">
          Style de l'application entièrement généré avec l'aide de ChatGPT.
        </p>
      </div>
    </footer>
  );
}
