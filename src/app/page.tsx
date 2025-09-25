
// src/app/page.tsx - Enhanced Landing Page
'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { BookOpen, Bot, Zap, BarChart, BrainCircuit, MessageSquare, Star, ArrowRight, Quote, CheckSquare } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-30 w-full px-4 sm:px-6 lg:px-8 border-b bg-background/80 backdrop-blur shadow-sm">
                <div className="container mx-auto flex h-14 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                        <Bot className="h-6 w-6 text-primary" />
                        <h1 className="text-xl font-semibold">IAprende</h1>
                    </Link>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Button asChild>
                            <Link href="/courses">Comenzar a Aprender</Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative py-20 md:py-32 container mx-auto text-center">
                    <div className="absolute inset-0 opacity-10 dark:opacity-5 overflow-hidden -z-10">
                        {/* Optional background patterns */}
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-teal-400">
                        Transforma tu Aprendizaje de IA
                    </h2>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        Sumérgete en el mundo de la Inteligencia Artificial con un <strong>tutor AI personalizado</strong> que responde tus dudas y <strong>quizzes inteligentes</strong> que validan tu conocimiento.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button size="lg" asChild className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                            <Link href="/courses">Empieza a Aprender Gratis</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="#features">Explorar Características</Link>
                        </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 font-semibold">
                        Acceso inmediato. Sin necesidad de registro.
                    </p>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="py-16 md:py-24 bg-muted/40">
                    <div className="container mx-auto px-4">
                        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">Tu Viaje de Aprendizaje en 3 Pasos</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            {/* Step 1 */}
                            <div className="flex flex-col items-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                                    <BookOpen className="h-8 w-8 text-primary" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">1. Elige un Curso</h4>
                                <p className="text-muted-foreground">Explora nuestra biblioteca de cursos, desde los fundamentos de Python hasta redes neuronales avanzadas.</p>
                            </div>
                            {/* Step 2 */}
                            <div className="flex flex-col items-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                                    <MessageSquare className="h-8 w-8 text-primary" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">2. Aprende con tu Tutor AI</h4>
                                <p className="text-muted-foreground">¿Atascado? Pide explicaciones, ejemplos de código o profundiza en cualquier tema con tu asistente personal.</p>
                            </div>
                            {/* Step 3 */}
                            <div className="flex flex-col items-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                                    <CheckSquare className="h-8 w-8 text-primary" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">3. Valida tu Conocimiento</h4>
                                <p className="text-muted-foreground">Refuerza lo aprendido con quizzes generados por IA al final de cada lección para asegurar tu progreso.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">¿Por qué IAprende?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard
                                icon={<BrainCircuit className="h-8 w-8 text-primary" />}
                                title="Tutor AI Personalizado"
                                description="Resuelve dudas al instante, pide ejemplos de código y obtén explicaciones a medida dentro de cada lección."
                            />
                            <FeatureCard
                                icon={<Zap className="h-8 w-8 text-primary" />}
                                title="Quizzes Inteligentes"
                                description="Evalúa tu comprensión con cuestionarios únicos generados por IA, adaptados al contenido de cada lección."
                            />
                            <FeatureCard
                                icon={<BookOpen className="h-8 w-8 text-primary" />}
                                title="Contenido Estructurado"
                                description="Módulos organizados lógicamente, desde fundamentos hasta temas avanzados como Transformers y PyTorch."
                            />
                            <FeatureCard
                                icon={<BarChart className="h-8 w-8 text-primary" />}
                                title="Aprendizaje Práctico"
                                description="Fragmentos de código en Python, Pandas, Scikit-learn y Keras integrados directamente en las explicaciones."
                            />
                            <FeatureCard
                                icon={<Star className="h-8 w-8 text-primary" />}
                                title="Simple y Directo"
                                description="Accede a todo el contenido al instante. Sin registros, sin fricciones, solo aprendizaje."
                            />
                            <FeatureCard
                                icon={<ArrowRight className="h-8 w-8 text-primary" />}
                                title="Ruta de Aprendizaje Clara"
                                description="Sigue una ruta guiada en cada lección para construir tu conocimiento de manera progresiva y ordenada."
                            />
                        </div>
                    </div>
                </section>

                {/* Testimonial Section */}
                <section className="py-16 md:py-24 bg-primary/5">
                    <div className="container mx-auto px-4 text-center">
                        <Quote className="h-12 w-12 text-primary/50 mx-auto mb-4" />
                        <blockquote className="max-w-3xl mx-auto text-xl md:text-2xl font-medium text-foreground">
                            "La combinación del tutor AI y los quizzes al final de cada lección es increíble. Realmente siento que no solo aprendo, sino que entiendo y retengo la información."
                        </blockquote>
                        <footer className="mt-6">
                            <p className="text-base font-semibold text-primary">Estudiante de Desarrollo</p>
                            <p className="text-sm text-muted-foreground">Usuario de IAprende</p>
                        </footer>
                    </div>
                </section>
                
                {/* Technologies Section */}
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4 text-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">Tecnologías que Aprenderás</h3>
                        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">Desde el lenguaje de programación hasta los frameworks de Deep Learning más potentes.</p>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
                            {['Python', 'Pandas', 'Scikit-learn', 'Keras 3', 'TensorFlow', 'PyTorch', 'Transformers', 'LangChain', 'Next.js'].map(tech => (
                                <div key={tech} className="font-semibold text-lg text-muted-foreground bg-muted/50 px-4 py-2 rounded-md border border-border/50 transition-all hover:bg-primary/10 hover:text-primary hover:border-primary/20">
                                    {tech}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="py-16 md:py-24 container mx-auto text-center bg-gradient-to-t from-primary/5 via-transparent to-transparent">
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">Comienza tu Viaje en la IA Hoy</h3>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                        Da el primer paso hacia el dominio de la Inteligencia Artificial. Los cursos son gratuitos y de acceso inmediato.
                    </p>
                    <Button size="lg" asChild className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                        <Link href="/courses">
                            Explorar Todos los Cursos <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </section>
            </main>

            {/* Footer */}
            <footer className="py-6 border-t bg-muted/20">
                <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
                    © {new Date().getFullYear()} IAprende. Todos los derechos reservados. Creado con IA.
                </div>
            </footer>
        </div>
    );
}

// Helper component for Feature Cards to avoid repetition
const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="p-6 rounded-lg bg-card/50 glassmorphism-card border border-border/20 shadow-sm text-center flex flex-col items-center">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            {icon}
        </div>
        <h4 className="text-xl font-semibold mb-2">{title}</h4>
        <p className="text-muted-foreground">{description}</p>
    </div>
);
