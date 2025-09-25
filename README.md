# Academia IA

Academia IA is a web-based application that leverages AI to provide a personalized learning experience. It offers an AI tutor chatbot and a quiz generation feature to help users learn and test their knowledge on various topics.

## Autor

Este proyecto fue desarrollado por **Luis Agreda**, ML/AI Engineer.

- **LinkedIn:** [https://www.linkedin.com/in/luis-agreda-artificial-intelligence-engineer/](https://www.linkedin.com/in/luis-agreda-artificial-intelligence-engineer/)

## Architecture

The application is built using a modern web development stack:

*   **Frontend:** The frontend is built with [Next.js](https://nextjs.org/), a React framework for building server-side rendered and statically generated web applications. It uses [Tailwind CSS](https://tailwindcss.com/) for styling and [Shadcn UI](https://shadcn.dev/) for UI components.
*   **Backend:** The backend is powered by [Next.js API routes](https://nextjs.org/docs/api-routes/introduction), which are serverless functions that handle API requests.
*   **AI:** The AI functionalities are implemented using the [Vercel AI SDK](https://sdk.vercel.ai/docs) and custom AI flows.

### Main Components

*   **AI Tutor Chatbot:** An interactive chatbot that provides explanations, answers questions, and guides users through their learning process.
*   **Quiz Generation:** A feature that automatically generates quiz questions based on the user's input or a given topic.

## Functionalities

*   **AI Tutor Chatbot:**
    *   Engage in natural conversations with the AI tutor.
    *   Ask questions and get instant explanations.
    *   Receive personalized guidance and support.
*   **Quiz Generation:**
    *   Generate multiple-choice quiz questions on any topic.
    *   Get immediate feedback on your answers.
    *   Review your performance and track your progress.

## Flow Diagrams

### AI Tutor Chatbot

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant AI

    User->>Frontend: Sends a message
    Frontend->>Backend: Sends the message to the AI tutor API
    Backend->>AI: Processes the message using the AI tutor flow
    AI-->>Backend: Returns the AI's response
    Backend-->>Frontend: Streams the response back to the frontend
    Frontend-->>User: Displays the AI's response
```

### Quiz Generation

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant AI

    User->>Frontend: Requests to generate a quiz
    Frontend->>Backend: Sends the quiz generation request
    Backend->>AI: Generates quiz questions using the quiz generation flow
    AI-->>Backend: Returns the generated quiz questions
    Backend-->>Frontend: Sends the quiz questions to the frontend
    Frontend-->>User: Displays the quiz
```

## License

This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

## Guía de Despliegue

Sigue estos pasos para desplegar y ejecutar la aplicación en tu entorno local o en un servidor.

### Prerrequisitos

- [Node.js](https://nodejs.org/) (versión 18.x o superior)
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), o [pnpm](https://pnpm.io/)

### 1. Instalación

Clona el repositorio y navega al directorio del proyecto:

```bash
git clone https://github.com/tu-usuario/academia-ia-master.git
cd academia-ia-master
```

Instala las dependencias:

```bash
npm install
# O si usas yarn:
# yarn install
# O si usas pnpm:
# pnpm install
```

### 2. Configuración de Variables de Entorno

La aplicación está diseñada para que el usuario final proporcione su propia API Key de Google Generative AI directamente en la interfaz. Esto significa que **no es necesario** configurar un archivo `.env.local` para que la aplicación funcione.

Este enfoque es más seguro y escalable, ya que no expones tus propias claves de API y el uso se distribuye entre los usuarios.

### 3. Ejecutar en Modo Desarrollo

Para iniciar el servidor de desarrollo, ejecuta:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

### 4. Compilar para Producción

Para compilar la aplicación para producción, ejecuta:

```bash
npm run build
```

Este comando generará una versión optimizada de la aplicación en el directorio `.next`.

### 5. Ejecutar en Modo Producción

Después de compilar, puedes iniciar el servidor de producción con:

```bash
npm run start
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### Despliegue Recomendado: Vercel

La forma más sencilla de desplegar una aplicación Next.js es utilizando [Vercel](https://vercel.com/), la plataforma creada por los mismos desarrolladores de Next.js.

1.  **Haz un fork** de este repositorio en tu cuenta de GitHub/GitLab.
2.  Regístrate en [Vercel](https://vercel.com/signup) con tu cuenta de Git.
3.  Crea un nuevo proyecto en Vercel e importa el repositorio del que hiciste fork.
4.  Vercel detectará automáticamente que es un proyecto Next.js y configurará los comandos de `build` y `start` por ti.
5.  **¡Despliega!** Tu aplicación estará online en una URL global en cuestión de minutos, sin necesidad de configurar variables de entorno en la plataforma.
