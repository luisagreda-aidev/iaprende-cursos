
import type { Module } from '@/data/modules';

export const module_6_evaluation_deployment: Module = {
    id: "6",
    title: "Módulo 6: Evaluación y Despliegue de Modelos",
    description: "Validando, afinando, desplegando y manteniendo modelos de ML.",
    category: "IA y Machine Learning", // Added category
    difficulty: "Intermedio", // Added difficulty
    lessons: [
      {
        id: "6-1",
        title: "Validación Cruzada (Cross-Validation)",
        content: `Cuando evaluamos un modelo de ML, queremos estimar qué tan bien **generalizará** a datos nuevos y nunca vistos. Una simple división en conjunto de entrenamiento (train) y prueba (test) tiene un inconveniente: el rendimiento medido en el conjunto de prueba puede depender mucho de *qué* datos específicos cayeron en cada conjunto.

La **Validación Cruzada (CV)** es una técnica de remuestreo más robusta para evaluar la capacidad de generalización de un modelo y reducir la dependencia de una única división train/test.

**Idea Principal:** Dividir repetidamente el conjunto de datos (generalmente, los datos *excluyendo* el conjunto de prueba final) en subconjuntos de entrenamiento y validación, entrenar el modelo en el subconjunto de entrenamiento y evaluarlo en el subconjunto de validación. El rendimiento final se promedia sobre todas las divisiones.

**Técnica K-Fold Cross-Validation:**
Es la técnica de CV más común.
1.  **Dividir:** El conjunto de datos (sin el test set) se divide aleatoriamente en *K* subconjuntos de tamaño aproximadamente igual, llamados "folds" (pliegues). Un valor común para K es 5 o 10.
2.  **Iterar:** Se realizan *K* iteraciones:
    *   En cada iteración \`i\` (de 1 a K):
        *   Se utiliza el **fold \`i\`** como conjunto de **validación**.
        *   Se utilizan los **K-1 folds restantes** como conjunto de **entrenamiento**.
        *   Se entrena el modelo con los datos de entrenamiento.
        *   Se evalúa el modelo entrenado en el fold de validación \`i\` y se guarda la métrica de rendimiento (ej. accuracy, MSE).
3.  **Promediar:** Se calcula el promedio (y a menudo la desviación estándar) de las K métricas de rendimiento obtenidas. Este promedio es una estimación más robusta del rendimiento de generalización del modelo que una sola división train/validation.

**Ventajas de K-Fold CV:**
*   **Uso Eficiente de los Datos:** Cada punto de datos se utiliza tanto para entrenamiento como para validación exactamente una vez.
*   **Estimación Más Robusta:** Reduce la varianza de la estimación del rendimiento comparado con una sola división.
*   **Detección de Overfitting:** Si el rendimiento en los folds de validación es mucho peor que en los de entrenamiento (dentro de cada iteración), indica sobreajuste.

**Implementación con Scikit-learn:**
\`\`\`python
from sklearn.model_selection import cross_val_score, KFold, train_test_split
from sklearn.linear_model import LogisticRegression # Ejemplo
from sklearn.datasets import make_classification
from sklearn.preprocessing import StandardScaler
import numpy as np # Importar numpy

# Generar datos de ejemplo
X_cv, y_cv = make_classification(n_samples=1000, n_features=20, random_state=42)

# Escalar datos
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_cv)

# ¡IMPORTANTE! Separar el test set ANTES de la CV
X_train_val, X_test, y_train_val, y_test = train_test_split(X_scaled, y_cv, test_size=0.2, random_state=42)

# Crear el modelo
model = LogisticRegression(random_state=42, max_iter=1000) # max_iter aumentado

# Definir la estrategia de CV (ej. KFold con K=5)
# Para clasificación, StratifiedKFold suele ser mejor si hay desbalanceo
# from sklearn.model_selection import StratifiedKFold
# kf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
kf = KFold(n_splits=5, shuffle=True, random_state=42) # Usamos KFold simple para el ejemplo

# Calcular las puntuaciones de CV (usando SOLO X_train_val, y_train_val)
# Asegurarse que la métrica es adecuada para el problema (accuracy para clasificación aquí)
scores = cross_val_score(model, X_train_val, y_train_val, cv=kf, scoring='accuracy')

print(f"Puntuaciones en cada fold: {scores}")
print(f"Accuracy Promedio (CV): {scores.mean():.4f}")
print(f"Desviación Estándar (CV): {scores.std():.4f}")

# (Más adelante, después del ajuste de hiperparámetros, se entrenaría
#  el modelo final con TODO X_train_val y se evaluaría en X_test, y_test)
\`\`\`

**Otras Técnicas de Validación Cruzada:**

*   **Stratified K-Fold:** Variante de K-Fold para **clasificación**. Asegura que cada fold tenga aproximadamente la misma proporción de muestras de cada clase que el conjunto completo. Esencial para datos desbalanceados. Scikit-learn a menudo la usa por defecto para clasificadores en cross_val_score si cv es un entero.
*   **Leave-One-Out Cross-Validation (LOOCV):** Un caso extremo de K-Fold donde K es igual al número de muestras (N). En cada iteración, se entrena con N-1 muestras y se valida con 1 muestra. Computacionalmente muy costoso, pero proporciona una estimación de sesgo bajo.
*   **Leave-P-Out Cross-Validation (LPOCV):** Similar a LOOCV, pero se dejan P muestras fuera para validación en cada iteración. Aún más costoso.
*   **Shuffle Split / Stratified Shuffle Split:** Crea un número específico de divisiones train/validation independientes y aleatorias. Permite controlar el tamaño de los conjuntos de validación. Útil si no necesitas usar todos los datos para validación en cada iteración.

**Uso en Ajuste de Hiperparámetros:**
La validación cruzada es fundamental cuando se realiza ajuste de hiperparámetros (como con GridSearchCV o RandomizedSearchCV). Dentro de estas herramientas, la CV se utiliza para evaluar cada combinación de hiperparámetros en los folds, asegurando que la elección de los mejores hiperparámetros no sobreajuste a una única división de validación.

**Importante:** El conjunto de **prueba final (test set)** debe mantenerse completamente separado y usarse *solo una vez* al final del todo el proceso (después de seleccionar el modelo y ajustar los hiperparámetros mediante CV) para obtener una estimación final e imparcial del rendimiento del modelo en datos verdaderamente nuevos.`,
        quizId: "6-1",
        learningPath: [
            "Problema: Evaluación con una sola división Train/Test",
            "Objetivo de CV: Estimación Robusta de Generalización",
            "Concepto de Remuestreo",
            "K-Fold CV: Paso 1 - División en K Folds",
            "K-Fold CV: Paso 2 - Iteración (Entrenar en K-1, Validar en 1)",
            "K-Fold CV: Paso 3 - Promediar Métricas",
            "Ventaja CV: Uso Eficiente de Datos",
            "Ventaja CV: Estimación Menos Variable",
            "Ventaja CV: Detección de Overfitting",
            "Importancia de Separar el Test Set *Antes* de CV",
            "Implementación Scikit-learn: `cross_val_score`",
            "Definición de Estrategia: `KFold` (parámetros `n_splits`, `shuffle`)",
            "Parámetro `scoring` en `cross_val_score`",
            "Interpretación de los Resultados (Media y Desv. Estándar)",
            "Ejemplo de código con Scikit-learn",
            "Variante: Stratified K-Fold (Para Clasificación Desbalanceada)",
            "Variante: Leave-One-Out CV (LOOCV) - Concepto y Costo",
            "Variante: Leave-P-Out CV (LPOCV)",
            "Variante: Shuffle Split / Stratified Shuffle Split",
            "Uso Crucial de CV en Ajuste de Hiperparámetros (Grid/Randomized Search)",
            "Importancia de Mantener el Test Set Final Separado",
        ]
      },
      {
        id: "6-2",
        title: "Ajuste de Hiperparámetros",
        content: `Mientras que los **parámetros** de un modelo son aquellos que se aprenden directamente de los datos durante el entrenamiento (ej. los pesos en una red neuronal, los coeficientes en una regresión lineal), los **hiperparámetros** son configuraciones externas al modelo que deben establecerse *antes* de que comience el proceso de entrenamiento. No se aprenden de los datos.

**Ejemplos de Hiperparámetros:**
*   El número de clusters \`K\` en K-Means.
*   El parámetro de regularización \`C\` y el tipo de \`kernel\` (y su \`gamma\`) en SVM.
*   La \`max_depth\` (profundidad máxima) o \`min_samples_leaf\` en un Árbol de Decisión.
*   El número de árboles (\`n_estimators\`) en un Random Forest.
*   La \`learning_rate\` (tasa de aprendizaje) o el número de capas/neuronas en una Red Neuronal.

**Importancia:**
La elección de los hiperparámetros puede tener un impacto **significativo** en el rendimiento del modelo. Un mal ajuste puede llevar a underfitting (modelo demasiado simple) o overfitting (modelo demasiado complejo que no generaliza).

**El Proceso: Búsqueda de Hiperparámetros:**
Dado que no se aprenden, debemos encontrar la mejor combinación de hiperparámetros mediante experimentación. Las técnicas comunes automatizan esta búsqueda:

1.  **Grid Search (Búsqueda en Rejilla):**
    *   **Concepto:** Define una "rejilla" de posibles valores para cada hiperparámetro que quieres ajustar. Grid Search prueba **todas las combinaciones posibles** de estos valores.
    *   **Proceso:** Para cada combinación, utiliza **validación cruzada (CV)** para evaluar el rendimiento del modelo.
    *   **Resultado:** Selecciona la combinación de hiperparámetros que obtuvo el mejor rendimiento promedio en la validación cruzada.
    *   **Ventaja:** Exhaustivo, garantiza encontrar la mejor combinación dentro de la rejilla definida.
    *   **Desventaja:** Computacionalmente muy costoso, especialmente si hay muchos hiperparámetros o rangos amplios de valores (costo exponencial).
    *   **Implementación (Scikit-learn \`GridSearchCV\`):**
        \`\`\`python
        from sklearn.model_selection import GridSearchCV, train_test_split
        from sklearn.svm import SVC # Ejemplo
        from sklearn.datasets import make_classification
        from sklearn.preprocessing import StandardScaler
        import numpy as np # Importar numpy

        # Generar datos y escalar (igual que en CV)
        X_grid, y_grid = make_classification(n_samples=500, n_features=20, random_state=42) # Menos datos para rapidez
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X_grid)
        X_train_val, X_test, y_train_val, y_test = train_test_split(X_scaled, y_grid, test_size=0.2, random_state=42)

        # Definir el modelo base
        svc = SVC(random_state=42, probability=True) # probability=True si necesitas predict_proba

        # Definir la rejilla de parámetros a probar
        param_grid = {
            'C': [0.1, 1, 10], # Reducido para ejemplo
            'gamma': ['scale', 'auto', 0.1, 1], # 'scale' y 'auto' son opciones comunes
            'kernel': ['rbf', 'linear'] # Probamos dos kernels
        } # 3 * 4 * 2 = 24 combinaciones

        # Configurar GridSearchCV (con CV K=3 por defecto para rapidez en ejemplo)
        # Para resultados más fiables usar cv=5 o 10
        # scoring='roc_auc' o 'f1' puede ser mejor que 'accuracy' en desbalanceo
        grid_search = GridSearchCV(estimator=svc,
                                   param_grid=param_grid,
                                   cv=3,
                                   scoring='accuracy',
                                   verbose=1, # Muestra progreso
                                   n_jobs=-1) # Usa todos los cores

        print("Iniciando GridSearchCV...")
        # Ejecutar la búsqueda (sobre datos de entrenamiento/validación)
        grid_search.fit(X_train_val, y_train_val)
        print("GridSearchCV completado.")

        # Mejores parámetros encontrados
        print(f"\\nMejores parámetros: {grid_search.best_params_}")
        # Mejor puntuación de CV
        print(f"Mejor puntuación CV (Accuracy): {grid_search.best_score_:.4f}")

        # Modelo con los mejores parámetros (ya re-entrenado en todos los datos train_val)
        best_model = grid_search.best_estimator_

        # Evaluar el mejor modelo en el Test Set (¡solo al final!)
        test_accuracy = best_model.score(X_test, y_test)
        print(f"\\nAccuracy en Test Set del Mejor Modelo: {test_accuracy:.4f}")
        \`\`\`

2.  **Random Search (Búsqueda Aleatoria):**
    *   **Concepto:** En lugar de probar todas las combinaciones, Random Search prueba un número **fijo** (\`n_iter\`) de combinaciones elegidas **aleatoriamente** de los rangos o distribuciones especificadas para cada hiperparámetro.
    *   **Proceso:** Para cada combinación aleatoria seleccionada, utiliza CV para evaluar el rendimiento.
    *   **Resultado:** Selecciona la mejor combinación probada.
    *   **Ventaja:** Mucho más eficiente computacionalmente que Grid Search, especialmente con muchos hiperparámetros. A menudo encuentra combinaciones muy buenas (o incluso las mejores) con muchas menos iteraciones, ya que no todos los hiperparámetros son igualmente importantes.
    *   **Desventaja:** No garantiza encontrar la mejor combinación absoluta.
    *   **Implementación (Scikit-learn \`RandomizedSearchCV\`):** Se usa de forma muy similar a \`GridSearchCV\`, pero en lugar de un \`param_grid\` con valores fijos, se le da un diccionario con distribuciones (ej. de \`scipy.stats\`) o listas de las que muestrear. Se especifica \`n_iter\`.

3.  **Optimización Bayesiana:**
    *   **Concepto:** Enfoque más avanzado que utiliza los resultados de evaluaciones anteriores para decidir qué combinación de hiperparámetros probar a continuación. Construye un modelo probabilístico de la función objetivo (rendimiento vs hiperparámetros) y lo usa para elegir puntos prometedores.
    *   **Ventaja:** Puede ser aún más eficiente que Random Search, encontrando buenos resultados con menos iteraciones.
    *   **Desventaja:** Más complejo de implementar y entender. Librerías: Hyperopt, Scikit-optimize, Optuna.

**Consideraciones:**
*   La búsqueda de hiperparámetros debe realizarse utilizando solo los datos de entrenamiento y validación (idealmente mediante CV).
*   El conjunto de prueba final se reserva para evaluar el modelo *final* seleccionado con los *mejores* hiperparámetros encontrados.

El ajuste de hiperparámetros es un paso iterativo y crucial para maximizar el potencial de cualquier algoritmo de Machine Learning.`,
        quizId: "6-2",
        learningPath: [
            "Distinción: Parámetros vs. Hiperparámetros",
            "Ejemplos Concretos de Hiperparámetros (K en K-Means, C/gamma en SVM, max_depth en Árbol, learning_rate en NN)",
            "Importancia del Ajuste: Impacto en Underfitting/Overfitting",
            "Objetivo: Encontrar la Mejor Combinación Experimentalmente",
            "Técnica 1: Grid Search - Concepto (Rejilla Exhaustiva)",
            "Grid Search: Proceso con Validación Cruzada",
            "Grid Search: Ventaja (Exhaustividad)",
            "Grid Search: Desventaja (Costo Computacional Exponencial)",
            "Implementación Grid Search con Scikit-learn (`GridSearchCV`)",
            "Parámetros Clave `GridSearchCV`: `estimator`, `param_grid`, `cv`, `scoring`, `n_jobs`",
            "Atributos Clave `GridSearchCV`: `best_params_`, `best_score_`, `best_estimator_`",
            "Ejemplo de código `GridSearchCV` con SVM",
            "Evaluación Final del Mejor Modelo en Test Set",
            "Técnica 2: Random Search - Concepto (Muestreo Aleatorio Fijo)",
            "Random Search: Proceso con Validación Cruzada",
            "Random Search: Ventaja (Eficiencia Computacional)",
            "Random Search: Desventaja (No Garantiza Óptimo Absoluto)",
            "Implementación Random Search con Scikit-learn (`RandomizedSearchCV`)",
            "Parámetro Clave `RandomizedSearchCV`: `n_iter`",
            "Definición de Distribuciones de Parámetros para `RandomizedSearchCV`",
            "Técnica 3: Optimización Bayesiana (Concepto General)",
            "Optimización Bayesiana: Ventaja (Mayor Eficiencia Potencial)",
            "Optimización Bayesiana: Desventaja (Complejidad)",
            "Mención de Librerías para Optimización Bayesiana",
            "Consideración Clave: Realizar Búsqueda *Antes* de Evaluar en Test Set",
        ]
      },
      {
        id: "6-3",
        title: "Despliegue de Modelos (Deployment)",
        content: `El despliegue (o deployment) es el proceso de poner un modelo de Machine Learning entrenado y evaluado en un **entorno operativo** para que pueda recibir nuevas entradas y generar predicciones o decisiones que aporten valor real. Un modelo solo es útil si se puede utilizar.

**Formas Comunes de Despliegue:**

1.  **Exposición como API (Servicio Web):**
    *   **Concepto:** El modelo se encapsula dentro de una aplicación web que expone puntos finales (endpoints) a través de una API (generalmente RESTful).
    *   **Flujo:** Una aplicación cliente (otra web, app móvil, sistema backend) envía una solicitud HTTP (ej. POST) con los datos de entrada al endpoint de la API. La API procesa los datos (preprocesamiento), los pasa al modelo cargado, obtiene la predicción y la devuelve en la respuesta HTTP (ej. en formato JSON).
    *   **Tecnologías Comunes:**
        *   Python: Frameworks como **Flask**, **FastAPI** (muy popular por su rendimiento y características modernas como validación de datos con Pydantic y documentación automática), Django.
        *   Contenerización: **Docker** para empaquetar el modelo, sus dependencias y la API en una imagen portable.
        *   Orquestación: **Kubernetes** para gestionar y escalar los contenedores en producción.
    *   **Ventajas:** Flexibilidad (cualquier cliente que hable HTTP puede usarlo), desacoplamiento, escalabilidad.
    *   **Desventajas:** Requiere infraestructura web, gestión de la API.
    *   **Ejemplo Conceptual (FastAPI):**
        \`\`\`python
        # Este es un ejemplo conceptual, requiere instalación de fastapi, uvicorn, joblib, pandas, pydantic
        # Asume que tienes un archivo 'mi_pipeline_modelo.joblib' guardado
        # from fastapi import FastAPI
        # from pydantic import BaseModel, Field # Importar Field si necesitas alias
        # import joblib
        # import pandas as pd
        # import numpy as np # Importar numpy si es necesario

        # app = FastAPI()

        # # Cargar el pipeline preprocesador + modelo
        # try:
        #     # Especificar la ruta completa si es necesario
        #     pipeline = joblib.load('mi_pipeline_modelo.joblib')
        #     print("Modelo cargado exitosamente.")
        # except FileNotFoundError:
        #     print("Error: Archivo del modelo 'mi_pipeline_modelo.joblib' no encontrado.")
        #     pipeline = None # O manejar el error apropiadamente
        # except Exception as e:
        #      print(f"Error al cargar el modelo: {e}")
        #      pipeline = None

        # # Definir el esquema de entrada con Pydantic
        # # Asegúrate que los nombres aquí coinciden con las columnas del DataFrame
        # # usado para ENTRENAR el pipeline (ANTES de cualquier transformación)
        # class InputFeatures(BaseModel):
        #     edad: float | None = None # Permitir None si hay imputación
        #     salario: float
        #     genero: str
        #     ciudad: str | None = None # Permitir None si hay imputación
        #     puntuacion_extra: float
        #     # Añadir todas las features esperadas por el pipeline original

        # @app.post("/predict")
        # async def predict(data: InputFeatures):
        #     if pipeline is None:
        #         return {"error": "Modelo no cargado o error al cargar"}
        #     try:
        #         # Convertir datos Pydantic a DataFrame
        #         # La clave es que el DataFrame TENGA las MISMAS COLUMNAS y ORDEN
        #         # que el DataFrame original con el que se hizo .fit() al pipeline
        #         input_df = pd.DataFrame([data.dict()])
        #         print("DataFrame de Entrada para Predicción:\n", input_df)

        #         # Realizar predicción
        #         prediction = pipeline.predict(input_df)
        #         prediction_proba = None
        #         if hasattr(pipeline, "predict_proba"):
        #             try:
        #                 prediction_proba = pipeline.predict_proba(input_df)
        #             except Exception as proba_e:
        #                 print(f"Error en predict_proba: {proba_e}") # No crítico si falla

        #         # Convertir la predicción a un tipo serializable
        #         # .tolist()[0] funciona bien para predicciones únicas
        #         result = {"prediction": prediction.tolist()[0]}
        #         if prediction_proba is not None:
        #             # Enviar probabilidades para ambas clases si es clasificación binaria
        #             result["probabilities"] = prediction_proba.tolist()[0]

        #         return result
        #     except Exception as e:
        #          print(f"Error durante la predicción: {e}")
        #          import traceback
        #          traceback.print_exc() # Imprimir traceback para más detalles
        #          return {"error": f"Error durante la predicción: {e}"}

        # # Para ejecutar localmente: uvicorn nombre_archivo_python:app --reload
        # # Ejemplo: uvicorn main_api:app --reload
        \`\`\`

2.  **Integración Directa en Aplicaciones (Batch o Embebido):**
    *   **Predicción por Lotes (Batch Scoring):** El modelo se ejecuta periódicamente (ej. cada noche) sobre un gran conjunto de datos nuevos almacenados (ej. en una base de datos o data lake). Las predicciones se guardan para su uso posterior. Común en tareas de reporting, segmentación de clientes, etc.
    *   **Modelo Embebido:** El modelo (o su código de predicción) se integra directamente en el código de la aplicación cliente (ej. una app móvil que realiza predicciones offline, un sistema de escritorio). Requiere que el modelo sea lo suficientemente ligero y que el entorno de la aplicación pueda ejecutarlo. TensorFlow Lite y ONNX Runtime son ejemplos para despliegue embebido.
    *   **Ventajas:** Más simple para predicción batch, puede funcionar offline (embebido).
    *   **Desventajas:** Menos flexibilidad (acoplado a la aplicación), la actualización del modelo puede requerir actualizar toda la aplicación (embebido).

3.  **Plataformas Cloud de ML:**
    *   **Concepto:** Servicios ofrecidos por proveedores cloud (AWS, Google Cloud, Azure, etc.) que gestionan gran parte de la infraestructura y el flujo de trabajo del despliegue.
    *   **Servicios Típicos:**
        *   **AWS SageMaker:** Endpoints de inferencia, procesamiento batch, gestión de modelos.
        *   **Google AI Platform / Vertex AI:** Predicción online y batch, gestión de modelos, pipelines.
        *   **Azure Machine Learning:** Endpoints, inferencia batch, MLOps.
    *   **Ventajas:** Infraestructura gestionada, escalabilidad, herramientas integradas de MLOps (monitoreo, versionado).
    *   **Desventajas:** Costo, dependencia del proveedor (vendor lock-in).

**Consideraciones Clave en el Despliegue:**

*   **Preprocesamiento:** Los mismos pasos de preprocesamiento aplicados durante el entrenamiento deben aplicarse a los nuevos datos que llegan para predicción. **Guardar y cargar el Pipeline completo** (preprocesador + modelo) es la mejor práctica para asegurar consistencia.
*   **Serialización del Modelo:** Guardar el modelo entrenado en un archivo.
    *   Scikit-learn: \`joblib.dump(pipeline, 'mi_pipeline.joblib')\` / \`joblib.load(...)\` (preferido para objetos con arrays NumPy grandes).
    *   Keras/TensorFlow: \`model.save('mi_modelo.keras')\` / \`keras.models.load_model(...)\`.
    *   PyTorch: \`torch.save(model.state_dict(), 'pesos.pth')\` / \`model.load_state_dict(torch.load(...))\`.
*   **Versionado:** Es crucial versionar tanto el código del modelo, los datos de entrenamiento, como el propio artefacto del modelo entrenado (ej. usando MLflow, DVC, Git LFS).
*   **Latencia:** ¿Cuánto tiempo tarda el modelo en generar una predicción? Crítico para aplicaciones en tiempo real.
*   **Rendimiento (Throughput):** ¿Cuántas predicciones por segundo puede manejar el sistema?
*   **Escalabilidad:** ¿Puede el sistema manejar aumentos en la carga de solicitudes?
*   **Seguridad:** Proteger la API y el modelo.
*   **Costo:** Infraestructura, mantenimiento.
*   **Monitoreo:** (Ver siguiente lección).

El despliegue marca la transición del modelo desde un entorno de desarrollo/investigación a un sistema que genera valor operativo.`,
        quizId: "6-3",
        learningPath: [
            "Definición: Poner el modelo en un entorno operativo",
            "Propósito: Generar valor con nuevas predicciones",
            "Opción 1: Despliegue como API Web",
            "API: Flujo (Cliente -> Request HTTP -> API -> Modelo -> Response HTTP)",
            "API: Tecnologías (Flask, FastAPI, Docker, Kubernetes)",
            "API: Ventajas (Flexibilidad, Escalabilidad)",
            "API: Desventajas (Infraestructura, Gestión)",
            "API: Ejemplo Conceptual con FastAPI y Pydantic",
            "Opción 2: Integración Directa",
            "Integración: Predicción por Lotes (Batch Scoring) - Concepto y Uso",
            "Integración: Modelo Embebido (Offline, Móvil) - Concepto y Tecnologías (TF Lite, ONNX)",
            "Integración: Ventajas y Desventajas",
            "Opción 3: Plataformas Cloud ML",
            "Cloud: Concepto (Infraestructura Gestionada)",
            "Cloud: Ejemplos (AWS SageMaker, Google Vertex AI, Azure ML)",
            "Cloud: Ventajas (Escalabilidad, MLOps)",
            "Cloud: Desventajas (Costo, Vendor Lock-in)",
            "Consideración: Replicar Preprocesamiento (¡Usar Pipelines Guardados!)",
            "Consideración: Serialización/Guardado de Modelos (Joblib, Keras, PyTorch)",
            "Consideración: Versionado (Código, Datos, Modelo - MLflow, DVC, Git LFS)",
            "Consideración: Latencia",
            "Consideración: Rendimiento (Throughput)",
            "Consideración: Escalabilidad",
            "Consideración: Seguridad",
            "Consideración: Costo",
            "Transición: Desarrollo -> Operación",
        ]
      },
      {
        id: "6-4",
        title: "Monitoreo y Mantenimiento",
        content: `El ciclo de vida de un modelo de Machine Learning no termina con el despliegue. El mundo real cambia constantemente, y un modelo que funcionaba bien hoy puede degradarse con el tiempo. El monitoreo y mantenimiento continuos son esenciales para asegurar que el modelo siga aportando valor y funcionando correctamente.

**¿Por qué Monitorear?**

*   **Degradación del Rendimiento:** El rendimiento del modelo puede disminuir debido a cambios en los datos subyacentes o en el propio concepto que el modelo intenta predecir.
*   **Deriva de Datos (Data Drift):** La distribución estadística de los datos de entrada cambia con el tiempo. Por ejemplo, cambian las características demográficas de los clientes, surgen nuevos tipos de fraude, o cambian los patrones de uso de un producto. El modelo fue entrenado con datos "viejos" y puede no generalizar bien a los nuevos. Se detecta comparando distribuciones (ej. con test KS, Chi-cuadrado).
*   **Deriva de Concepto (Concept Drift):** La relación entre las características de entrada y la variable objetivo cambia. Lo que antes era un buen predictor puede dejar de serlo. Por ejemplo, una campaña de marketing cambia la relación entre las características del cliente y la probabilidad de compra. Es más difícil de detectar directamente sin etiquetas nuevas.
*   **Problemas Técnicos:** Errores en el pipeline de datos, fallos en la infraestructura, problemas con dependencias.
*   **Identificación de Casos Borde o Errores Sistemáticos:** Descubrir si el modelo falla consistentemente para ciertos subgrupos de datos.

**¿Qué Monitorear?**

1.  **Métricas de Rendimiento del Modelo:**
    *   Seguir las mismas métricas de evaluación usadas durante el desarrollo (Accuracy, Precision, Recall, F1, AUC, MSE, MAE, etc.), pero calculadas sobre los datos de producción *reales* (si se dispone de etiquetas a posteriori, lo cual puede tener retraso).
    *   Establecer umbrales de alerta si el rendimiento cae por debajo de un nivel aceptable.
2.  **Estadísticas de los Datos de Entrada:**
    *   Monitorear la distribución de cada característica (media, mediana, desviación estándar, percentiles para numéricas; frecuencias para categóricas).
    *   **Detectar cambios significativos (Data Drift):** Comparar la distribución actual (ventana de tiempo reciente) con la de los datos de entrenamiento o una ventana de referencia anterior. Usar tests estadísticos (Kolmogorov-Smirnov, Chi-cuadrado) o métricas de distancia entre distribuciones (PSI - Population Stability Index).
    *   Vigilar la proporción de valores faltantes, la aparición de nuevas categorías, o valores fuera de rango esperado.
3.  **Estadísticas de las Predicciones de Salida:**
    *   Monitorear la distribución de las predicciones del modelo (ej. histograma de probabilidades predichas, frecuencia de clases predichas). Cambios inesperados pueden indicar problemas (posiblemente Concept Drift o Data Drift severo).
4.  **Métricas Operacionales del Sistema:**
    *   Latencia de las predicciones (promedio, percentiles).
    *   Rendimiento (predicciones por segundo, QPS).
    *   Tasa de errores del sistema (ej. errores 5xx de la API).
    *   Uso de recursos (CPU, memoria, GPU).

**Mantenimiento y Reentrenamiento:**

Basándose en los resultados del monitoreo, se toman acciones de mantenimiento:

*   **Reentrenamiento Programado:** Volver a entrenar el modelo periódicamente (ej. semanal, mensual) con datos recientes, incluso si no se ha detectado una degradación significativa. Mantiene el modelo actualizado con los patrones más recientes. Es la estrategia más simple pero puede ser innecesaria si no hay cambios.
*   **Reentrenamiento Desencadenado por Alertas:** Reentrenar el modelo solo cuando las métricas de monitoreo (rendimiento, data drift) cruzan umbrales predefinidos. Más eficiente, pero requiere un sistema de monitoreo robusto.
*   **Actualización Completa del Modelo:** Si el rendimiento decae mucho o el problema cambia fundamentalmente, puede ser necesario rediseñar el modelo, hacer nueva ingeniería de características, o cambiar el algoritmo (volver a fases anteriores del ciclo de vida).
*   **Ajuste de Umbrales:** En clasificación, ajustar el umbral de decisión si cambian los costes relativos de los errores o si la distribución de predicciones cambia.
*   **Corrección de Errores:** Solucionar problemas técnicos en el pipeline de datos, la API, o la infraestructura.

**Herramientas de MLOps:**
Existen plataformas y herramientas de MLOps (Machine Learning Operations) que ayudan a automatizar y gestionar el monitoreo, versionado, reentrenamiento y despliegue (ej. MLflow, Kubeflow, Seldon Core, WhyLabs, Arize, Fiddler, y las ofrecidas por los proveedores cloud).

El monitoreo y mantenimiento son parte integral de la gestión responsable y efectiva de los sistemas de ML en producción, asegurando su valor a largo plazo.`,
        quizId: "6-4",
        learningPath: [
          "Introducción: El trabajo continúa después del despliegue",
          "Necesidad del Monitoreo: Degradación del Rendimiento",
          "Causa 1: Deriva de Datos (Data Drift) - Concepto, Ejemplos, Detección",
          "Causa 2: Deriva de Concepto (Concept Drift) - Concepto, Ejemplos, Dificultad Detección",
          "Otras Causas: Problemas Técnicos, Errores Sistemáticos",
          "Qué Monitorear 1: Métricas de Rendimiento del Modelo (en Producción, Retraso Etiquetas)",
          "Establecimiento de Umbrales de Alerta (Rendimiento)",
          "Qué Monitorear 2: Estadísticas de Datos de Entrada",
          "Detección de Data Drift (Tests Estadísticos KS/Chi2, PSI)",
          "Monitorización de Faltantes, Nuevas Categorías, Rangos",
          "Qué Monitorear 3: Estadísticas de Predicciones de Salida (Distribución)",
          "Qué Monitorear 4: Métricas Operacionales (Latencia, Throughput, Errores, Recursos)",
          "Acciones de Mantenimiento: Introducción",
          "Mantenimiento: Reentrenamiento Programado (Ventajas/Desventajas)",
          "Mantenimiento: Reentrenamiento Desencadenado por Alertas",
          "Mantenimiento: Actualización Completa del Modelo",
          "Mantenimiento: Ajuste de Umbrales (Clasificación)",
          "Mantenimiento: Corrección de Errores Técnicos",
          "Herramientas de MLOps (MLflow, Kubeflow, Cloud, Monitoreo Específico)",
          "Conclusión: Monitoreo como gestión responsable y continua",
        ]
      },
    ],
};
