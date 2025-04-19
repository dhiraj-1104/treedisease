
import { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "bot"; content: string }[]>([
    { role: "bot", content: "Hello! I can help with plant care, disease identification, and tree information. How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { role: "user", content: input }]);
    const formData = new FormData();
    formData.append("ques", input);
    
    // Simple responses based on keywords
    setTimeout(() => {
      fetch("http://localhost:8000/chartbot",{
        method: "POST",
        body: formData,
      }).then((response) => response.json()).then((data) => {
        console.log("API Response:", data)
        setMessages(prev => [...prev,{role: "bot",content: data}])
      })
      
      // setMessages(prev => [...prev, { role: "bot", content: botResponse }]);
    }, 500);
    
    setInput("");
  };

  return (
    <>
      <Button 
        onClick={toggleChat}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg bg-green-600 hover:bg-green-700 z-10"
        size="icon"
      >
        <MessageSquare className="h-6 w-6" />
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 md:w-96 shadow-xl z-10 border-green-200">
          <CardHeader className="bg-green-50 border-b pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg text-green-800">Plant Assistant</CardTitle>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleChat}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-3 max-h-80 overflow-y-auto">
            <div className="space-y-3">
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`${
                    msg.role === "user" ? "ml-auto bg-green-100" : "mr-auto bg-gray-100"
                  } p-3 rounded-lg max-w-[80%]`}
                >
                  {msg.content}
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="p-3 pt-0">
            <form onSubmit={handleSendMessage} className="flex w-full gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1"
              />
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                Send
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </>
  );
};

export default ChatbotButton;
