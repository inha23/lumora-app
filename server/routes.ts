import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "node:http";
import {
  aiGenerateStrategy,
  aiGenerateContent,
  aiGenerateSales,
  aiGenerateCalendar,
  aiGenerateFunnel,
  aiGenerateTrafficCampaign,
  UserProfile,
} from "./ai-engine";
import {
  generateStrategy as localGenerateStrategy,
  generateContent as localGenerateContent,
  generateSalesContent as localGenerateSales,
  generateCalendar as localGenerateCalendar,
  generateFunnel as localGenerateFunnel,
  generateTrafficCampaign as localGenerateTraffic,
} from "../lib/content-engine";
import {
  atualizarFeedback,
  extrairPadroes,
  obterPesosDoNicho,
  obterHistoricoPosts,
  obterTodosPosts,
} from "./performance-engine";

function validateProfile(body: any): UserProfile | null {
  if (
    !body ||
    !body.nicho ||
    !body.publico ||
    !body.produto ||
    !body.ticketMedio ||
    !body.tomDeVoz ||
    !body.objetivo
  ) {
    return null;
  }
  return {
    nicho: String(body.nicho),
    publico: String(body.publico),
    produto: String(body.produto),
    ticketMedio: String(body.ticketMedio),
    tomDeVoz: String(body.tomDeVoz),
    objetivo: String(body.objetivo),
  };
}

const AI_RATE_LIMIT_WINDOW_MS = 60 * 1000;
const AI_RATE_LIMIT_MAX = 10;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function aiRateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + AI_RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (entry.count >= AI_RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: "Limite de requisições excedido. Aguarde 1 minuto.",
    });
  }

  entry.count++;
  return next();
}

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (now > entry.resetAt) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/ai/strategy", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateStrategy(profile);
      if (Array.isArray(result.linhaEditorial)) {
        result.linhaEditorial = result.linhaEditorial.map((item: any) =>
          typeof item === "string" ? item : `${item.pilar || item.nome || item.titulo || ""} (${item.percentual || item.porcentagem || ""}): ${item.descricao || item.description || ""}`
        );
      }
      if (result.identidadeVerbal) {
        if (!Array.isArray(result.identidadeVerbal.frasesExemplo)) result.identidadeVerbal.frasesExemplo = [];
        if (!Array.isArray(result.identidadeVerbal.palavrasChave)) result.identidadeVerbal.palavrasChave = [];
        if (!Array.isArray(result.identidadeVerbal.evitar)) result.identidadeVerbal.evitar = [];
        result.identidadeVerbal.frasesExemplo = result.identidadeVerbal.frasesExemplo.map((f: any) => typeof f === "string" ? f : String(f));
        result.identidadeVerbal.palavrasChave = result.identidadeVerbal.palavrasChave.map((p: any) => typeof p === "string" ? p : String(p));
        result.identidadeVerbal.evitar = result.identidadeVerbal.evitar.map((e: any) => typeof e === "string" ? e : String(e));
      }
      if (result.analiseNicho) {
        const an = result.analiseNicho;
        if (!Array.isArray(an.doresPrincipais)) an.doresPrincipais = [];
        if (!Array.isArray(an.desejosPrincipais)) an.desejosPrincipais = [];
        if (!Array.isArray(an.objecoesPrincipais)) an.objecoesPrincipais = [];
        if (!Array.isArray(an.subnichosSugeridos)) an.subnichosSugeridos = [];
        if (!Array.isArray(an.tiposConteudoTop)) an.tiposConteudoTop = [];
        an.doresPrincipais = an.doresPrincipais.map((d: any) => typeof d === "string" ? d : String(d));
        an.desejosPrincipais = an.desejosPrincipais.map((d: any) => typeof d === "string" ? d : String(d));
        an.objecoesPrincipais = an.objecoesPrincipais.map((o: any) => typeof o === "string" ? o : String(o));
        an.subnichosSugeridos = an.subnichosSugeridos.map((s: any) => typeof s === "string" ? s : String(s));
        an.tiposConteudoTop = an.tiposConteudoTop.map((t: any) => typeof t === "string" ? t : String(t));
      }
      if (!Array.isArray(result.planoAcao)) result.planoAcao = [];
      result.planoAcao = result.planoAcao.map((a: any) => typeof a === "string" ? a : String(a));
      if (result.frameworkRecomendado?.etapas) {
        result.frameworkRecomendado.etapas = result.frameworkRecomendado.etapas.map((e: any) => typeof e === "string" ? e : String(e));
      }
      res.json(result);
    } catch (err: any) {
      console.error("AI Strategy error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateStrategy(profile);
        res.json({ ...localResult, _source: "local" });
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar estrategia", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/content", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body?.profile || req.body);
    const tipo = req.body?.tipo || "Reel";
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateContent(profile, tipo);
      res.json(result);
    } catch (err: any) {
      console.error("AI Content error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateContent(profile, tipo);
        res.json({ ...localResult, _source: "local" });
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar conteudo", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/sales", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateSales(profile);
      res.json(result);
    } catch (err: any) {
      console.error("AI Sales error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateSales(profile);
        res.json(localResult.map((item: any) => ({ ...item, _source: "local" })));
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar material de vendas", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/calendar", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateCalendar(profile);
      res.json(result);
    } catch (err: any) {
      console.error("AI Calendar error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateCalendar(profile);
        res.json(localResult.map((day: any) => ({ ...day, _source: "local" })));
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar calendario", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/funnel", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateFunnel(profile);
      res.json(result);
    } catch (err: any) {
      console.error("AI Funnel error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateFunnel(profile);
        res.json(localResult);
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar funil de vendas", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/traffic", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body?.profile || req.body);
    const plataforma = req.body?.plataforma || "Meta Ads";
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });

    try {
      const result = await aiGenerateTrafficCampaign(profile, plataforma);
      res.json(result);
    } catch (err: any) {
      console.error("AI Traffic error, falling back to local engine:", err.message);
      try {
        const localResult = localGenerateTraffic(profile, plataforma);
        res.json(localResult);
      } catch (localErr: any) {
        res.status(500).json({ error: "Erro ao gerar campanha de trafego", detail: localErr.message });
      }
    }
  });

  app.post("/api/ai/viral-score", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body?.profile || req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });
    const conteudo = req.body?.conteudo || "";
    const tipo = req.body?.tipo || "Reel";
    if (!conteudo) return res.status(400).json({ error: "Conteudo obrigatorio" });

    try {
      const { aiViralScore } = await import("./ai-engine");
      const result = await aiViralScore(profile, conteudo, tipo);
      res.json(result);
    } catch (err: any) {
      console.error("Viral score error:", err);
      res.status(500).json({ error: "Erro ao calcular score viral", detail: err.message });
    }
  });

  app.post("/api/ai/compliance-check", aiRateLimit, async (req: Request, res: Response) => {
    const conteudo = req.body?.conteudo || "";
    if (!conteudo) return res.status(400).json({ error: "Conteudo obrigatorio" });

    try {
      const { aiComplianceCheck } = await import("./ai-engine");
      const result = await aiComplianceCheck(conteudo);
      res.json(result);
    } catch (err: any) {
      console.error("Compliance check error:", err);
      res.status(500).json({ error: "Erro ao verificar compliance", detail: err.message });
    }
  });

  app.post("/api/ai/competitor-analysis", aiRateLimit, async (req: Request, res: Response) => {
    const profile = validateProfile(req.body?.profile || req.body);
    if (!profile) return res.status(400).json({ error: "Perfil incompleto" });
    const concorrente = req.body?.concorrente || "";

    try {
      const { aiCompetitorAnalysis } = await import("./ai-engine");
      const result = await aiCompetitorAnalysis(profile, concorrente);
      res.json(result);
    } catch (err: any) {
      console.error("Competitor analysis error:", err);
      res.status(500).json({ error: "Erro na analise de concorrente", detail: err.message });
    }
  });

  app.post("/api/performance/feedback", async (req: Request, res: Response) => {
    const { postId, engajamento, salvamentos, comentarios, conversoes } = req.body;
    if (!postId) return res.status(400).json({ error: "postId obrigatorio" });

    try {
      const post = await atualizarFeedback(postId, {
        engajamento,
        salvamentos,
        comentarios,
        conversoes,
      });

      if (!post) return res.status(404).json({ error: "Post nao encontrado" });
      res.json(post);
    } catch (err: any) {
      console.error("Feedback error:", err);
      res.status(500).json({ error: "Erro ao salvar feedback", detail: err.message });
    }
  });

  app.post("/api/performance/patterns", async (req: Request, res: Response) => {
    const nicho = req.body?.nicho || "";
    if (!nicho) return res.status(400).json({ error: "nicho is required" });

    try {
      const padroes = await extrairPadroes(nicho);
      const pesos = await obterPesosDoNicho(nicho);
      res.json({ padroes, pesos });
    } catch (err: any) {
      console.error("Patterns error:", err);
      res.status(500).json({ error: "Erro ao extrair padroes", detail: err.message });
    }
  });

  app.post("/api/performance/history", async (req: Request, res: Response) => {
    const nicho = req.body?.nicho;

    try {
      if (nicho) {
        const posts = await obterHistoricoPosts(nicho);
        res.json(posts);
      } else {
        const posts = await obterTodosPosts();
        res.json(posts);
      }
    } catch (err: any) {
      console.error("History error:", err);
      res.status(500).json({ error: "Erro ao buscar historico", detail: err.message });
    }
  });

  app.post("/api/performance/import-posts", async (req: Request, res: Response) => {
    const { posts } = req.body;
    if (!posts || !Array.isArray(posts) || posts.length === 0) {
      return res.status(400).json({ error: "posts array is required" });
    }

    try {
      const { importarPosts } = await import("./performance-engine");
      const results = await importarPosts(posts);
      res.json({ imported: results.length, posts: results });
    } catch (err: any) {
      console.error("Import error:", err);
      res.status(500).json({ error: "Erro ao importar posts", detail: err.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
