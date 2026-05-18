"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Minimize2, Sparkles, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const QUICK_PROMPTS = [
  "I have chest pain, which department?",
  "Book an appointment with a cardiologist",
  "What are your visiting hours?",
  "Tell me about your services",
];

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm **MediAssist**, your AI health companion at MediCare Plus Hospital. 👋\n\nI can help you find the right doctor, book appointments, answer health questions, or guide you through our services.\n\nHow can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open && !minimized) inputRef.current?.focus();
  }, [open, minimized]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg = { role: "user", content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.slice(-8);
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, conversationHistory: history }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm sorry, I encountered an issue. Please try again or call our helpline at 1800-MEDICARE.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatMessage = (content) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-teal-400">$1</strong>')
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n\n/g, '</p><p class="mt-2">')
      .replace(/\n- /g, '<br/>• ')
      .replace(/\n/g, "<br/>");
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => { setOpen(true); setMinimized(false); }}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-white rounded-2xl shadow-2xl shadow-teal-500/40 hover:-translate-y-1 transition-all duration-200 group ${open && !minimized ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"}`}
      >
        <Sparkles className="w-5 h-5" />
        <span className="font-semibold">MediAssist AI</span>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
      </button>

      {/* Chat window */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex flex-col transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        } ${minimized ? "h-16 w-80" : "h-[600px] w-[380px]"}`}
      >
        <div className="flex flex-col h-full glass border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-5 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-teal-500" />
              </div>
              <div>
                <div className="font-semibold text-white text-sm">MediAssist AI</div>
                <div className="text-teal-100/80 text-xs">Powered by Claude</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMinimized(!minimized)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white/80 hover:text-white"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white/80 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-navy-950/80">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`chat-bubble flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center ${
                        msg.role === "assistant"
                          ? "bg-teal-500/20 border border-teal-500/30"
                          : "bg-indigo-500/20 border border-indigo-500/30"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <Bot className="w-4 h-4 text-teal-400" />
                      ) : (
                        <User className="w-4 h-4 text-indigo-400" />
                      )}
                    </div>
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === "assistant"
                          ? "bg-white/5 border border-white/10 text-slate-300 rounded-tl-sm"
                          : "bg-teal-500/20 border border-teal-500/30 text-slate-200 rounded-tr-sm"
                      }`}
                      dangerouslySetInnerHTML={{
                        __html: `<p>${formatMessage(msg.content)}</p>`,
                      }}
                    />
                  </div>
                ))}

                {loading && (
                  <div className="chat-bubble flex gap-2.5">
                    <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center bg-teal-500/20 border border-teal-500/30">
                      <Bot className="w-4 h-4 text-teal-400" />
                    </div>
                    <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm">
                      <div className="flex items-center gap-1">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="typing-dot w-2 h-2 bg-teal-400 rounded-full" />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick prompts */}
              {messages.length === 1 && (
                <div className="px-4 py-3 bg-navy-950/60 border-t border-white/5">
                  <p className="text-xs text-slate-500 mb-2 font-medium">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="text-xs px-3 py-1.5 glass border border-teal-500/20 text-teal-400 rounded-lg hover:bg-teal-500/10 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 bg-navy-950/80 border-t border-white/5 flex-shrink-0">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                    placeholder="Ask about symptoms, doctors, appointments..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 transition-colors"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || loading}
                    className="w-11 h-11 bg-teal-500 hover:bg-teal-400 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all hover:shadow-lg hover:shadow-teal-500/25 flex-shrink-0"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 text-navy-950 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 text-navy-950" />
                    )}
                  </button>
                </div>
                <p className="text-center text-xs text-slate-600 mt-2">
                  AI responses are informational · Always consult a doctor
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
