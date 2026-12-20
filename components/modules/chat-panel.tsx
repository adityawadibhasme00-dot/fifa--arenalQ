'use client';

import { FormEvent, useState } from 'react';
import { Bot, Mic, Send } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const quickPrompts = ['Best exit after the match', 'Find vegetarian food', 'Medical help near Gate B', 'Security summary'];

export function ChatPanel({ context }: { context: string }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `ArenalQ AI is live for ${context}. Ask about routes, alerts, operations or fan services.` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(message: string) {
    if (!message.trim()) return;
    setMessages((current) => [...current, { role: 'user', content: message }]);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, context })
      });
      const data = await response.json();
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submit(input);
  }

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center bg-primary/15 text-primary"><Bot className="h-5 w-5" /></div>
          <div>
            <p className="font-medium text-stone-900">Gemini-style AI Assistant</p>
            <p className="text-sm text-stone-500">Simulated multimodal responses with operational context</p>
          </div>
        </div>
        <Button variant="secondary" size="sm"><Mic className="mr-2 h-4 w-4" />Voice</Button>
      </div>
      <div className="mb-4 max-h-[360px] space-y-3 overflow-y-auto border border-black/10 bg-[#F2EDE3]/50 p-4">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`max-w-[88%] px-4 py-3 text-sm ${message.role === 'assistant' ? 'bg-black/5 text-stone-800' : 'ml-auto bg-primary text-stone-950'}`}>
            {message.content}
          </div>
        ))}
        {loading && <div className="w-fit bg-black/5 px-4 py-3 text-sm text-stone-600">Analyzing live event state...</div>}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => <button key={prompt} onClick={() => submit(prompt)} className=" border border-black/10 bg-black/5 px-3 py-2 text-xs text-stone-600 transition hover:bg-white">{prompt}</button>)}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask the operating system anything..." />
        <Button type="submit" disabled={loading}><Send className="h-4 w-4" /></Button>
      </form>
    </Card>
  );
}
