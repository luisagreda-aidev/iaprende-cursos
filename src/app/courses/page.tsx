
// src/app/courses/page.tsx
'use client';

/**
 * @fileoverview This file defines the courses page, which displays a list of available
 * learning modules. It includes functionality for filtering and searching courses.
 */

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { modules, Module } from '@/data/modules'; // Import Module type
import { Bot } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton

// Define course categories and difficulties
const courseCategories = Array.from(new Set(['All', ...modules.map(m => m.category)]));
const difficultyLevels = Array.from(new Set(['All', ...modules.map(m => m.difficulty)]));

// Category-based styling
const categoryColors: Record<string, string> = {
  'IA y Machine Learning': 'border-primary/50 bg-primary/5',
  'Python': 'border-green-500/50 bg-green-500/5',
  'Matemáticas': 'border-red-500/50 bg-red-500/5',
  'LLMs': 'border-purple-500/50 bg-purple-500/5',
  'RAG': 'border-yellow-500/50 bg-yellow-500/5',
  'Fundamentos': 'border-blue-500/50 bg-blue-500/5',
  'Avanzado': 'border-orange-500/50 bg-orange-500/5',
  'All': 'border-muted/50 bg-muted/5',
};

// Difficulty-based styling
const difficultyStyles: Record<string, string> = {
  'Principiante': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Intermedio': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'Avanzado': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

/**
 * The main component for the courses page.
 * It handles the state for filtering and searching, and renders the list of courses.
 * @returns {JSX.Element} The rendered courses page.
 */
export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Filter modules based on search term, category, and difficulty
  const filteredModules = useMemo(() => modules.filter(module => {
    const searchRegex = new RegExp(searchTerm, 'i');
    const matchesSearch = searchRegex.test(module.title) || searchRegex.test(module.description);
    const matchesCategory = selectedCategory === 'All' || module.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || module.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  }), [searchTerm, selectedCategory, selectedDifficulty]);

  if (!isClient) { // Show loader while rendering on server/before hydration
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
         <Skeleton className="w-16 h-16 rounded-full bg-primary/20 animate-pulse" />
         <span className="ml-4 text-muted-foreground">Cargando cursos...</span>
      </div>
    );
  }

  // Render the courses page (no auth check needed)
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
       <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur px-6 shadow-sm">
         {/* Logo/Brand */}
         <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
           <Bot className="h-6 w-6 text-primary" />
           <h1 className="text-xl font-semibold hidden sm:block">IAprende</h1>
         </Link>

         {/* Search Input */}
         <div className="flex-1 max-w-md mx-auto">
           <Input
             type="search"
             placeholder="Buscar curso..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full"
           />
         </div>

         {/* Theme Toggle */}
         <div className="flex items-center gap-4">
           <ThemeToggle />
           {/* Removed Logout Button */}
         </div>
       </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row p-6 md:p-10 gap-6">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 lg:w-72 flex-shrink-0 space-y-6">
           <Card className="glassmorphism-card">
             <CardHeader>
               <CardTitle className="text-lg">Filtros</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               {/* Category Filter */}
               <div>
                 <label htmlFor="category-select" className="block text-sm font-medium text-muted-foreground mb-1">Categoría</label>
                 <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                   <SelectTrigger id="category-select">
                     <SelectValue placeholder="Selecciona categoría" />
                   </SelectTrigger>
                   <SelectContent className="glassmorphism-card">
                     {courseCategories.map(category => (
                       <SelectItem key={category} value={category}>{category}</SelectItem>
                     ))}
                   </SelectContent>
                 </Select>
               </div>
               {/* Difficulty Filter */}
               <div>
                 <label htmlFor="difficulty-select" className="block text-sm font-medium text-muted-foreground mb-1">Dificultad</label>
                 <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                   <SelectTrigger id="difficulty-select">
                     <SelectValue placeholder="Selecciona dificultad" />
                   </SelectTrigger>
                   <SelectContent className="glassmorphism-card">
                     {difficultyLevels.map(level => (
                       <SelectItem key={level} value={level}>{level}</SelectItem>
                     ))}
                   </SelectContent>
                 </Select>
               </div>
             </CardContent>
           </Card>
        </aside>

        {/* Course Grid */}
        <div className="flex-1 overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Cursos Disponibles</h2>
          {filteredModules.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredModules.map(module => {
                const categoryColorClass = categoryColors[module.category] || categoryColors['All'];
                const difficultyClass = difficultyStyles[module.difficulty] || '';
                return (
                  <Card key={module.id} className={cn(
                    "glassmorphism-card",
                    "border",
                    categoryColorClass,
                    "hover:shadow-lg hover:border-primary/70 transition-all duration-200 flex flex-col"
                  )}>
                    <CardHeader>
                      {module.difficulty && (
                        <span className={cn(
                          "text-xs font-medium px-2.5 py-0.5 rounded-full self-start mb-2",
                          difficultyClass
                        )}>
                          {module.difficulty}
                        </span>
                      )}
                      <CardTitle className="text-lg">{module.title.replace(/Módulo [\w-]+: /, 'Curso de ')}</CardTitle>
                      <CardDescription className="text-muted-foreground text-sm line-clamp-2">{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-end pt-4">
                      <Button asChild className="w-full mt-auto">
                        <Link href={`/module/${module.id}`}>
                          Ir al curso
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 border border-dashed rounded-lg bg-card/50">
              <p className="text-muted-foreground">No se encontraron cursos con los filtros aplicados.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
