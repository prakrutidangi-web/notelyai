import axios from "axios";
import { env } from "../config/env";

export type ChunkWithEmbedding = {
  content: string;
  tokenCount: number;
  embedding: number[];
  embeddingModel: string;
  metadata: Record<string, unknown>;
};

export class AiWorkerService {
  private readonly client = axios.create({
    baseURL: env.AI_WORKER_URL,
    timeout: 60_000
  });

  async ingestText(input: {
    text: string;
    sourceType: "document" | "note";
    sourceId: string;
  }): Promise<{ chunks: ChunkWithEmbedding[] }> {
    const response = await this.client.post("/ingest/text", input);
    return response.data;
  }

  async embedQuery(query: string): Promise<{
    embedding: number[];
    embeddingModel: string;
  }> {
    const response = await this.client.post("/embeddings/query", { query });
    return response.data;
  }

  async generateSummary(input: {
    title: string;
    chunks: Array<{ id: string; content: string }>;
  }): Promise<{
    summary: string;
    model: string;
  }> {
    const response = await this.client.post("/generation/summary", input);
    return response.data;
  }

  async answerQuestion(input: {
    question: string;
    chunks: Array<{
      chunkId: string;
      title: string;
      content: string;
      score: number;
      sourceType: string;
      sourceId: string;
    }>;
  }): Promise<{
    answer: string;
    model: string;
    confidenceScore: number;
  }> {
    const response = await this.client.post("/generation/answer", input);
    return response.data;
  }
}