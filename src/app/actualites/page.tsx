import React from "react";
import { Calendar, Newspaper } from "lucide-react";
import { getDb } from "@/lib/db/store";
import { formatDateFR } from "@/lib/utils/format";

export default function ActualitesPage() {
  const db = getDb();
  const posts = db.news_posts.filter((p) => p.is_published);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#1e3a8a] rounded-3xl p-8 sm:p-10 text-white space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold">
          <Newspaper className="w-4 h-4" />
          Veille &amp; Informations EHS LYNX AFRIK
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Actualités et Annonces Professionnelles
        </h1>
        <p className="text-violet-100 max-w-2xl text-sm sm:text-base">
          Suivez les annonces de sessions, publications techniques et
          événements de prévention des risques professionnels.
        </p>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-bold bg-violet-50 text-[#5b21b6]">
                {post.category}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-600" />
                {formatDateFR(post.published_at)}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {post.title}
            </h2>
            <p className="text-sm font-medium text-slate-700">{post.excerpt}</p>
            <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              {post.content}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
