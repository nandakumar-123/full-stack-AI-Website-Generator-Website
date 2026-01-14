import React, { useState } from 'react'
import { Messages } from '../[projectId]/page'
import { Button } from '@/components/ui/button'
import { ArrowUp } from 'lucide-react'

type Props = {
  messages: Messages[]
  onSend: (input: string) => void
  isLoading: boolean
}

function ChatSession({ messages, onSend, isLoading }: Props) {
  const [input, setInput] = useState<string>("")

  const handleSend = () => {
    if (!input?.trim() || isLoading) return
    onSend(input)
    setInput("")
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="w-96 shadow h-[90vh] p-4 flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
        {messages?.length === 0 ? (
          <p className="text-gray-400 text-center">No Messages Yet</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`p-2 rounded-lg max-w-[80%] ${msg.role === "user"
                  ? "bg-gray-400 text-black"
                  : "bg-gray-300 text-black"
                  }`}
              >
                {/* Display Image if present */}
                {msg.images && msg.images.length > 0 && (
                  <div className="mb-2">
                    <img src={msg?.images?.[0]} alt="Uploaded" className="max-w-full rounded-lg border border-gray-500/50" />
                  </div>
                )}
                {typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content)}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex justify-center items-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-zinc-800"></div>
            <span className="ml-2 text-zinc-600">Thinking.. Working on your Request.</span>
          </div>
        )}
      </div>

      <div className="p-3 border-t flex items-center gap-2">
        <textarea
          value={input}
          placeholder={
            isLoading ? "AI is thinking..." : "Describe Your Website Design Idea"
          }
          className="flex-1 resize-none border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 disabled:bg-gray-100"
          onChange={(event) => setInput(event.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <Button
          onClick={handleSend}
          disabled={isLoading}
          className="disabled:opacity-50"
        >
          <ArrowUp />
        </Button>
      </div>
    </div>
  )
}

export default ChatSession
