
import type { Module } from '@/data/modules';

export const module_3_unsupervised: Module = {
  id: "3",
  title: "Módulo 3: Aprendizaje No Supervisado",
  description: "Descubriendo patrones ocultos con Clustering y Reducción de dimensionalidad.",
  category: "IA y Machine Learning", // Added category
  difficulty: "Intermedio", // Added difficulty
  lessons: [
    {
      id: "3-1",
      title: "Introducción al Aprendizaje No Supervisado",
      content: `A diferencia del aprendizaje supervisado, en el aprendizaje no supervisado **no disponemos de etiquetas** o resultados correctos predefinidos para nuestros datos. El objetivo principal es explorar la estructura inherente de los datos y descubrir patrones interesantes por sí mismos.

**Características Clave:**
*   **Datos sin Etiquetar:** Solo contamos con las características de entrada (X), no con una variable objetivo (y).
*   **Descubrimiento de Estructuras:** El foco está en encontrar grupos naturales, relaciones ocultas, o representaciones más simples de los datos.
*   **Exploratorio:** A menudo se utiliza en las fases iniciales de análisis para entender mejor los datos antes de aplicar técnicas supervisadas o para generar hipótesis.

**Principales Tareas del Aprendizaje No Supervisado:**

1.  **Clustering (Agrupamiento):**
    *   **Objetivo:** Dividir el conjunto de datos en grupos (clusters) de forma que los puntos dentro de un mismo grupo sean muy similares entre sí, y muy diferentes de los puntos en otros grupos.
    *   **Similaridad:** La noción de "similaridad" se define mediante una métrica de distancia (ej. distancia Euclidiana).
    *   **Aplicaciones:** Segmentación de clientes, agrupación de documentos, detección de comunidades en redes sociales, compresión de imágenes (cuantización vectorial).

2.  **Reducción de Dimensionalidad:**
    *   **Objetivo:** Reducir el número de características (variables o dimensiones) de un conjunto de datos, intentando preservar la mayor cantidad de información relevante posible.
    *   **Motivación:**
        *   Combatir la "maldición de la dimensionalidad" (problemas con datos de muy alta dimensión).
        *   Reducir la complejidad computacional.
        *   Facilitar la visualización de datos (reduciendo a 2D o 3D).
        *   Eliminar ruido o redundancia.
    *   **Aplicaciones:** Visualización, compresión de datos, preprocesamiento para otros algoritmos de ML.

3.  **Detección de Anomalías (Outlier Detection):**
    *   **Objetivo:** Identificar puntos de datos que son significativamente diferentes del resto del conjunto de datos.
    *   **Aplicaciones:** Detección de fraudes, monitoreo de sistemas (identificar fallos), control de calidad industrial, detección de intrusiones en redes.

4.  **Aprendizaje de Reglas de Asociación:**
    *   **Objetivo:** Descubrir relaciones interesantes o reglas de la forma "Si {A} entonces {B}" en grandes conjuntos de datos transaccionales.
    *   **Aplicaciones:** Análisis de la cesta de la compra (Market Basket Analysis - "quienes compran pañales también suelen comprar cerveza"), sistemas de recomendación.

El aprendizaje no supervisado es fundamental para extraer conocimiento directamente de los datos crudos y entender su estructura subyacente.`,
      quizId: "3-1",
      learningPath: [
          "Definición: Aprendizaje sin Etiquetas",
          "Contraste con Aprendizaje Supervisado",
          "Objetivo Principal: Descubrimiento de Estructuras",
          "Naturaleza Exploratoria",
          "Tarea 1: Clustering - Objetivo y Concepto de Similaridad",
          "Tarea 1: Clustering - Aplicaciones",
          "Tarea 2: Reducción de Dimensionalidad - Objetivo",
          "Tarea 2: Reducción de Dimensionalidad - Motivaciones (Maldición Dimensionalidad, Visualización, etc.)",
          "Tarea 2: Reducción de Dimensionalidad - Aplicaciones",
          "Tarea 3: Detección de Anomalías - Objetivo",
          "Tarea 3: Detección de Anomalías - Aplicaciones",
          "Tarea 4: Aprendizaje de Reglas de Asociación - Objetivo",
          "Tarea 4: Aprendizaje de Reglas de Asociación - Aplicaciones (Análisis Cesta Compra)",
          "Importancia General del Aprendizaje No Supervisado",
      ]
    },
    {
      id: "3-2",
      title: "Clustering: K-Means",
      content: `El clustering es una técnica central del aprendizaje no supervisado que busca particionar un conjunto de datos en varios grupos (clusters) basados en la similaridad de los puntos de datos.

**Principio Fundamental:** Maximizar la similaridad *intra-cluster* (dentro del grupo) y minimizar la similaridad *inter-cluster* (entre grupos). La similaridad se mide típicamente con una métrica de distancia (ej. Euclidiana, Manhattan, Coseno).

**Algoritmo K-Means:**
Es uno de los algoritmos de clustering más populares y simples.
*   **Objetivo:** Particionar los datos en *K* clusters predefinidos, donde cada punto pertenece al cluster cuyo centroide (media de los puntos del cluster) está más cercano.
*   **Pasos del Algoritmo:**
    1.  **Inicialización:** Elegir aleatoriamente *K* puntos de los datos como centroides iniciales (o usar 'k-means++' para una inicialización más inteligente).
    2.  **Asignación:** Asignar cada punto de datos al centroide más cercano (usando la distancia Euclidiana, por ejemplo). Esto forma *K* clusters temporales.
    3.  **Actualización:** Recalcular la posición de los centroides como la media de todos los puntos asignados a ese cluster.
    4.  **Iteración:** Repetir los pasos 2 y 3 hasta que los centroides dejen de moverse significativamente o se alcance un número máximo de iteraciones.
*   **Elección de K:** El número de clusters (K) debe ser especificado de antemano. Encontrar el valor óptimo de K no es trivial. Técnicas comunes:
    *   **Método del Codo (Elbow Method):** Graficar la suma de las distancias al cuadrado dentro de cada cluster (WCSS - Within-Cluster Sum of Squares, atributo \`inertia_\` en Scikit-learn) para diferentes valores de K. Se busca el "codo" en la gráfica, donde añadir más clusters ya no reduce significativamente la WCSS.
    *   **Coeficiente de Silueta (Silhouette Score):** Mide qué tan bien separado está un punto de los clusters vecinos. Un valor cercano a 1 indica buena separación, cercano a 0 indica solapamiento, y negativo indica posible asignación incorrecta. Se calcula el promedio de silueta para diferentes K y se elige el K que maximiza este promedio.
*   **Implementación Scikit-learn:**
    \`\`\`python
    from sklearn.cluster import KMeans
    from sklearn.preprocessing import StandardScaler
    from sklearn.metrics import silhouette_score
    from sklearn.datasets import make_blobs # Para generar datos para clustering
    import matplotlib.pyplot as plt
    import numpy as np
    import pandas as pd

    # Generar datos de ejemplo
    X_blob, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.8, random_state=42)
    X_blob_df = pd.DataFrame(X_blob, columns=['Feature1', 'Feature2'])

    # Escalar datos (¡MUY IMPORTANTE para K-Means!)
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X_blob_df)

    # Encontrar K óptimo (ejemplo con método del codo)
    wcss = []
    k_range = range(1, 11)
    for k in k_range:
        kmeans = KMeans(n_clusters=k, init='k-means++', random_state=42, n_init=10)
        kmeans.fit(X_scaled)
        wcss.append(kmeans.inertia_) # inertia_ es la WCSS

    plt.figure(figsize=(8, 5))
    plt.plot(k_range, wcss, marker='o', linestyle='--')
    plt.title('Método del Codo para Encontrar K Óptimo')
    plt.xlabel('Número de Clusters (K)')
    plt.ylabel('WCSS (Inertia)')
    plt.grid(True)
    # plt.show() # Descomentar para mostrar
    plt.close() # Cerrar figura

    # K óptimo parece ser 4 según el codo

    k_optimo = 4
    kmeans_final = KMeans(n_clusters=k_optimo, init='k-means++', random_state=42, n_init=10)
    cluster_labels = kmeans_final.fit_predict(X_scaled)

    # Evaluar con Silueta
    silhouette_avg = silhouette_score(X_scaled, cluster_labels)
    print(f"Para K={k_optimo}, Coeficiente de Silueta Promedio: {silhouette_avg:.4f}")

    # Acceder a los centroides
    centroides = kmeans_final.cluster_centers_
    print(f"\nCentroides (en espacio escalado):\n{centroides}")

    # Visualizar los clusters (Opcional)
    plt.figure(figsize=(8, 6))
    colors = plt.cm.viridis(np.linspace(0, 1, k_optimo))
    for k, col in zip(range(k_optimo), colors):
        class_member_mask = (cluster_labels == k)
        xy = X_scaled[class_member_mask]
        plt.scatter(xy[:, 0], xy[:, 1], c=[col], s=50, label=f'Cluster {k}')

    # Plotear centroides
    # centroides_orig = scaler.inverse_transform(centroides) # Opcional: ver centroides en escala original
    plt.scatter(centroides[:, 0], centroides[:, 1], s=250, marker='*', c='red', edgecolor='black', label='Centroides')
    plt.title(f'Clusters K-Means (K={k_optimo})')
    plt.xlabel('Feature 1 (scaled)')
    plt.ylabel('Feature 2 (scaled)')
    plt.legend()
    plt.grid(True)
    # plt.show() # Descomentar para mostrar
    plt.close() # Cerrar figura
    \`\`\`
*   **Limitaciones de K-Means:**
    *   Sensible a la inicialización aleatoria (se soluciona con \`n_init>1\` y \`init='k-means++'\`).
    *   Asume clusters de forma esférica y tamaño similar. No funciona bien con formas irregulares o densidades variables.
    *   Necesita que se especifique K.
    *   Sensible a outliers (pueden distorsionar los centroides).
    *   **Requiere escalado de características!**

**Otros Algoritmos de Clustering:**
*   **DBSCAN:** Basado en densidad. No requiere especificar K, puede encontrar clusters de formas arbitrarias y es robusto a outliers.
*   **Clustering Jerárquico:** Construye una jerarquía de clusters (dendrograma). Puede ser aglomerativo (empieza con puntos individuales y fusiona) o divisivo (empieza con todo y divide).

Clustering es una herramienta poderosa para descubrir la estructura natural de los datos no etiquetados.`,
      quizId: "3-2",
      learningPath: [
          "Definición de Clustering y Principio Fundamental",
          "Métricas de Similaridad/Distancia (Euclidiana, etc.)",
          "K-Means: Introducción y Objetivo",
          "K-Means: Pasos del Algoritmo (Inicialización, Asignación, Actualización, Iteración)",
          "K-Means: Importancia del Escalado de Datos",
          "K-Means: El problema de elegir K",
          "Técnica para elegir K: Método del Codo (Elbow Method) - WCSS",
          "Técnica para elegir K: Coeficiente de Silueta",
          "Implementación K-Means con Scikit-learn",
          "Parámetros Clave: `n_clusters`, `init`, `n_init`, `random_state`",
          "Atributos Importantes: `inertia_`, `labels_`, `cluster_centers_`",
          "Ejemplo de código: Generación Datos, Búsqueda de K (Codo), Entrenamiento Final",
          "Ejemplo de código: Evaluación con Silueta",
          "Ejemplo de código: Visualización de Clusters y Centroides",
          "Limitación K-Means: Sensibilidad a Inicialización (`n_init`, `k-means++`)",
          "Limitación K-Means: Asunción de Forma Esférica",
          "Limitación K-Means: Necesidad de K",
          "Limitación K-Means: Sensibilidad a Outliers",
          "Otro Algoritmo: DBSCAN (Concepto, Ventajas)",
          "Otro Algoritmo: Clustering Jerárquico (Concepto, Dendrograma)",
      ]
    },
    {
      id: "3-3",
      title: "Reducción de Dimensionalidad: PCA",
      content: `La reducción de dimensionalidad busca transformar datos de un espacio de alta dimensión a uno de baja dimensión, conservando la mayor cantidad de información "significativa" posible.

**¿Por qué reducir la dimensionalidad?**

1.  **Maldición de la Dimensionalidad (Curse of Dimensionality):**
    *   A medida que aumenta el número de características (dimensiones), el volumen del espacio de datos crece exponencialmente.
    *   Los datos se vuelven muy dispersos, haciendo difícil encontrar patrones o que los algoritmos converjan.
    *   La distancia entre puntos tiende a volverse menos significativa.
    *   Se necesita una cantidad exponencialmente mayor de datos para cubrir el espacio adecuadamente.
2.  **Visualización:** Es imposible visualizar directamente datos con más de 3 dimensiones. Reducir a 2D o 3D permite explorar visualmente la estructura de los datos.
3.  **Reducción de Ruido:** Eliminar dimensiones menos importantes puede ayudar a quitar ruido y mejorar el rendimiento de modelos posteriores.
4.  **Eficiencia Computacional:** Menos dimensiones significan modelos más rápidos de entrenar y menor consumo de memoria/almacenamiento.
5.  **Evitar Multicolinealidad:** Algunas técnicas ayudan a crear nuevas características no correlacionadas.

**Técnica Principal: Análisis de Componentes Principales (PCA - Principal Component Analysis)**
PCA es la técnica de reducción de dimensionalidad lineal más utilizada.
*   **Objetivo:** Encontrar un nuevo conjunto de ejes (componentes principales) ortogonales entre sí, ordenados de tal manera que cada componente sucesivo capture la mayor cantidad posible de la **varianza** restante de los datos originales. Los componentes principales no están correlacionados entre sí.
*   **¿Cómo funciona?**
    1.  **Estandarizar los datos:** Es **crucial** que los datos tengan media 0 y desviación estándar 1 antes de aplicar PCA, ya que es sensible a la escala y busca direcciones de máxima varianza.
    2.  **Calcular la Matriz de Covarianza:** Mide cómo varían conjuntamente las características originales.
    3.  **Calcular los Eigenvectores y Eigenvalores** de la matriz de covarianza.
        *   **Eigenvectores:** Representan las direcciones de los nuevos ejes (los componentes principales). Son ortogonales.
        *   **Eigenvalores:** Indican la cantidad de varianza explicada por cada eigenvectore (componente principal).
    4.  **Ordenar:** Ordenar los eigenvectores en función de sus eigenvalores (de mayor a menor).
    5.  **Seleccionar Componentes:** Elegir los *k* primeros eigenvectores (componentes principales) que acumulen una cantidad deseada de varianza explicada (ej. 95% o 99%), o un número fijo \`k\` para visualización (k=2 o k=3).
    6.  **Proyectar los Datos:** Transformar los datos originales estandarizados al nuevo subespacio de *k* dimensiones multiplicándolos por la matriz formada por los *k* eigenvectores seleccionados.
*   **Implementación Scikit-learn:**
    \`\`\`python
    from sklearn.decomposition import PCA
    from sklearn.preprocessing import StandardScaler
    from sklearn.datasets import load_iris # Ejemplo con Iris
    import matplotlib.pyplot as plt
    import numpy as np
    import pandas as pd

    # Cargar datos de Iris
    iris = load_iris()
    X_pca = iris.data
    y_pca = iris.target
    feature_names = iris.feature_names
    X_pca_df = pd.DataFrame(X_pca, columns=feature_names)


    # 1. Escalar datos
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X_pca_df)

    # 2. Aplicar PCA para reducir a 2 componentes (para visualización)
    pca = PCA(n_components=2)
    X_pca_transformed = pca.fit_transform(X_scaled) # fit y transform

    # Crear un DataFrame con los componentes principales
    pca_result_df = pd.DataFrame(data = X_pca_transformed, columns = ['Componente Principal 1', 'Componente Principal 2'])
    pca_result_df['target'] = y_pca

    # Ver la varianza explicada por cada componente
    print(f"Varianza explicada por componente: {pca.explained_variance_ratio_}")
    print(f"Varianza explicada acumulada: {np.cumsum(pca.explained_variance_ratio_)}")

    # 3. Visualizar los datos proyectados en 2D
    plt.figure(figsize=(8, 6))
    targets = [0, 1, 2]
    colors = ['r', 'g', 'b']
    for target, color in zip(targets,colors):
        indicesToKeep = pca_result_df['target'] == target
        plt.scatter(pca_result_df.loc[indicesToKeep, 'Componente Principal 1'],
                    pca_result_df.loc[indicesToKeep, 'Componente Principal 2'],
                    c = color,
                    s = 50)
    plt.xlabel('Componente Principal 1')
    plt.ylabel('Componente Principal 2')
    plt.title('PCA del Dataset Iris (2 Componentes)')
    plt.legend(iris.target_names)
    plt.grid()
    # plt.show() # Descomentar para mostrar
    plt.close() # Cerrar figura

    # (Opcional) Ver cuánto contribuye cada feature original a los componentes
    print("\nComposición de los componentes principales:")
    pca_composition = pd.DataFrame(pca.components_, columns=feature_names, index=['PC1', 'PC2'])
    print(pca_composition)
    \`\`\`
*   **Interpretación:** Los componentes principales son combinaciones lineales de las características originales. Analizar \`pca.components_\` puede dar una idea de qué características originales contribuyen más a cada componente.

**Otras Técnicas de Reducción de Dimensionalidad:**
*   **Análisis Discriminante Lineal (LDA):** Técnica *supervisada* que busca las dimensiones que mejor *separan* las clases (a diferencia de PCA que busca máxima varianza).
*   **t-SNE (t-Distributed Stochastic Neighbor Embedding):** Técnica no lineal, excelente para **visualización** (reducción a 2D/3D), pero no tanto para preprocesamiento general. Intenta preservar la estructura local (puntos cercanos en alta dimensión siguen cercanos en baja dimensión).
*   **Autoencoders (Deep Learning):** Redes neuronales entrenadas para reconstruir su propia entrada, pasando por un cuello de botella (capa oculta de baja dimensión) que aprende una representación comprimida.

La reducción de dimensionalidad es una herramienta valiosa para manejar datos complejos y mejorar la eficiencia y, a veces, el rendimiento de los modelos.`,
      quizId: "3-3",
      learningPath: [
          "Objetivo: Transformar datos a baja dimensión conservando información",
          "Motivación 1: Maldición de la Dimensionalidad (Dispersión, Distancias, Cantidad de Datos)",
          "Motivación 2: Visualización (2D/3D)",
          "Motivación 3: Reducción de Ruido",
          "Motivación 4: Eficiencia Computacional",
          "Motivación 5: Evitar Multicolinealidad",
          "PCA: Introducción como técnica lineal principal",
          "PCA: Objetivo (Encontrar ejes ortogonales de máxima varianza no correlacionados)",
          "PCA: Paso 1 - Estandarización (Importancia Crítica)",
          "PCA: Paso 2 - Matriz de Covarianza",
          "PCA: Paso 3 - Eigenvectores y Eigenvalores (Dirección y Varianza)",
          "PCA: Paso 4 - Ordenar Componentes",
          "PCA: Paso 5 - Selección de Componentes (Número fijo o Varianza explicada)",
          "PCA: Paso 6 - Proyección/Transformación de Datos",
          "Implementación PCA con Scikit-learn",
          "Parámetros Clave: `n_components`",
          "Atributos Importantes: `explained_variance_ratio_`, `components_`",
          "Ejemplo de código: Aplicar PCA a Iris (2D) y ver varianza explicada",
          "Ejemplo de código: Visualización de Datos Proyectados",
          "Interpretación de los Componentes Principales (`pca.components_`)",
          "Otra Técnica: LDA (Supervisada, separación de clases)",
          "Otra Técnica: t-SNE (No lineal, para visualización)",
          "Otra Técnica: Autoencoders (Deep Learning)",
      ]
    },
  ],
};
