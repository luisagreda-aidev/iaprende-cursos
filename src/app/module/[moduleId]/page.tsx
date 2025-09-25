
import Link from 'next/link';
import { notFound } from 'next/navigation';

/**
 * @fileoverview This file defines the main page for a specific learning module.
 * It displays the module's lessons and progress, and provides navigation to the
 * chat and quiz sections for each lesson.
 */

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'; // Added CardContent import
import { Button } from '@/components/ui/button';
import { modules, getModule } from '@/data/modules';
import { getModuleProgress, isLessonCompleted } from '@/lib/progress';
import { BookOpen, ChevronRight, MessageSquare, HelpCircle, Bot, Home, CheckSquare, Minus } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { cn } from '@/lib/utils'; // Import cn utility
import { ScrollArea } from '@/components/ui/scroll-area'; // Import ScrollArea

type ModulePageProps = {
  params: {
    moduleId: string;
  };
};

/**
 * The main component for the module page.
 * It fetches the module data, calculates the user's progress, and renders the page layout.
 * @param {ModulePageProps} props - The props for the component, including the module ID.
 * @returns {Promise<JSX.Element>} A promise that resolves to the rendered module page.
 */
export default async function ModulePage({ params }: { params: { moduleId: string } }) {
  const { moduleId } = await params;
  const module = getModule(moduleId);

  if (!module) {
    notFound();
  }

  const lessonIds = module.lessons.map(l => l.id);
  const progress = getModuleProgress(moduleId, lessonIds);

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="grid min-h-screen md:grid-cols-[auto_1fr]">
        {/* Apply glassmorphism to Sidebar */}
        <Sidebar className="relative bg-gradient-to-b from-background/95 to-background/80 backdrop-blur-xl border-r border-border/20 shadow-2xl group-data-[collapsible=icon]:bg-transparent"> {/* Match chat sidebar visual style */}
           <SidebarHeader className="p-4 border-b border-sidebar-border/50 flex justify-between items-center bg-gradient-to-r from-primary/5 to-primary/10 backdrop-blur-sm">
              <Link href="/courses" className="flex items-center gap-2 text-sidebar-foreground hover:text-primary transition-colors group-data-[collapsible=icon]:hidden">
                <Home className="h-5 w-5 text-primary" />
                <h1 className="text-lg font-semibold">Cursos</h1>
              </Link>
              {/* Icon link for collapsed state */}
               <Link href="/courses" className="hidden items-center gap-2 text-sidebar-foreground hover:text-primary transition-colors group-data-[collapsible=icon]:flex">
                    <Home className="h-6 w-6 text-primary" />
                    <span className="sr-only">Cursos</span>
               </Link>
               <SidebarTrigger className="md:hidden" /> {/* Trigger for mobile */}
               {/* Desktop trigger should always be visible */}
               <SidebarTrigger className="hidden md:block" />
          </SidebarHeader>

          {/* Sidebar Content now shows lessons of the current module */}
          <SidebarContent className="flex-1 overflow-hidden">
            {/* Progress indicator similar to chat */}
            <div className="px-4 py-3 bg-gradient-to-r from-primary/5 to-transparent border-b border-sidebar-border/30">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>Progreso</span>
                <span>{progress.completed}/{progress.total}</span>
              </div>
              <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress.percent}%` }} />
              </div>
            </div>
            <ScrollArea className="h-full">
              <div className="p-2 group-data-[collapsible=icon]:p-1 transition-all duration-300 ease-in-out">
                 {/* Module Title when expanded */}
                <div className="px-2 pb-2 group-data-[collapsible=icon]:hidden">
                    <h2 className="text-sm font-semibold text-primary uppercase tracking-wider truncate" title={module.title}>
                        {module.title.replace(/Módulo [\w-]+: /, '')}
                    </h2>
                 </div>

                {/* Accordion for Lessons */}
                 <Accordion type="single" collapsible className="w-full group-data-[collapsible=icon]:hidden">
                   {module.lessons.map((lesson, index) => (
                     <AccordionItem key={lesson.id} value={`lesson-${lesson.id}`}>
                       <AccordionTrigger className="text-sm hover:no-underline hover:bg-card/60 rounded-md px-2 py-1.5 justify-between font-normal border border-border/20">
                          <span className="truncate flex-1 text-left min-w-0" title={`Lección ${index + 1}: ${lesson.title}`}>Lección {index + 1}: {lesson.title}</span>
                       </AccordionTrigger>
                       <AccordionContent className="pl-4 pr-1 pb-1 border-l border-sidebar-border/30 ml-2 mt-1">
                         {/* Optional: Description or Summary */}
                         {/* <p className="text-xs text-muted-foreground mb-2">Resumen de la lección...</p> */}

                         {/* Learning Path / Sub-topics */}
                          {lesson.learningPath && lesson.learningPath.length > 0 && (
                            <div className="mt-2 mb-3 space-y-1">
                              <h4 className="text-xs font-semibold text-muted-foreground mb-1">Temas:</h4>
                              <ul className="list-none space-y-1">
                                {lesson.learningPath.map((topic, topicIndex) => (
                                  <li key={topicIndex} className="flex items-center gap-1.5 text-xs text-sidebar-foreground/80 min-w-0">
                                    <Minus className="h-3 w-3 text-primary/50 flex-shrink-0" />
                                    <span className="truncate flex-1 min-w-0" title={topic}>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-2 text-xs text-muted-foreground">
                                {isLessonCompleted(moduleId, lesson.id) ? 'Estado: Completado' : 'Estado: Pendiente'}
                              </div>
                            </div>
                          )}

                         {/* Links to Chat and Quiz */}
                         <div className="flex flex-col sm:flex-row gap-1.5 mt-2">
                           <Button asChild variant="secondary" size="sm" className="w-full justify-start h-auto py-1 px-2 text-xs">
                             <Link href={`/module/${moduleId}/lesson/${lesson.id}/chat`}>
                               <MessageSquare className="mr-1.5 h-3 w-3" /> Iniciar Tutor AI
                             </Link>
                           </Button>
                           {lesson.quizId && (
                             <Button asChild variant="outline" size="sm" className="w-full justify-start h-auto py-1 px-2 text-xs">
                               <Link href={`/module/${moduleId}/lesson/${lesson.id}/quiz`}>
                                 <CheckSquare className="mr-1.5 h-3 w-3" /> Hacer Quiz
                               </Link>
                             </Button>
                           )}
                         </div>
                       </AccordionContent>
                     </AccordionItem>
                   ))}
                 </Accordion>

                {/* Icon-only view for collapsed sidebar */}
                <div className="hidden flex-col gap-1 group-data-[collapsible=icon]:flex">
                    {module.lessons.map((lesson, index) => (
                        <SidebarMenuItem key={lesson.id}>
                         <SidebarMenuButton
                            asChild
                            tooltip={{ children: `Lección ${index + 1}: ${lesson.title}`, side: 'right' }}
                            className="justify-center p-2 h-9 w-9"
                         >
                            <Link href={`/module/${moduleId}/lesson/${lesson.id}/chat`}>
                                <BookOpen />
                                <span className="sr-only">Lección {index + 1}</span>
                            </Link>
                         </SidebarMenuButton>
                        </SidebarMenuItem>
                     ))}
                 </div>

              </div>
            </ScrollArea>
          </SidebarContent>

           {/* Sidebar Footer with ThemeToggle */}
           <div className="p-4 mt-auto border-t border-sidebar-border/50 flex justify-center">
              <ThemeToggle />
           </div>
        </Sidebar>

        {/* Main content area wrapped in SidebarInset */}
        <SidebarInset className="flex flex-col bg-background overflow-hidden"> {/* Use flex flex-col and overflow-hidden */}
           {/* Header for main content area */}
            <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur px-6 shadow-sm flex-shrink-0"> {/* Added flex-shrink-0 */}
                {/* Mobile Sidebar Trigger */}
                <div className="md:hidden">
                     <SidebarTrigger aria-label="Abrir/Cerrar menú lateral" />
                </div>
                {/* Module Title + Breadcrumbs */}
                <div className="flex-1 overflow-hidden">
                  <div className="hidden md:flex items-center justify-between mb-0.5">
                    <Breadcrumbs items={[{label: 'Cursos', href:'/courses'}, {label: module.title.replace(/Módulo [\w-]+: /, '')}]}/>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">Progreso: {progress.completed}/{progress.total} ({progress.percent}%)</span>
                  </div>
                  <h2 className="text-lg font-semibold text-foreground truncate" title={module.title.replace(/Módulo [\w-]+: /, '')}>{module.title.replace(/Módulo [\w-]+: /, '')}</h2>
                </div>
                 {/* Removed ThemeToggle from here, it's in the sidebar footer */}
            </header>
          {/* Scrollable main content area */}
           <ScrollArea className="flex-1 overflow-y-auto"> {/* Ensure vertical scroll */}
              <div className="p-6 md:p-10">
                 {/* Module Header Card */}
                <Card className="mb-6 glassmorphism-card">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-primary">{module.title.replace(/Módulo [\w-]+: /, '')}</CardTitle>
                    <CardDescription className="text-muted-foreground">{module.description}</CardDescription>
                  </CardHeader>
                </Card>

                {/* Grid for Lesson Cards */}
                 <h3 className="text-xl font-semibold mb-4 text-primary">Lecciones del Curso</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {module.lessons.map((lesson, index) => (
                     // Lesson Card with glassmorphism
                    <Card key={lesson.id} className="hover:shadow-lg transition-shadow duration-200 glassmorphism-card flex flex-col"> {/* Added flex flex-col */}
                      <CardHeader>
                        <CardTitle className="text-lg font-semibold truncate" title={`Lección ${index + 1}: ${lesson.title}`}>Lección {index + 1}: {lesson.title}</CardTitle>
                      </CardHeader>
                       {/* Use flex-grow to push footer down */}
                      <CardContent className="flex flex-col space-y-3 pt-0 flex-grow justify-end"> {/* Added flex-grow and justify-end */}
                         {/* Ensure Button uses asChild with Link */}
                         <Button asChild variant="outline" className="w-full">
                           <Link href={`/module/${moduleId}/lesson/${lesson.id}/chat`}>
                             <MessageSquare className="mr-2 h-4 w-4" />
                             Iniciar Tutor AI
                           </Link>
                         </Button>
                        {lesson.quizId && (
                           <Button asChild className="w-full">
                             <Link href={`/module/${moduleId}/lesson/${lesson.id}/quiz`}>
                               <HelpCircle className="mr-2 h-4 w-4" />
                               Hacer Quiz
                             </Link>
                           </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
           </ScrollArea>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
