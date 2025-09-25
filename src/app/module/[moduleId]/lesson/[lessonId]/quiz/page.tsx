
 'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react'; // Added useCallback
import { useParams, useRouter, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, Loader2, BookOpen, MessageSquare, RefreshCw, KeyRound } from 'lucide-react'; // Added RefreshCw, KeyRound
import { Button } from '@/components/ui/button';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getModule, getLesson, Lesson, QuizQuestion, generateQuizQuestions, GenerateQuizQuestionsInput } from '@/data/modules';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/theme-toggle';
import { Input } from '@/components/ui/input'; // Import Input
import { useToast } from '@/hooks/use-toast'; // Import useToast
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
import { cn } from '@/lib/utils';

const API_KEY_STORAGE_KEY = 'genai_api_key'; // Consistent key

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;
  const { toast } = useToast();

  const [lesson, setLesson] = useState<Lesson | null | undefined>(undefined);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
             description: "Se utilizará esta clave para generar el quiz.",
         });
         // Re-fetch questions if API key was missing or changed
         if (lesson && lesson.content && !isLoadingQuestions && (questions.length === 0 || !apiKey)) {
            fetchQuestions(lesson.content, apiKeyInput.trim());
         }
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
          description: "Se ha eliminado la clave guardada. Introduce una nueva para generar el quiz.",
      });
      setShowApiKeyDialog(false); // Close dialog after clearing
      setQuestions([]); // Clear questions as API key is removed
      setError("Se necesita una API Key para generar el quiz.");
      setIsLoadingQuestions(false); // Stop loading state
   }
   // --- End API Key Handling ---


   const fetchQuestions = useCallback(async (lessonContent: string, currentApiKey: string | null) => { // Accept API key
        if (!currentApiKey) {
            setError("Se necesita una API Key de Google Generative AI para generar las preguntas del quiz.");
            setIsLoadingQuestions(false);
            setQuestions([]);
            setShowApiKeyDialog(true); // Prompt for key
            return;
        }
        setIsLoadingQuestions(true);
        setError(null);
        setQuestions([]); // Clear previous questions immediately
        try {
            const input = {
                moduleContent: lessonContent,
                numberOfQuestions: 5, // Or make this dynamic
                apiKey: currentApiKey, // Pass the key
            };
            const quizData = await generateQuizQuestions(input);
            if (quizData.questions && quizData.questions.length > 0) {
                setQuestions(quizData.questions);
                 // Reset quiz state when questions are loaded
                 setCurrentQuestionIndex(0);
                 setSelectedAnswerIndex(null);
                 setAnswerState('unanswered');
                 setScore(0);
                 setQuizFinished(false);
            } else {
                setError("No se pudieron generar preguntas para este quiz. Puede que el contenido de la lección sea demasiado corto o abstracto.");
                setQuestions([]); // Ensure questions array is empty on error
            }
        } catch (err: any) {
            console.error("Error generating quiz questions:", err);
            let errorDescription = "Error al generar las preguntas del quiz. Inténtalo de nuevo más tarde.";
            if (err?.message?.includes('API key not valid') || err?.message?.includes('API_KEY_INVALID')) {
                errorDescription = 'La API Key proporcionada no es válida o ha expirado. Por favor, revisa tu API Key.';
                setApiKey(''); // Clear invalid key state
                 try { localStorage.removeItem(API_KEY_STORAGE_KEY); } catch {}
                setShowApiKeyDialog(true); // Prompt user to re-enter
            } else if (err?.message?.includes('quota')) {
                 errorDescription = 'Se ha excedido la cuota de uso de la API Key. Inténtalo más tarde o revisa tu plan.';
            }
            setError(errorDescription);
            setQuestions([]); // Ensure questions array is empty on error
        } finally {
            setIsLoadingQuestions(false);
        }
   }, [toast]); // Add toast to dependencies

  useEffect(() => {
    const fetchedLesson = getLesson(moduleId, lessonId);
    setLesson(fetchedLesson); // Set state to Lesson, null, or undefined

    if (fetchedLesson === undefined || apiKey === null) { // Wait for lesson and API key check
        // Still loading or module invalid, or waiting for API key check
        return;
    }
    if (fetchedLesson === null) {
      notFound(); // Lesson ID is invalid for this module
      return;
    }

    // Lesson found, check content
    if (!fetchedLesson.content || fetchedLesson.content.trim() === "") {
        setError("El contenido de la lección no está disponible o está vacío. No se puede generar el quiz.");
        setIsLoadingQuestions(false);
        setQuestions([]); // Ensure questions array is empty
        return;
    }

    // Fetch questions only if content exists and API key is available
    fetchQuestions(fetchedLesson.content, apiKey);

  }, [moduleId, lessonId, fetchQuestions, apiKey]); // Add apiKey and fetchQuestions to dependency array

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
  const progressValue = useMemo(() => (questions.length > 0 ? ((currentQuestionIndex + (quizFinished || answerState !== 'unanswered' ? 1 : 0)) / questions.length) * 100 : 0), [currentQuestionIndex, questions.length, quizFinished, answerState]); // Update progress when answer submitted

   const handleAnswerSubmit = () => {
    if (selectedAnswerIndex === null || !currentQuestion || answerState !== 'unanswered') return; // Prevent re-submitting

    const isCorrect = selectedAnswerIndex === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore(score + 1);
      setAnswerState('correct');
    } else {
      setAnswerState('incorrect');
    }
  };

  const handleNextQuestion = () => {
    setAnswerState('unanswered'); // Reset answer state first
    setSelectedAnswerIndex(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRetakeQuiz = async () => {
    // Check if lesson exists and has content before refetching
    if (!lesson || !lesson.content) {
        setError("No se puede reiniciar el quiz porque falta el contenido de la lección.");
        return;
    };
    // Reset state immediately
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setAnswerState('unanswered');
    setScore(0);
    setQuizFinished(false);
    setError(null);
    setQuestions([]); // Clear old questions
    setIsLoadingQuestions(true); // Set loading state
    // Refetch questions using existing lesson state and current API key
    await fetchQuestions(lesson.content, apiKey);
  };


   if (lesson === undefined || apiKey === null) { // Initial loading state (includes API key check)
     return (
         <div className="flex flex-col items-center justify-center min-h-screen bg-transparent p-4"> {/* Transparent background */}
             {/* Skeleton Card with Glassmorphism */}
             <Card className="w-full max-w-lg glassmorphism-card">
                 <CardHeader>
                     <Skeleton className="h-8 w-3/4 mb-2 bg-muted/50" />
                     <Skeleton className="h-4 w-1/2 bg-muted/50" />
                 </CardHeader>
                 <CardContent className="space-y-4 min-h-[250px] flex flex-col justify-center">
                      <Skeleton className="h-6 w-full bg-muted/50" />
                      <Skeleton className="h-10 w-full bg-muted/50" />
                      <Skeleton className="h-10 w-full bg-muted/50" />
                      <Skeleton className="h-10 w-full bg-muted/50" />
                      <Skeleton className="h-10 w-full bg-muted/50" />
                 </CardContent>
                 <CardFooter className="flex justify-between border-t border-border/50 pt-4">
                     <Skeleton className="h-10 w-24 bg-muted/50" />
                     <Skeleton className="h-10 w-24 bg-muted/50" />
                 </CardFooter>
             </Card>
         </div>
     );
   }

   if (lesson === null) {
       // notFound() should have been called in useEffect, but this is a safeguard
       return <p>Lección no encontrada.</p>;
   }


   const currentModule = getModule(moduleId);


   return (
     <div className="flex flex-col items-center justify-center min-h-screen bg-transparent p-4 md:p-8"> {/* Transparent background */}
         {/* Header outside the card */}
         <div className="w-full max-w-2xl flex justify-between items-center mb-4 px-2">
             <div className="hidden md:block">
                <Breadcrumbs items={[{label: 'Cursos', href: '/courses'}, {label: currentModule?.title?.replace(/Módulo [\w-]+: /, '') || 'Módulo', href: `/module/${moduleId}`}, {label: lesson?.title || 'Quiz'}]} />
             </div>
             <Button variant="ghost" size="icon" onClick={() => router.push(`/module/${moduleId}`)} className="text-foreground/80 hover:text-foreground">
                <ArrowLeft className="h-5 w-5" />
             </Button>
             <h1 className="text-xl md:text-2xl font-bold text-center text-primary truncate px-2">
                 Quiz: {lesson?.title}
             </h1>
             {/* API Key Dialog Trigger */}
             <div className="flex items-center gap-2">
                 <AlertDialog open={showApiKeyDialog} onOpenChange={setShowApiKeyDialog}>
                    <AlertDialogTrigger asChild>
                         <Button variant="ghost" size="icon" aria-label="Configurar API Key">
                             <KeyRound className={cn("h-5 w-5", apiKey ? "text-green-500" : "text-destructive")} />
                         </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="glassmorphism-card">
                         <AlertDialogHeader>
                            <AlertDialogTitle>Configurar Google Generative AI API Key</AlertDialogTitle>
                            <AlertDialogDescription>
                               Necesitas una API Key de Google AI Studio (o Google Cloud con la API habilitada) para generar el quiz.
                               Puedes obtener una en <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline text-primary">Google AI Studio</a>.
                               Tu clave se guardará localmente en tu navegador.
                            </AlertDialogDescription>
                         </AlertDialogHeader>
                         <div className="py-4">
                            <Input
                                 type="password"
                                 placeholder="Introduce tu API Key..."
                                 value={apiKeyInput}
                                 onChange={(e) => setApiKeyInput(e.target.value)}
                                 className="w-full"
                             />
                             {apiKey && (
                                  <p className="text-xs text-muted-foreground mt-2">
                                      API Key detectada (guardada localmente). Puedes actualizarla o eliminarla.
                                  </p>
                             )}
                             {!apiKey && apiKey !== null && (
                                  <p className="text-xs text-destructive mt-2">
                                      No se ha configurado ninguna API Key.
                                  </p>
                             )}
                         </div>
                         <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => setApiKeyInput(apiKey || '')}>Cancelar</AlertDialogCancel>
                            {apiKey && <Button variant="destructive" onClick={handleClearApiKey}>Eliminar Key</Button>}
                            <AlertDialogAction onClick={handleSaveApiKey} disabled={!apiKeyInput.trim()}>
                                Guardar{apiKey && ' Nueva'} Key
                            </AlertDialogAction>
                         </AlertDialogFooter>
                    </AlertDialogContent>
                 </AlertDialog>
                 <ThemeToggle />
             </div>
         </div>

        {/* Quiz Card with Glassmorphism */}
        <Card className="w-full max-w-2xl glassmorphism-card overflow-hidden">
           <CardHeader className="border-b border-border/50 pb-4 px-6 pt-6">
                {quizFinished ? (
                    <p className="text-center text-lg text-muted-foreground">
                         Puntaje Final: <span className="font-bold text-primary">{score}</span> de {questions.length} ({questions.length > 0 ? Math.round((score / questions.length) * 100) : 0}%)
                     </p>
                ) : questions.length > 0 ? (
                    <div className="flex items-center justify-between gap-4">
                         <p className="text-sm text-muted-foreground whitespace-nowrap">
                            Pregunta {currentQuestionIndex + 1} de {questions.length}
                         </p>
                        <Progress value={progressValue} className="w-full h-2 bg-muted/30 [&>div]:bg-primary" aria-label={`Progreso del quiz: ${Math.round(progressValue)}%`} />
                    </div>
                ) : (
                    // Show loading or error state related to questions
                    <p className="text-center text-muted-foreground">
                        {isLoadingQuestions ? 'Cargando quiz...' : (error || 'No hay preguntas disponibles.')}
                    </p>
                )}
           </CardHeader>

           <CardContent className="p-6 min-h-[350px] flex flex-col justify-center"> {/* Adjusted min height */}
             {isLoadingQuestions ? (
                <div className="flex flex-col items-center justify-center space-y-4 h-full text-center">
                   <Loader2 className="h-10 w-10 animate-spin text-primary" />
                   <p className="text-muted-foreground">Generando preguntas basadas en la lección...</p>
                </div>
              ) : error ? (
                  <Alert variant="destructive" className="bg-destructive/10 border-destructive/30">
                     <XCircle className="h-4 w-4" />
                     <AlertTitle>Error al Generar Quiz</AlertTitle>
                     <AlertDescription>
                        {error}
                        {error.includes("API Key") && (
                             <Button variant="link" size="sm" className="p-0 h-auto ml-1" onClick={() => setShowApiKeyDialog(true)}>
                                Configurar API Key
                             </Button>
                        )}
                     </AlertDescription>
                  </Alert>
              ) : quizFinished ? (
                <div className="text-center space-y-6">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto"/>
                  <h2 className="text-2xl font-semibold">¡Quiz Completado!</h2>
                  {/* Score is now shown in header */}
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                    <Button onClick={handleRetakeQuiz}>
                      <RefreshCw className="mr-2 h-4 w-4" /> Intentar de Nuevo
                    </Button>
                    <Button variant="outline" asChild>
                       <Link href={`/module/${moduleId}`}>
                         <BookOpen className="mr-2 h-4 w-4" /> Volver al Módulo
                       </Link>
                    </Button>
                    <Button variant="outline" asChild>
                       <Link href={`/module/${moduleId}/lesson/${lessonId}/chat`}>
                         <MessageSquare className="mr-2 h-4 w-4" /> Ir al Tutor AI
                       </Link>
                    </Button>
                  </div>
                </div>
              ) : currentQuestion ? (
                <div className="space-y-6">
                  <p className="text-lg font-medium leading-relaxed text-center md:text-left">
                    {/* {currentQuestionIndex + 1}. */} {currentQuestion.question}
                  </p>
                  <RadioGroup
                    value={selectedAnswerIndex !== null ? selectedAnswerIndex.toString() : undefined} // Ensure value is string or undefined
                    onValueChange={(value) => setSelectedAnswerIndex(parseInt(value))}
                    disabled={answerState !== 'unanswered'}
                    className="space-y-3"
                  >
                    {currentQuestion.options.map((option, index) => {
                      const isSelected = selectedAnswerIndex === index;
                      const isCorrect = currentQuestion.correctAnswerIndex === index;
                      let itemClass = "border-border/40 bg-background/50 hover:bg-accent/60"; // Base style
                      let indicatorIcon = null;

                       if (answerState !== 'unanswered') {
                           if (isCorrect) {
                             itemClass = "border-green-500/50 ring-1 ring-green-500/30 bg-green-500/10"; // Reduced ring intensity
                             if (isSelected || answerState === 'incorrect') {
                                 indicatorIcon = <CheckCircle className="h-5 w-5 text-green-600" />;
                             }
                           } else if (isSelected && answerState === 'incorrect') {
                               itemClass = "border-red-500/50 ring-1 ring-red-500/30 bg-red-500/10"; // Reduced ring intensity
                               indicatorIcon = <XCircle className="h-5 w-5 text-red-600" />;
                           } else {
                               // Dim non-selected, non-correct options when an answer is submitted
                               itemClass = "border-border/30 bg-background/30 opacity-70";
                           }
                       } else if (isSelected) {
                           itemClass = 'bg-accent/70 border-primary/50 ring-1 ring-primary'; // Reduced ring intensity
                       }


                      return (
                        <Label
                          key={index}
                          htmlFor={`option-${index}`}
                          className={cn(
                            `flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all duration-200 `,
                            itemClass,
                            answerState !== 'unanswered' ? 'cursor-default' : 'hover:shadow-md'
                            )}
                        >
                          <span className="flex-1 pr-4 text-sm md:text-base break-words">{option}</span>
                           <div className="flex items-center space-x-2 pl-2">
                               {indicatorIcon}
                               <RadioGroupItem
                                   value={index.toString()}
                                   id={`option-${index}`}
                                   className={cn(
                                       `border-primary/70 transition-opacity duration-200`,
                                       indicatorIcon ? 'opacity-0 w-0 h-0 absolute' : 'w-4 h-4' // Hide radio visually but keep for selection if icon shown
                                    )}
                                />
                           </div>

                        </Label>
                      );
                    })}
                  </RadioGroup>

                   {answerState === 'correct' && (
                       <Alert variant="default" className="bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-300 animate-in fade-in duration-300">
                           <CheckCircle className="h-4 w-4" />
                           <AlertTitle>¡Correcto!</AlertTitle>
                       </Alert>
                   )}
                   {answerState === 'incorrect' && (
                       <Alert variant="destructive" className="bg-destructive/10 border-destructive/30 animate-in fade-in duration-300">
                           <XCircle className="h-4 w-4" />
                           <AlertTitle>Incorrecto</AlertTitle>
                            {/* Show correct answer clearly */}
                            <AlertDescription className="mt-1">
                                Respuesta correcta: <span className="font-semibold">{currentQuestion.options[currentQuestion.correctAnswerIndex]}</span>
                           </AlertDescription>
                       </Alert>
                   )}

                </div>
              ) : (
                 <p className="text-center text-muted-foreground h-full flex items-center justify-center">No hay preguntas disponibles para este quiz.</p>
              )}
           </CardContent>

            {/* Footer remains consistent */}
            {!isLoadingQuestions && !error && questions.length > 0 && !quizFinished && (
                 <CardFooter className="border-t border-border/50 pt-6 flex justify-end px-6 pb-6">
                   {answerState === 'unanswered' ? (
                     <Button onClick={handleAnswerSubmit} disabled={selectedAnswerIndex === null}>
                       Comprobar Respuesta
                     </Button>
                   ) : (
                     <Button onClick={handleNextQuestion}>
                       {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
                     </Button>
                   )}
                 </CardFooter>
             )}
             {/* Error Footer */}
             {error && !isLoadingQuestions && (
                 <CardFooter className="border-t border-border/50 pt-6 flex justify-center px-6 pb-6 gap-2">
                       {/* Button to retry fetching questions */}
                       <Button onClick={handleRetakeQuiz} variant="secondary">
                            <RefreshCw className="mr-2 h-4 w-4" /> Intentar Generar Quiz de Nuevo
                       </Button>
                      <Button variant="outline" asChild>
                         <Link href={`/module/${moduleId}`}>
                             <BookOpen className="mr-2 h-4 w-4" /> Volver al Módulo
                         </Link>
                      </Button>
                 </CardFooter>
             )}
        </Card>
         {/* Back to lesson chat link (Always show if lesson exists) */}
         {lesson && (
            <div className="mt-4 text-center">
                <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary">
                    <Link href={`/module/${moduleId}/lesson/${lessonId}/chat`}>
                        <MessageSquare className="mr-1 h-3 w-3" /> Volver al Tutor AI
                    </Link>
                </Button>
            </div>
          )}
     </div>
   );
}

     