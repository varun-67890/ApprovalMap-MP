
import { useState } from "react";

const API_URL = `${import.meta.env.VITE_API_URL}/chat`;

const suggestedQuestions = [
  "What registrations are needed to start a food business in Madhya Pradesh?",
  "How can I get an FSSAI licence for my restaurant?",
  "What permissions are required for a street food cart?",
  "What approvals are needed to start a manufacturing business?",
  "What government schemes are available for MSMEs in Madhya Pradesh?",
  "What documents are required to register a small business?",
];

function Chat({ onBack }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (event) => {
    event.preventDefault();

    const currentQuestion = question.trim();
    if (!currentQuestion || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: currentQuestion },
      { role: "assistant", content: "", sources: [] },
    ]);

    setQuestion("");
    setLoading(true);

    const updateAssistant = (update) => {
      setMessages((previous) =>
        previous.map((message, index) =>
          index === previous.length - 1
            ? { ...message, ...update }
            : message
        )
      );
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: currentQuestion }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Unable to get a response.");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported by this connection.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const event of events) {
          const line = event
            .split("\n")
            .find((item) => item.startsWith("data: "));

          if (!line) continue;

          const payload = line.slice(6);

          if (payload === "[DONE]") continue;

          const data = JSON.parse(payload);

          if (data.type === "chunk") {
            setMessages((previous) =>
              previous.map((message, index) =>
                index === previous.length - 1
                  ? {
                      ...message,
                      content: message.content + data.text,
                    }
                  : message
              )
            );
          }

          if (data.type === "sources") {
            updateAssistant({ sources: data.sources || [] });
          }

          if (data.type === "error") {
            throw new Error(data.message);
          }
        }
      }
    } catch (error) {
      updateAssistant({
        content: `Sorry, something went wrong: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-[85vh] max-w-5xl flex-col px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-blue-300">
            ApprovalMap MP
          </p>
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">
            Chat with AI Assistant
          </h1>
          <p className="mt-3 text-sm leading-7 text-gray-400">
            Ask questions about business registrations, licences, policies and
            compliance in Madhya Pradesh.
          </p>
        </div>

        <button
          onClick={onBack}
          className="shrink-0 rounded-full border border-white/20 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/10"
        >
          Back
        </button>
      </div>

      <div className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-[#0d131d]">
        <div className="flex-1 space-y-6 p-5 md:p-8">
          {messages.length === 0 && (
            <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-2xl text-blue-300">
                ?
              </div>

              <h2 className="text-xl font-medium">
                How can I help your business?
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-gray-400">
                Ask a question in your own words or choose one of the suggested
                questions below to get started.
              </p>

              <div className="mt-7 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                {suggestedQuestions.map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setQuestion(prompt)}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left text-sm text-gray-300 transition hover:border-blue-400/50 hover:bg-blue-500/5"
                  >
                    <span className="mb-2 block text-xs text-blue-300">
                      Suggested question {index + 1}
                    </span>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] rounded-2xl p-4 md:max-w-[85%] ${
                  message.role === "user"
                    ? "bg-blue-600/20 text-blue-50"
                    : "border border-white/10 bg-[#101722] text-gray-200"
                }`}
              >
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-blue-300">
                  {message.role === "user" ? "You" : "ApprovalMap AI"}
                </p>

                <p className="whitespace-pre-wrap text-sm leading-7">
                  {message.content ||
                    (loading && index === messages.length - 1
                      ? "Searching documents..."
                      : "")}
                  {loading &&
                    index === messages.length - 1 &&
                    message.content && (
                      <span className="ml-1 animate-pulse">▍</span>
                    )}
                </p>

                {message.sources?.length > 0 && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-blue-300">
                      Sources used
                    </p>

                    <div className="space-y-2">
                      {message.sources.map((source, sourceIndex) => (
                        <div
                          key={`${source.source}-${source.page}-${sourceIndex}`}
                          className="rounded-lg bg-white/[0.035] p-3 text-xs text-gray-400"
                        >
                          <p className="break-all">{source.source}</p>
                          <p className="mt-1 text-blue-300">
                            Page: {source.page ?? "Not specified"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={sendMessage}
          className="border-t border-white/10 p-4 md:p-5"
        >
          <div className="flex items-end gap-3">
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form.requestSubmit();
                }
              }}
              placeholder="Ask anything about business approvals..."
              rows={2}
              className="min-h-14 flex-1 resize-none rounded-xl border border-white/10 bg-[#101722] p-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-blue-400"
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="rounded-xl bg-blue-600 px-5 py-4 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </div>

          <p className="mt-3 text-xs leading-5 text-gray-500">
            AI-generated information may be incomplete. Verify important
            requirements, eligibility, fees and timelines with official
            authorities. ApprovalMap MP is not a government website.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Chat;
