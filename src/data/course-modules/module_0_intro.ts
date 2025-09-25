
import type { Module } from '@/data/modules';

export const module_0_intro: Module = {
  id: "0",
  title: "Módulo 0: Introducción y Preparación",
  description: "¿Qué es IA/ML?, Matemáticas y Python básicos necesarios.",
  category: "Fundamentos", // Added category
  difficulty: "Principiante", // Added difficulty
  lessons: [
    {
      id: "0-1",
      title: "¿Qué es la Inteligencia Artificial?",
      content: `La Inteligencia Artificial (IA) es un campo amplio de la informática dedicado a la creación de sistemas capaces de realizar tareas que normalmente requieren inteligencia humana.

**¿Qué tareas son estas?**
*   **Aprendizaje:** Adquirir conocimiento o habilidades a partir de la experiencia o los datos.
*   **Resolución de problemas:** Encontrar soluciones a desafíos complejos.
*   **Percepción:** Interpretar información sensorial del mundo (visión, oído).
*   **Comprensión del lenguaje:** Procesar y entender el lenguaje humano (hablado o escrito).
*   **Toma de decisiones:** Elegir entre varias opciones basándose en información y objetivos.
*   **Reconocimiento de patrones:** Identificar regularidades o estructuras en los datos.

**Diferencia clave con la programación tradicional:**
Mientras que la programación tradicional sigue instrucciones explícitas dadas por un humano (si ocurre X, haz Y), la IA busca crear sistemas que puedan *aprender* esas reglas o patrones por sí mismos a partir de los datos. Esto les permite adaptarse a nuevas situaciones y mejorar su rendimiento con el tiempo sin necesidad de ser reprogramados explícitamente para cada escenario.

**Ejemplos cotidianos de IA:**
*   Asistentes virtuales (Siri, Alexa, Google Assistant).
*   Sistemas de recomendación (Netflix, Amazon, Spotify).
*   Filtros de spam en el correo electrónico.
*   Reconocimiento facial en fotos.
*   Vehículos autónomos (en desarrollo).

La IA es un campo en constante evolución con un impacto creciente en diversas áreas de la ciencia, la industria y la vida diaria.`,
      quizId: "0-1",
      learningPath: [
        "Definición de Inteligencia Artificial (IA)",
        "Tareas que requieren inteligencia humana",
        "Ejemplos específicos de tareas de IA (Aprendizaje, Percepción, etc.)",
        "Distinción fundamental: IA vs. Programación Tradicional",
        "El concepto de 'aprender de los datos'",
        "Adaptabilidad y mejora en sistemas de IA",
        "Ejemplos prácticos de IA en la vida cotidiana",
        "Impacto general de la IA",
      ]
    },
    {
      id: "0-2",
      title: "Machine Learning: Aprendiendo de los Datos",
      content: `El Machine Learning (ML) o Aprendizaje Automático es una **subárea** específica dentro de la Inteligencia Artificial. Su enfoque principal es el desarrollo de algoritmos y sistemas que permiten a las computadoras **aprender directamente de los datos** sin necesidad de ser programadas explícitamente para cada tarea.

**¿Cómo aprenden?**
Los modelos de ML identifican **patrones, tendencias y relaciones** ocultas dentro de grandes conjuntos de datos. Utilizan estos patrones aprendidos para:
*   **Hacer predicciones:** Estimar valores futuros o resultados desconocidos (ej. predecir el precio de una acción).
*   **Tomar decisiones:** Clasificar elementos o elegir la mejor acción en una situación dada (ej. decidir si un correo es spam).
*   **Generar nueva información:** Crear contenido nuevo basado en los patrones aprendidos (ej. generar texto o imágenes).

**El ciclo básico del ML:**
1.  **Datos:** Se necesita un conjunto de datos relevante para el problema.
2.  **Entrenamiento:** El algoritmo de ML procesa los datos y ajusta sus parámetros internos para "aprender" los patrones.
3.  **Modelo:** El resultado del entrenamiento es un modelo matemático que encapsula los patrones aprendidos.
4.  **Inferencia/Predicción:** El modelo entrenado se utiliza con nuevos datos (que no vio durante el entrenamiento) para hacer predicciones o tomar decisiones.

**Ejemplos de ML:**
*   **Filtros de spam:** Aprenden a distinguir entre correo deseado y no deseado basándose en características del texto y metadatos.
*   **Sistemas de recomendación:** Aprenden tus preferencias basándose en tu historial de visualización o compras para sugerirte contenido similar.
*   **Reconocimiento de voz:** Aprenden a convertir la señal de audio en texto.
*   **Diagnóstico médico:** Aprenden a identificar posibles enfermedades a partir de imágenes médicas o datos de pacientes.

En esencia, el ML proporciona las herramientas y técnicas para que las máquinas adquieran conocimiento a partir de la experiencia (datos).`,
      quizId: "0-2",
      learningPath: [
        "Definición de Machine Learning (ML)",
        "Relación ML como subcampo de IA",
        "Énfasis: Aprender de los datos vs. programación explícita",
        "Identificación de patrones y tendencias",
        "Propósitos del ML: Predicción, Decisión, Generación",
        "Ciclo básico del ML: Datos -> Entrenamiento -> Modelo -> Inferencia",
        "Ejemplo Detallado: Filtro de Spam",
        "Ejemplo Detallado: Sistema de Recomendación",
        "Otros ejemplos (Voz, Médico)",
        "Conclusión: Adquisición de conocimiento a través de datos",
      ]
    },
    {
      id: "0-3",
      title: "Repaso Matemático Esencial",
      content: `Aunque muchas librerías de ML abstraen las matemáticas complejas, entender los conceptos fundamentales es crucial para comprender *cómo* funcionan los algoritmos, por qué elegimos uno sobre otro, y cómo interpretar sus resultados.

**1. Álgebra Lineal:** Es el lenguaje de los datos en ML.
*   **Vectores:** Representan puntos de datos o características individuales (una lista ordenada de números). Ejemplo: \`[tamaño, num_habitaciones, antigüedad]\` para una casa.
*   **Matrices:** Representan conjuntos de datos completos (filas = muestras, columnas = características) o parámetros del modelo (pesos en redes neuronales).
*   **Operaciones clave:**
    *   Suma y resta de vectores/matrices.
    *   Multiplicación por escalar.
    *   Producto punto (dot product): Fundamental para calcular sumas ponderadas.
    *   Multiplicación de matrices: Combina transformaciones lineales.

**2. Cálculo:** Esencial para la optimización, el corazón del entrenamiento de modelos.
*   **Derivadas:** Miden la tasa de cambio de una función. En ML, nos dicen cómo cambiar los parámetros del modelo (pesos) para reducir el error (la función de pérdida).
*   **Gradientes:** Son vectores de derivadas parciales para funciones multivariable. Indican la dirección de máximo crecimiento de la función de pérdida.
*   **Descenso de Gradiente:** Algoritmo iterativo que usa el gradiente para ajustar los parámetros del modelo en la dirección que *disminuye* la función de pérdida, encontrando así los parámetros óptimos.

**3. Probabilidad y Estadística:** Nos ayuda a manejar la incertidumbre y evaluar modelos.
*   **Probabilidad:** Cuantifica la posibilidad de que ocurra un evento. Usada en modelos probabilísticos (ej. Naive Bayes) y para interpretar la confianza de las predicciones.
*   **Estadística Descriptiva:**
    *   **Media, Mediana, Moda:** Medidas de tendencia central (dónde se agrupan los datos).
    *   **Varianza, Desviación Estándar:** Medidas de dispersión (cuán esparcidos están los datos).
*   **Distribuciones de Probabilidad:** Modelos que describen la probabilidad de diferentes resultados (ej. Distribución Normal o Gaussiana).
*   **Inferencia Estadística:** Sacar conclusiones sobre una población a partir de una muestra (relevante para evaluar si los resultados del modelo son significativos).

No necesitas ser un experto matemático, pero familiarizarte con estos conceptos te dará una base sólida para progresar en ML. Los aplicaremos gradualmente en los próximos módulos.`,
      quizId: "0-3",
      learningPath: [
          "Importancia de las matemáticas en ML: Más allá del uso de librerías",
          "Álgebra Lineal: El lenguaje de los datos",
          "Vectores: Representación y ejemplo",
          "Matrices: Representación y ejemplo",
          "Operaciones clave de Álgebra Lineal (Suma, Escalar, Producto Punto, Multiplicación Matricial)",
          "Cálculo: La base de la optimización",
          "Derivadas: Concepto y rol en ML",
          "Gradientes: Dirección de cambio",
          "Descenso de Gradiente: Algoritmo de optimización fundamental",
          "Probabilidad y Estadística: Manejo de incertidumbre y evaluación",
          "Conceptos básicos de Probabilidad",
          "Estadística Descriptiva: Media, Mediana, Moda",
          "Estadística Descriptiva: Varianza, Desviación Estándar",
          "Distribuciones de Probabilidad (ej. Normal)",
          "Concepto de Inferencia Estadística",
          "Nivel de profundidad necesario",
      ]
    },
    {
      id: "0-4",
      title: "Introducción a Python para IA/ML",
      content: `Python se ha convertido en el lenguaje dominante para IA y ML por varias razones:
*   **Sintaxis Simple y Legible:** Facilita el aprendizaje y la escritura de código.
*   **Gran Ecosistema de Librerías:** Ofrece herramientas especializadas y potentes para casi cualquier tarea de IA/ML.
*   **Comunidad Activa:** Amplio soporte, tutoriales y recursos disponibles.

Nos centraremos en las librerías fundamentales:

**1. NumPy (Numerical Python):**
*   **Propósito:** Base para la computación científica y numérica.
*   **Característica Clave:** El objeto \`ndarray\` (N-dimensional array), que es mucho más eficiente (en memoria y velocidad) que las listas estándar de Python para operaciones numéricas.
*   **Operaciones Vectorizadas:** Permite realizar operaciones matemáticas en arrays completos sin bucles explícitos, lo que acelera el código.
    \`\`\`python
    import numpy as np

    # Crear ndarrays
    lista_py = [1, 2, 3, 4, 5]
    array_np = np.array(lista_py)
    print(f"Lista Python: {lista_py}")
    print(f"Array NumPy: {array_np}")

    matriz_np = np.array([[1, 2], [3, 4]])
    print(f"Matriz NumPy:\n{matriz_np}")

    # Operaciones vectorizadas
    print(f"Array + 5: {array_np + 5}")
    print(f"Array * 2: {array_np * 2}")
    print(f"np.sqrt(array): {np.sqrt(array_np)}") # Raíz cuadrada

    # Atributos importantes
    print(f"Forma del array (shape): {array_np.shape}")
    print(f"Forma de la matriz (shape): {matriz_np.shape}")
    print(f"Tipo de datos (dtype): {array_np.dtype}")
    \`\`\`

**2. Pandas:**
*   **Propósito:** Manipulación y análisis de datos estructurados (tabulares). Indispensable para la preparación de datos (Data Wrangling).
*   **Estructuras Clave:**
    *   **Series:** Array unidimensional etiquetado (como una columna de una tabla con un índice).
    *   **DataFrame:** Estructura bidimensional similar a una tabla (como una hoja de cálculo o tabla SQL), con filas y columnas etiquetadas.
*   **Funcionalidades:** Carga/guardado de datos (CSV, Excel, SQL), limpieza, filtrado, selección, fusión (merge/join), agrupación (group by), manejo de series temporales, etc.
    \`\`\`python
    import pandas as pd

    # Crear un DataFrame
    datos = {'Nombre': ['Ana', 'Luis', 'Eva'], 'Edad': [25, 30, 22], 'Ciudad': ['Madrid', 'Barcelona', 'Madrid']}
    df = pd.DataFrame(datos)
    print("DataFrame:")
    print(df)

    # Selección de columnas
    print("\nColumna Edad (Series):")
    print(df['Edad'])

    # Filtrado de filas
    print("\nPersonas de Madrid:")
    print(df[df['Ciudad'] == 'Madrid'])

    # Cálculo básico
    print(f"\nEdad media: {df['Edad'].mean()}")
    \`\`\`

**3. Scikit-learn:**
*   **Propósito:** Librería fundamental para algoritmos de Machine Learning *clásicos*.
*   **Funcionalidades:**
    *   **Clasificación:** (SVM, Random Forest, Regresión Logística, etc.)
    *   **Regresión:** (Lineal, Ridge, Lasso, etc.)
    *   **Clustering:** (K-Means, DBSCAN, etc.)
    *   **Reducción de dimensionalidad:** (PCA, NMF, etc.)
    *   **Preprocesamiento:** (Escalado, Codificación, Imputación de faltantes)
    *   **Selección de modelos:** (Grid Search, Cross-Validation)
    *   **Evaluación de modelos:** (Métricas diversas)
*   **Interfaz Consistente:** Todos los objetos (estimadores) comparten una API similar (\`fit\`, \`predict\`, \`transform\`).
    \`\`\`python
    from sklearn.model_selection import train_test_split
    from sklearn.linear_model import LogisticRegression
    from sklearn.metrics import accuracy_score
    # Asumiendo que 'df' es nuestro DataFrame preparado
    # y tiene una columna 'Target' (0 o 1) y otras características

    # Crear datos sintéticos simples para el ejemplo de Scikit-learn
    from sklearn.datasets import make_classification
    X_sk, y_sk = make_classification(n_samples=100, n_features=5, n_informative=3, n_redundant=0, random_state=42)
    df_sk = pd.DataFrame(X_sk, columns=[f'feature_{i+1}' for i in range(X_sk.shape[1])])
    df_sk['Target'] = y_sk


    # Separar características (X) y objetivo (y)
    X_s = df_sk.drop('Target', axis=1) # Quitamos la columna objetivo
    y_s = df_sk['Target']

    # Dividir datos en entrenamiento y prueba
    X_train, X_test, y_train, y_test = train_test_split(X_s, y_s, test_size=0.3, random_state=42)

    # Crear y entrenar el modelo
    model = LogisticRegression()
    model.fit(X_train, y_train)

    # Hacer predicciones
    predictions = model.predict(X_test)

    # Evaluar
    accuracy = accuracy_score(y_test, predictions)
    print(f"\nPrecisión del modelo Scikit-learn: {accuracy:.4f}")
    \`\`\`

Estas tres librerías forman la columna vertebral para trabajar con datos y modelos de ML en Python. En módulos posteriores exploraremos librerías específicas para Deep Learning como TensorFlow y PyTorch.`,
      quizId: "0-4",
      learningPath: [
          "Razones para elegir Python en IA/ML",
          "NumPy: Introducción y propósito",
          "NumPy: El objeto `ndarray` y sus ventajas",
          "NumPy: Creación de arrays y matrices",
          "NumPy: Operaciones vectorizadas y ejemplos",
          "NumPy: Atributos importantes (shape, dtype)",
          "Pandas: Introducción y propósito",
          "Pandas: Estructuras `Series` y `DataFrame`",
          "Pandas: Creación de un DataFrame",
          "Pandas: Selección de columnas y filtrado de filas",
          "Pandas: Funciones básicas (head, info, describe, mean)",
          "Scikit-learn: Introducción y propósito",
          "Scikit-learn: Tipos de tareas que cubre (Clasificación, Regresión, etc.)",
          "Scikit-learn: Módulos de Preprocesamiento y Evaluación",
          "Scikit-learn: Interfaz consistente (fit, predict, transform)",
          "Scikit-learn: Ejemplo básico de flujo (split, fit, predict, evaluate)",
          "Relación entre las tres librerías",
      ]
     },
  ],
};
