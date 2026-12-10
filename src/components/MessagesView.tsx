"use client";

import React, { useState } from "react";
import { ArrowLeft, BadgeCheck, MessageSquare, Send } from "lucide-react";
import { ChatThread } from "@/types/property";
import { formatPrice } from "@/data/properties";

interface MessagesViewProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string | null) => void;
  onSendMessage: (threadId: string, text: string) => void;
}

const QUICK_REPLIES = [
  "Is this still available?",
  "Can I book a viewing tomorrow?",
  "What's included in the rent?",
];

export function MessagesView({
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
}: MessagesViewProps) {
  const [draft, setDraft] = useState("");

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !activeThread) return;
    onSendMessage(activeThread.id, trimmed);
    setDraft("");
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-5 sm:px-6 lg:pb-10">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Thread List */}
        <section
          className={`lg:col-span-5 ${
            activeThread ? "hidden lg:block" : "block"
          }`}
        >
          <div className="mb-4">
            <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#111315]">
              Messages
            </h1>
            <p className="mt-1 text-[16px] text-[#5E6470]">
              Direct chats with verified landlords
            </p>
          </div>

          <div className="space-y-3">
            {threads.map((thread) => {
              const lastMsg = thread.messages[thread.messages.length - 1];
              const isSelected = thread.id === activeThreadId;

              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => onSelectThread(thread.id)}
                  className={`flex w-full items-start gap-3.5 rounded-2xl p-4 text-left transition-all ${
                    isSelected
                      ? "bg-[#FFFFFF] ring-2 ring-[#111315] shadow-[0_6px_20px_rgba(17,19,21,0.08)]"
                      : "bg-[#FFFFFF] shadow-[0_2px_10px_rgba(17,19,21,0.05)] hover:shadow-[0_6px_18px_rgba(17,19,21,0.08)]"
                  }`}
                >
                  <img
                    src={thread.landlord.avatar}
                    alt={thread.landlord.name}
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="truncate text-[17px] font-semibold text-[#111315]">
                          {thread.landlord.name}
                        </span>
                        {thread.landlord.verified && (
                          <BadgeCheck className="h-4 w-4 shrink-0 text-[#0D7A5F]" />
                        )}
                      </div>
                      <span className="shrink-0 text-[14px] text-[#5E6470]">
                        {lastMsg?.timestamp}
                      </span>
                    </div>

                    <p className="mt-0.5 truncate text-[14px] font-semibold text-[#0D7A5F]">
                      {thread.propertyTitle}
                    </p>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-[15px] text-[#5E6470]">
                        {lastMsg?.text}
                      </p>
                      {thread.unreadCount > 0 && (
                        <span className="flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-full bg-[#0D7A5F] px-2 text-[14px] font-bold text-[#FFFFFF]">
                          {thread.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Conversation Panel */}
        <section
          className={`lg:col-span-7 ${
            activeThread ? "block" : "hidden lg:block"
          }`}
        >
          {activeThread ? (
            <div className="flex h-[calc(100dvh-180px)] min-h-[500px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] shadow-[0_4px_18px_rgba(17,19,21,0.06)] lg:h-[640px]">
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-[#E5E7EB] px-4 py-3.5">
                <button
                  type="button"
                  aria-label="Back to threads"
                  onClick={() => onSelectThread(null)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6F7F9] text-[#111315] lg:hidden"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                <img
                  src={activeThread.landlord.avatar}
                  alt={activeThread.landlord.name}
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate text-[18px] font-semibold text-[#111315]">
                      {activeThread.landlord.name}
                    </h2>
                    {activeThread.landlord.verified && (
                      <BadgeCheck className="h-4 w-4 shrink-0 text-[#0D7A5F]" />
                    )}
                  </div>
                  <p className="truncate text-[14px] text-[#5E6470]">
                    {activeThread.propertyTitle} •{" "}
                    <span className="font-price font-semibold text-[#111315]">
                      {formatPrice(activeThread.propertyPrice)}
                      {activeThread.propertyPrice >= 50000000 ? " (For Sale)" : "/mo"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Message Bubbles */}
              <div className="flex-1 space-y-3.5 overflow-y-auto bg-[#F6F7F9] p-4 sm:p-5">
                {activeThread.messages.map((msg) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-[16px] leading-relaxed ${
                          isUser
                            ? "rounded-br-md bg-[#111315] text-[#FFFFFF]"
                            : "rounded-bl-md border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 px-1 text-[14px] text-[#5E6470]">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Quick Replies + Composer */}
              <div className="border-t border-[#E5E7EB] bg-[#FFFFFF] p-3.5">
                <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar">
                  {QUICK_REPLIES.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      onClick={() => onSendMessage(activeThread.id, reply)}
                      className="min-h-[40px] shrink-0 rounded-full border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 text-[14px] font-medium text-[#111315] hover:bg-[#E5E7EB]"
                    >
                      {reply}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2.5"
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a message..."
                    className="min-h-[48px] flex-1 rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 text-[16px] text-[#111315] placeholder:text-[#5E6470] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    disabled={!draft.trim()}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#111315] text-[#FFFFFF] transition-opacity disabled:opacity-40"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="flex h-[540px] flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6F7F9] text-[#111315]">
                <MessageSquare className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-[20px] font-bold text-[#111315]">
                Select a conversation
              </h2>
              <p className="mt-1.5 max-w-xs text-[16px] text-[#5E6470]">
                Choose a thread on the left to continue chatting with a
                landlord.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
