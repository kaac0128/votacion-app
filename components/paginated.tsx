"use client";

import { useState, Children, useEffect } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";

// Pagina los hijos que le pases (10 por página por defecto).
// La página vive en ?page=N para que volver desde una categoría la conserve.
export default function Paginated({
  perPage = 10,
  className,
  children,
}: {
  perPage?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [page, setPage] = useState(0);
  const [restored, setRestored] = useState(false);
  const items = Children.toArray(children);
  const pages = Math.ceil(items.length / perPage);

  // restaura la página desde la URL una sola vez al montar
  useEffect(() => {
    if (restored) return;
    const p = Number(new URLSearchParams(window.location.search).get("page"));
    if (Number.isFinite(p) && p > 1) setPage(Math.min(p - 1, Math.max(0, pages - 1)));
    setRestored(true);
  }, [restored, pages]);

  // refleja la página en la URL sin navegar (back la conserva)
  useEffect(() => {
    if (!restored || pages <= 1) return;
    const url = new URL(window.location.href);
    if (page === 0) url.searchParams.delete("page");
    else url.searchParams.set("page", String(page + 1));
    window.history.replaceState(null, "", url);
  }, [page, pages, restored]);

  // clampea si la lista se achica; no resetea en cada refresh del server
  useEffect(() => {
    setPage((p) => Math.min(p, Math.max(0, pages - 1)));
  }, [pages]);

  if (pages <= 1) return <div className={className}>{items}</div>;

  const visible = items.slice(page * perPage, (page + 1) * perPage);
  const btn =
    "flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 text-body transition-colors hover:bg-card-hover disabled:opacity-30";

  return (
    <div className="flex flex-col gap-4">
      <div className={className}>{visible}</div>
      <div className="flex items-center justify-center gap-3">
        <button type="button" onClick={() => setPage(page - 1)} disabled={page === 0} className={btn} aria-label="Página anterior">
          <CaretLeft weight="bold" className="h-4 w-4" />
        </button>
        <span className="text-sm text-subtle">
          {page + 1} / {pages}
        </span>
        <button type="button" onClick={() => setPage(page + 1)} disabled={page === pages - 1} className={btn} aria-label="Página siguiente">
          <CaretRight weight="bold" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
