import { AiWorkerService } from "./aiWorker.service";
import { ChunkRepository } from "../repositories/chunk.repository";
import { SearchRepository } from "../repositories/search.repository";

export class SearchService {
  constructor(
    private readonly aiWorkerService = new AiWorkerService(),
    private readonly chunkRepository = new ChunkRepository(),
    private readonly searchRepository = new SearchRepository()
  ) {}

  async semanticSearch(input: {
    workspaceId: string;
    userId: string;
    query: string;
    topK: number;
    sourceTypes: Array<"document" | "note">;
  }) {
    const embedded = await this.aiWorkerService.embedQuery(input.query);

    const results = await this.chunkRepository.semanticSearch({
      workspaceId: input.workspaceId,
      embedding: embedded.embedding,
      topK: input.topK,
      sourceTypes: input.sourceTypes
    });

    await this.searchRepository.saveSearch({
      workspaceId: input.workspaceId,
      userId: input.userId,
      query: input.query,
      topK: input.topK,
      resultCount: results.length,
      filters: {
        sourceTypes: input.sourceTypes
      }
    });

    return {
      query: input.query,
      results
    };
  }

  async askWorkspace(input: {
    workspaceId: string;
    userId: string;
    question: string;
    topK: number;
  }) {
    const embedded = await this.aiWorkerService.embedQuery(input.question);

    const chunks = await this.chunkRepository.semanticSearch({
      workspaceId: input.workspaceId,
      embedding: embedded.embedding,
      topK: input.topK,
      sourceTypes: ["document", "note"]
    });

    const answer = await this.aiWorkerService.answerQuestion({
      question: input.question,
      chunks: chunks.map((chunk) => ({
        chunkId: chunk.chunk_id,
        sourceType: chunk.source_type,
        sourceId: chunk.source_id,
        title: chunk.title,
        content: chunk.content,
        score: Number(chunk.score)
      }))
    });

    const sources = chunks.map((chunk) => ({
      sourceType: chunk.source_type,
      sourceId: chunk.source_id,
      chunkId: chunk.chunk_id,
      title: chunk.title,
      score: Number(chunk.score)
    }));

    await this.searchRepository.saveAiQuery({
      workspaceId: input.workspaceId,
      userId: input.userId,
      question: input.question,
      answer: answer.answer,
      model: answer.model,
      retrievedChunks: chunks.length,
      confidenceScore: answer.confidenceScore,
      sourceRefs: sources
    });

    return {
      answer: answer.answer,
      sources,
      model: answer.model,
      retrievedChunks: chunks.length,
      confidenceScore: answer.confidenceScore
    };
  }
}