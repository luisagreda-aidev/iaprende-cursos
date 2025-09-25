
import type { Module } from '@/data/modules';

export const module_1_ml_foundations: Module = {
  id: "1",
  title: "Módulo 1: Fundamentos de Machine Learning",
  description: "Tipos de aprendizaje, datos, métricas y el ciclo de vida de ML.",
  category: "IA y Machine Learning", // Added category
  difficulty: "Principiante", // Added difficulty
  lessons: [
    {
      id: "1-1",
      title: "Tipos de Aprendizaje Automático",
      content: `El Machine Learning se clasifica principalmente según el tipo de señal o feedback disponible durante el aprendizaje.

**1. Aprendizaje Supervisado (Supervised Learning):**
*   **Concepto:** El algoritmo aprende de un conjunto de datos donde cada ejemplo de entrada está **etiquetado** con la salida correcta deseada. Es como aprender con un "maestro" que te dice las respuestas correctas.
*   **Objetivo:** Aprender una función que mapee las entradas a las salidas, para poder predecir la salida de nuevas entradas nunca vistas.
*   **Subtipos:**
    *   **Clasificación:** La etiqueta de salida es una categoría discreta (ej. "spam"/"no spam", "gato"/"perro"/"pájaro", "enfermo"/"sano").
    *   **Regresión:** La etiqueta de salida es un valor numérico continuo (ej. precio de una casa, temperatura, altura).
*   **Ejemplo:** Entrenar un modelo para predecir el precio de viviendas (regresión) usando datos históricos de casas con sus características (tamaño, ubicación, etc.) y sus precios de venta finales (etiquetas).

**2. Aprendizaje No Supervisado (Unsupervised Learning):**
*   **Concepto:** El algoritmo aprende de un conjunto de datos **sin etiquetas**. No hay una "respuesta correcta" predefinida.
*   **Objetivo:** Descubrir patrones, estructuras o relaciones interesantes ocultas en los propios datos.
*   **Subtipos Comunes:**
    *   **Clustering (Agrupamiento):** Agrupar datos similares en clusters o grupos (ej. segmentar clientes según su comportamiento de compra).
    *   **Reducción de Dimensionalidad:** Simplificar los datos reduciendo el número de características (dimensiones) mientras se preserva la información importante (ej. para visualización o para mejorar eficiencia de otros algoritmos).
    *   **Detección de Anomalías:** Identificar puntos de datos que son significativamente diferentes del resto (ej. detectar transacciones fraudulentas).
*   **Ejemplo:** Agrupar noticias similares de un gran corpus de texto sin saber de antemano las categorías temáticas.

**3. Aprendizaje por Refuerzo (Reinforcement Learning):**
*   **Concepto:** El algoritmo (llamado "agente") aprende interactuando con un "entorno". Realiza acciones y recibe **recompensas** o **castigos** (feedback) según el resultado de esas acciones.
*   **Objetivo:** Aprender una "política" (una estrategia para tomar decisiones) que maximice la recompensa total acumulada a lo largo del tiempo. Es aprender mediante prueba y error.
*   **Componentes Clave:** Agente, Entorno, Estado, Acción, Recompensa.
*   **Ejemplo:** Entrenar un agente para jugar a un videojuego. El agente (el jugador virtual) observa el estado del juego (la pantalla), realiza acciones (mover, saltar, disparar) y recibe recompensas (puntos, pasar de nivel) o castigos (perder vidas).

**Otros Tipos (Menos Comunes o Combinaciones):**
*   **Aprendizaje Semi-Supervisado:** Usa una mezcla de datos etiquetados y no etiquetados.
*   **Aprendizaje Auto-Supervisado:** Crea automáticamente las etiquetas a partir de los propios datos de entrada (a menudo usado en pre-entrenamiento de modelos grandes como BERT o GPT).

Comprender estas categorías es fundamental para saber qué tipo de algoritmo aplicar a un problema específico.`,
      quizId: "1-1",
       learningPath: [
         "Clasificación general del ML por tipo de feedback",
         "Aprendizaje Supervisado: Definición y analogía del 'maestro'",
         "Aprendizaje Supervisado: Datos Etiquetados (Entrada -> Salida Correcta)",
         "Aprendizaje Supervisado: Objetivo (Mapeo Entrada-Salida)",
         "Subtipo Supervisado: Clasificación (Salida Categórica) + Ejemplo",
         "Subtipo Supervisado: Regresión (Salida Continua) + Ejemplo",
         "Aprendizaje No Supervisado: Definición y ausencia de etiquetas",
         "Aprendizaje No Supervisado: Objetivo (Descubrir patrones)",
         "Subtipo No Supervisado: Clustering + Ejemplo",
         "Subtipo No Supervisado: Reducción de Dimensionalidad + Ejemplo",
         "Subtipo No Supervisado: Detección de Anomalías + Ejemplo",
         "Aprendizaje por Refuerzo: Definición e interacción Agente-Entorno",
         "Aprendizaje por Refuerzo: Feedback (Recompensa/Castigo)",
         "Aprendizaje por Refuerzo: Objetivo (Maximizar Recompensa Acumulada)",
         "Componentes Clave del Aprendizaje por Refuerzo",
         "Aprendizaje por Refuerzo: Ejemplo (Videojuego)",
         "Mención de Aprendizaje Semi-Supervisado",
         "Mención de Aprendizaje Auto-Supervisado",
         "Importancia de elegir el tipo correcto",
       ]
    },
    {
      id: "1-2",
      title: "El Ciclo de Vida de un Proyecto de ML",
      content: `Desarrollar un modelo de Machine Learning exitoso no es solo entrenar un algoritmo. Es un proceso iterativo que sigue un ciclo de vida bien definido:

**1. Comprensión del Problema y Objetivos (Business Understanding):**
*   ¿Qué problema de negocio o científico estamos tratando de resolver?
*   ¿Cómo ayudará el ML a solucionarlo?
*   ¿Qué métricas definirán el éxito (KPIs)?
*   ¿Qué recursos (datos, tiempo, personal) están disponibles?
*   ¿Es un problema de clasificación, regresión, clustering, etc.?

**2. Adquisición y Comprensión de Datos (Data Acquisition & Understanding):**
*   **Recolección:** Identificar y obtener los datos necesarios de diversas fuentes (bases de datos, APIs, archivos, web scraping).
*   **Exploración Inicial (EDA - Exploratory Data Analysis):**
    *   Visualizar los datos (histogramas, diagramas de dispersión).
    *   Calcular estadísticas descriptivas.
    *   Identificar tipos de datos, valores faltantes, outliers.
    *   Formular hipótesis iniciales sobre relaciones en los datos.

**3. Preparación de Datos (Data Preparation / Preprocessing):**
*   **Limpieza:** Manejar valores faltantes (imputación, eliminación), corregir errores, tratar outliers.
*   **Transformación:** Escalar características numéricas, codificar variables categóricas (One-Hot, Label Encoding).
*   **Ingeniería de Características (Feature Engineering):** Crear nuevas características a partir de las existentes que puedan mejorar el rendimiento del modelo (ej. combinar características, crear términos polinómicos, extraer partes de fechas).
*   **Selección de Características (Feature Selection):** Elegir las características más relevantes para el modelo, eliminando las redundantes o irrelevantes.

**4. Modelado (Modeling):**
*   **Selección del Algoritmo:** Elegir uno o varios algoritmos de ML apropiados para el tipo de problema y los datos (ej. Regresión Lineal, Random Forest, SVM, Red Neuronal).
*   **División de Datos:** Separar los datos en conjuntos de entrenamiento, validación y prueba (train/validation/test split).
*   **Entrenamiento:** Alimentar el algoritmo con los datos de entrenamiento para que aprenda los patrones y ajuste sus parámetros internos.
*   **Ajuste de Hiperparámetros:** Optimizar los parámetros de configuración del modelo (que no se aprenden directamente de los datos) usando técnicas como Grid Search o Random Search sobre el conjunto de validación.

**5. Evaluación (Evaluation):**
*   **Evaluación Cuantitativa:** Medir el rendimiento del modelo entrenado (y ajustado) sobre el conjunto de **prueba** (datos nunca vistos) usando métricas relevantes (accuracy, precisión, recall, F1, MSE, R², AUC, etc.).
*   **Validación Cruzada (Cross-Validation):** Técnica más robusta para estimar el rendimiento generalizable del modelo dividiendo los datos de entrenamiento/validación en múltiples pliegues (folds).
*   **Análisis Cualitativo:** Entender *dónde* y *por qué* el modelo comete errores. Interpretar los resultados en el contexto del problema.

**6. Despliegue (Deployment):**
*   Poner el modelo final en un entorno de producción para que pueda ser utilizado para hacer predicciones sobre nuevos datos en tiempo real o por lotes.
*   Opciones: Creación de una API, integración en una aplicación existente, despliegue en la nube, etc.

**7. Monitoreo y Mantenimiento (Monitoring & Maintenance):**
*   **Seguimiento Continuo:** Monitorear el rendimiento del modelo en producción.
*   **Detección de Deriva (Drift):** Identificar si las características de los datos de entrada o las relaciones que el modelo aprendió han cambiado con el tiempo (data drift, concept drift).
*   **Reentrenamiento:** Volver a entrenar el modelo periódicamente o cuando el rendimiento decaiga, usando datos actualizados.
*   **Actualización:** Mejorar el modelo con nuevos algoritmos, características o datos.

Este ciclo es **iterativo**: a menudo se vuelve a fases anteriores (ej. se necesitan más datos, hay que probar otra ingeniería de características, se elige otro modelo) basado en los resultados de la evaluación.`,
      quizId: "1-2",
      learningPath: [
          "Introducción: ML como proceso iterativo",
          "Fase 1: Comprensión del Problema - Preguntas Clave",
          "Fase 1: Definición de Métricas de Éxito (KPIs)",
          "Fase 1: Identificación del Tipo de Problema ML",
          "Fase 2: Adquisición de Datos - Fuentes",
          "Fase 2: Exploración de Datos (EDA) - Técnicas (Visualización, Estadísticas)",
          "Fase 2: Identificación de Problemas (Faltantes, Outliers)",
          "Fase 3: Preparación de Datos - Limpieza (NaN, Outliers)",
          "Fase 3: Preparación de Datos - Transformación (Escalado, Codificación)",
          "Fase 3: Ingeniería de Características - Concepto y Ejemplos",
          "Fase 3: Selección de Características - Propósito",
          "Fase 4: Modelado - Selección de Algoritmo(s)",
          "Fase 4: Modelado - División Train/Validation/Test",
          "Fase 4: Modelado - Proceso de Entrenamiento",
          "Fase 4: Modelado - Ajuste de Hiperparámetros (Grid/Random Search)",
          "Fase 5: Evaluación - Métrica Cuantitativa en Conjunto de Prueba",
          "Fase 5: Evaluación - Importancia de Usar el Conjunto de Prueba *Solo* al Final",
          "Fase 5: Evaluación - Validación Cruzada (Concepto y Propósito)",
          "Fase 5: Evaluación - Análisis Cualitativo de Errores",
          "Fase 6: Despliegue - Concepto y Opciones (API, Cloud, etc.)",
          "Fase 7: Monitoreo y Mantenimiento - Importancia",
          "Fase 7: Monitoreo - Detección de Deriva (Data/Concept Drift)",
          "Fase 7: Monitoreo - Reentrenamiento y Actualización",
          "Naturaleza Iterativa del Ciclo de Vida",
      ]
    },
    {
      id: "1-3",
      title: "Datos: El Combustible del ML",
      content: `Los datos son el ingrediente fundamental para cualquier proyecto de Machine Learning. Su calidad y características impactan directamente en el rendimiento del modelo final. "Basura entra, basura sale" (Garbage In, Garbage Out - GIGO) es un principio clave aquí.

**Tipos de Datos:**
Comprender los tipos de datos es esencial para elegir las técnicas de preprocesamiento y los modelos adecuados.
*   **Numéricos:** Representan cantidades medibles.
    *   **Continuos:** Pueden tomar cualquier valor dentro de un rango (ej. altura, temperatura, precio).
    *   **Discretos:** Solo pueden tomar valores específicos, generalmente enteros (ej. número de hijos, cantidad de productos comprados).
*   **Categóricos:** Representan cualidades o características que pertenecen a un conjunto limitado de categorías.
    *   **Nominales:** Las categorías no tienen un orden intrínseco (ej. color ["Rojo", "Verde", "Azul"], tipo de animal ["Perro", "Gato"]).
    *   **Ordinales:** Las categorías tienen un orden o jerarquía significativa (ej. nivel educativo ["Primaria", "Secundaria", "Universidad"], satisfacción ["Baja", "Media", "Alta"]).

**Limpieza de Datos (Data Cleaning):**
Proceso crucial para asegurar la fiabilidad de los datos.
*   **Manejo de Valores Faltantes (NaN - Not a Number):**
    *   **Identificación:** Usar funciones como \`isnull().sum()\` en Pandas.
    *   **Estrategias:**
        *   **Eliminación:** Quitar filas (si faltan pocos datos en muchas filas) o columnas (si una columna tiene demasiados faltantes). ¡Cuidado con perder información valiosa!
        *   **Imputación:** Reemplazar los NaN con un valor estimado. Métodos comunes:
            *   Media (para numéricos, sensible a outliers).
            *   Mediana (para numéricos, más robusta a outliers).
            *   Moda (para categóricos, el valor más frecuente).
            *   Valor constante (ej. 0, "Desconocido").
            *   Métodos más avanzados (ej. imputación basada en regresión o k-NN).
    \`\`\`python
    import pandas as pd
    import numpy as np
    data = {'A': [1, 2, np.nan, 4, 5], 'B': [5, np.nan, 7, 8, 5], 'C': ['X', 'Y', 'X', np.nan, 'Y']}
    df_ej = pd.DataFrame(data)
    print("Datos originales:\n", df_ej)
    print("\nValores faltantes por columna:\n", df_ej.isnull().sum())
    # Imputar 'A' con la media
    media_A = df_ej['A'].mean()
    df_ej['A'].fillna(media_A, inplace=True)
    # Imputar 'B' con la mediana
    mediana_B = df_ej['B'].median()
    df_ej['B'].fillna(mediana_B, inplace=True)
    # Imputar 'C' con la moda
    moda_C = df_ej['C'].mode()[0]
    df_ej['C'].fillna(moda_C, inplace=True)
    print("\nDatos imputados:\n", df_ej)
    \`\`\`
*   **Manejo de Outliers (Valores Atípicos):**
    *   **Identificación:** Valores que se desvían significativamente del resto. Métodos:
        *   Inspección visual (Box plots, histogramas).
        *   Rango Intercuartílico (IQR).
        *   Puntuación Z (Z-score).
    *   **Tratamiento:**
        *   Eliminarlos (si son errores claros o pocos).
        *   Transformarlos (ej. winsorización, transformación logarítmica).
        *   Mantenerlos (si son legítimos y el modelo es robusto a ellos).

**Preprocesamiento de Datos (Data Preprocessing):**
Transformar los datos crudos a un formato adecuado para los algoritmos de ML.
*   **Escalado/Normalización (Features Numéricas):** Poner todas las características numéricas en una escala comparable. Esencial para algoritmos sensibles a la magnitud (ej. SVM, K-Means, PCA, redes neuronales con descenso de gradiente).
    *   **StandardScaler (Estandarización):** Transforma los datos para que tengan media 0 y desviación estándar 1 (distribución Z). No acota los valores a un rango específico.
    *   **MinMaxScaler (Normalización):** Escala los datos a un rango fijo, típicamente [0, 1]. Sensible a outliers.
    \`\`\`python
    from sklearn.preprocessing import StandardScaler, MinMaxScaler
    # Recreamos df_ej con datos imputados
    data_imputado = {'A': [1.0, 2.0, 3.0, 4.0, 5.0], 'B': [5.0, 6.0, 7.0, 8.0, 5.0], 'C': ['X', 'Y', 'X', 'X', 'Y']}
    df = pd.DataFrame(data_imputado) # Asignamos a df globalmente
    scaler_std = StandardScaler()
    df['A_scaled'] = scaler_std.fit_transform(df[['A']]) # Necesita formato 2D
    scaler_minmax = MinMaxScaler()
    df['B_scaled'] = scaler_minmax.fit_transform(df[['B']])
    print("\nDatos escalados:\n", df)
    \`\`\`
*   **Codificación de Variables Categóricas:** Convertir texto/categorías en números que los modelos puedan procesar.
    *   **One-Hot Encoding:** Crea una nueva columna binaria (0 o 1) para cada categoría posible. Evita introducir orden artificial. Puede generar muchas columnas si hay muchas categorías. Ideal para variables nominales.
    *   **Label Encoding:** Asigna un número entero único a cada categoría (ej. "Rojo": 0, "Verde": 1, "Azul": 2). Introduce un orden artificial que puede confundir a algunos modelos. A veces útil para variables ordinales o para modelos basados en árboles.
    \`\`\`python
    # Ejemplo One-Hot Encoding con Pandas
    data_cat = {'Color': ['Rojo', 'Verde', 'Azul', 'Verde'], 'Talla': ['M', 'S', 'M', 'L']}
    df_cat = pd.DataFrame(data_cat)
    df_one_hot = pd.get_dummies(df_cat, columns=['Color'], drop_first=True) # drop_first evita multicolinealidad
    print("\nOne-Hot Encoding:\n", df_one_hot)
    from sklearn.preprocessing import LabelEncoder
    label_encoder = LabelEncoder()
    df_cat['Talla_Encoded'] = label_encoder.fit_transform(df_cat['Talla'])
    print("\nLabel Encoding:\n", df_cat)
    \`\`\`

Una buena preparación de datos consume una parte significativa del tiempo en un proyecto de ML, pero es fundamental para obtener buenos resultados.`,
      quizId: "1-3",
      learningPath: [
          "Principio GIGO (Garbage In, Garbage Out)",
          "Tipos de Datos: Numéricos (Continuos vs. Discretos)",
          "Tipos de Datos: Categóricos (Nominales vs. Ordinales)",
          "Importancia de la Limpieza de Datos",
          "Valores Faltantes (NaN): Identificación",
          "Valores Faltantes: Estrategias (Eliminación, Imputación)",
          "Valores Faltantes: Tipos de Imputación (Media, Mediana, Moda)",
          "Valores Faltantes: Ejemplo de Imputación con Pandas",
          "Outliers: Concepto e Identificación (Visual, IQR, Z-score)",
          "Outliers: Estrategias de Tratamiento",
          "Importancia del Preprocesamiento",
          "Escalado/Normalización: ¿Por qué es necesario?",
          "Escalado: StandardScaler (Estandarización)",
          "Escalado: MinMaxScaler (Normalización)",
          "Escalado: Ejemplo con Scikit-learn",
          "Codificación Categórica: ¿Por qué es necesario?",
          "Codificación: One-Hot Encoding (Concepto, Ventajas/Desventajas)",
          "Codificación: Label Encoding (Concepto, Ventajas/Desventajas)",
          "Codificación: Ejemplo One-Hot con Pandas",
          "Codificación: Ejemplo Label Encoding con Scikit-learn",
          "Resumen: Preparación de datos como paso crítico",
      ]
    },
    {
      id: "1-4",
      title: "Métricas de Evaluación",
      content: `Una vez entrenado un modelo, necesitamos medir objetivamente qué tan bien funciona, especialmente con datos que no ha visto antes (el conjunto de prueba). La elección de la métrica adecuada depende del tipo de problema (clasificación o regresión) y de los objetivos específicos del proyecto.

**Métricas para Clasificación:**

*   **Matriz de Confusión:** No es una métrica única, sino una tabla que resume el rendimiento. Es la base para calcular muchas otras métricas.
    *   **Verdaderos Positivos (TP):** Predicción = Positivo, Realidad = Positivo.
    *   **Verdaderos Negativos (TN):** Predicción = Negativo, Realidad = Negativo.
    *   **Falsos Positivos (FP) / Error Tipo I:** Predicción = Positivo, Realidad = Negativo. (Ej: Se predice spam, pero no lo era).
    *   **Falsos Negativos (FN) / Error Tipo II:** Predicción = Negativo, Realidad = Positivo. (Ej: Se predice no spam, pero sí lo era).

*   **Accuracy (Exactitud):**
    *   Fórmula: \`(TP + TN) / (TP + TN + FP + FN)\`
    *   ¿Qué mide?: Proporción total de predicciones correctas.
    *   **Cuidado:** Puede ser engañosa si las clases están desbalanceadas (ej. 99% no spam, 1% spam; un modelo que siempre predice "no spam" tendría 99% accuracy pero sería inútil).

*   **Precision (Precisión):**
    *   Fórmula: \`TP / (TP + FP)\`
    *   ¿Qué mide?: De todas las veces que el modelo predijo la clase positiva, ¿cuántas veces acertó?
    *   Importante cuando el coste de un Falso Positivo es alto (ej. marcar un email importante como spam).

*   **Recall (Sensibilidad, Exhaustividad, Tasa de Verdaderos Positivos):**
    *   Fórmula: \`TP / (TP + FN)\`
    *   ¿Qué mide?: De todos los ejemplos que *realmente* eran positivos, ¿cuántos identificó correctamente el modelo?
    *   Importante cuando el coste de un Falso Negativo es alto (ej. no detectar una enfermedad grave).

*   **F1-Score:**
    *   Fórmula: \`2 * (Precision * Recall) / (Precision + Recall)\`
    *   ¿Qué mide?: La media armónica de Precision y Recall. Busca un balance entre ambas. Útil cuando las clases están desbalanceadas o cuando ambos tipos de error (FP y FN) son importantes.

*   **AUC (Area Under the ROC Curve):**
    *   La curva ROC grafica la Tasa de Verdaderos Positivos (Recall) vs. la Tasa de Falsos Positivos (FP / (FP + TN)) para diferentes umbrales de decisión.
    *   AUC mide el área bajo esa curva. Un valor cercano a 1 indica un modelo excelente para distinguir entre clases, mientras que 0.5 indica un rendimiento aleatorio. Es insensible al desbalanceo de clases.

**Métricas para Regresión:**

*   **Mean Absolute Error (MAE) - Error Absoluto Medio:**
    *   Fórmula: Promedio de los valores absolutos de los errores (|Real - Predicción|).
    *   ¿Qué mide?: El error promedio de las predicciones, en las mismas unidades que la variable objetivo. Fácil de interpretar.

*   **Mean Squared Error (MSE) - Error Cuadrático Medio:**
    *   Fórmula: Promedio de los errores al cuadrado ((Real - Predicción)²).
    *   ¿Qué mide?: Penaliza más los errores grandes debido al cuadrado. Sus unidades son el cuadrado de las unidades de la variable objetivo, lo que dificulta la interpretación directa. Usado a menudo como función de pérdida durante el entrenamiento.

*   **Root Mean Squared Error (RMSE) - Raíz del Error Cuadrático Medio:**
    *   Fórmula: Raíz cuadrada del MSE.
    *   ¿Qué mide?: Similar al MSE pero vuelve a las unidades originales de la variable objetivo, facilitando la interpretación. Sigue penalizando más los errores grandes.

*   **R-cuadrado (R²) o Coeficiente de Determinación:**
    *   Fórmula: Proporción de la varianza de la variable objetivo que es explicada por el modelo. Varía entre 0 y 1 (o incluso negativo si el modelo es peor que predecir la media).
    *   ¿Qué mide?: Qué tan bien se ajusta el modelo a los datos. Un valor cercano a 1 indica un buen ajuste.
    *   **Cuidado:** R² tiende a aumentar si añades más variables, incluso si no son útiles. El R² ajustado penaliza la adición de variables irrelevantes.

La elección de la métrica correcta es crucial y debe alinearse con los objetivos del proyecto.`,
      quizId: "1-4",
      learningPath: [
          "Necesidad de métricas objetivas",
          "Métricas de Clasificación: Introducción",
          "Matriz de Confusión: TP, TN, FP, FN (Errores Tipo I/II)",
          "Accuracy: Fórmula, interpretación y limitaciones (Desbalanceo)",
          "Precision: Fórmula, interpretación y cuándo es importante",
          "Recall (Sensibilidad): Fórmula, interpretación y cuándo es importante",
          "Trade-off entre Precision y Recall",
          "F1-Score: Fórmula, interpretación (media armónica) y utilidad",
          "Curva ROC: Concepto (TPR vs FPR)",
          "AUC: Interpretación (capacidad de discriminación) y ventajas",
          "Métricas de Regresión: Introducción",
          "MAE: Fórmula, interpretación y unidades",
          "MSE: Fórmula, interpretación (penalización errores grandes) y unidades",
          "RMSE: Fórmula, interpretación y unidades",
          "R-cuadrado (R²): Fórmula, interpretación (varianza explicada) y limitaciones",
          "R² Ajustado (Mención)",
          "Cómo elegir la métrica adecuada según el problema",
      ]
    },
    {
      id: "1-5",
      title: "Proyecto Práctico: Análisis Completo de Dataset",
      content: `En esta lección práctica, aplicaremos todos los conceptos aprendidos en un proyecto completo de análisis de datos y machine learning.

**Dataset: Predicción de Supervivencia del Titanic**
Usaremos el famoso dataset del Titanic para predecir qué pasajeros tenían más probabilidades de sobrevivir.

**1. Carga y Exploración Inicial de Datos:**

\`\`\`python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.metrics import precision_score, recall_score, f1_score, roc_auc_score

# Crear dataset sintético del Titanic para el ejemplo
np.random.seed(42)
n_passengers = 891

# Generar datos sintéticos basados en patrones del Titanic real
passenger_class = np.random.choice([1, 2, 3], n_passengers, p=[0.24, 0.21, 0.55])
sex = np.random.choice(['male', 'female'], n_passengers, p=[0.65, 0.35])
age = np.random.normal(29, 14, n_passengers)
age = np.clip(age, 0.42, 80)  # Limitar edad a rango realista
sibsp = np.random.poisson(0.5, n_passengers)  # Hermanos/cónyuges
parch = np.random.poisson(0.4, n_passengers)  # Padres/hijos
fare = np.where(passenger_class == 1, 
               np.random.lognormal(4, 0.5, n_passengers),
               np.where(passenger_class == 2,
                       np.random.lognormal(3, 0.3, n_passengers),
                       np.random.lognormal(2, 0.5, n_passengers)))

# Crear variable objetivo con lógica realista
survival_prob = np.where(
    (sex == 'female') & (passenger_class <= 2), 0.9,
    np.where(sex == 'female', 0.7,
            np.where(passenger_class == 1, 0.6,
                    np.where(passenger_class == 2, 0.4, 0.2))))

# Añadir algo de ruido
survival_prob += np.random.normal(0, 0.1, n_passengers)
survival_prob = np.clip(survival_prob, 0, 1)
survived = np.random.binomial(1, survival_prob, n_passengers)

# Crear DataFrame
titanic_df = pd.DataFrame({
    'PassengerId': range(1, n_passengers + 1),
    'Survived': survived,
    'Pclass': passenger_class,
    'Sex': sex,
    'Age': age,
    'SibSp': sibsp,
    'Parch': parch,
    'Fare': fare
})

# Introducir algunos valores faltantes para simular datos reales
missing_age_indices = np.random.choice(titanic_df.index, size=int(0.2 * len(titanic_df)), replace=False)
titanic_df.loc[missing_age_indices, 'Age'] = np.nan

print("Dataset del Titanic - Primeras 5 filas:")
print(titanic_df.head())
print(f"\nForma del dataset: {titanic_df.shape}")
print(f"\nInformación del dataset:")
print(titanic_df.info())
print(f"\nEstadísticas descriptivas:")
print(titanic_df.describe())
\`\`\`

**2. Análisis Exploratorio de Datos (EDA):**

\`\`\`python
# Análisis de la variable objetivo
print("Distribución de supervivencia:")
print(titanic_df['Survived'].value_counts())
print(f"Tasa de supervivencia: {titanic_df['Survived'].mean():.2%}")

# Visualizaciones
fig, axes = plt.subplots(2, 2, figsize=(15, 10))

# Supervivencia por clase
sns.countplot(data=titanic_df, x='Pclass', hue='Survived', ax=axes[0,0])
axes[0,0].set_title('Supervivencia por Clase de Pasajero')

# Supervivencia por sexo
sns.countplot(data=titanic_df, x='Sex', hue='Survived', ax=axes[0,1])
axes[0,1].set_title('Supervivencia por Sexo')

# Distribución de edad
titanic_df['Age'].hist(bins=30, ax=axes[1,0], alpha=0.7)
axes[1,0].set_title('Distribución de Edad')
axes[1,0].set_xlabel('Edad')

# Distribución de tarifa
titanic_df['Fare'].hist(bins=30, ax=axes[1,1], alpha=0.7)
axes[1,1].set_title('Distribución de Tarifa')
axes[1,1].set_xlabel('Tarifa')

plt.tight_layout()
plt.show()

# Análisis de correlaciones
print("\nAnálisis de supervivencia por características:")
print("Por clase:")
print(titanic_df.groupby('Pclass')['Survived'].agg(['count', 'mean']))
print("\nPor sexo:")
print(titanic_df.groupby('Sex')['Survived'].agg(['count', 'mean']))

# Matriz de correlación para variables numéricas
numeric_cols = ['Survived', 'Pclass', 'Age', 'SibSp', 'Parch', 'Fare']
corr_matrix = titanic_df[numeric_cols].corr()

plt.figure(figsize=(8, 6))
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', center=0)
plt.title('Matriz de Correlación')
plt.show()
\`\`\`

**3. Preparación de Datos:**

\`\`\`python
# Crear una copia para el preprocesamiento
df_processed = titanic_df.copy()

# 1. Manejo de valores faltantes
print("Valores faltantes por columna:")
print(df_processed.isnull().sum())

# Imputar edad con la mediana
median_age = df_processed['Age'].median()
df_processed['Age'].fillna(median_age, inplace=True)
print(f"\nEdad imputada con mediana: {median_age:.1f}")

# 2. Ingeniería de características
# Crear nueva característica: tamaño de familia
df_processed['FamilySize'] = df_processed['SibSp'] + df_processed['Parch'] + 1

# Crear característica: está solo
df_processed['IsAlone'] = (df_processed['FamilySize'] == 1).astype(int)

# Crear grupos de edad
df_processed['AgeGroup'] = pd.cut(df_processed['Age'], 
                                 bins=[0, 12, 18, 35, 60, 100], 
                                 labels=['Child', 'Teen', 'Adult', 'Middle', 'Senior'])

# 3. Codificación de variables categóricas
# One-hot encoding para sexo
df_processed = pd.get_dummies(df_processed, columns=['Sex'], prefix='Sex')

# Label encoding para grupos de edad
le_age = LabelEncoder()
df_processed['AgeGroup_encoded'] = le_age.fit_transform(df_processed['AgeGroup'])

print("\nNuevas características creadas:")
print(df_processed[['FamilySize', 'IsAlone', 'AgeGroup', 'AgeGroup_encoded']].head())

# 4. Selección de características para el modelo
features = ['Pclass', 'Age', 'SibSp', 'Parch', 'Fare', 
           'FamilySize', 'IsAlone', 'AgeGroup_encoded', 
           'Sex_female', 'Sex_male']

X = df_processed[features]
y = df_processed['Survived']

print(f"\nCaracterísticas seleccionadas: {features}")
print(f"Forma de X: {X.shape}")
print(f"Forma de y: {y.shape}")
\`\`\`

**4. División de Datos y Escalado:**

\`\`\`python
# Dividir en entrenamiento y prueba
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"Tamaño conjunto entrenamiento: {X_train.shape}")
print(f"Tamaño conjunto prueba: {X_test.shape}")
print(f"Distribución en entrenamiento: {y_train.value_counts().values}")
print(f"Distribución en prueba: {y_test.value_counts().values}")

# Escalado de características
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

print("\nEscalado completado.")
print(f"Media de características antes del escalado: {X_train.mean().round(2).values}")
print(f"Media de características después del escalado: {X_train_scaled.mean(axis=0).round(2)}")
\`\`\`

**5. Entrenamiento y Evaluación de Modelos:**

\`\`\`python
# Modelo 1: Regresión Logística
log_reg = LogisticRegression(random_state=42)
log_reg.fit(X_train_scaled, y_train)
y_pred_lr = log_reg.predict(X_test_scaled)
y_pred_proba_lr = log_reg.predict_proba(X_test_scaled)[:, 1]

# Modelo 2: Random Forest
rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)  # Random Forest no necesita escalado
y_pred_rf = rf.predict(X_test)
y_pred_proba_rf = rf.predict_proba(X_test)[:, 1]

# Función para evaluar modelos
def evaluate_model(y_true, y_pred, y_pred_proba, model_name):
    print(f"\n=== Evaluación {model_name} ===")
    print(f"Accuracy: {accuracy_score(y_true, y_pred):.4f}")
    print(f"Precision: {precision_score(y_true, y_pred):.4f}")
    print(f"Recall: {recall_score(y_true, y_pred):.4f}")
    print(f"F1-Score: {f1_score(y_true, y_pred):.4f}")
    print(f"AUC-ROC: {roc_auc_score(y_true, y_pred_proba):.4f}")
    
    # Matriz de confusión
    cm = confusion_matrix(y_true, y_pred)
    print(f"\nMatriz de Confusión:")
    print(f"TN: {cm[0,0]}, FP: {cm[0,1]}")
    print(f"FN: {cm[1,0]}, TP: {cm[1,1]}")
    
    return {
        'accuracy': accuracy_score(y_true, y_pred),
        'precision': precision_score(y_true, y_pred),
        'recall': recall_score(y_true, y_pred),
        'f1': f1_score(y_true, y_pred),
        'auc': roc_auc_score(y_true, y_pred_proba)
    }

# Evaluar ambos modelos
metrics_lr = evaluate_model(y_test, y_pred_lr, y_pred_proba_lr, "Regresión Logística")
metrics_rf = evaluate_model(y_test, y_pred_rf, y_pred_proba_rf, "Random Forest")

# Comparación de modelos
comparison_df = pd.DataFrame({
    'Regresión Logística': metrics_lr,
    'Random Forest': metrics_rf
})

print("\n=== Comparación de Modelos ===")
print(comparison_df.round(4))
\`\`\`

**6. Interpretación de Resultados:**

\`\`\`python
# Importancia de características (Random Forest)
feature_importance = pd.DataFrame({
    'feature': features,
    'importance': rf.feature_importances_
}).sort_values('importance', ascending=False)

print("\nImportancia de Características (Random Forest):")
print(feature_importance)

# Visualizar importancia
plt.figure(figsize=(10, 6))
sns.barplot(data=feature_importance, x='importance', y='feature')
plt.title('Importancia de Características - Random Forest')
plt.xlabel('Importancia')
plt.show()

# Coeficientes de Regresión Logística
coef_df = pd.DataFrame({
    'feature': features,
    'coefficient': log_reg.coef_[0]
}).sort_values('coefficient', key=abs, ascending=False)

print("\nCoeficientes Regresión Logística:")
print(coef_df)

# Análisis de errores
print("\n=== Análisis de Errores (Random Forest) ===")
error_analysis = X_test.copy()
error_analysis['y_true'] = y_test
error_analysis['y_pred'] = y_pred_rf
error_analysis['correct'] = (y_test == y_pred_rf)

print("Casos incorrectamente clasificados:")
incorrect_cases = error_analysis[~error_analysis['correct']]
print(f"Total de errores: {len(incorrect_cases)}")
print(f"Falsos Positivos: {len(incorrect_cases[(incorrect_cases['y_true'] == 0) & (incorrect_cases['y_pred'] == 1)])}")
print(f"Falsos Negativos: {len(incorrect_cases[(incorrect_cases['y_true'] == 1) & (incorrect_cases['y_pred'] == 0)])}")
\`\`\`

**7. Conclusiones y Próximos Pasos:**

\`\`\`python
print("\n=== CONCLUSIONES DEL PROYECTO ===")
print("1. Características más importantes para la supervivencia:")
print("   - Sexo (especialmente ser mujer)")
print("   - Clase de pasajero (primera clase tenía ventaja)")
print("   - Edad (los más jóvenes tenían mejor chance)")
print("   - Tarifa pagada (correlacionada con clase)")

print("\n2. Rendimiento de modelos:")
if metrics_rf['accuracy'] > metrics_lr['accuracy']:
    print("   - Random Forest superó a Regresión Logística")
else:
    print("   - Regresión Logística superó a Random Forest")

print(f"   - Mejor accuracy: {max(metrics_rf['accuracy'], metrics_lr['accuracy']):.4f}")
print(f"   - Mejor AUC: {max(metrics_rf['auc'], metrics_lr['auc']):.4f}")

print("\n3. Próximos pasos para mejorar:")
print("   - Probar más algoritmos (SVM, XGBoost, etc.)")
print("   - Optimizar hiperparámetros con Grid Search")
print("   - Crear más características (ej: título del nombre)")
print("   - Usar validación cruzada para evaluación más robusta")
print("   - Analizar más a fondo los casos mal clasificados")
\`\`\`

**Resumen del Proyecto:**
Este proyecto demostró el ciclo completo de ML:
1. **Exploración:** Entendimos los datos y sus patrones
2. **Preparación:** Limpiamos datos, creamos características y codificamos variables
3. **Modelado:** Entrenamos múltiples algoritmos
4. **Evaluación:** Comparamos modelos con múltiples métricas
5. **Interpretación:** Analizamos qué características son importantes

Este enfoque sistemático es la base para cualquier proyecto de ML exitoso.`,
      quizId: "1-5",
      learningPath: [
        "Introducción al proyecto: Dataset del Titanic",
        "Carga de datos y exploración inicial",
        "Análisis de la estructura del dataset",
        "EDA: Análisis de la variable objetivo",
        "EDA: Visualizaciones de características clave",
        "EDA: Análisis de correlaciones",
        "Preparación: Manejo de valores faltantes",
        "Ingeniería de características: Creación de nuevas variables",
        "Codificación de variables categóricas",
        "Selección de características para el modelo",
        "División train/test y escalado",
        "Entrenamiento: Regresión Logística",
        "Entrenamiento: Random Forest",
        "Evaluación con múltiples métricas",
        "Comparación de modelos",
        "Interpretación: Importancia de características",
        "Análisis de errores del modelo",
        "Conclusiones y próximos pasos",
        "Reflexión sobre el ciclo completo de ML"
      ]
    },
  ],
};
