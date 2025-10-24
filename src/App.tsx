import "./App.css";
import { useEffect, useRef, useState } from "react";
import Button from "./components/Button";
import Attachments from "./components/Attachments";
import Switch from "./components/Switch";
import Input from "./components/Input";
import amyImg from "./assets/images/amy.png";

type Message = { id: string; from: "agent" | "user"; text: string };

function App() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      from: "agent",
      text: "Mình là trợ lý ảo Amy, rất vui được trò chuyện với bạn 💗. Amy có thể hỗ trợ gì cho bạn hôm nay ạ?",
    },
    {
      id: "m2",
      from: "agent",
      text: "Is there anything else I can help you with?",
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // scroll to bottom when messages change
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, open]);

  function toggleOpen() {
    setOpen((s) => !s);
  }

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    const next: Message = { id: String(Date.now()), from: "user", text };
    setMessages((m) => [...m, next]);
    setInput("");
    // simulate a quick agent reply
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `r-${Date.now()}`,
          from: "agent",
          text: "Cảm ơn bạn, mình đã nhận được tin nhắn của bạn.",
        },
      ]);
    }, 700);
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <div className="chatbot-container">
      {/* Mascot acts as the chat open/close trigger now (replaces old floating bubble) */}
      <div
        className={`chatbot-mascot ${open ? "chatbot-mascot--open" : ""}`}
        onClick={toggleOpen}
        title={open ? "Đóng chat" : "Mở chat"}
        role="button"
        aria-pressed={open}
      >
        <div className="mascot-inner">
          <img className="mascot-img" src={amyImg} alt="mascot" />
          <div className="speech-bubble">Xin chào!</div>
        </div>

        <div className="floating-bubbles" aria-hidden>
          <span className="bubble bubble--one" />
          <span className="bubble bubble--two" />
          <span className="bubble bubble--three" />
        </div>
      </div>

      <div
        className={`chat-panel ${open ? "chat-panel--visible" : ""}`}
        role="dialog"
        aria-hidden={!open}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="chat-header">
          <div className="chat-header-left">
            <img className="chat-logo" src={amyImg} alt="logo" />
            <div>
              <div className="chat-title">Trợ lý ảo Amy</div>
              <div className="chat-sub">Hỗ trợ trực tuyến</div>
            </div>
          </div>
          <div className="chat-header-right">
            <button
              className="minimize"
              onClick={toggleOpen}
              aria-label="Minimize"
            >
              —
            </button>
          </div>
        </div>

        <div className="chat-body">
          <div className="chat-user-id">USER1761120712</div>
          <div className="chat-messages" ref={listRef}>
            {messages.map((m) => (
              <div key={m.id} className={`message message--${m.from}`}>
                {m.from === "agent" && (
                  <div
                    className="message-avatar"
                    style={{ backgroundImage: `url(${amyImg})` }}
                  />
                )}
                <div className="message-bubble">{m.text}</div>
              </div>
            ))}

            <div className="rate-card">
              <h4>Rate the service quality</h4>
              <p>
                With the desire to provide the best service experience for our
                customers, please help Amy by rating the quality of the support
                service. Your feedback is extremely valuable to Amy.
              </p>
            </div>
          </div>

          {/* Quick options dropdown (appears above input) */}
          {/* Quick options: render only when showOptions is true so no collapsed
              "Đặt chuyến bay" pill appears before the user opens quick options */}
          {showOptions && (
            <div
              className="quick-options quick-options--visible"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const opts = [
                  "Đặt chuyến bay",
                  "Mua hành lý, suất ăn, chọn chỗ...",
                  "Ưu tiên làm thủ tục nhanh",
                  "Hàng miễn thuế",
                  "Bảo hiểm",
                  "Yêu cầu hoàn huỷ",
                ];

                return opts.map((opt) => (
                  <button
                    key={opt}
                    className="quick-option-item"
                    onClick={() => {
                      const next: Message = {
                        id: String(Date.now()),
                        from: "user",
                        text: opt,
                      };
                      setMessages((m) => [...m, next]);
                      setShowOptions(false);
                      setTimeout(() => {
                        setMessages((m) => [
                          ...m,
                          {
                            id: `r-${Date.now()}`,
                            from: "agent",
                            text: "Mình sẽ giúp bạn với việc này. Bạn cần thêm thông tin cụ thể nào không?",
                          },
                        ]);
                      }, 600);
                    }}
                  >
                    {opt}
                  </button>
                ));
              })()}
            </div>
          )}

          {/* hidden file input for attach button */}
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const name = f.name;
              setMessages((m) => [
                ...m,
                {
                  id: String(Date.now()),
                  from: "user",
                  text: `[File] ${name}`,
                },
              ]);
              (e.target as HTMLInputElement).value = "";
              setTimeout(() => {
                setMessages((m) => [
                  ...m,
                  {
                    id: `r-${Date.now()}`,
                    from: "agent",
                    text: "Mình đã nhận file, cảm ơn bạn.",
                  },
                ]);
              }, 700);
            }}
          />
        </div>

        <div className="chat-input-bar">
          <div
            onClick={(e) => e.stopPropagation()}
            title="Quick options"
            aria-hidden
          >
            <Switch
              checked={showOptions}
              onChange={(v: boolean) => setShowOptions(v)}
            />
          </div>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder="Nhập tin nhắn..."
            ariaLabel="Nhập tin nhắn"
          />
          <Attachments
            onClick={(e) => {
              e.stopPropagation();
              // open file chooser
              fileInputRef.current?.click();
              setShowOptions(false);
            }}
          />
          <Button onClick={sendMessage} />
        </div>
      </div>
    </div>
  );
}

export default App;
