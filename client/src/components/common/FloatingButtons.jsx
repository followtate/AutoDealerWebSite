import { MessageCircle, Send } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 left-6 right-6 flex justify-between pointer-events-none z-40">
      <button
        className="pointer-events-auto w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        onClick={() => window.open("https://t.me/yourchannel", "_blank")}
      >
        <Send size={20} className="text-white" />
      </button>
      <button
        className="pointer-events-auto w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        onClick={() => window.open("https://wa.me/79656792232", "_blank")}
      >
        <MessageCircle size={20} className="text-white" />
      </button>
    </div>
  );
}
