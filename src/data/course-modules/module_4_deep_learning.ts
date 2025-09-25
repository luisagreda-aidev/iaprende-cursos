
import type { Module } from '@/data/modules';

export const module_4_deep_learning: Module = {
  id: "4",
  title: "Módulo 4: Redes Neuronales y Deep Learning",
  description: "Introducción a las redes neuronales, Deep Learning, CNN y RNN.",
  category: "IA y Machine Learning", // Added category
  difficulty: "Intermedio", // Added difficulty
  lessons: [
    {
      id: "4-1",
      title: "Inspiración Biológica: El Cerebro",
      content: `Las Redes Neuronales Artificiales (RNAs o ANNs en inglés) se inspiran, de manera muy simplificada, en la estructura y funcionamiento del cerebro humano.

**La Neurona Biológica:**
*   Es la célula fundamental del sistema nervioso.
*   **Componentes Principales:**
    *   **Dendritas:** Reciben señales (impulsos eléctricos/químicos) de otras neuronas.
    *   **Soma (Cuerpo Celular):** Procesa las señales recibidas. Si la suma de las señales supera un cierto umbral, la neurona se "activa".
    *   **Axón:** Transmite la señal de salida (si la neurona se activó) a otras neuronas.
    *   **Sinapsis:** La conexión entre el axón de una neurona y la dendrita de otra, donde se transmite la señal (a menudo mediante neurotransmisores). La "fuerza" de esta conexión puede cambiar (plasticidad sináptica), lo que se cree es la base del aprendizaje biológico.

**Paralelismos con las Redes Neuronales Artificiales (Simplificados):**
*   **Neurona Artificial (Perceptrón):** Modela (vagamente) una neurona biológica. Recibe entradas, las pondera, las suma y aplica una función de activación (umbral).
*   **Entradas Ponderadas:** Simulan las señales recibidas por las dendritas, donde los "pesos" artificiales representan la "fuerza" de la sinapsis.
*   **Suma y Función de Activación:** Simulan el procesamiento en el soma y la decisión de "disparar" o no.
*   **Salida:** Simula la señal transmitida por el axón.
*   **Conexiones y Pesos:** La red de neuronas artificiales conectadas simula la red neuronal biológica, y el ajuste de los pesos durante el entrenamiento simula la plasticidad sináptica (aprendizaje).

**Limitaciones Importantes de la Analogía:**
*   **Simplificación Extrema:** Las neuronas artificiales son modelos matemáticos muy simplificados de las biológicas, que son increíblemente complejas.
*   **Procesamiento:** El cerebro realiza procesamiento masivamente paralelo y distribuido de formas que aún no comprendemos del todo y que las RNAs actuales no replican completamente.
*   **Aprendizaje:** Los algoritmos de aprendizaje en RNAs (como backpropagation) son matemáticamente efectivos pero probablemente diferentes de los mecanismos de aprendizaje biológico.
*   **Estructura:** Aunque algunas arquitecturas de RNAs se inspiran en áreas del cerebro (como las CNNs en la corteza visual), la organización general es distinta.

La inspiración biológica fue fundamental para el desarrollo inicial de las RNAs, pero el campo ha evolucionado basándose en principios matemáticos y computacionales propios. La analogía sigue siendo útil para una comprensión conceptual básica.`,
      quizId: "4-1",
      learningPath: [
          "Concepto de Inspiración Biológica",
          "La Neurona Biológica: Unidad Fundamental",
          "Componentes Biológicos: Dendritas (Entrada)",
          "Componentes Biológicos: Soma (Procesamiento, Umbral)",
          "Componentes Biológicos: Axón (Salida)",
          "Componentes Biológicos: Sinapsis (Conexión, Fuerza)",
          "Plasticidad Sináptica y Aprendizaje Biológico",
          "Paralelismo: Neurona Artificial (Perceptrón)",
          "Paralelismo: Entradas Ponderadas (Sinapsis/Pesos)",
          "Paralelismo: Suma y Activación (Soma/Umbral)",
          "Paralelismo: Salida (Axón)",
          "Paralelismo: Red y Ajuste de Pesos (Plasticidad)",
          "Limitación 1: Simplificación Matemática vs. Complejidad Biológica",
          "Limitación 2: Procesamiento Paralelo/Distribuido",
          "Limitación 3: Mecanismos de Aprendizaje (Backpropagation vs. Biológico)",
          "Limitación 4: Estructura y Organización",
          "Conclusión: Analogía útil pero el campo evolucionó",
      ]
    },
    {
      id: "4-2",
      title: "El Perceptrón: La Neurona Artificial Básica",
      content: `El Perceptrón, desarrollado por Frank Rosenblatt en los años 50, es el modelo más simple de una neurona artificial y la base conceptual de las redes neuronales modernas.

**Estructura y Funcionamiento:**

1.  **Entradas (Inputs):** Recibe un conjunto de \`n\` valores de entrada numéricos: \`x₁, x₂, ..., x<0xE2><0x82><0x99>\`. Estas podrían ser las características de un dato (ej. píxeles de una imagen, valores de sensores).

2.  **Pesos (Weights):** Cada entrada \`xᵢ\` está asociada a un peso \`wᵢ\`. El peso representa la "importancia" o "fuerza" de esa entrada específica para la decisión final de la neurona. Los pesos son los parámetros que la red *aprenderá* durante el entrenamiento.

3.  **Suma Ponderada:** Se calcula la suma de cada entrada multiplicada por su peso correspondiente:
    \`z = (x₁ * w₁) + (x₂ * w₂) + ... + (x<0xE2><0x82><0x99> * w<0xE2><0x82><0x99>) = Σ (xᵢ * wᵢ)\`

4.  **Sesgo (Bias):** A menudo, se añade un término de sesgo \`b\` (o \`w₀\` con una entrada fija \`x₀ = 1\`) a la suma ponderada:
    \`z = b + Σ (xᵢ * wᵢ)\`
    El sesgo actúa como un intercepto, permitiendo que la neurona se active incluso si todas las entradas son cero, y ayuda a ajustar el umbral de activación.

5.  **Función de Activación (Activation Function):** La suma ponderada más el sesgo (\`z\`) pasa a través de una función de activación \`f(z)\`. Esta función introduce **no linealidad** en el modelo, lo cual es crucial para que las redes neuronales puedan aprender patrones complejos (sin ella, una red de múltiples capas sería equivalente a una sola capa lineal).
    *   **Función Escalonada (Step Function - Usada en el Perceptrón Original):**
        *   Salida = 1 si \`z >= umbral\`
        *   Salida = 0 si \`z < umbral\`
        (El sesgo permite modelar el umbral). Esta función es simple pero no es diferenciable, lo que dificulta el entrenamiento con métodos basados en gradiente.
    *   **Funciones Comunes en Redes Modernas (Diferenciables):**
        *   **Sigmoide:** \`σ(z) = 1 / (1 + e⁻ᶻ)\`. Salida entre 0 y 1. Usada históricamente, pero puede sufrir de "gradientes evanescentes".
        *   **Tangente Hiperbólica (Tanh):** \`tanh(z) = (eᶻ - e⁻ᶻ) / (eᶻ + e⁻ᶻ)\`. Salida entre -1 y 1. Similar a sigmoide pero centrada en cero.
        *   **ReLU (Rectified Linear Unit):** \`f(z) = max(0, z)\`. Salida = z si z>0, y 0 si z<=0. Muy popular, computacionalmente eficiente, ayuda a mitigar gradientes evanescentes, pero puede "morir" (si la entrada es siempre negativa).
        *   **Leaky ReLU, ELU, etc.:** Variantes de ReLU para abordar el problema de las neuronas muertas.
        *   **Softmax:** Usada típicamente en la capa de salida para clasificación multiclase, convierte las salidas en una distribución de probabilidad (suman 1).

6.  **Salida (Output):** El valor resultante de la función de activación es la salida de la neurona: \`y = f(z)\`.

**Implementación Simple (Conceptual):**
\`\`\`python
import numpy as np

def step_function(z):
    return 1 if z >= 0 else 0

# Pesos y sesgo (ejemplo para puerta AND)
w = np.array([1, 1])
b = -1.5

# Entradas (ejemplo [1, 1])
x = np.array([1, 1])

# Calcular suma ponderada + sesgo
z = np.dot(w, x) + b

# Aplicar función de activación
output = step_function(z)

print(f"Entrada: {x}")
print(f"Suma ponderada (z): {z}")
print(f"Salida (Perceptrón AND): {output}") # Esperado: 1

# Entrada (ejemplo [0, 1])
x = np.array([0, 1])
z = np.dot(w, x) + b
output = step_function(z)
print(f"\nEntrada: {x}")
print(f"Suma ponderada (z): {z}")
print(f"Salida (Perceptrón AND): {output}") # Esperado: 0
\`\`\`

**Limitaciones del Perceptrón Simple:**
Un solo perceptrón solo puede aprender funciones linealmente separables (como la puerta lógica AND o OR). No puede resolver problemas como la puerta XOR, que requiere un límite de decisión no lineal. Esta limitación llevó al desarrollo de redes neuronales multicapa.`,
      quizId: "4-2",
      learningPath: [
          "Definición: Modelo simple de neurona artificial",
          "Componente 1: Entradas (Inputs - xᵢ)",
          "Componente 2: Pesos (Weights - wᵢ) - Significado",
          "Componente 3: Suma Ponderada (Σ xᵢwᵢ)",
          "Componente 4: Sesgo (Bias - b) - Propósito",
          "Cálculo Pre-Activación: z = b + Σ xᵢwᵢ",
          "Componente 5: Función de Activación f(z)",
          "Propósito de la Función de Activación: Introducir No Linealidad",
          "Función Escalonada (Perceptrón Original): Funcionamiento y Problemas",
          "Funciones Modernas: Sigmoide (Fórmula, Rango, Problemas)",
          "Funciones Modernas: Tanh (Fórmula, Rango)",
          "Funciones Modernas: ReLU (Fórmula, Ventajas, Problema 'Neurona Muerta')",
          "Funciones Modernas: Variantes de ReLU (Mención)",
          "Funciones Modernas: Softmax (Uso en Salida Multiclase)",
          "Componente 6: Salida (Output - y)",
          "Implementación Conceptual (Ejemplo Puerta AND)",
          "Limitación Fundamental: Solo resuelve problemas linealmente separables",
          "Ejemplo: Incapacidad de resolver XOR",
          "Conexión con Redes Multicapa",
      ]
    },
    {
      id: "4-3",
      title: "Redes Neuronales Profundas (Deep Learning)",
      content: `El Deep Learning (Aprendizaje Profundo) se refiere al uso de Redes Neuronales Artificiales con **múltiples capas ocultas** entre la capa de entrada y la capa de salida. Estas redes también se conocen como Redes Neuronales Profundas (DNNs - Deep Neural Networks) o Perceptrones Multicapa (MLPs - Multi-Layer Perceptrons) cuando las capas son densamente conectadas.

**Arquitectura Básica (Feedforward):**
*   **Capa de Entrada (Input Layer):** Recibe los datos iniciales (las características). El número de neuronas suele coincidir con el número de características. No realiza cómputos, solo pasa los datos.
*   **Capas Ocultas (Hidden Layers):** Una o más capas intermedias. Aquí es donde ocurre la mayor parte del procesamiento. Cada neurona en una capa oculta recibe entradas de (generalmente) todas las neuronas de la capa anterior, calcula su suma ponderada + sesgo, y aplica una función de activación (típicamente ReLU o sus variantes). La "profundidad" de la red se refiere al número de capas ocultas.
*   **Capa de Salida (Output Layer):** Produce el resultado final del modelo. El número de neuronas y la función de activación dependen de la tarea:
    *   **Regresión:** Una sola neurona con activación lineal (o ninguna).
    *   **Clasificación Binaria:** Una sola neurona con activación sigmoide.
    *   **Clasificación Multiclase:** \`N\` neuronas (una por clase) con activación Softmax.
*   **Conexiones:** En una red feedforward densamente conectada (Fully Connected), cada neurona de una capa está conectada a *todas* las neuronas de la capa siguiente. Los pesos de estas conexiones son los parámetros que se aprenden.

**¿Por qué "Profundo"? Jerarquía de Características:**
La profundidad permite a la red aprender una **jerarquía de características**.
*   Las primeras capas ocultas tienden a aprender características simples y de bajo nivel (ej. bordes, texturas en una imagen; fonemas básicos en audio).
*   Las capas posteriores combinan estas características simples para aprender patrones más complejos y abstractos (ej. formas, objetos en una imagen; palabras, frases en audio/texto).
*   Esta capacidad de aprender representaciones complejas de forma automática es una de las grandes fortalezas del Deep Learning.

**Proceso de Entrenamiento:**
El objetivo es encontrar los valores de los pesos y sesgos de todas las conexiones que minimicen el error del modelo en los datos de entrenamiento.
1.  **Inicialización:** Los pesos se inicializan con valores pequeños aleatorios (para romper la simetría).
2.  **Forward Propagation (Pase hacia Adelante):**
    *   Se presenta un lote (batch) de datos de entrada a la red.
    *   Los datos fluyen capa por capa hacia adelante. Cada neurona calcula su salida basándose en las salidas de la capa anterior y sus pesos/sesgo/activación.
    *   Se obtiene la predicción final en la capa de salida.
3.  **Cálculo de la Pérdida (Loss Function):** Se compara la predicción del modelo con el valor real (etiqueta) usando una función de pérdida adecuada (ej. MSE para regresión, Cross-Entropy para clasificación). La pérdida cuantifica qué tan "mal" está funcionando el modelo para ese lote.
4.  **Backward Propagation (Retropropagación del Error):**
    *   Este es el paso clave del aprendizaje. Utiliza el cálculo (la regla de la cadena) para calcular el **gradiente** de la función de pérdida con respecto a *cada* peso y sesgo en la red.
    *   El gradiente indica cómo debe ajustarse cada peso/sesgo para reducir la pérdida. Se propaga el error hacia atrás, desde la capa de salida hasta la capa de entrada.
5.  **Actualización de Pesos (Optimización):**
    *   Se utiliza un algoritmo de optimización, típicamente una variante del **Descenso de Gradiente (Gradient Descent)**, para actualizar los pesos y sesgos en la dirección opuesta al gradiente calculado.
    *   **Tasa de Aprendizaje (Learning Rate):** Un hiperparámetro crucial que controla el tamaño del paso de actualización. Si es muy grande, puede diverger; si es muy pequeño, el entrenamiento será lento.
    *   **Optimizadores Comunes:** SGD (Descenso de Gradiente Estocástico), Momentum, AdaGrad, RMSprop, Adam (muy popular). Adam adapta la tasa de aprendizaje para cada parámetro.
6.  **Iteración (Epochs):** Se repiten los pasos 2-5 para múltiples lotes de datos hasta cubrir todo el conjunto de entrenamiento (una *epoch* o época). El proceso se repite durante muchas épocas hasta que la pérdida converge o se cumple otro criterio de parada.

**Ejemplo Conceptual con Keras (Ver Módulos 8 y 9 para detalles):**
\`\`\`python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import numpy as np # Importar numpy

# Crear datos sintéticos simples
n_samples = 1000
n_features = 784
n_classes = 10
X_train_dnn = np.random.rand(n_samples, n_features).astype(np.float32)
y_train_dnn = np.random.randint(0, n_classes, size=n_samples)

X_test_dnn = np.random.rand(200, n_features).astype(np.float32)
y_test_dnn = np.random.randint(0, n_classes, size=200)

model = keras.Sequential([
    keras.Input(shape=(n_features,)), # 784 características de entrada (ej. imagen MNIST aplanada)
    layers.Dense(128, activation='relu', name='hidden1'), # Capa oculta 1
    layers.Dense(64, activation='relu', name='hidden2'),  # Capa oculta 2
    layers.Dense(n_classes, activation='softmax', name='output') # Capa salida (10 clases, ej. dígitos)
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy', # Para etiquetas enteras 0-9
              metrics=['accuracy'])

# Suponiendo que tenemos (X_train_dnn, y_train_dnn), (X_test_dnn, y_test_dnn)
history = model.fit(X_train_dnn, y_train_dnn, epochs=10, batch_size=32, validation_split=0.2, verbose=0)
loss, accuracy = model.evaluate(X_test_dnn, y_test_dnn, verbose=0)
print(f"Test Accuracy (DNN): {accuracy:.4f}")
\`\`\`

El Deep Learning ha logrado resultados sobresalientes en tareas complejas como reconocimiento de imágenes, procesamiento de lenguaje natural y juegos, gracias a su capacidad para aprender representaciones jerárquicas de datos.`,
      quizId: "4-3",
      learningPath: [
          "Definición: Redes Neuronales con Múltiples Capas Ocultas",
          "Otros Nombres: DNN, MLP (Feedforward)",
          "Arquitectura: Capa de Entrada (Función)",
          "Arquitectura: Capas Ocultas (Procesamiento, No Linealidad)",
          "Arquitectura: Capa de Salida (Neuronas y Activación según Tarea: Regresión, Binaria, Multiclase)",
          "Conexiones: Red Densa / Fully Connected",
          "El Concepto de 'Profundidad'",
          "Ventaja de la Profundidad: Aprendizaje de Jerarquía de Características",
          "Ejemplo de Jerarquía (Imágenes: Bordes -> Formas -> Objetos)",
          "Proceso de Entrenamiento: Objetivo (Minimizar Pérdida)",
          "Paso 1: Inicialización de Pesos",
          "Paso 2: Forward Propagation (Flujo de Datos)",
          "Paso 3: Cálculo de la Pérdida (Comparación Predicción vs Realidad)",
          "Paso 4: Backward Propagation (Cálculo de Gradientes, Regla de la Cadena)",
          "Paso 5: Actualización de Pesos (Optimización)",
          "Optimizador: Descenso de Gradiente (Concepto)",
          "Optimizador: Tasa de Aprendizaje (Learning Rate)",
          "Optimizadores Comunes (SGD, Adam, etc.)",
          "Paso 6: Iteración (Batch, Epoch)",
          "Convergencia y Criterios de Parada",
          "Ejemplo Conceptual con Keras",
          "Éxito del Deep Learning en Tareas Complejas",
      ]
    },
    {
      id: "4-4",
      title: "Introducción a Redes Convolucionales (CNN)",
      content: `Las Redes Neuronales Convolucionales (CNNs o ConvNets) son una clase especializada de redes neuronales profundas diseñadas principalmente para procesar datos con una **estructura de rejilla (grid-like)**, como las imágenes (rejilla 2D de píxeles) o, en menor medida, series temporales o texto (rejilla 1D). Son la base de la mayoría de los avances en visión por computadora.

**Inspiración:** Se inspiran parcialmente en la organización de la corteza visual del cerebro humano, donde las neuronas responden a estímulos en una región restringida del campo visual (campo receptivo).

**Componentes Clave de una CNN:**

1.  **Capa Convolucional (Convolutional Layer):**
    *   **Operación Principal:** Realiza una operación de **convolución** entre la entrada y un conjunto de **filtros** (también llamados **kernels**).
    *   **Filtros/Kernels:** Son pequeñas matrices de pesos aprendibles (ej. 3x3, 5x5). Cada filtro está diseñado para detectar un patrón específico (ej. bordes verticales, curvas, texturas, colores).
    *   **Proceso:** El filtro se "desliza" (convoluciona) sobre la imagen de entrada, calculando el producto punto entre los pesos del filtro y la porción de la imagen cubierta en cada posición.
    *   **Mapas de Características (Feature Maps) o Mapas de Activación:** La salida de aplicar un filtro sobre toda la entrada es un mapa 2D que indica dónde se detectó el patrón específico del filtro en la imagen. Una capa convolucional suele tener múltiples filtros, generando múltiples mapas de características.
    *   **Parámetros Clave:** Tamaño del filtro, número de filtros, *stride* (paso del deslizamiento), *padding* (añadir ceros al borde para controlar tamaño de salida).
    *   **Ventajas:**
        *   **Compartición de Parámetros (Parameter Sharing):** El mismo filtro se aplica en toda la imagen, detectando el patrón sin importar su ubicación (invarianza a la traslación). Esto reduce drásticamente el número de parámetros a aprender comparado con una red densa.
        *   **Jerarquía de Características:** Las primeras capas detectan patrones simples (bordes), y las capas posteriores combinan estos para detectar patrones más complejos (formas, objetos).

2.  **Función de Activación (ReLU):** Después de cada capa convolucional, se aplica una función de activación no lineal, típicamente ReLU, a los mapas de características.

3.  **Capa de Pooling (Agrupación):**
    *   **Propósito:** Reducir la dimensionalidad espacial (ancho y alto) de los mapas de características, haciendo la representación más robusta a pequeñas traslaciones y distorsiones, y reduciendo la carga computacional.
    *   **Operaciones Comunes:**
        *   **Max Pooling:** Toma el valor máximo dentro de una ventana (ej. 2x2) que se desliza sobre el mapa de características. Es la más usada.
        *   **Average Pooling:** Toma el valor promedio dentro de la ventana.
    *   **Proceso:** Se aplica de forma independiente a cada mapa de características. No tiene parámetros aprendibles.

4.  **Capa Totalmente Conectada (Fully Connected Layer - FC):**
    *   **Propósito:** Después de varias capas convolucionales y de pooling, los mapas de características de alta nivel se "aplanán" (flatten) en un vector largo. Este vector se alimenta a una o más capas totalmente conectadas (similares a las de un MLP/DNN estándar).
    *   **Función:** Realizar la clasificación final (o regresión) basada en las características extraídas por las capas anteriores. La última capa FC suele tener una activación Softmax (para clasificación multiclase) o Sigmoide (binaria).

**Arquitectura Típica (Ejemplo LeNet-5 conceptual):**
\`INPUT -> CONV1 -> RELU -> POOL1 -> CONV2 -> RELU -> POOL2 -> FLATTEN -> FC1 -> RELU -> FC2 (Output)\`

**Implementación Conceptual con Keras:**
\`\`\`python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import numpy as np # Importar numpy

# Generar datos sintéticos para CNN (ej. imágenes pequeñas)
n_samples_cnn = 1000
img_height, img_width, channels = 28, 28, 1 # Simular MNIST
n_classes_cnn = 10
# Datos aleatorios, no aprenderá nada útil, solo para estructura
X_train_cnn = np.random.rand(n_samples_cnn, img_height, img_width, channels).astype(np.float32)
y_train_cnn = np.random.randint(0, n_classes_cnn, size=n_samples_cnn)
# Convertir y a categórico one-hot
y_train_cnn_cat = keras.utils.to_categorical(y_train_cnn, n_classes_cnn)


model_cnn = keras.Sequential([
    keras.Input(shape=(img_height, img_width, channels)), # Imagen MNIST 28x28 en escala de grises
    # Capa Convolucional 1
    layers.Conv2D(32, kernel_size=(3, 3), activation='relu'), # 32 filtros de 3x3
    layers.MaxPooling2D(pool_size=(2, 2)), # Pooling de 2x2
    # Capa Convolucional 2
    layers.Conv2D(64, kernel_size=(3, 3), activation='relu'), # 64 filtros de 3x3
    layers.MaxPooling2D(pool_size=(2, 2)),
    # Aplanar para capas densas
    layers.Flatten(),
    layers.Dropout(0.5), # Dropout para regularizar
    # Capa Densa Final
    layers.Dense(n_classes_cnn, activation='softmax') # 10 clases (dígitos)
])

model_cnn.summary()
# Usar 'categorical_crossentropy' porque y_train_cnn_cat es one-hot
model_cnn.compile(loss='categorical_crossentropy', optimizer='adam', metrics=['accuracy'])

# Entrenamiento (usando datos sintéticos categóricos)
# history_cnn = model_cnn.fit(X_train_cnn, y_train_cnn_cat, epochs=5, batch_size=64, verbose=0)
# print("\nCNN entrenamiento completado (con datos sintéticos).")
# (Evaluación omitida ya que los datos son aleatorios)
\`\`\`

**Aplicaciones:**
Reconocimiento y clasificación de imágenes, detección de objetos, segmentación de imágenes, procesamiento de video, reconocimiento facial, diagnóstico médico por imágenes, etc.`,
      quizId: "4-4",
      learningPath: [
          "Introducción: CNNs para Datos tipo Rejilla (Imágenes)",
          "Inspiración: Corteza Visual y Campos Receptivos",
          "Componente 1: Capa Convolucional",
          "Filtros/Kernels: Detectores de Patrones (Pesos Aprendibles)",
          "Operación de Convolución: Deslizamiento y Producto Punto",
          "Mapas de Características/Activación: Salida de un Filtro",
          "Parámetros de la Capa Conv: Tamaño Filtro, Número Filtros, Stride, Padding",
          "Ventaja Conv: Compartición de Parámetros (Invarianza Traslación, Eficiencia)",
          "Ventaja Conv: Jerarquía de Características (Simple a Complejo)",
          "Componente 2: Función de Activación (ReLU)",
          "Componente 3: Capa de Pooling",
          "Propósito del Pooling: Reducción Dimensionalidad, Robustez, Eficiencia",
          "Max Pooling: Funcionamiento",
          "Average Pooling: Funcionamiento",
          "Pooling: Sin Parámetros Aprendibles",
          "Componente 4: Capa Totalmente Conectada (FC)",
          "Aplanamiento (Flatten) de Mapas de Características",
          "Función de las Capas FC: Clasificación/Regresión Final",
          "Activación en la Última Capa FC (Softmax/Sigmoid/Lineal)",
          "Arquitectura Típica: Secuencia CONV-RELU-POOL-FLATTEN-FC",
          "Implementación Conceptual con Keras",
          "Aplicaciones Principales de las CNNs (Visión por Computadora)",
      ]
     },
    {
      id: "4-5",
      title: "Introducción a Redes Recurrentes (RNN)",
      content: `Las Redes Neuronales Recurrentes (RNNs) son una clase de redes neuronales diseñadas específicamente para procesar **datos secuenciales**, donde el orden de los elementos es importante. Ejemplos incluyen texto (secuencia de palabras), series temporales (secuencia de mediciones), audio (secuencia de muestras), etc.

**El Problema con las Redes Feedforward (DNN/CNN):**
Las redes feedforward estándar procesan cada entrada de forma independiente. No tienen una "memoria" intrínseca para recordar información de entradas anteriores en la secuencia, lo cual es crucial para entender el contexto en datos secuenciales (ej. el significado de una palabra depende de las palabras anteriores).

**La Idea Clave: Conexiones Recurrentes:**
Las RNNs resuelven esto introduciendo **bucles (loops)** en sus conexiones. La salida de una neurona (o capa) en un paso de tiempo (\`t\`) se retroalimenta como entrada para el *mismo* cálculo en el siguiente paso de tiempo (\`t+1\`). Esto permite que la información **persista** y que la red mantenga un **estado oculto (hidden state)** que actúa como una memoria resumen de la información procesada hasta ese momento.

**Desenrollado en el Tiempo (Unrolling):**
Para visualizar y entender el cálculo, una RNN con un bucle se puede "desenrollar" en el tiempo. Esto crea una red profunda virtual donde cada paso de tiempo es como una capa, y los pesos se **comparten** entre todos los pasos de tiempo.

**Estructura y Cálculo Básico (RNN Simple):**
En cada paso de tiempo \`t\`:
1.  **Entrada:** La red recibe la entrada actual de la secuencia, \`x<0xE2><0x82><0x9C>\`.
2.  **Estado Oculto Anterior:** Recibe el estado oculto del paso de tiempo anterior, \`h<0xE2><0x82><0x9C>₋₁\`. (Para \`t=0\`, \`h<0xE2><0x82><0x8B>₁\` suele ser un vector de ceros).
3.  **Cálculo del Nuevo Estado Oculto:** Se combinan la entrada actual y el estado oculto anterior usando pesos (\`W<0xE2><0x82><0x93><0xE2><0x82><0x9C>\` para la entrada, \`W<0xE2><0x82><0x95><0xE2><0x82><0x95>\` para el estado oculto) y una función de activación (típicamente Tanh o ReLU):
    \`h<0xE2><0x82><0x9C> = tanh(W<0xE2><0x82><0x93><0xE2><0x82><0x9C> x<0xE2><0x82><0x9C> + W<0xE2><0x82><0x95><0xE2><0x82><0x95> h<0xE2><0x82><0x9C>₋₁ + b<0xE2><0x82><0x95>)\`
4.  **Cálculo de la Salida (Opcional):** Se puede calcular una salida \`y<0xE2><0x82><0x9C>\` en cada paso de tiempo, basada en el estado oculto actual \`h<0xE2><0x82><0x9C>\` (usando otros pesos \`W<0xE1><0xB5><0xA7>\` y otra activación):
    \`y<0xE2><0x82><0x9C> = activation(W<0xE1><0xB5><0xA7> h<0xE2><0x82><0x9C> + b<0xE1><0xB5><0xA7>)\`
    (La necesidad de una salida en cada paso depende de la tarea: ej. sí para etiquetado de secuencias, no necesariamente para clasificación de la secuencia completa).

**El Problema del Gradiente Evanescente/Explosivo:**
Durante la retropropagación a través del tiempo (BPTT - Backpropagation Through Time), los gradientes pueden volverse extremadamente pequeños (evanescentes) o grandes (explosivos) a medida que se multiplican a través de muchos pasos de tiempo. Esto dificulta que las RNNs simples aprendan dependencias a **largo plazo** en secuencias largas.

**Soluciones: Variantes de RNNs más Avanzadas:**
Para mitigar el problema del gradiente y capturar mejor dependencias largas, se desarrollaron arquitecturas más complejas:
*   **LSTM (Long Short-Term Memory):** Introduce "compuertas" (gates) - de olvido, de entrada y de salida - y una celda de memoria interna. Estas compuertas controlan cuidadosamente qué información se almacena, se olvida y se emite, permitiendo recordar información relevante durante períodos más largos.
*   **GRU (Gated Recurrent Unit):** Una variante más simple de LSTM, con menos compuertas (compuerta de actualización y compuerta de reinicio), que a menudo logra un rendimiento similar con menos parámetros.

**Implementación Conceptual con Keras:**
\`\`\`python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import numpy as np # Importar numpy

# Generar datos secuenciales sintéticos
n_samples_rnn = 1000
maxlen = 50      # Longitud máxima de la secuencia
vocab_size = 1000 # Tamaño del vocabulario (ej. para texto)
embed_dim = 16   # Dimensión de los embeddings
n_classes_rnn = 1 # Salida binaria

# Datos aleatorios (secuencias de enteros)
X_train_rnn = np.random.randint(0, vocab_size, size=(n_samples_rnn, maxlen))
y_train_rnn = np.random.randint(0, 2, size=n_samples_rnn)


model_rnn = keras.Sequential([
    keras.Input(shape=(maxlen,), dtype='int32'), # Entrada: secuencia de índices de palabras
    layers.Embedding(input_dim=vocab_size, output_dim=embed_dim), # Capa de Embedding
    # layers.SimpleRNN(32), # RNN simple
    layers.LSTM(32, return_sequences=False), # LSTM, return_sequences=False da solo la salida final
    # layers.GRU(32), # Alternativa GRU
    layers.Dense(n_classes_rnn, activation='sigmoid') # Salida para clasificación binaria (ej. sentimiento)
])

model_rnn.summary()
model_rnn.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

# Entrenamiento requeriría datos secuenciales (ej. texto preprocesado como secuencias de índices)
# history_rnn = model_rnn.fit(X_train_rnn, y_train_rnn, epochs=5, batch_size=64, verbose=0)
# print("\nRNN entrenamiento completado (con datos sintéticos).")
# (Evaluación omitida ya que los datos son aleatorios)
\`\`\`

**Aplicaciones:**
Procesamiento de Lenguaje Natural (Traducción automática, generación de texto, análisis de sentimientos), reconocimiento de voz, análisis de series temporales (predicción financiera), composición musical, etc.`,
      quizId: "4-5",
      learningPath: [
          "Introducción: RNNs para Datos Secuenciales",
          "Limitación de Redes Feedforward para Secuencias (Falta de Memoria)",
          "Idea Clave: Conexiones Recurrentes (Bucles)",
          "Persistencia de Información y Estado Oculto (Memoria)",
          "Visualización: Desenrollado en el Tiempo (Unrolling)",
          "Compartición de Pesos a través del Tiempo",
          "Estructura y Cálculo RNN Simple (Paso de Tiempo t)",
          "Entradas: x<0xE2><0x82><0x9C> y h<0xE2><0x82><0x9C>₋₁",
          "Cálculo del Nuevo Estado Oculto h<0xE2><0x82><0x9C> (Fórmula con Tanh/ReLU)",
          "Cálculo de la Salida y<0xE2><0x82><0x9C> (Opcional, Fórmula)",
          "Entrenamiento: Retropropagación a Través del Tiempo (BPTT)",
          "Problema: Gradiente Evanescente (Vanishing Gradient)",
          "Problema: Gradiente Explosivo (Exploding Gradient)",
          "Consecuencia: Dificultad para aprender dependencias a largo plazo",
          "Solución: LSTM (Long Short-Term Memory) - Concepto General",
          "LSTM: Compuertas (Olvido, Entrada, Salida) y Celda de Memoria",
          "Solución: GRU (Gated Recurrent Unit) - Concepto General",
          "GRU: Variante más simple de LSTM",
          "Implementación Conceptual con Keras (`SimpleRNN`, `LSTM`, `GRU`)",
          "Importancia de la Capa `Embedding` para Texto",
          "Parámetro `return_sequences`",
          "Aplicaciones de RNNs (NLP, Series Temporales, Voz)",
      ]
    },
  ],
};
