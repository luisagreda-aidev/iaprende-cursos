"use client"

// Temporarily commented out for basic functionality
// This file contains chart components that require recharts
// For now, we'll provide placeholder exports

export const ChartContainer = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

export const ChartTooltip = () => null;
export const ChartTooltipContent = () => null;
export const ChartLegend = () => null;
export const ChartLegendContent = () => null;

// Placeholder for chart config
export type ChartConfig = Record<string, any>;