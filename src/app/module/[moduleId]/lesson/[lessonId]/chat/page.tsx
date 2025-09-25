
'use client';

/**
 * @fileoverview This file defines the chat page for a specific lesson. It allows users
 * to interact with an AI tutor, ask questions, and follow a guided learning path.
 * The page handles user input, API calls to the AI tutor, and displays the conversation.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useRouter, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Bot, User, Send, Loader2, BookOpen, HelpCircle, ChevronRight, ChevronLeft, Mic, MicOff, KeyRound, X } from 'lucide-react'; // Added KeyRound, X
import ReactMarkdown from 'react-markdown'; // Import ReactMarkdown
import remarkGfm from 'remark-gfm'; // Import remark-gfm for tables, strikethrough, etc.
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'; // Import SyntaxHighlighter
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'; // Import a style (e.g., vscDarkPlus)


import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { getModule, getLesson, Lesson } from '@/data/modules';

// Type definition for AI tutor API
type AiTutorChatbotInput = {
  moduleContent: string;
  userMessage: string;
  chatHistory: { role: 'user' | 'assistant'; content: string; }[];
  apiKey: string;
};

type AiTutorChatbotOutput = {
  chatbotResponse: string;
  suggestedQuestions?: string[];
};

// API function to call AI tutor
async function callAiTutor(input: AiTutorChatbotInput): Promise<AiTutorChatbotOutput> {
  const response = await fetch('/api/ai-tutor', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to get AI tutor response');
  }

  return await response.json();
}
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { onEnterSubmit } from '@/lib/shortcuts';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Extend window type for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface SpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
    length: number;
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognition {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

const API_KEY_STORAGE_KEY = 'genai_api_key';

/**
 * The main component for the chat page.
 * It manages the chat state, including messages, user input, loading status,
 * and interaction with the AI tutor API.
 * @returns {JSX.Element} The rendered chat page.
 */
export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;
  const { toast } = useToast();

  const [lesson, setLesson] = useState<Lesson | null | undefined>(undefined);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTopicIndex, setCurrentTopicIndex] = useState<number | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // --- API Key State & Handling ---
  const [apiKey, setApiKey] = useState<string | null>(null); // null initially, then string or empty string
  const [showApiKeyDialog, setShowApiKeyDialog] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');

  // Load API key from localStorage on initial mount
  useEffect(() => {
    try {
       const storedKey = localStorage.getItem(API_KEY_STORAGE_KEY);
       setApiKey(storedKey ?? ''); // Set to '' if not found, null means not checked yet
       setApiKeyInput(storedKey ?? ''); // Pre-fill input if key exists
    } catch (error) {
        console.error("Could not access localStorage:", error);
        setApiKey(''); // Assume no key if localStorage fails
    }
  }, []);

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim()) {
        setApiKey(apiKeyInput.trim());
        try {
            localStorage.setItem(API_KEY_STORAGE_KEY, apiKeyInput.trim());
        } catch (error) {
             console.error("Could not save API key to localStorage:", error);
             toast({
                variant: "destructive",
                title: "Error al guardar API Key",
                description: "No se pudo guardar la clave en localStorage. Funciona en esta sesión.",
             });
        }
        setShowApiKeyDialog(false);
        toast({
            title: "API Key Guardada",
            description: "Se utilizará esta clave para las consultas.",
        });
    } else {
         toast({
            variant: "destructive",
            title: "Clave Inválida",
            description: "Por favor, introduce una API Key válida.",
        });
    }
  };

  const handleClearApiKey = () => {
     setApiKey('');
     setApiKeyInput('');
      try {
         localStorage.removeItem(API_KEY_STORAGE_KEY);
     } catch (error) {
         console.error("Could not remove API key from localStorage:", error);
     }
     toast({
         title: "API Key Eliminada",
         description: "Se ha eliminado la clave guardada.",
     });
     setShowApiKeyDialog(false); // Close dialog after clearing
  }
  // --- End API Key Handling ---


  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const [speechRecognitionAvailable, setSpeechRecognitionAvailable] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // --- Speech Recognition Effect ---
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechRecognitionAvailable(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false; // Stop listening after the first pause
      recognition.lang = 'es-ES'; // Set language
      recognition.interimResults = false; // Get final results only
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[event.results.length - 1][0].transcript; // Get the latest final transcript
        setInput((prevInput) => prevInput + transcript.trim() + ' '); // Append trimmed transcript
        // No need to set isListening false here, onend handles it
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', event.error);
        let errorMessage = 'Error en el reconocimiento de voz.';
        if (event.error === 'no-speech') {
            errorMessage = 'No se detectó voz. Inténtalo de nuevo.';
        } else if (event.error === 'audio-capture') {
            errorMessage = 'Error al capturar audio. Revisa tu micrófono.';
        } else if (event.error === 'not-allowed') {
            errorMessage = 'Permiso de micrófono denegado.';
        } else if (event.error === 'aborted') {
            // This can happen if recognition is stopped programmatically (e.g., user clicks mic off)
            // Often doesn't need an error message shown to the user.
            console.log("Speech recognition aborted.");
            // Ensure state consistency even if aborted, onend might handle it too
            // but being explicit here doesn't hurt.
            setIsListening(false);
            return; // Exit early
        }
         toast({
            variant: 'destructive',
            title: 'Error de Voz',
            description: errorMessage,
          });
        setIsListening(false); // Reset state on error
      };

      recognition.onend = () => {
        // This is always called when recognition stops, either naturally or programmatically
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechRecognitionAvailable(false);
       console.warn('Speech Recognition API not available in this browser.');
    }

    // Cleanup function to stop recognition if component unmounts while listening
    return () => {
      // Check if recognition is active before stopping
      if (recognitionRef.current && (recognitionRef.current as any).recognizing) { // Use a potential internal flag if available
          try {
            recognitionRef.current.stop();
            console.log("Stopped speech recognition on cleanup.");
          } catch(e) {
             console.warn("Error stopping recognition on cleanup:", e)
          }
      } else if (isListening) { // Fallback check on state
          try {
             recognitionRef.current?.stop();
             console.log("Stopped speech recognition on cleanup (state fallback).");
          } catch(e) {
             console.warn("Error stopping recognition on cleanup (state fallback):", e)
          }
      }
    };
  // Dependencies: re-run only if availability changes or toast changes.
  }, [speechRecognitionAvailable, toast]);


  // --- Lesson Fetching Effect ---
   useEffect(() => {
     const fetchedLesson = getLesson(moduleId, lessonId);
     setLesson(fetchedLesson);

     if (fetchedLesson === undefined) {
        // Still loading module/lesson data
        return;
     }

     if (fetchedLesson === null) {
       notFound(); // Lesson or module ID is invalid
       return;
     }

     // Set initial assistant message only if messages are empty
     if (messages.length === 0 && fetchedLesson) {
       setMessages([
         {
           role: 'assistant',
           content: `¡Hola! Soy tu tutor AI para la lección "${fetchedLesson.title}".\n\nPuedes seguir la ruta de aprendizaje en el panel izquierdo o hacerme cualquier pregunta sobre el contenido.\n\n${fetchedLesson.learningPath && fetchedLesson.learningPath.length > 0 ? 'Selecciona un tema de la ruta para empezar o escribe tu pregunta.' : '¿Por dónde quieres empezar?'}`
         }
       ]);
       // Reset topic index when loading a new lesson
       setCurrentTopicIndex(null);
     }
   // Add fetchedLesson as a dependency to reset initial message if lesson changes
   }, [moduleId, lessonId, messages.length]);


  // Function to scroll chat to the bottom
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const scrollViewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (scrollViewport) {
          scrollViewport.scrollTop = scrollViewport.scrollHeight;
        }
      }
    }, 100); // Short delay to allow DOM updates
  }, []);

  // Scroll effect for new messages or suggested questions
  useEffect(() => {
    scrollToBottom();
  }, [messages, suggestedQuestions, scrollToBottom]); // Trigger scroll on message/suggestion changes

  // Input change handler
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  // Function to send message to the AI tutor
  const sendMessage = async (messageContent: string, isLearningPathTopic = false, topicIndex?: number) => {
    if (!messageContent.trim() || isLoading || !lesson || !apiKey) {
        if (!apiKey) {
             toast({
                 variant: 'destructive',
                 title: 'Falta API Key',
                 description: 'Por favor, introduce tu Google Generative AI API Key para usar el tutor.',
             });
             setShowApiKeyDialog(true); // Show dialog if key is missing
        }
        return; // Prevent sending if empty, loading, no lesson, or no API key
    }

    // Update the current topic index if it's a learning path click
    if (isLearningPathTopic && topicIndex !== undefined) {
      setCurrentTopicIndex(topicIndex);
    } else {
       // Reset topic index if it's a general user message
       setCurrentTopicIndex(null);
    }

    const userMessage: Message = { role: 'user', content: messageContent.trim() };
    setMessages((prev) => [...prev, userMessage]); // Add user message optimistically
    setSuggestedQuestions([]); // Clear old suggestions
    setInput(''); // Clear input field
    setIsLoading(true); // Set loading state

    try {
      const chatHistory = messages.slice(-10); // Get recent history
      // Format message specifically for learning path topics
       const finalUserMessage = isLearningPathTopic
         ? `Explícame sobre: "${messageContent.trim()}"` // Specific prompt for topics
         : messageContent.trim(); // General user message

      const aiInput: AiTutorChatbotInput = {
        moduleContent: lesson.content,
        userMessage: finalUserMessage,
        chatHistory: chatHistory,
        // Pass the API key to the API
        apiKey: apiKey,
      };

      // Call the AI API
      const response = await callAiTutor(aiInput);

      // Add assistant response
      const assistantMessage: Message = { role: 'assistant', content: response.chatbotResponse };
      setMessages((prev) => [...prev, assistantMessage]);
      setSuggestedQuestions(response.suggestedQuestions || []); // Update suggestions
    } catch (error: any) {
      console.error('Error calling AI tutor:', error);
      let errorDescription = 'Ha ocurrido un error al contactar al tutor AI. Por favor, revisa tu conexión o inténtalo de nuevo más tarde.';
      // Check for specific API key error
       if (error?.message?.includes('API key not valid') || error?.message?.includes('API_KEY_INVALID')) {
           errorDescription = 'La API Key proporcionada no es válida o ha expirado. Por favor, revisa tu API Key.';
           setApiKey(''); // Clear invalid key state
           try { localStorage.removeItem(API_KEY_STORAGE_KEY); } catch {}
           setShowApiKeyDialog(true); // Prompt user to re-enter
       } else if (error?.message?.includes('quota')) {
           errorDescription = 'Se ha excedido la cuota de uso de la API Key. Inténtalo más tarde o revisa tu plan.';
       }

      const errorMessage: Message = { role: 'assistant', content: `Lo siento, ${errorDescription}` };
      setMessages((prev) => [...prev, errorMessage]); // Show error message in chat
      setSuggestedQuestions([]); // Clear suggestions on error
       setCurrentTopicIndex(null); // Reset topic index on error
       toast({ // Show error toast
          variant: 'destructive',
          title: 'Error del Tutor AI',
          description: errorDescription,
       });
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  // Form submission handler
  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input); // Send the content of the input field
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => onEnterSubmit(e, () => sendMessage(input));

  // Click handler for suggested questions
  const handleSuggestedQuestionClick = (question: string) => {
    sendMessage(question); // Send the suggested question as a user message
  };

  // Mark lesson completed when first assistant message is generated and user interacts
  useEffect(() => {
    if (lesson && messages.length > 1) {
      try {
        const { markLessonCompleted } = require('@/lib/progress');
        markLessonCompleted(moduleId, lessonId);
      } catch {}
    }
  }, [lesson, messages.length, moduleId, lessonId]);

  // Click handler for learning path topics
  const handleLearningPathClick = (topic: string, index: number) => {
    // Send the topic, marking it as a learning path request and passing the index
    sendMessage(topic, true, index);
  };

  // --- Microphone Button Handler ---
  const handleMicClick = () => {
    if (!speechRecognitionAvailable || !recognitionRef.current) {
        toast({ // Show toast if speech recognition is not available
            variant: 'destructive',
            title: 'Funcionalidad no disponible',
            description: 'El reconocimiento de voz no es compatible con tu navegador o no se pudo inicializar.',
        });
      return;
    }

    const recognition = recognitionRef.current;

    if (isListening) {
      // If currently listening, stop it
      try {
        recognition.stop();
        // `onend` will set isListening to false
      } catch (e) {
         console.warn("Error stopping recognition:", e);
         setIsListening(false); // Force state update on error
      }
    } else {
       // If not listening, start it
       try {
           // Explicitly stop any previous instance
           recognition.stop();
       } catch (e) {
           console.warn("Attempted to stop recognition that might already be stopped:", e);
       }

       try {
           recognition.start();
           setIsListening(true); // Update listening state
       } catch (error) {
           console.error("Error starting speech recognition:", error);
           let detailedError = 'No se pudo iniciar el reconocimiento de voz.';
            if (error instanceof DOMException) {
                if(error.name === 'NotAllowedError') {
                    detailedError = 'Permiso de micrófono denegado. Revisa la configuración de tu navegador.';
                } else if (error.name === 'InvalidStateError') {
                    detailedError = 'El reconocimiento ya está activo o en un estado inválido. Espera o reinicia.';
                    try { recognition.abort(); } catch {}
                    setIsListening(false); // Reset state if invalid
                } else if (error.name === 'NetworkError') {
                     detailedError = 'Error de red al intentar usar el reconocimiento de voz.';
                } else if (error.name === 'NoSpeechError') {
                     detailedError = 'No se detectó voz al iniciar. Intenta de nuevo.';
                     setIsListening(false);
                } else {
                    detailedError = `Error desconocido (${error.name}). Asegúrate de que el micrófono esté permitido y no esté en uso por otra aplicación.`;
                }
            }
           toast({
                variant: 'destructive',
                title: 'Error de Micrófono',
                description: detailedError,
           });
           setIsListening(false); // Ensure state is false if start failed
       }
    }
  };


   // --- Loading State (Initial lesson load) ---
   if (lesson === undefined || apiKey === null) { // Also wait for API key check
    // Render Skeleton UI while lesson data is loading or API key is being checked
    return (
       <div className="flex flex-col h-screen bg-transparent">
         {/* Skeleton Header */}
         <header className="bg-card/80 backdrop-blur p-4 border-b border-border/50 flex items-center justify-between sticky top-0 z-20 shadow-sm">
             <Skeleton className="h-8 w-8 rounded-md" />
            <Skeleton className="h-6 w-1/2 md:w-1/3" />
            <div className="flex items-center gap-2">
                 <Skeleton className="h-8 w-8 rounded-full" />
                 <Skeleton className="h-8 w-20 rounded-md" />
                 <Skeleton className="h-8 w-20 rounded-md" />
            </div>
         </header>
         <div className="flex-1 flex overflow-hidden">
             {/* Skeleton Sidebar */}
             <aside className={cn("border-r border-border/50 flex flex-col transition-all duration-300 ease-in-out overflow-hidden glassmorphism-sidebar", isSidebarOpen ? "w-96" : "w-16")}>
                <div className={cn("flex flex-row items-center justify-between p-4 border-b border-border/50", isSidebarOpen ? "" : "!p-2")}>
                   {isSidebarOpen && <Skeleton className="h-5 w-3/4" />}
                   <Skeleton className="h-7 w-7" />
                </div>
                <div className="flex-1 p-4 space-y-2">
                     {[...Array(5)].map((_, i) => (
                         <Skeleton key={i} className={cn("w-full h-9", isSidebarOpen ? "" : "!h-7 !w-7")} />
                      ))}
                </div>
                 <div className="p-2 mt-auto border-t border-border/50 flex justify-center gap-2">
                     <Skeleton className="h-8 w-8 rounded-full" />
                     <Skeleton className="h-8 w-8 rounded-full" />
                 </div>
             </aside>
             {/* Skeleton Chat Area */}
              <div className="flex-1 flex flex-col">
                  <ScrollArea className="flex-1 p-4 bg-transparent">
                      <div className="space-y-4 max-w-3xl mx-auto pb-4">
                        {/* Skeleton messages */}
                        <div className="flex items-start gap-3 justify-start">
                             <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                             <Skeleton className="h-16 w-2/3 rounded-lg" />
                        </div>
                        <div className="flex items-start gap-3 justify-end">
                            <Skeleton className="h-12 w-3/4 rounded-lg" />
                             <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                        </div>
                         <div className="flex items-start gap-3 justify-start">
                             <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                             <Skeleton className="h-20 w-3/4 rounded-lg" />
                        </div>
                      </div>
                  </ScrollArea>
                   {/* Skeleton Footer/Input */}
                  <footer className="bg-card/80 backdrop-blur p-4 border-t border-border/50 sticky bottom-0 z-20">
                      <div className="flex items-center gap-2 max-w-3xl mx-auto">
                          {speechRecognitionAvailable && <Skeleton className="h-9 w-9 rounded-full flex-shrink-0" />}
                          <Skeleton className="h-10 flex-1 rounded-full" />
                          <Skeleton className="h-9 w-9 rounded-full" />
                      </div>
                  </footer>
              </div>
         </div>
       </div>
     );
   }

   // --- Not Found State ---
   if (lesson === null) {
       // Render message if lesson is explicitly not found (after trying to fetch)
       return <p className="p-4 text-center">Lección no encontrada.</p>;
   }

  // --- Render Main Chat UI ---
  const currentModule = getModule(moduleId);

  return (
    <div className="flex h-screen bg-transparent">
      {/* Modern Sidebar for Learning Path */}
       <aside
           className={cn(
             "relative bg-gradient-to-b from-background/95 to-background/80 backdrop-blur-xl border-r border-border/20 flex flex-col transition-all duration-500 ease-out overflow-hidden shadow-2xl",
             isSidebarOpen ? "w-96" : "w-16" // Increased width to 96 (384px) for more comfortable reading
           )}
         >
         {/* Elegant Header with Gradient */}
         <div className={cn(
            "relative flex items-center justify-between p-4 border-b border-border/10 bg-gradient-to-r from-primary/5 to-primary/10 backdrop-blur-sm",
            isSidebarOpen ? "" : "px-2" // Adjust padding when collapsed
            )}>
           {/* Header Content */}
           <div className={cn(
              "flex items-center gap-3",
              isSidebarOpen ? "" : "hidden" // Hide content when collapsed
              )}>
             <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
               <BookOpen className="h-5 w-5 text-primary" />
             </div>
             <div>
               <h2 className="text-sm font-semibold text-foreground">
                 Ruta de Aprendizaje
               </h2>
               <p className="text-xs text-muted-foreground">
                 {lesson.learningPath?.length || 0} temas disponibles
               </p>
             </div>
           </div>
           
           {/* Toggle Button with Modern Design */}
           <Button
             variant="ghost"
             size="icon"
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className={cn(
               "h-8 w-8 rounded-full bg-background/50 hover:bg-background/80 border border-border/20 shadow-sm transition-all duration-300",
               "hover:scale-105 hover:shadow-md"
             )}
             aria-label={isSidebarOpen ? "Contraer barra lateral" : "Expandir barra lateral"}
           >
             {isSidebarOpen ? 
               <ChevronLeft className="h-4 w-4 text-muted-foreground" /> : 
               <ChevronRight className="h-4 w-4 text-muted-foreground" />
             }
           </Button>
         </div>
         
         {/* Progress Indicator */}
         {isSidebarOpen && lesson.learningPath && lesson.learningPath.length > 0 && (
           <div className="px-4 py-3 bg-gradient-to-r from-primary/5 to-transparent">
             <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
               <span>Progreso</span>
               <span>{currentTopicIndex !== null ? currentTopicIndex + 1 : 0}/{lesson.learningPath.length}</span>
             </div>
             <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
               <div 
                 className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out"
                 style={{ 
                   width: `${currentTopicIndex !== null ? ((currentTopicIndex + 1) / lesson.learningPath.length) * 100 : 0}%` 
                 }}
               />
             </div>
           </div>
         )}
         
         {/* Scrollable Learning Path with Modern Cards */}
         <ScrollArea className="flex-1 px-2">
           <div className={cn("space-y-2 py-4", isSidebarOpen ? "px-2" : "px-1")}>
             {lesson.learningPath && lesson.learningPath.length > 0 ? (
               lesson.learningPath.map((topic, index) => {
                 const isActive = currentTopicIndex === index;
                 const isCompleted = currentTopicIndex !== null && index < currentTopicIndex;
                 
                 return (
                   <div
                     key={index}
                     className={cn(
                       "group relative transition-all duration-300 ease-out",
                       isActive && "scale-[1.02]"
                     )}
                   >
                     {/* Connection Line for Path Visualization */}
                     {index < lesson.learningPath.length - 1 && isSidebarOpen && (
                       <div className={cn(
                         "absolute left-6 top-12 w-0.5 h-6 transition-colors duration-300",
                         isCompleted ? "bg-primary/60" : "bg-border/30"
                       )} />
                     )}
                     
                     <Button
                       variant="ghost"
                       onClick={() => handleLearningPathClick(topic, index)}
                       disabled={isLoading}
                       className={cn(
                         "w-full p-0 h-auto bg-transparent hover:bg-transparent transition-all duration-300",
                         "group-hover:scale-[1.01]"
                       )}
                     >
                       <div className={cn(
                         "w-full rounded-xl border transition-all duration-300 ease-out",
                         "hover:shadow-lg hover:shadow-primary/5",
                         isActive 
                           ? "bg-gradient-to-r from-primary/10 to-primary/5 border-primary/30 shadow-md shadow-primary/10" 
                           : isCompleted
                           ? "bg-gradient-to-r from-green-500/5 to-green-500/10 border-green-500/20"
                           : "bg-card/50 border-border/20 hover:border-border/40"
                       )}>
                         {isSidebarOpen ? (
                           <div className="flex items-start gap-3 p-4">
                             {/* Topic Number with Status */}
                             <div className={cn(
                               "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                               isActive 
                                 ? "bg-primary text-primary-foreground shadow-sm" 
                                 : isCompleted
                                 ? "bg-green-500 text-white"
                                 : "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                             )}>
                               {isCompleted ? "✓" : index + 1}
                             </div>
                             
                             {/* Topic Content */}
                             <div className="flex-1 text-left min-w-0 overflow-hidden">
                               <p className={cn(
                                 "text-sm font-medium leading-tight transition-colors duration-300 truncate",
                                 isActive 
                                   ? "text-primary" 
                                   : isCompleted
                                   ? "text-green-600 dark:text-green-400"
                                   : "text-foreground group-hover:text-primary"
                               )}
                               title={topic}
                               >
                                 {topic}
                               </p>
                               <p className="text-xs text-muted-foreground mt-1 truncate">
                                 {isCompleted ? "Completado" : isActive ? "En progreso" : "Pendiente"}
                               </p>
                             </div>
                             
                             {/* Status Indicator */}
                             <div className={cn(
                               "flex-shrink-0 w-2 h-2 rounded-full transition-all duration-300",
                               isActive 
                                 ? "bg-primary animate-pulse" 
                                 : isCompleted
                                 ? "bg-green-500"
                                 : "bg-muted group-hover:bg-primary/50"
                             )} />
                           </div>
                         ) : (
                           // Collapsed view with just number
                           <div className="flex items-center justify-center p-3">
                             <div className={cn(
                               "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                               isActive 
                                 ? "bg-primary text-primary-foreground shadow-sm" 
                                 : isCompleted
                                 ? "bg-green-500 text-white"
                                 : "bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary"
                             )}>
                               {isCompleted ? "✓" : index + 1}
                             </div>
                           </div>
                         )}
                       </div>
                     </Button>
                   </div>
                 );
               })
             ) : (
                <div className={cn(
                  "text-center py-8",
                  isSidebarOpen ? "px-4" : "hidden"
                )}>
                  <div className="p-3 rounded-full bg-muted/50 w-fit mx-auto mb-3">
                    <BookOpen className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No hay ruta de aprendizaje definida para esta lección.
                  </p>
                </div>
             )}
           </div>
         </ScrollArea>
         
         {/* Modern Footer with Glassmorphism */}
         <div className="relative mt-auto">
           {/* Gradient Separator */}
           <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
           
           <div className="p-4 bg-gradient-to-t from-background/80 to-background/40 backdrop-blur-sm">
             <div className={cn(
               "flex gap-2",
               isSidebarOpen ? "justify-between" : "justify-center"
             )}>
               {/* API Key Status with Modern Design */}
               <AlertDialog open={showApiKeyDialog} onOpenChange={setShowApiKeyDialog}>
                 <AlertDialogTrigger asChild>
                   <Button 
                     variant="ghost" 
                     size={isSidebarOpen ? "sm" : "icon"}
                     className={cn(
                       "rounded-full transition-all duration-300 hover:scale-105",
                       apiKey 
                         ? "bg-green-500/10 hover:bg-green-500/20 border border-green-500/20" 
                         : "bg-destructive/10 hover:bg-destructive/20 border border-destructive/20"
                     )}
                     aria-label="Configurar API Key"
                   >
                     <KeyRound className={cn(
                       "h-4 w-4",
                       apiKey ? "text-green-500" : "text-destructive"
                     )} />
                     {isSidebarOpen && (
                       <span className={cn(
                         "ml-2 text-xs font-medium",
                         apiKey ? "text-green-600 dark:text-green-400" : "text-destructive"
                       )}>
                         {apiKey ? "Configurada" : "Sin configurar"}
                       </span>
                     )}
                   </Button>
                 </AlertDialogTrigger>
                 <AlertDialogContent className="glassmorphism-card border-border/20">
                   <AlertDialogHeader>
                     <AlertDialogTitle className="flex items-center gap-2">
                       <KeyRound className="h-5 w-5 text-primary" />
                       Configurar Google Generative AI API Key
                     </AlertDialogTitle>
                     <AlertDialogDescription className="text-muted-foreground">
                       Necesitas una API Key de Google AI Studio para usar el tutor AI.
                       Puedes obtener una en{" "}
                       <a 
                         href="https://aistudio.google.com/app/apikey" 
                         target="_blank" 
                         rel="noopener noreferrer" 
                         className="underline text-primary hover:text-primary/80 transition-colors"
                       >
                         Google AI Studio
                       </a>
                       . Tu clave se guardará localmente en tu navegador.
                     </AlertDialogDescription>
                   </AlertDialogHeader>
                   <div className="py-4">
                     <Input
                       type="password"
                       placeholder="Introduce tu API Key..."
                       value={apiKeyInput}
                       onChange={(e) => setApiKeyInput(e.target.value)}
                       className="w-full bg-background/50 border-border/50"
                     />
                     {apiKey && (
                       <p className="text-xs text-green-600 dark:text-green-400 mt-2 flex items-center gap-1">
                         <div className="w-2 h-2 rounded-full bg-green-500" />
                         API Key detectada (guardada localmente)
                       </p>
                     )}
                     {!apiKey && apiKey !== null && (
                       <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                         <div className="w-2 h-2 rounded-full bg-destructive" />
                         No se ha configurado ninguna API Key
                       </p>
                     )}
                   </div>
                   <AlertDialogFooter>
                     <AlertDialogCancel onClick={() => setApiKeyInput(apiKey || '')}>Cancelar</AlertDialogCancel>
                     {apiKey && (
                       <Button variant="destructive" onClick={handleClearApiKey}>
                         Eliminar Key
                       </Button>
                     )}
                     <AlertDialogAction onClick={handleSaveApiKey} disabled={!apiKeyInput.trim()}>
                       Guardar{apiKey && ' Nueva'} Key
                     </AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
               </AlertDialog>
               
               {/* Theme Toggle with Modern Design */}
               <div className={cn(
                 "rounded-full bg-background/50 border border-border/20 p-1 transition-all duration-300 hover:scale-105",
                 !isSidebarOpen && "hidden"
               )}>
                 <ThemeToggle />
               </div>
             </div>
           </div>
         </div>
       </aside>

       {/* Main Chat Area */}
       <div className="flex flex-col flex-1 h-screen">
           {/* Chat Header */}
            <header className="bg-card/80 backdrop-blur p-4 border-b border-border/50 flex items-center justify-between sticky top-0 z-20 shadow-sm">
              {/* Back Button */}
              <Button variant="ghost" size="icon" onClick={() => router.push(`/module/${moduleId}`)} className="mr-2 text-foreground/80 hover:text-foreground">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              {/* Lesson Title */}
              <div className="flex-grow text-center overflow-hidden px-2">
                 <div className="hidden md:flex justify-center mb-1">
                   <Breadcrumbs items={[{label: 'Cursos', href: '/courses'}, {label: currentModule?.title?.replace(/Módulo [\w-]+: /, '') || 'Módulo', href: `/module/${moduleId}`}, {label: lesson.title}]}/>
                 </div>
                 <h1 className="text-lg font-semibold text-foreground truncate" title={`${currentModule?.title} - ${lesson.title}`}>
                     {currentModule?.title} - {lesson.title}
                 </h1>
              </div>
              {/* Links to Quiz and Module */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {lesson.quizId && ( // Show Quiz button only if quizId exists
                  <Button asChild size="sm">
                    <Link href={`/module/${moduleId}/lesson/${lessonId}/quiz`}>
                      <HelpCircle className="mr-1 h-4 w-4" /> Quiz
                    </Link>
                  </Button>
                )}
                <Button asChild variant="outline" size="sm">
                   <Link href={`/module/${moduleId}`}>
                      <BookOpen className="mr-1 h-4 w-4" /> Módulo
                   </Link>
                 </Button>
              </div>
            </header>

           {/* Scrollable Chat Messages Area */}
           <ScrollArea className="flex-1 p-4 bg-transparent" ref={scrollAreaRef}>
             <div className="space-y-4 max-w-3xl mx-auto pb-4">
               {/* Map through messages and render them */}
               {messages.map((message, index) => (
                 <div
                   key={index}
                   className={cn(
                       "flex items-start gap-3",
                       message.role === 'user' ? 'justify-end' : 'justify-start' // Align user/assistant messages
                    )}
                 >
                   {/* Assistant Avatar */}
                   {message.role === 'assistant' && (
                     <Avatar className="h-8 w-8 border border-primary/50 flex-shrink-0 shadow-sm">
                       <AvatarFallback className="bg-primary/10"><Bot className="text-primary" size={18}/></AvatarFallback>
                     </Avatar>
                   )}
                   {/* Message Card */}
                   <Card
                     className={cn(
                        "max-w-[80%] p-3 rounded-xl shadow-sm border-none", // Base styles
                        message.role === 'user'
                         ? 'bg-primary text-primary-foreground [&_*]:text-primary-foreground' // User message style with forced text color
                         : 'bg-card/70 text-card-foreground backdrop-blur-md glassmorphism-card' // Assistant message style (glassmorphism)
                     )}
                   >
                     {/* Render message content using ReactMarkdown */}
                      <div className={cn(
                        "prose prose-sm max-w-none break-words",
                        message.role === 'user' 
                          ? "prose-invert [&_*]:text-primary-foreground" // Force white text for user messages
                          : "dark:prose-invert" // Normal prose styling for assistant
                      )}>
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]} // Enable GitHub Flavored Markdown (tables, etc.)
                          components={{
                             // Custom renderer for code blocks with syntax highlighting
                             code({ node, inline, className, children, ...props }: any) {
                                const match = /language-(\w+)/.exec(className || '');
                                // Render block code with SyntaxHighlighter
                                return !inline && match ? (
                                  <div className="relative my-2"> {/* Add relative positioning for potential copy button */}
                                    <SyntaxHighlighter
                                        style={vscDarkPlus} // Apply VS Code dark theme style
                                        language={match[1]} // Extract language from className
                                        PreTag="div" // Use div instead of pre to avoid extra nesting issues with prose
                                        className="!bg-muted/50 !p-4 rounded-md overflow-x-auto" // Custom background, padding, rounding
                                        showLineNumbers={false} // Optional: Show line numbers
                                        wrapLongLines={true} // Optional: Wrap long lines
                                        {...props}
                                    >
                                        {String(children).replace(/\n$/, '')}
                                    </SyntaxHighlighter>
                                   {/* TODO: Add a copy button here */}
                                  </div>
                                ) : (
                                  // Render inline code with specific styling
                                  <code className={cn(className, "font-mono text-sm bg-muted/50 rounded px-1 py-0.5 text-primary")} {...props}>
                                    {children}
                                  </code>
                                );
                              },
                              // Ensure paragraphs have appropriate bottom margin
                              p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />
                          }}
                         >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                   </Card>
                    {/* User Avatar */}
                   {message.role === 'user' && (
                     <Avatar className="h-8 w-8 border border-muted/50 flex-shrink-0 shadow-sm">
                       <AvatarFallback className="bg-muted/30"><User size={18}/></AvatarFallback>
                     </Avatar>
                   )}
                 </div>
               ))}
                {/* Loading Indicator */}
                {isLoading && (
                   <div className="flex items-start gap-3 justify-start">
                      <Avatar className="h-8 w-8 border border-primary/50 flex-shrink-0 shadow-sm">
                          <AvatarFallback className="bg-primary/10"><Bot className="text-primary" size={18}/></AvatarFallback>
                      </Avatar>
                       <Card className="max-w-[75%] p-3 rounded-xl shadow glassmorphism-card border-none bg-card/70 backdrop-blur-md">
                           <div className="flex items-center space-x-2">
                             <Loader2 className="h-4 w-4 animate-spin text-primary" />
                             <span className="text-sm text-muted-foreground">Pensando...</span>
                           </div>
                       </Card>
                   </div>
                )}
                {/* Suggested Questions */}
                {!isLoading && suggestedQuestions.length > 0 && (
                  <div className="flex justify-start pt-2">
                      {/* Spacer to align with assistant messages */}
                      <div className="w-11 flex-shrink-0"></div>
                      <div className="flex flex-wrap gap-2">
                        {suggestedQuestions.map((q, i) => (
                          <Button
                            key={i}
                            variant="outline"
                            size="sm"
                            className="text-xs h-auto py-1 px-2.5 bg-accent/60 hover:bg-accent/80 border-primary/30 text-accent-foreground backdrop-blur-sm rounded-full transition-all duration-150 ease-in-out hover:shadow-md"
                            onClick={() => handleSuggestedQuestionClick(q)}
                          >
                            {q}
                          </Button>
                        ))}
                      </div>
                  </div>
                )}
             </div>
           </ScrollArea>

            {/* Chat Footer with Input and Buttons */}
            <footer className="bg-card/80 backdrop-blur p-4 border-t border-border/50 sticky bottom-0 z-20">
              <form onSubmit={handleFormSubmit} className="flex items-center gap-2 max-w-3xl mx-auto">
                 {/* Microphone Button */}
                 {speechRecognitionAvailable && (
                    <Button
                        type="button"
                        variant={isListening ? "destructive" : "ghost"} // Change variant when listening
                        size="icon"
                        onClick={handleMicClick} // Call handler on click
                        disabled={isLoading} // Disable mic while AI is processing
                        className={cn(
                            "rounded-full flex-shrink-0 transition-colors duration-200 ease-in-out",
                            isListening
                              ? "text-white bg-red-600 hover:bg-red-700 animate-pulse" // Style when listening
                              : "text-muted-foreground hover:text-foreground hover:bg-accent/50" // Style when not listening
                         )}
                        aria-label={isListening ? "Detener grabación" : "Iniciar grabación"}
                    >
                        {/* Toggle icon based on listening state */}
                        {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                    </Button>
                 )}
                 {/* Text Input */}
                <Input
                  type="text"
                  placeholder={isListening ? "Escuchando..." : "Haz una pregunta o selecciona un tema..."}
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading || isListening} // Disable input while loading or listening
                  className="flex-1 bg-background/60 focus:bg-background/90 rounded-full px-4 border-input/70 focus:ring-primary/50 focus:border-primary/50"
                  aria-label="Escribe tu pregunta"
                />
                 {/* Send Button */}
                <Button type="submit" disabled={isLoading || !input.trim()} className="rounded-full w-9 h-9 p-2">
                   {/* Show loader or send icon */}
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  <span className="sr-only">Enviar Mensaje</span>
                </Button>
              </form>
               {/* API Key Warning */}
              {apiKey === '' && apiKey !== null && (
                   <p className="text-xs text-center text-destructive mt-2">
                       <a href="#" onClick={(e) => { e.preventDefault(); setShowApiKeyDialog(true); }} className="underline hover:text-destructive/80">
                           Configura tu API Key de Google Generative AI
                       </a> para interactuar con el tutor.
                   </p>
              )}
            </footer>
       </div>
    </div>
  );
}


    