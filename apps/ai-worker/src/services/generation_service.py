from openai import OpenAI
from src.config import get_settings


class GenerationService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.client = (
            OpenAI(api_key=self.settings.openai_api_key)
            if self._has_valid_openai_key()
            else None
        )

    def _has_valid_openai_key(self) -> bool:
        key = self.settings.openai_api_key
        return bool(key and key.strip() and not key.startswith("replace_with"))

    def generate_summary(self, title: str, chunks: list[dict]) -> dict:
        context = "\n\n".join(
            f"[Chunk {index + 1}]\n{chunk['content']}"
            for index, chunk in enumerate(chunks[:8])
        )

        if not self.client:
            summary = self._fallback_summary(title, context)
            return {
                "summary": summary,
                "model": "local-fallback-summary",
            }

        prompt = (
            "You are an AI knowledge workspace assistant. "
            "Generate a concise, useful summary grounded only in the provided context. "
            "Mention key decisions, themes, risks, and next steps when available.\n\n"
            f"Title: {title}\n\n"
            f"Context:\n{context}"
        )

        response = self.client.chat.completions.create(
            model=self.settings.openai_summary_model,
            messages=[
                {"role": "system", "content": "You write accurate, concise workspace summaries."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.2,
        )

        return {
            "summary": response.choices[0].message.content or "",
            "model": self.settings.openai_summary_model,
        }

    def answer_question(self, question: str, chunks: list[dict]) -> dict:
        context = "\n\n".join(
            (
                f"[Source {index + 1}] "
                f"{chunk['title']} | {chunk['sourceType']} | score={chunk['score']:.3f}\n"
                f"{chunk['content']}"
            )
            for index, chunk in enumerate(chunks)
        )

        if not self.client:
            return {
                "answer": self._fallback_answer(question, chunks),
                "model": "local-fallback-answer",
                "confidenceScore": self._confidence_from_scores(chunks),
            }

        prompt = (
            "Answer the user's workspace question using only the retrieved context. "
            "If the answer is not supported, say what information is missing. "
            "Use concise paragraphs and cite source numbers inline when useful.\n\n"
            f"Question: {question}\n\n"
            f"Retrieved context:\n{context}"
        )

        response = self.client.chat.completions.create(
            model=self.settings.openai_answer_model,
            messages=[
                {"role": "system", "content": "You are a grounded enterprise knowledge assistant."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.2,
        )

        return {
            "answer": response.choices[0].message.content or "",
            "model": self.settings.openai_answer_model,
            "confidenceScore": self._confidence_from_scores(chunks),
        }

    def _fallback_summary(self, title: str, context: str) -> str:
        sentences = [
            sentence.strip()
            for sentence in context.replace("\n", " ").split(".")
            if sentence.strip()
        ]

        selected = sentences[:4]
        if not selected:
            return f"No summary could be generated for {title} because no context was provided."

        return f"{title}: " + ". ".join(selected) + "."

    def _fallback_answer(self, question: str, chunks: list[dict]) -> str:
        if not chunks:
            return (
                "I could not find enough relevant workspace context to answer this question."
            )

        best = chunks[0]
        return (
            f"Based on the most relevant workspace source, '{best['title']}', "
            f"the likely answer to '{question}' is related to: {best['content'][:600]}"
        )

    def _confidence_from_scores(self, chunks: list[dict]) -> float:
        if not chunks:
            return 0.0

        top_scores = [float(chunk.get("score", 0.0)) for chunk in chunks[:5]]
        avg = sum(top_scores) / len(top_scores)
        return round(max(0.0, min(avg, 1.0)), 4)