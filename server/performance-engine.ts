import { db } from "./db";
import { performancePosts, nichoWeights } from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";

let dbAvailable = true;

async function checkDb() {
  if (!dbAvailable) return false;
  try {
    await db.select().from(performancePosts).limit(1);
    return true;
  } catch {
    dbAvailable = false;
    console.warn("Database unavailable, using in-memory fallback");
    return false;
  }
}

const memoryPosts: Array<any> = [];
const memoryWeights: Map<string, any> = new Map();

export function calcularScore(post: {
  engajamento: number;
  salvamentos: number;
  comentarios: number;
  conversoes: number;
}): number {
  return (
    post.engajamento * 0.3 +
    post.salvamentos * 0.3 +
    post.comentarios * 0.1 +
    post.conversoes * 0.3
  );
}

export async function salvarPost(data: {
  nicho: string;
  tipo: string;
  gancho: string;
  emocao: string;
  estrutura: string[];
  conteudo: string;
  framework: string;
  objetivo: string;
  tomDeVoz: string;
}) {
  try {
    const [post] = await db
      .insert(performancePosts)
      .values({
        ...data,
        engajamento: 0,
        salvamentos: 0,
        comentarios: 0,
        conversoes: 0,
      })
      .returning();
    return post;
  } catch {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const memPost = { id, ...data, engajamento: 0, salvamentos: 0, comentarios: 0, conversoes: 0, score: 0, createdAt: new Date() };
    memoryPosts.push(memPost);
    return memPost;
  }
}

export async function atualizarFeedback(
  postId: string,
  feedback: {
    engajamento?: number;
    salvamentos?: number;
    comentarios?: number;
    conversoes?: number;
  }
) {
  try {
    const existing = await db
      .select()
      .from(performancePosts)
      .where(eq(performancePosts.id, postId))
      .limit(1);

    if (!existing.length) {
      const memPost = memoryPosts.find((p) => p.id === postId);
      if (!memPost) return null;
      Object.assign(memPost, {
        engajamento: feedback.engajamento ?? memPost.engajamento,
        salvamentos: feedback.salvamentos ?? memPost.salvamentos,
        comentarios: feedback.comentarios ?? memPost.comentarios,
        conversoes: feedback.conversoes ?? memPost.conversoes,
      });
      memPost.score = calcularScore(memPost);
      return memPost;
    }

    const updated = {
      engajamento: feedback.engajamento ?? existing[0].engajamento,
      salvamentos: feedback.salvamentos ?? existing[0].salvamentos,
      comentarios: feedback.comentarios ?? existing[0].comentarios,
      conversoes: feedback.conversoes ?? existing[0].conversoes,
    };

    const score = calcularScore(updated);

    const [post] = await db
      .update(performancePosts)
      .set({ ...updated, score })
      .where(eq(performancePosts.id, postId))
      .returning();

    await atualizarPesos(post.nicho);

    return post;
  } catch {
    const memPost = memoryPosts.find((p) => p.id === postId);
    if (!memPost) return null;
    Object.assign(memPost, {
      engajamento: feedback.engajamento ?? memPost.engajamento,
      salvamentos: feedback.salvamentos ?? memPost.salvamentos,
      comentarios: feedback.comentarios ?? memPost.comentarios,
      conversoes: feedback.conversoes ?? memPost.conversoes,
    });
    memPost.score = calcularScore(memPost);
    return memPost;
  }
}

export async function selecionarMelhoresPosts(nicho: string, limit = 10) {
  try {
    return await db
      .select()
      .from(performancePosts)
      .where(eq(performancePosts.nicho, nicho))
      .orderBy(desc(performancePosts.score))
      .limit(limit);
  } catch {
    return memoryPosts
      .filter((p) => p.nicho === nicho)
      .sort((a: any, b: any) => b.score - a.score)
      .slice(0, limit);
  }
}

export async function extrairPadroes(nicho: string) {
  const posts = await selecionarMelhoresPosts(nicho, 20);
  if (posts.length === 0) return null;

  const emocaoCount: Record<string, number> = {};
  const estruturaCount: Record<string, number> = {};
  const tipoCount: Record<string, number> = {};
  const frameworkCount: Record<string, number> = {};
  let totalScore = 0;

  posts.forEach((p) => {
    emocaoCount[p.emocao] = (emocaoCount[p.emocao] || 0) + 1;
    tipoCount[p.tipo] = (tipoCount[p.tipo] || 0) + 1;
    if (p.framework) frameworkCount[p.framework] = (frameworkCount[p.framework] || 0) + 1;
    if (Array.isArray(p.estrutura)) {
      const key = p.estrutura.join("-");
      estruturaCount[key] = (estruturaCount[key] || 0) + 1;
    }
    totalScore += p.score;
  });

  const topKey = (obj: Record<string, number>) =>
    Object.keys(obj).length > 0
      ? Object.keys(obj).reduce((a, b) => (obj[a] > obj[b] ? a : b))
      : null;

  return {
    totalPosts: posts.length,
    mediaScore: posts.length > 0 ? totalScore / posts.length : 0,
    emocaoDominante: topKey(emocaoCount) || "curiosidade",
    estruturaDominante: topKey(estruturaCount) || "gancho-dor-solucao-prova-cta",
    melhorTipo: topKey(tipoCount) || "Reel",
    melhorFramework: topKey(frameworkCount) || "PAS",
    emocaoDistribuicao: emocaoCount,
    tipoDistribuicao: tipoCount,
    topGanchos: posts.slice(0, 5).map((p) => ({
      gancho: p.gancho,
      score: p.score,
      emocao: p.emocao,
      tipo: p.tipo,
    })),
  };
}

export async function atualizarPesos(nicho: string) {
  const padroes = await extrairPadroes(nicho);
  if (!padroes || padroes.totalPosts < 3) return;

  const posts = await selecionarMelhoresPosts(nicho, 50);

  const pesos = {
    urgencia: 1,
    curiosidade: 1,
    prova: 1,
    autoridade: 1,
    empatia: 1,
    provocacao: 1,
  };

  posts.forEach((p) => {
    const scoreNorm = p.score > 0 ? Math.min(p.score / 100, 5) : 0;
    const emocao = (p.emocao || "").toLowerCase();

    if (emocao.includes("urgencia") || emocao.includes("urgência")) {
      pesos.urgencia += scoreNorm * 0.05;
    }
    if (emocao.includes("curiosidade") || emocao.includes("misterio")) {
      pesos.curiosidade += scoreNorm * 0.05;
    }
    if (emocao.includes("prova") || emocao.includes("social")) {
      pesos.prova += scoreNorm * 0.05;
    }
    if (emocao.includes("autoridade") || emocao.includes("educativo")) {
      pesos.autoridade += scoreNorm * 0.05;
    }
    if (emocao.includes("empatia") || emocao.includes("conexao")) {
      pesos.empatia += scoreNorm * 0.05;
    }
    if (emocao.includes("provocacao") || emocao.includes("provocador")) {
      pesos.provocacao += scoreNorm * 0.05;
    }
  });

  const data = {
    nicho,
    urgencia: Math.round(pesos.urgencia * 100) / 100,
    curiosidade: Math.round(pesos.curiosidade * 100) / 100,
    prova: Math.round(pesos.prova * 100) / 100,
    autoridade: Math.round(pesos.autoridade * 100) / 100,
    empatia: Math.round(pesos.empatia * 100) / 100,
    provocacao: Math.round(pesos.provocacao * 100) / 100,
    emocaoDominante: padroes.emocaoDominante,
    estruturaDominante: padroes.estruturaDominante,
    melhorTipo: padroes.melhorTipo,
    melhorFramework: padroes.melhorFramework,
    totalPosts: padroes.totalPosts,
    mediaScore: Math.round(padroes.mediaScore * 100) / 100,
    updatedAt: new Date(),
  };

  try {
    const existingWeights = await db
      .select()
      .from(nichoWeights)
      .where(eq(nichoWeights.nicho, nicho))
      .limit(1);

    if (existingWeights.length > 0) {
      await db
        .update(nichoWeights)
        .set(data)
        .where(eq(nichoWeights.nicho, nicho));
    } else {
      await db.insert(nichoWeights).values(data);
    }
  } catch {
    memoryWeights.set(nicho, data);
  }

  return data;
}

const DEFAULT_WEIGHTS = {
  urgencia: 1,
  curiosidade: 1,
  prova: 1,
  autoridade: 1,
  empatia: 1,
  provocacao: 1,
  emocaoDominante: "curiosidade",
  estruturaDominante: "gancho-dor-solucao-prova-cta",
  melhorTipo: "Reel",
  melhorFramework: "PAS",
  totalPosts: 0,
  mediaScore: 0,
};

export async function obterPesosDoNicho(nicho: string) {
  try {
    const weights = await db
      .select()
      .from(nichoWeights)
      .where(eq(nichoWeights.nicho, nicho))
      .limit(1);

    if (weights.length > 0) return weights[0];
  } catch {
    const memWeight = memoryWeights.get(nicho);
    if (memWeight) return memWeight;
  }

  return { nicho, ...DEFAULT_WEIGHTS };
}

export async function obterHistoricoPosts(nicho: string, limit = 20) {
  try {
    return await db
      .select()
      .from(performancePosts)
      .where(eq(performancePosts.nicho, nicho))
      .orderBy(desc(performancePosts.createdAt))
      .limit(limit);
  } catch {
    return memoryPosts
      .filter((p) => p.nicho === nicho)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }
}

export async function obterTodosPosts(limit = 50) {
  try {
    return await db
      .select()
      .from(performancePosts)
      .orderBy(desc(performancePosts.createdAt))
      .limit(limit);
  } catch {
    return memoryPosts
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }
}

export async function importarPosts(
  posts: Array<{
    nicho: string;
    tipo: string;
    gancho: string;
    emocao?: string;
    conteudo: string;
    engajamento?: number;
    salvamentos?: number;
    comentarios?: number;
    conversoes?: number;
  }>
) {
  const results = [];
  for (const p of posts) {
    const score = calcularScore({
      engajamento: p.engajamento || 0,
      salvamentos: p.salvamentos || 0,
      comentarios: p.comentarios || 0,
      conversoes: p.conversoes || 0,
    });

    try {
      const [post] = await db
        .insert(performancePosts)
        .values({
          nicho: p.nicho,
          tipo: p.tipo,
          gancho: p.gancho,
          emocao: p.emocao || "curiosidade",
          estrutura: ["gancho", "dor", "solucao", "prova", "cta"],
          conteudo: p.conteudo,
          framework: "",
          objetivo: "",
          tomDeVoz: "",
          engajamento: p.engajamento || 0,
          salvamentos: p.salvamentos || 0,
          comentarios: p.comentarios || 0,
          conversoes: p.conversoes || 0,
          score,
        })
        .returning();
      results.push(post);
    } catch {
      const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      const memPost = {
        id, nicho: p.nicho, tipo: p.tipo, gancho: p.gancho,
        emocao: p.emocao || "curiosidade", estrutura: ["gancho", "dor", "solucao", "prova", "cta"],
        conteudo: p.conteudo, framework: "", objetivo: "", tomDeVoz: "",
        engajamento: p.engajamento || 0, salvamentos: p.salvamentos || 0,
        comentarios: p.comentarios || 0, conversoes: p.conversoes || 0,
        score, createdAt: new Date(),
      };
      memoryPosts.push(memPost);
      results.push(memPost);
    }
  }

  if (posts.length > 0 && posts[0].nicho) {
    await atualizarPesos(posts[0].nicho);
  }

  return results;
}
