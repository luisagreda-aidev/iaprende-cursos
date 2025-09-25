
import type { Module } from '@/data/modules';

export const module_2_supervised: Module = {
  id: "2",
  title: "Módulo 2: Aprendizaje Supervisado",
  description: "Profundización en algoritmos clave de regresión y clasificación.",
  category: "IA y Machine Learning", // Added category
  difficulty: "Principiante", // Added difficulty
  lessons: [
      {
          id: "2-1",
          title: "Regresión Lineal",
          content: `La Regresión Lineal es uno de los algoritmos de ML más simples y fundamentales. Se utiliza para modelar la relación entre una variable dependiente (objetivo) **continua** y una o más variables independientes (características).

**Objetivo:** Encontrar la "mejor" línea recta (en 2D) o hiperplano (en más dimensiones) que se ajuste a los datos. Esta línea representa la relación lineal asumida entre las características y el objetivo.

**Modelo Matemático (Caso Simple - Una Característica):**
\`y = β₀ + β₁x + ε\`
*   \`y\`: Variable dependiente (lo que queremos predecir).
*   \`x\`: Variable independiente (la característica que usamos para predecir).
*   \`β₀\`: Intercepto (valor de y cuando x=0). También llamado sesgo (bias).
*   \`β₁\`: Coeficiente o pendiente (cuánto cambia y por cada unidad de cambio en x). Indica la fuerza y dirección de la relación.
*   \`ε\`: Término de error (la diferencia entre el valor real y el predicho por la línea).

**Modelo Matemático (Caso Múltiple - Múltiples Características):**
\`y = β₀ + β₁x₁ + β₂x₂ + ... + βₚxₚ + ε\`
*   \`x₁, x₂, ..., xₚ\`: Las p características.
*   \`β₁, β₂, ..., βₚ\`: Los coeficientes para cada característica.

**¿Cómo encontrar la "mejor" línea? - Mínimos Cuadrados Ordinarios (OLS):**
El método más común es OLS. Busca los valores de los coeficientes (β₀, β₁, ...) que **minimizan la suma de los cuadrados de los errores** (residuales). Es decir, minimiza la suma de (Valor Real - Valor Predicho)².

**Implementación con Scikit-learn:**
\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import numpy as np
import pandas as pd

# Crear datos de ejemplo
np.random.seed(42)
X = pd.DataFrame(np.random.rand(100, 1) * 10, columns=['Feature'])
# Asegurarnos que y es un array 1D de NumPy o una Series de Pandas
y_values = 2 * X['Feature'].values + 1 + np.random.randn(100) * 2 # y = 2x + 1 + ruido
y = pd.Series(y_values, name='Target') # Convertir a Series

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Crear y entrenar el modelo
model = LinearRegression()
model.fit(X_train, y_train)

# Ver los coeficientes e intercepto
print(f"Intercepto (β₀): {model.intercept_}")
print(f"Coeficientes (β₁...): {model.coef_}")

# Hacer predicciones
predictions = model.predict(X_test)

# Evaluar
mse = mean_squared_error(y_test, predictions)
r2 = r2_score(y_test, predictions)
print(f"MSE: {mse:.4f}")
print(f"R-cuadrado: {r2:.4f}")

# Visualizar (Opcional)
import matplotlib.pyplot as plt
plt.figure() # Crear una nueva figura para evitar solapamientos
plt.scatter(X_test, y_test, color='blue', label='Datos Reales')
plt.plot(X_test, predictions, color='red', linewidth=2, label='Predicción Lineal')
plt.xlabel('Feature')
plt.ylabel('Target')
plt.title('Regresión Lineal Simple')
plt.legend()
plt.grid(True)
# plt.show() # Descomentar para mostrar
plt.close() # Cerrar la figura para liberar memoria si no se muestra
\`\`\`

**Supuestos de la Regresión Lineal (para inferencia estadística válida):**
1.  **Linealidad:** La relación entre las características y el objetivo es lineal.
2.  **Independencia:** Los errores (residuales) son independientes entre sí.
3.  **Homocedasticidad:** La varianza de los errores es constante para todos los niveles de las características.
4.  **Normalidad:** Los errores siguen una distribución normal.
5.  **No Multicolinealidad Perfecta:** Las características independientes no están perfectamente correlacionadas entre sí.

**Ventajas:**
*   Simple, rápido y fácil de interpretar.
*   Buena base para entender modelos más complejos.

**Desventajas:**
*   Asume una relación lineal que puede no existir.
*   Sensible a outliers.
*   Puede no capturar interacciones complejas entre variables.`,
          quizId: "2-1",
          learningPath: [
              "Introducción: ¿Qué es la Regresión Lineal?",
              "Tipo de Problema: Predicción de valores continuos",
              "Concepto: Ajustar una línea/hiperplano a los datos",
              "Modelo Matemático Simple: y = β₀ + β₁x + ε (Interpretación de β₀ y β₁)",
              "Modelo Matemático Múltiple: y = β₀ + β₁x₁ + ... + ε",
              "Método de Estimación: Mínimos Cuadrados Ordinarios (OLS)",
              "Minimización de la Suma de Errores Cuadrados",
              "Implementación: Scikit-learn `LinearRegression`",
              "Entrenamiento (`fit`) y Predicción (`predict`)",
              "Interpretación de `intercept_` y `coef_`",
              "Evaluación: MSE y R-cuadrado en Regresión Lineal",
              "Ejemplo de código con Scikit-learn (incluye generación de datos y plot)",
              "Supuesto 1: Linealidad",
              "Supuesto 2: Independencia de Errores",
              "Supuesto 3: Homocedasticidad",
              "Supuesto 4: Normalidad de Errores",
              "Supuesto 5: No Multicolinealidad",
              "Ventajas del Modelo",
              "Desventajas del Modelo",
          ]
      },
      {
          id: "2-2",
          title: "Regresión Logística",
          content: `A pesar de su nombre, la Regresión Logística es un algoritmo fundamental para la **clasificación binaria** (problemas con dos posibles resultados, ej. Sí/No, 1/0, Spam/No Spam).

**Objetivo:** Modelar la **probabilidad** de que una observación pertenezca a la clase positiva (generalmente denotada como 1).

**¿Por qué no usar Regresión Lineal para Clasificación?**
1.  La Regresión Lineal puede predecir valores fuera del rango [0, 1], lo cual no tiene sentido para probabilidades.
2.  La relación entre las características y la probabilidad de pertenecer a una clase a menudo no es lineal.

**La Función Logística (Sigmoide):**
La Regresión Logística soluciona esto aplicando una función sigmoide (o logística) a la salida de una combinación lineal de las características (similar a la regresión lineal):
\`P(y=1 | X) = σ(β₀ + β₁x₁ + β₂x₂ + ... + βₚxₚ)\`
Donde \`σ(z) = 1 / (1 + e⁻ᶻ)\` es la función sigmoide.

*   La función sigmoide toma cualquier valor real \`z\` (la combinación lineal) y lo transforma en un valor entre 0 y 1.
*   Este valor resultante se interpreta como la probabilidad estimada de que la observación pertenezca a la clase 1.

**Toma de Decisiones (Clasificación):**
Para clasificar una nueva observación, calculamos su probabilidad estimada \`P(y=1 | X)\`. Luego, usamos un **umbral de decisión** (típicamente 0.5):
*   Si \`P(y=1 | X) >= 0.5\`, clasificamos la observación como clase 1.
*   Si \`P(y=1 | X) < 0.5\`, clasificamos la observación como clase 0.
Este umbral puede ajustarse según el problema (ej. si queremos ser más cautos al detectar una enfermedad, podríamos bajar el umbral para aumentar el Recall, a costa de posiblemente aumentar los Falsos Positivos).

**Entrenamiento:**
Los coeficientes (β₀, β₁, ...) no se encuentran minimizando la suma de errores cuadrados como en la regresión lineal. En su lugar, se utiliza un método llamado **Estimación por Máxima Verosimilitud (Maximum Likelihood Estimation - MLE)**, que busca los coeficientes que maximizan la probabilidad de observar los datos de entrenamiento que realmente se observaron. Esto se logra optimizando una **función de pérdida** específica llamada **Log Loss** o **Cross-Entropy Binaria**.

**Implementación con Scikit-learn:**
\`\`\`python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
from sklearn.datasets import make_classification # Para generar datos de ejemplo
from sklearn.preprocessing import StandardScaler
import pandas as pd # Importar Pandas

# Generar datos de clasificación binaria
X_cls, y_cls = make_classification(n_samples=100, n_features=2, n_informative=2, n_redundant=0,
                           n_clusters_per_class=1, random_state=42)
# Convertir X a DataFrame para ejemplo (opcional pero buena práctica)
X_cls_df = pd.DataFrame(X_cls, columns=['Feature1', 'Feature2'])

# Escalar características (buena práctica para muchos modelos)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_cls_df)

X_train, X_test, y_train, y_test = train_test_split(X_scaled, y_cls, test_size=0.2, random_state=42)

# Crear y entrenar el modelo
model = LogisticRegression(random_state=42) # random_state para reproducibilidad del solver
model.fit(X_train, y_train)

# Hacer predicciones (devuelve la clase directamente basado en umbral 0.5)
predictions = model.predict(X_test)

# Obtener probabilidades estimadas
probabilities = model.predict_proba(X_test) # Devuelve array [prob_clase_0, prob_clase_1]
print("Probabilidades estimadas (primeras 5):\n", probabilities[:5])

# Evaluar
accuracy = accuracy_score(y_test, predictions)
conf_matrix = confusion_matrix(y_test, predictions)
report = classification_report(y_test, predictions)
print(f"\nAccuracy: {accuracy:.4f}")
print("Matriz de Confusión:\n", conf_matrix)
print("Reporte de Clasificación:\n", report)
\`\`\`

**Ventajas:**
*   Relativamente simple e interpretable (los coeficientes pueden indicar la influencia de cada característica en la probabilidad).
*   Computacionalmente eficiente.
*   Proporciona probabilidades, no solo clases.

**Desventajas:**
*   Asume una relación lineal entre las características y el *log-odds* de la probabilidad (puede no capturar relaciones complejas).
*   Puede no funcionar bien si el límite de decisión entre clases es muy no lineal.`,
          quizId: "2-2",
          learningPath: [
              "Introducción: Regresión Logística para Clasificación Binaria",
              "Problema: ¿Por qué no usar Regresión Lineal?",
              "Objetivo: Modelar la Probabilidad P(y=1|X)",
              "La Función Sigmoide (Logística): Fórmula y Gráfica",
              "Transformación de la Combinación Lineal a Probabilidad",
              "Interpretación de la Salida del Modelo",
              "Umbral de Decisión: Cómo se Clasifica (Típicamente 0.5)",
              "Ajuste del Umbral según el Problema",
              "Entrenamiento: Estimación por Máxima Verosimilitud (MLE)",
              "Función de Pérdida: Log Loss / Cross-Entropy Binaria",
              "Implementación: Scikit-learn `LogisticRegression`",
              "Métodos Clave: `fit`, `predict`, `predict_proba`",
              "Evaluación: Accuracy, Matriz de Confusión, Reporte de Clasificación",
              "Ejemplo de código con Scikit-learn (incluye generación de datos)",
              "Ventajas del Modelo",
              "Desventajas del Modelo",
              "Extensión a Clasificación Multiclase (OvR, Softmax - Mención)",
          ]
       },
      {
          id: "2-3",
          title: "Árboles de Decisión",
          content: `Los Árboles de Decisión son modelos de aprendizaje supervisado versátiles, utilizados tanto para **clasificación** como para **regresión**. Son populares por su alta interpretabilidad.

**Estructura:**
Un árbol de decisión se asemeja a un diagrama de flujo:
*   **Nodo Raíz:** El punto de partida, representa todo el conjunto de datos.
*   **Nodos Internos (Nodos de Decisión):** Representan una prueba o pregunta sobre una característica específica (ej. "¿Edad < 30?").
*   **Ramas:** Representan el resultado de la prueba (ej. "Sí" / "No"). Cada rama lleva a otro nodo.
*   **Nodos Hoja (Nodos Terminales):** Representan la predicción final (la clase mayoritaria en esa hoja para clasificación, o el valor promedio para regresión).

**¿Cómo se construye el árbol? - Algoritmo Recursivo:**
El árbol se construye de forma recursiva (generalmente usando algoritmos como CART o ID3):
1.  **Empezar en la raíz** con todos los datos.
2.  **Encontrar la mejor característica y el mejor punto de corte** para dividir los datos en dos o más subconjuntos. La "mejor" división es aquella que maximiza la "pureza" de los nodos hijos (es decir, que los datos en cada hijo pertenezcan mayoritariamente a una sola clase, o tengan valores de regresión muy similares).
3.  **Criterios de Pureza/Impureza (para división):**
    *   **Clasificación:**
        *   **Índice Gini:** Mide la probabilidad de clasificar incorrectamente un elemento elegido al azar si se etiquetara según la distribución de clases en el nodo. Un Gini más bajo es mejor (más puro).
        *   **Entropía / Ganancia de Información:** Mide la incertidumbre o desorden en un nodo. Se busca la división que maximice la reducción de entropía (máxima ganancia de información).
    *   **Regresión:**
        *   **Varianza Reducida / Error Cuadrático Medio (MSE):** Se busca la división que minimice la varianza o el MSE de los valores objetivo en los nodos hijos.
4.  **Repetir recursivamente** el paso 2 en cada subconjunto (nodo hijo) hasta que se cumpla una condición de parada.
5.  **Condiciones de Parada:**
    *   El nodo es puro (todos los datos pertenecen a la misma clase o tienen el mismo valor).
    *   Se alcanza una profundidad máxima predefinida del árbol.
    *   El número de muestras en el nodo es inferior a un mínimo predefinido.
    *   La mejora en la pureza es menor que un threshold predefinido.

**Implementación con Scikit-learn:**
\`\`\`python
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, mean_squared_error
from sklearn.datasets import load_iris, make_regression # Datasets de ejemplo
import matplotlib.pyplot as plt
import pandas as pd

# --- Clasificación (Ejemplo con Iris) ---
iris = load_iris()
X_clf = pd.DataFrame(iris.data, columns=iris.feature_names)
y_clf = iris.target
X_train_clf, X_test_clf, y_train_clf, y_test_clf = train_test_split(X_clf, y_clf, test_size=0.3, random_state=42)

model_clf = DecisionTreeClassifier(criterion='gini', max_depth=3, random_state=42)
model_clf.fit(X_train_clf, y_train_clf)
predictions_clf = model_clf.predict(X_test_clf)
accuracy = accuracy_score(y_test_clf, predictions_clf)
print(f"Accuracy (Clasificación Iris): {accuracy:.4f}")

# Visualizar el árbol (clasificación)
plt.figure(figsize=(12,8))
plot_tree(model_clf, filled=True, feature_names=iris.feature_names, class_names=iris.target_names.tolist(), rounded=True)
plt.title("Árbol de Decisión - Clasificación Iris (max_depth=3)")
# plt.show() # Descomentar para mostrar
plt.close() # Cerrar la figura

# --- Regresión (Ejemplo con datos sintéticos) ---
X_reg, y_reg = make_regression(n_samples=100, n_features=1, noise=10, random_state=42)
# Convertir X_reg a DataFrame para consistencia (opcional pero bueno)
X_reg_df = pd.DataFrame(X_reg, columns=['Feature'])
X_train_reg, X_test_reg, y_train_reg, y_test_reg = train_test_split(X_reg_df, y_reg, test_size=0.3, random_state=42)

model_reg = DecisionTreeRegressor(criterion='squared_error', max_depth=3, random_state=42)
model_reg.fit(X_train_reg, y_train_reg)
predictions_reg = model_reg.predict(X_test_reg)
mse = mean_squared_error(y_test_reg, predictions_reg)
print(f"\nMSE (Regresión): {mse:.4f}")

# Visualizar el árbol (regresión)
plt.figure(figsize=(12,8))
plot_tree(model_reg, filled=True, feature_names=X_reg_df.columns.tolist(), rounded=True)
plt.title("Árbol de Decisión - Regresión (max_depth=3)")
# plt.show() # Descomentar para mostrar
plt.close() # Cerrar la figura
\`\`\`

**Ventajas:**
*   **Muy Interpretable:** Fácil de visualizar y entender las reglas de decisión.
*   Requiere poca preparación de datos (no necesita escalado).
*   Puede manejar datos numéricos y categóricos (aunque Scikit-learn requiere codificación numérica previa).
*   Captura interacciones no lineales entre características.

**Desventajas:**
*   **Propenso al Sobreajuste (Overfitting):** Tienden a crear árboles muy complejos que memorizan los datos de entrenamiento pero no generalizan bien a nuevos datos. Se controla con parámetros como \`max_depth\`, \`min_samples_split\`, \`min_samples_leaf\`, o mediante **podado (pruning)**.
*   **Inestables:** Pequeños cambios en los datos pueden llevar a árboles muy diferentes.
*   Pueden crear límites de decisión sesgados si algunas clases dominan.

Los árboles de decisión son la base de algoritmos de ensamblado más potentes como Random Forest y Gradient Boosting.`,
          quizId: "2-3",
          learningPath: [
              "Introducción: Árboles de Decisión para Clasificación y Regresión",
              "Analogía: Diagrama de Flujo",
              "Estructura: Nodo Raíz, Nodos Internos, Ramas, Nodos Hoja",
              "Proceso de Construcción: División Recursiva",
              "Objetivo de la División: Maximizar la Pureza / Reducir la Impureza",
              "Criterio de División (Clasificación): Índice Gini",
              "Criterio de División (Clasificación): Entropía y Ganancia de Información",
              "Criterio de División (Regresión): Reducción de Varianza / MSE",
              "Condiciones de Parada: Pureza, Profundidad Máxima, Muestras Mínimas",
              "Implementación: Scikit-learn `DecisionTreeClassifier`",
              "Implementación: Scikit-learn `DecisionTreeRegressor`",
              "Parámetros Clave: `criterion`, `max_depth`, `min_samples_split`, `min_samples_leaf`",
              "Visualización del Árbol con `plot_tree`",
              "Ejemplo de código Clasificación (Iris) + Visualización",
              "Ejemplo de código Regresión (Sintético) + Visualización",
              "Ventaja Principal: Interpretabilidad",
              "Otras Ventajas: Poca preparación de datos, manejo tipos mixtos",
              "Desventaja Principal: Sobreajuste (Overfitting)",
              "Control del Sobreajuste: Hiperparámetros y Podado (Pruning)",
              "Otras Desventajas: Inestabilidad, Sesgo",
              "Relación con Métodos de Ensamblado",
          ]
      },
      {
          id: "2-4",
          title: "Support Vector Machines (SVM)",
          content: `Las Máquinas de Vectores de Soporte (SVM) son un conjunto potente y versátil de algoritmos de aprendizaje supervisado, utilizados principalmente para **clasificación**, aunque también existen variantes para **regresión (SVR)**.

**Idea Central (Clasificación Lineal):**
En un espacio de características, SVM busca encontrar el **hiperplano** (una línea en 2D, un plano en 3D, o un subespacio en dimensiones superiores) que **separa** óptimamente las diferentes clases. El hiperplano "óptimo" es aquel que tiene el **máximo margen** entre él y los puntos de datos más cercanos de cada clase.

*   **Hiperplano de Decisión:** El límite que separa las clases.
*   **Vectores de Soporte:** Son los puntos de datos que están más cerca del hiperplano de decisión (yacen sobre los márgenes). Son los únicos puntos que influyen en la posición y orientación del hiperplano. Si se eliminaran otros puntos, el hiperplano no cambiaría.
*   **Margen:** La distancia entre el hiperplano de decisión y los vectores de soporte más cercanos de cada lado. SVM intenta maximizar este margen. Un margen mayor generalmente implica una mejor generalización.

**Manejo de Datos No Separables Linealmente - El Truco del Kernel (Kernel Trick):**
La SVM lineal funciona bien cuando los datos son linealmente separables. Pero, ¿qué pasa si no lo son?
*   **Margen Suave (Soft Margin):** Se permite que algunas observaciones violen el margen o incluso estén en el lado incorrecto del hiperplano. Se introduce un hiperparámetro \`C\` que controla el trade-off:
    *   \`C\` alto: Margen estrecho, menos violaciones permitidas (puede llevar a overfitting).
    *   \`C\` bajo: Margen ancho, más violaciones permitidas (puede llevar a underfitting).
*   **Truco del Kernel:** Es la idea clave que hace a SVM tan potente. En lugar de encontrar un hiperplano lineal en el espacio original, SVM mapea implícitamente los datos a un **espacio de características de mayor dimensión** donde sí puedan ser separados linealmente. Lo hace *sin* calcular explícitamente las coordenadas en ese espacio de alta dimensión, usando una **función kernel**.
    *   **Función Kernel:** Calcula el producto punto (una medida de similitud) entre dos puntos *como si* estuvieran en el espacio de mayor dimensión.
    *   **Kernels Comunes:**
        *   **Lineal:** \`k(xᵢ, xⱼ) = xᵢᵀxⱼ\` (Equivalente a SVM lineal).
        *   **Polinomial:** \`k(xᵢ, xⱼ) = (γ xᵢᵀxⱼ + r)ᵈ\` (Permite límites de decisión curvos). Parámetros: \`degree (d)\`, \`gamma (γ)\`, \`coef0 (r)\`.
        *   **Gaussiano (RBF - Radial Basis Function):** \`k(xᵢ, xⱼ) = exp(-γ ||xᵢ - xⱼ||²)\` (Muy flexible, puede crear límites complejos). Parámetro clave: \`gamma (γ)\`. Controla la influencia de un solo ejemplo; valores altos significan influencia cercana, bajos significan influencia lejana.
        *   **Sigmoide:** \`k(xᵢ, xⱼ) = tanh(γ xᵢᵀxⱼ + r)\`

**Implementación con Scikit-learn:**
\`\`\`python
from sklearn.svm import SVC # Support Vector Classifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import StandardScaler # SVM es sensible a la escala!
from sklearn.datasets import make_circles # Datos no linealmente separables
import pandas as pd # Importar Pandas
import numpy as np
import matplotlib.pyplot as plt

# Generar datos no separables linealmente
X_svm, y_svm = make_circles(n_samples=100, factor=0.5, noise=0.1, random_state=42)
X_svm_df = pd.DataFrame(X_svm, columns=['Feature1', 'Feature2'])

# Escalar datos PRIMERO!
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_svm_df)

X_train, X_test, y_train, y_test = train_test_split(X_scaled, y_svm, test_size=0.2, random_state=42)

# Crear y entrenar el modelo SVM con kernel RBF
model_svc = SVC(kernel='rbf', C=1.0, gamma='scale', random_state=42, probability=True)
model_svc.fit(X_train, y_train)

# Hacer predicciones
predictions = model_svc.predict(X_test)

# Obtener probabilidades (si probability=True)
# probabilities = model_svc.predict_proba(X_test) # Útil en algunos casos

# Evaluar
accuracy = accuracy_score(y_test, predictions)
report = classification_report(y_test, predictions)
print(f"Accuracy (SVC con RBF): {accuracy:.4f}")
print("Reporte de Clasificación (SVC con RBF):\n", report)

# (Opcional) Visualizar límites de decisión (requiere función auxiliar)
def plot_decision_boundary(X, y, model, title):
    h = .02  # step size in the mesh
    x_min, x_max = X[:, 0].min() - .5, X[:, 0].max() + .5
    y_min, y_max = X[:, 1].min() - .5, X[:, 1].max() + .5
    xx, yy = np.meshgrid(np.arange(x_min, x_max, h), np.arange(y_min, y_max, h))
    Z = model.predict(np.c_[xx.ravel(), yy.ravel()])
    Z = Z.reshape(xx.shape)
    plt.figure(figsize=(8, 6)) # Crear figura aquí
    plt.contourf(xx, yy, Z, cmap=plt.cm.coolwarm, alpha=0.8)
    plt.scatter(X[:, 0], X[:, 1], c=y, cmap=plt.cm.coolwarm, edgecolors='k')
    plt.xlabel('Feature 1 (scaled)')
    plt.ylabel('Feature 2 (scaled)')
    plt.title(title)
    # plt.show() # Descomentar para mostrar
    plt.close() # Cerrar la figura

# Llamar a la función de visualización
plot_decision_boundary(X_scaled, y_svm, model_svc, 'SVM con Kernel RBF')
\`\`\`

**Ventajas:**
*   Efectivo en espacios de alta dimensión (incluso más dimensiones que muestras).
*   Efectivo cuando el número de dimensiones es mayor que el número de muestras.
*   Eficiente en memoria porque solo usa los vectores de soporte.
*   Versátil gracias a los diferentes kernels.

**Desventajas:**
*   No funciona bien con conjuntos de datos muy grandes (el entrenamiento puede ser lento O(n²)).
*   No proporciona estimaciones de probabilidad de forma nativa (aunque se pueden calcular, es costoso).
*   La elección del kernel y sus hiperparámetros (\`C\`, \`gamma\`, \`degree\`) puede ser crítica y requiere ajuste cuidadoso (ej. con GridSearchCV).
*   Menos interpretable que los árboles de decisión.
*   **Muy sensible al escalado de características.**

SVM es un algoritmo poderoso, especialmente útil para problemas de clasificación complejos con límites no lineales.`,
          quizId: "2-4",
          learningPath: [
              "Introducción: SVM para Clasificación (y Regresión SVR)",
              "Idea Central: Encontrar el Hiperplano Óptimo",
              "Concepto de Margen Máximo",
              "Definición de Vectores de Soporte",
              "Importancia de los Vectores de Soporte",
              "Manejo de Datos No Separables: Margen Suave (Soft Margin)",
              "Hiperparámetro `C`: Control del Trade-off Margen vs. Error",
              "El Truco del Kernel: Mapeo Implícito a Alta Dimensión",
              "Función Kernel: Cálculo de Similitud",
              "Kernel Lineal",
              "Kernel Polinomial (Parámetros: degree, gamma, coef0)",
              "Kernel Gaussiano RBF (Parámetro: gamma)",
              "Kernel Sigmoide",
              "Importancia del Escalado de Datos para SVM",
              "Implementación: Scikit-learn `SVC` (Clasificación)",
              "Implementación: Scikit-learn `SVR` (Regresión - Mención)",
              "Parámetros Clave en SVC: `kernel`, `C`, `gamma`, `degree`, `probability`",
              "Ejemplo de código con Scikit-learn (incluyendo escalado y datos no lineales)",
              "Visualización de Límites de Decisión (Opcional)",
              "Ventajas: Efectividad en alta dimensión, eficiencia memoria, versatilidad",
              "Desventajas: Lentitud en datos grandes, no probabilístico nativo, sensibilidad a hiperparámetros y escalado, menor interpretabilidad",
              "Ajuste de Hiperparámetros (`C`, `gamma`)",
          ]
      },
  ],
};
