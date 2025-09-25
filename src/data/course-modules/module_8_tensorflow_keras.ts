
import type { Module } from '@/data/modules';

export const module_8_tensorflow_keras: Module = {
    id: "8",
    title: "Módulo 8: TensorFlow y Keras",
    description: "Construyendo redes neuronales profundas con TensorFlow y su API de alto nivel Keras.",
    category: "IA y Machine Learning", // Added category
    difficulty: "Avanzado", // Added difficulty
    lessons: [
      {
        id: "8-1",
        title: "Introducción a TensorFlow",
        content: `TensorFlow es una plataforma de software de código abierto, integral y flexible, desarrollada por Google Brain, para **computación numérica** y **Machine Learning a gran escala**, con un fuerte enfoque en **Deep Learning**.

**Conceptos Fundamentales:**

1.  **Tensores:** La unidad central de datos en TensorFlow. Son generalizaciones de vectores y matrices a dimensiones potencialmente más altas. Un escalar es un tensor de rango 0, un vector es de rango 1, una matriz es de rango 2, etc. Los tensores pueden contener datos numéricos (float32, int64, etc.) o de otros tipos. Pueden residir en CPU o GPU.

2.  **Grafos Computacionales (Histórico - TensorFlow 1.x):**
    *   En TF 1.x, primero se definía la estructura completa del cálculo como un grafo estático. Los nodos representaban operaciones (ej. suma, multiplicación, convolución) y las aristas representaban los tensores que fluían entre ellas.
    *   Luego, este grafo se ejecutaba dentro de una "Sesión", que asignaba recursos y realizaba los cálculos (a menudo en GPUs o TPUs para aceleración).
    *   **Ventajas:** Optimización del grafo antes de la ejecución, fácil distribución.
    *   **Desventajas:** Menos intuitivo para depurar, menos "pythónico".

3.  **Eager Execution (Predeterminado en TensorFlow 2.x):**
    *   Introducido y hecho predeterminado en TF 2.x para una experiencia más intuitiva y similar a NumPy/Python.
    *   Las operaciones se evalúan **inmediatamente** a medida que se llaman, sin necesidad de construir un grafo explícito y ejecutar una sesión.
    *   Devuelve valores concretos (tensores con valores) en lugar de nodos simbólicos.
    *   Facilita enormemente la depuración y el desarrollo iterativo.
    *   **\`tf.function\` Decorator:** Para obtener los beneficios de rendimiento de los grafos (optimización, ejecución en aceleradores), se puede decorar una función de Python con \`@tf.function\`. TensorFlow automáticamente "autografa" la función, compilándola en un grafo callable eficiente en segundo plano cuando se le llama con un nuevo tipo/forma de entrada.

**Instalación:**
*   **CPU:** \`pip install tensorflow\`
*   **GPU:** Requiere drivers de NVIDIA (CUDA) y bibliotecas (cuDNN) compatibles instaladas previamente. Luego, \`pip install tensorflow\` generalmente detectará la GPU. Es **altamente recomendable** usar GPU para entrenar modelos de Deep Learning significativos. Verificar compatibilidad de versiones CUDA/cuDNN/TensorFlow.

**Ecosistema de TensorFlow:**
TensorFlow no es solo la librería central, sino un ecosistema completo:
*   **Keras:** La API oficial de alto nivel para construir y entrenar modelos (se verá en detalle).
*   **TensorBoard:** Herramienta de visualización para monitorear el entrenamiento, visualizar grafos, embeddings, etc.
*   **TensorFlow Datasets (\`tfds\`)**: Colección de datasets listos para usar.
*   **TensorFlow Hub (\`tfhub\`)**: Repositorio de modelos pre-entrenados reutilizables.
*   **TensorFlow Lite (\`TFLite\`)**: Para desplegar modelos en dispositivos móviles, microcontroladores y otros entornos con recursos limitados.
*   **TensorFlow Serving:** Para desplegar modelos en producción a gran escala.
*   **TensorFlow Extended (TFX):** Plataforma end-to-end para pipelines de MLOps.

**Ejemplo Básico (Eager Execution):**
\`\`\`python
import tensorflow as tf
import numpy as np

# Verificar si hay GPU disponible
# En TF 2.x, list_physical_devices es la forma preferida
gpu_devices = tf.config.list_physical_devices('GPU')
print("Num GPUs Available: ", len(gpu_devices))
if gpu_devices:
    print("GPU Devices:", gpu_devices)
    # Configuración adicional de memoria (opcional)
    # try:
    #     for gpu in gpu_devices:
    #         tf.config.experimental.set_memory_growth(gpu, True)
    # except RuntimeError as e:
    #     print(e) # Evitar error si ya se configuró


# Crear tensores constantes
a = tf.constant([[1.0, 2.0], [3.0, 4.0]], dtype=tf.float32)
b = tf.constant([[1.0, 1.0], [0.0, 1.0]], dtype=tf.float32)
print("Tensor a:\n", a)
print("Tensor b:\n", b)

# Operación (evaluación inmediata)
c = tf.matmul(a, b) # Multiplicación de matrices
print("\nResultado de a * b:\n", c)

# Operaciones elemento a elemento
d = tf.add(a, b) # Suma elemento a elemento (a + b)
print("\nResultado de a + b:\n", d)

# Convertir a NumPy array
print("\nResultado 'c' como NumPy array:\n", c.numpy())

# Crear un tensor Variable (mutable, para parámetros de modelo)
w = tf.Variable(tf.random.normal((2, 2)), name='pesos')
print("\nTensor Variable 'w':\n", w)

# Usando tf.function
@tf.function # Compila a grafo en la primera llamada con esta firma
def simple_add(x, y):
  print(f"¡Compilando la función simple_add con tipos {x.dtype} y {y.dtype}!") # Se imprime solo la primera vez por firma
  return x + y

x_tensor = tf.constant(5.0)
y_tensor = tf.constant(3.0)

print("\nLlamando a simple_add por primera vez...")
result_add1 = simple_add(x_tensor, y_tensor)
print(f"Resultado 1: {result_add1}")

print("\nLlamando a simple_add por segunda vez (usa grafo compilado)...")
result_add2 = simple_add(x_tensor, tf.constant(10.0)) # Misma forma/tipo, usa grafo
print(f"Resultado 2: {result_add2}")

# Llamar con diferente tipo/forma recompilaría
# print("\nLlamando a simple_add con diferente tipo...")
# result_add3 = simple_add(tf.constant([1.0]), tf.constant([2.0]))
# print(f"Resultado 3: {result_add3}")
\`\`\`

TensorFlow 2.x, con Eager Execution y la integración de Keras, ofrece una plataforma potente y relativamente fácil de usar para desarrollar e implementar soluciones de Deep Learning.`,
        quizId: "8-1",
        learningPath: [
            "¿Qué es TensorFlow? (Plataforma Open Source, Google)",
            "Enfoque: Computación Numérica, ML a Gran Escala, Deep Learning",
            "Concepto Fundamental 1: Tensores (Definición, Rango, Tipos, Dispositivos CPU/GPU)",
            "Concepto Fundamental 2: Grafos Computacionales (TF 1.x - Estático)",
            "Grafos: Ventajas (Optimización) y Desventajas (Depuración)",
            "Concepto Fundamental 3: Eager Execution (TF 2.x - Dinámico, por defecto)",
            "Eager Execution: Ventajas (Intuición, Depuración)",
            "Optimización con @tf.function (Autograph, Compilación)",
            "Instalación: CPU vs GPU (Recomendación GPU)",
            "Requisitos GPU (CUDA, cuDNN, Compatibilidad de Versiones)",
            "Ecosistema: Keras (API Alto Nivel)",
            "Ecosistema: TensorBoard (Visualización)",
            "Ecosistema: TF Datasets, TF Hub",
            "Ecosistema: TF Lite (Móvil/Embebido)",
            "Ecosistema: TF Serving (Producción)",
            "Ecosistema: TFX (MLOps)",
            "Ejemplo Básico: Verificar Disponibilidad GPU",
            "Ejemplo Básico: Crear Tensores (tf.constant)",
            "Ejemplo Básico: Operaciones (Inmediatas, tf.matmul, tf.add)",
            "Ejemplo Básico: Conversión a NumPy (.numpy())",
            "Ejemplo Básico: Tensores Variables (tf.Variable)",
            "Ejemplo Básico: Uso de @tf.function y Compilación",
        ]
      },
      {
        id: "8-2",
        title: "Keras: La API de Alto Nivel",
        content: `Keras es una **Interfaz de Programación de Aplicaciones (API)** de alto nivel para redes neuronales, escrita en Python y capaz de ejecutarse sobre diferentes backends de computación tensorial (TensorFlow, PyTorch, JAX en Keras 3). Desde TensorFlow 2.0, Keras es la **API recomendada y oficialmente integrada** (llamada comunmente tf.keras) para construir modelos en TensorFlow.

**Filosofía de Diseño:**
*   **Facilidad de Uso:** Diseñada para la experimentación rápida y sencilla. Permite construir modelos complejos con pocas líneas de código.
*   **Modularidad:** Los modelos se construyen conectando bloques de construcción configurables (capas, optimizadores, funciones de pérdida, métricas).
*   **Extensibilidad:** Fácil de añadir nuevas capas, funciones de pérdida, etc., mediante subclassing.

**Formas Principales de Construir Modelos en Keras (tf.keras):**

1.  **API Sequential (keras.Sequential):**
    *   **Uso:** Para construir modelos que son una **pila lineal de capas**, donde la salida de una capa es la entrada de la siguiente. Es la forma más simple.
    *   **Limitaciones:** No permite arquitecturas con múltiples entradas/salidas, capas compartidas, o ramas no lineales (como conexiones residuales complejas).
    \`\`\`python
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers
    import numpy as np # Importar numpy

    # Modelo Sequential simple para clasificación binaria
    # Definir forma de entrada en la primera capa o usar keras.Input
    input_shape = (784,) # Ejemplo: 784 características

    model_seq = keras.Sequential(
        [
            # keras.Input(shape=input_shape), # Alternativa explícita
            layers.Dense(64, activation="relu", name="capa_oculta_1", input_shape=input_shape),
            layers.Dense(32, activation="relu", name="capa_oculta_2"),
            layers.Dense(1, activation="sigmoid", name="capa_salida") # Sigmoid para binaria
        ],
        name="mi_modelo_secuencial"
    )
    model_seq.summary() # Imprime resumen del modelo
    \`\`\`

2.  **API Funcional (keras.Model):**
    *   **Uso:** Para construir modelos más complejos y flexibles, que pueden ser vistos como **grafos dirigidos acíclicos (DAGs)** de capas. Permite múltiples entradas/salidas, capas compartidas, ramas, etc. Es la API más versátil y ampliamente utilizada.
    *   **Proceso:**
        1.  Definir la(s) capa(s) de entrada (keras.Input).
        2.  Llamar a las capas como si fueran funciones, pasando tensores (salidas de capas anteriores) como argumentos. Esto define el grafo de conexiones.
        3.  Definir el modelo especificando las entradas y salidas (keras.Model(inputs=..., outputs=...)).
    \`\`\`python
    # Modelo Funcional equivalente al anterior
    inputs = keras.Input(shape=(784,), name="entrada_digito")
    x = layers.Dense(64, activation="relu", name="densa_1")(inputs)
    x = layers.Dense(32, activation="relu", name="densa_2")(x)
    outputs = layers.Dense(1, activation="sigmoid", name="prediccion")(x)

    model_func = keras.Model(inputs=inputs, outputs=outputs, name="mi_modelo_funcional")
    model_func.summary()

    # Ejemplo con múltiples entradas (ej. entrada principal y auxiliar)
    input_a = keras.Input(shape=(10,), name="entrada_A")
    input_b = keras.Input(shape=(5,), name="entrada_B")

    x_a = layers.Dense(8, activation='relu')(input_a)
    x_b = layers.Dense(4, activation='relu')(input_b)

    combined = layers.concatenate([x_a, x_b]) # Capa para combinar tensores

    output_z = layers.Dense(1, activation='sigmoid', name='salida_Z')(combined)
    model_multi_input = keras.Model(inputs=[input_a, input_b], outputs=output_z, name="modelo_multi_entrada")
    model_multi_input.summary()

    # Ejemplo con múltiples salidas
    input_c = keras.Input(shape=(20,), name="entrada_C")
    hidden = layers.Dense(64, activation='relu')(input_c)
    output_y1 = layers.Dense(1, activation='sigmoid', name='salida_Y1')(hidden) # Salida binaria
    output_y2 = layers.Dense(3, activation='softmax', name='salida_Y2')(hidden) # Salida multiclase
    model_multi_output = keras.Model(inputs=input_c, outputs=[output_y1, output_y2], name="modelo_multi_salida")
    model_multi_output.summary()
    \`\`\`

3.  **Subclassing (keras.Model como clase base):**
    *   **Uso:** Para control total y modelos muy complejos donde la lógica del forward pass es intrincada o no se puede representar fácilmente como un DAG estático. Define el modelo como una clase Python que hereda de keras.Model.
    *   **Proceso:** Definir las capas en el método \`__init__\` y la lógica del forward pass en el método \`call\`.
    *   **Ventaja:** Máxima flexibilidad.
    *   **Desventaja:** Más verboso, el modelo no se puede inspeccionar tan fácilmente con \`.summary()\` antes de ser llamado, y la serialización puede ser más compleja.

**Componentes Clave de Keras (tf.keras):**
*   **Capas (tf.keras.layers):** Bloques de construcción fundamentales.
    *   **Core:** Dense, Activation, Embedding, Input, Flatten, Reshape, Lambda.
    *   **Convolutional:** Conv1D, Conv2D, MaxPooling2D, AveragePooling2D, GlobalAveragePooling2D, UpSampling2D.
    *   **Recurrent:** LSTM, GRU, SimpleRNN, Bidirectional.
    *   **Normalization:** BatchNormalization, LayerNormalization.
    *   **Regularization:** Dropout, SpatialDropout2D.
    *   **Merging:** Concatenate, Add, Multiply.
*   **Optimizadores (tf.keras.optimizers):** Algoritmos para actualizar los pesos (Adam, SGD, RMSprop, Adagrad).
*   **Funciones de Pérdida (tf.keras.losses):** Miden el error del modelo (BinaryCrossentropy, CategoricalCrossentropy, SparseCategoricalCrossentropy, MeanSquaredError, MeanAbsoluteError, Hinge).
*   **Métricas (tf.keras.metrics):** Evalúan el rendimiento (Accuracy, AUC, Precision, Recall, MeanAbsoluteError, RootMeanSquaredError).
*   **Callbacks (tf.keras.callbacks):** Funciones para ejecutar en puntos específicos del entrenamiento (ModelCheckpoint, EarlyStopping, TensorBoard, ReduceLROnPlateau).

Keras simplifica enormemente el desarrollo de modelos de Deep Learning en TensorFlow, permitiendo a los desarrolladores centrarse en la arquitectura y la experimentación.`,
            quizId: "8-2",
            learningPath: [
                "¿Qué es Keras? (API Alto Nivel)",
                "Relación Keras-TensorFlow (tf.keras)",
                "Filosofía: Facilidad de Uso, Modularidad, Extensibilidad",
                "Forma 1: API Sequential - Concepto (Pila Lineal)",
                "API Sequential: Definir input_shape",
                "API Sequential: Limitaciones",
                "API Sequential: Ejemplo de Código (keras.Sequential, layers.Dense)",
                "Método .summary() para ver arquitectura",
                "Forma 2: API Funcional - Concepto (Grafo de Capas - DAG)",
                "API Funcional: Ventajas (Flexibilidad, Múltiples I/O, Ramas)",
                "API Funcional: Proceso (keras.Input, Llamada de Capas, keras.Model)",
                "API Funcional: Ejemplo de Código Equivalente",
                "API Funcional: Ejemplo con Múltiples Entradas (layers.concatenate)",
                "API Funcional: Ejemplo con Múltiples Salidas",
                "Forma 3: Subclassing - Concepto (Heredar keras.Model)",
                "Subclassing: Proceso (__init__, call)",
                "Subclassing: Ventajas y Desventajas",
                "Componentes: Capas (tf.keras.layers) - Tipos (Core, Conv, Recurrent, Norm, Reg, Merging)",
                "Componentes: Optimizadores (tf.keras.optimizers) - Ejemplos",
                "Componentes: Funciones de Pérdida (tf.keras.losses) - Ejemplos",
                "Componentes: Métricas (tf.keras.metrics) - Ejemplos",
                "Componentes: Callbacks (tf.keras.callbacks) - Ejemplos",
                "Conclusión: Keras como facilitador del desarrollo DL",
            ]
          },
          {
            id: "8-3",
            title: "Entrenamiento y Evaluación con Keras",
            content: `Una vez que has construido tu modelo Keras (usando la API Sequential, Funcional o Subclassing), el siguiente paso es entrenarlo, evaluarlo y usarlo para hacer predicciones. Keras simplifica estos pasos con métodos integrados.

**1. Compilación del Modelo (\`model.compile()\`)**
*   **Propósito:** Configurar el proceso de aprendizaje antes de entrenar. Es donde se especifican el optimizador, la función de pérdida y las métricas.
*   **Argumentos Clave:**
    *   **\`optimizer\`:** El algoritmo que se usará para actualizar los pesos (ej. nombre como string: \`'adam'\`, \`'sgd'\`, o una instancia como \`keras.optimizers.Adam(learning_rate=0.001)\`).
    *   **\`loss\`:** La función de pérdida que se minimizará durante el entrenamiento. Debe ser apropiada para la tarea (ej. \`'binary_crossentropy'\` para clasificación binaria, \`'categorical_crossentropy'\` para multiclase con one-hot encoding, \`'sparse_categorical_crossentropy'\` para multiclase con etiquetas enteras, \`'mean_squared_error'\` para regresión). Puede ser un string o una instancia de clase de pérdida.
    *   **\`metrics\`:** Una lista de métricas que se calcularán y mostrarán durante el entrenamiento y la evaluación (ej. \`['accuracy']\`, \`[keras.metrics.AUC(name='auc')]\`, \`['mae']\`). La función de pérdida siempre se monitoriza.
\`\`\`python
import tensorflow as tf
from tensorflow import keras
import numpy as np # Importar numpy

# Asumiendo 'model_func' del ejemplo anterior (clasificación binaria)
# Recrear el modelo funcional para el ejemplo
inputs = keras.Input(shape=(784,), name="entrada_digito")
x = keras.layers.Dense(64, activation="relu", name="densa_1")(inputs)
x = keras.layers.Dense(32, activation="relu", name="densa_2")(x)
outputs = keras.layers.Dense(1, activation="sigmoid", name="prediccion")(x)
model_func = keras.Model(inputs=inputs, outputs=outputs, name="mi_modelo_funcional")


model_func.compile(optimizer=keras.optimizers.Adam(learning_rate=0.001),
                   loss=keras.losses.BinaryCrossentropy(),
                   metrics=[keras.metrics.BinaryAccuracy(name='accuracy'),
                            keras.metrics.AUC(name='auc')])
print("Modelo compilado.")
\`\`\`

**2. Entrenamiento del Modelo (\`model.fit()\`)**
*   **Propósito:** Entrenar el modelo durante un número determinado de épocas usando los datos proporcionados. Ajusta los pesos del modelo para minimizar la pérdida.
*   **Argumentos Clave:**
    *   **\`x\`:** Datos de entrada (features). Puede ser un array NumPy, un tensor de TensorFlow, un DataFrame de Pandas (si las entradas del modelo lo esperan), o un \`tf.data.Dataset\` (preferido para grandes datasets y rendimiento).
    *   **\`y\`:** Datos objetivo (etiquetas). Mismo formato que \`x\`.
    *   **\`batch_size\`:** Número de muestras por actualización de gradiente. Un tamaño de lote más grande puede acelerar el entrenamiento pero requiere más memoria y puede generalizar peor. Potencias de 2 (32, 64, 128) son comunes. Si se usa \`tf.data.Dataset\`, el batching se hace en el dataset.
    *   **\`epochs\`:** Número de veces que el algoritmo de aprendizaje trabajará a través de todo el conjunto de datos de entrenamiento.
    *   **\`validation_split\`:** Flotante entre 0 y 1. Fracción de los datos de entrenamiento (\`x\`, \`y\`) que se usará como conjunto de validación. La pérdida y las métricas se evaluarán en estos datos al final de cada época. No se usa si se proporciona \`validation_data\`.
    *   **\`validation_data\`:** Alternativa a \`validation_split\`. Una tupla \`(x_val, y_val)\` o un \`tf.data.Dataset\` para evaluar al final de cada época. Preferible si ya tienes una división explícita o usas datasets.
    *   **\`callbacks\`:** Una lista de objetos *callback* que pueden realizar acciones en diferentes puntos del entrenamiento (ej. guardar el modelo, detener el entrenamiento temprano, ajustar la tasa de aprendizaje).
*   **Devuelve:** Un objeto \`History\` que contiene un diccionario (\`history.history\`) con el registro de la pérdida y las métricas en cada época, tanto para el conjunto de entrenamiento como para el de validación (si se usó).
\`\`\`python
# Crear datos sintéticos para el ejemplo de fit
n_samples_fit = 1000
n_features_fit = 784
X_train_fit = np.random.rand(int(n_samples_fit*0.8), n_features_fit).astype(np.float32)
y_train_fit = np.random.randint(0, 2, size=int(n_samples_fit*0.8))
X_val_fit = np.random.rand(int(n_samples_fit*0.2), n_features_fit).astype(np.float32)
y_val_fit = np.random.randint(0, 2, size=int(n_samples_fit*0.2))
X_test_fit = np.random.rand(200, n_features_fit).astype(np.float32)
y_test_fit = np.random.randint(0, 2, size=200)


print("Iniciando entrenamiento...")

# Callbacks comunes
early_stopping = keras.callbacks.EarlyStopping(monitor='val_loss', # Métrica a monitorear
                                              patience=10,        # Épocas sin mejora antes de parar
                                              restore_best_weights=True) # Restaura pesos del mejor epoch
model_checkpoint = keras.callbacks.ModelCheckpoint(
                                              'best_model_fit.keras', # Ruta para guardar
                                              save_best_only=True, # Guarda solo si mejora
                                              monitor='val_loss' # Métrica a monitorear
                                              )
# tensorboard_callback = keras.callbacks.TensorBoard(log_dir="./logs/fit") # Logs para TensorBoard (opcional)

history = model_func.fit(X_train_fit, y_train_fit,
                         batch_size=64,
                         epochs=5, # Pocas épocas para el ejemplo
                         validation_data=(X_val_fit, y_val_fit),
                         callbacks=[early_stopping, model_checkpoint]) # Añadir callbacks
                         # callbacks=[early_stopping, model_checkpoint, tensorboard_callback])


print("Entrenamiento completado.")

# Visualizar historial (ejemplo)
import matplotlib.pyplot as plt
def plot_history(history_obj):
    # Verificar si las métricas están en el historial
    acc_key = 'accuracy' if 'accuracy' in history_obj.history else 'binary_accuracy' # Adaptar según métrica real
    val_acc_key = f'val_{acc_key}'

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))
    if 'loss' in history_obj.history and 'val_loss' in history_obj.history:
      ax1.plot(history_obj.history['loss'], label='Train Loss')
      ax1.plot(history_obj.history['val_loss'], label='Validation Loss')
      ax1.set_title('Loss Over Epochs')
      ax1.set_xlabel('Epoch')
      ax1.set_ylabel('Loss')
      ax1.legend()
      ax1.grid(True)
    else:
        ax1.set_title('Loss Data Not Available')

    if acc_key in history_obj.history and val_acc_key in history_obj.history:
      ax2.plot(history_obj.history[acc_key], label=f'Train {acc_key.capitalize()}')
      ax2.plot(history_obj.history[val_acc_key], label=f'Validation {acc_key.capitalize()}')
      ax2.set_title('Accuracy Over Epochs')
      ax2.set_xlabel('Epoch')
      ax2.set_ylabel('Accuracy')
      ax2.legend()
      ax2.grid(True)
    else:
        ax2.set_title('Accuracy Data Not Available')

    plt.tight_layout()
    # plt.show() # Descomentar para mostrar
    plt.close(fig) # Cerrar figura

plot_history(history)
\`\`\`

**3. Evaluación del Modelo (\`model.evaluate()\`)**
*   **Propósito:** Evaluar el rendimiento del modelo entrenado en un conjunto de datos separado (típicamente el conjunto de prueba, **después** de finalizar el entrenamiento y selección).
*   **Argumentos:** \`x\` (datos de prueba), \`y\` (etiquetas de prueba), \`batch_size\`.
*   **Devuelve:** La(s) métrica(s) de pérdida y evaluación (las especificadas en \`compile\`) calculadas en los datos proporcionados.
\`\`\`python
print("\nEvaluando en Test Set...")
results = model_func.evaluate(X_test_fit, y_test_fit, batch_size=128, verbose=0) # verbose=0 para menos output
print("Resultados de evaluate:", results)
print("Mapeo de métricas:", model_func.metrics_names) # ['loss', 'accuracy', 'auc']
if len(results) == len(model_func.metrics_names):
  print(f"Test Loss: {results[0]:.4f}")
  print(f"Test Accuracy: {results[1]:.4f}")
  if len(results) > 2:
      print(f"Test AUC: {results[2]:.4f}") # Asume que AUC es la tercera métrica
else:
    print("El número de resultados no coincide con los nombres de las métricas.")
\`\`\`

**4. Predicción (\`model.predict()\`)**
*   **Propósito:** Generar predicciones para nuevas entradas.
*   **Argumentos:** \`x\` (nuevos datos), \`batch_size\`.
*   **Devuelve:** Un array NumPy con las predicciones del modelo (ej. probabilidades sigmoides/softmax, valores de regresión).
\`\`\`python
new_data = X_test_fit[:5] # Ejemplo con las primeras 5 muestras de test
print("\nRealizando predicciones...")
predictions_raw = model_func.predict(new_data)
print("Predicciones (raw - probabilidades sigmoid):\n", predictions_raw)
# Convertir a clases 0/1 para clasificación binaria
predictions_classes = (predictions_raw > 0.5).astype(int).flatten()
print("Predicciones (clases):\n", predictions_classes)
print("Etiquetas reales:", y_test_fit[:5])
\`\`\`

**Guardar y Cargar Modelos:**
*   **Guardar todo el modelo (arquitectura, pesos, estado del optimizador):**
    \`model.save('mi_modelo_completo.keras')\` (Formato Keras v3 preferido)
    \`model.save('mi_modelo_completo.h5')\` (Formato HDF5 legado)
*   **Cargar modelo:**
    \`loaded_model = keras.models.load_model('best_model_fit.keras')\` # Cargar el mejor guardado
*   **Guardar/Cargar solo los pesos:**
    \`model.save_weights('mis_pesos.weights.h5')\`
    \`model.load_weights('mis_pesos.weights.h5')\` (Requiere que la arquitectura ya esté definida)

Este flujo de \`compile\`, \`fit\`, \`evaluate\`, \`predict\` es el núcleo del trabajo con modelos Keras.`,
            quizId: "8-3",
            learningPath: [
                "Flujo General: Compilar -> Entrenar -> Evaluar -> Predecir",
                "Paso 1: Compilación (model.compile) - Propósito y Argumentos",
                "Compile: Argumento optimizer (Strings vs Instancias)",
                "Compile: Argumento loss (Strings vs Instancias, Tipos comunes)",
                "Compile: Argumento metrics (Strings vs Instancias, Tipos comunes)",
                "Ejemplo model.compile con instancias",
                "Paso 2: Entrenamiento (model.fit) - Propósito",
                "Fit: Argumentos x, y (Formatos: NumPy, Tensor, tf.data.Dataset)",
                "Fit: Argumento batch_size (Consideraciones, tf.data.Dataset)",
                "Fit: Argumento epochs",
                "Fit: Argumentos validation_split vs validation_data",
                "Fit: Argumento callbacks - Concepto",
                "Callback: EarlyStopping (Monitor, Patience, Restore Best Weights)",
                "Callback: ModelCheckpoint (Save Best Only, Monitor)",
                "Callback: TensorBoard",
                "Callback: ReduceLROnPlateau",
                "Fit: Objeto History devuelto (Registro de Pérdida/Métricas)",
                "Visualización del Historial de Entrenamiento (Matplotlib)",
                "Ejemplo model.fit con Callbacks e Historial",
                "Paso 3: Evaluación (model.evaluate) - Propósito (Uso en Test Set)",
                "Evaluate: Argumentos y Valor Devuelto",
                "Acceso a nombres de métricas (model.metrics_names)",
                "Ejemplo model.evaluate",
                "Paso 4: Predicción (model.predict) - Propósito (Nuevos Datos)",
                "Predict: Argumentos y Valor Devuelto (NumPy array)",
                "Procesamiento de Salidas de predict (ej. convertir prob a clases)",
                "Ejemplo model.predict",
                "Guardar/Cargar: Modelo Completo (model.save, .keras vs .h5)",
                "Guardar/Cargar: Solo Pesos (save_weights, load_weights)",
            ]
          },
          {
            id: "8-4",
            title: "TensorBoard: Visualización",
            content: `TensorBoard es una suite de herramientas de visualización proporcionada con TensorFlow, diseñada para ayudar a entender, depurar y optimizar tus modelos de Machine Learning.

**Funcionalidades Principales:**

1.  **Seguimiento de Métricas (Scalars):**
    *   Visualiza métricas clave como la pérdida (loss) y la precisión (accuracy), tanto del conjunto de entrenamiento como del de validación, a lo largo de las épocas.
    *   Permite comparar el rendimiento de diferentes ejecuciones (runs) con distintos hiperparámetros o arquitecturas.
    *   Ayuda a identificar overfitting, underfitting y problemas de convergencia.

2.  **Visualización del Grafo del Modelo (Graphs):**
    *   Muestra la estructura computacional del modelo Keras (o grafo de TensorFlow).
    *   Útil para verificar que la arquitectura es la esperada y entender el flujo de datos.
    *   Puede volverse complejo para modelos muy grandes.

3.  **Histogramas y Distribuciones (Histograms, Distributions):**
    *   Visualiza cómo cambian las distribuciones de los pesos, sesgos o activaciones de las capas a lo largo del tiempo (épocas).
    *   Puede ayudar a diagnosticar problemas como gradientes evanescentes/explosivos o neuronas muertas (ReLU).

4.  **Visualización de Embeddings (Projector):**
    *   Permite visualizar embeddings de alta dimensión (como Word Embeddings) en 2D o 3D usando técnicas de reducción de dimensionalidad como PCA o t-SNE.
    *   Ayuda a explorar relaciones semánticas aprendidas por los embeddings. (Requiere configuración adicional).

5.  **Visualización de Imágenes, Audio y Texto (Images, Audio, Text):**
    *   Permite registrar y visualizar datos de entrada, salidas intermedias (mapas de características) o predicciones para entender mejor qué está haciendo el modelo. (Requiere escritura explícita de logs usando \`tf.summary\`).

6.  **Análisis de Perfil (Profiler):**
    *   Ayuda a identificar cuellos de botella en el rendimiento (CPU/GPU) durante el entrenamiento, mostrando el tiempo dedicado a cada operación.

**Integración con Keras:**
La forma más sencilla de usar TensorBoard con Keras es mediante el **Callback \`tf.keras.callbacks.TensorBoard\`**.

1.  **Crear el Callback:**
    \`\`\`python
    import tensorflow as tf # Importar tensorflow completo
    from tensorflow import keras
    import os
    import datetime
    import numpy as np # Importar numpy

    # Definir directorio para los logs (se crearán subdirectorios por ejecución)
    # Es buena práctica incluir hiperparámetros en el nombre para comparación
    # ej: f"logs/fit/lr{learning_rate}_bs{batch_size}_{datetime.datetime.now()...}"
    log_dir = os.path.join("logs", "fit", datetime.datetime.now().strftime("%Y%m%d-%H%M%S"))
    print(f"Directorio de logs para TensorBoard: {log_dir}")

    tensorboard_callback = keras.callbacks.TensorBoard(
        log_dir=log_dir,
        histogram_freq=1,  # Grabar histogramas cada época (consume recursos)
        write_graph=True,   # Grabar el grafo del modelo
        write_images=False, # Opcional: grabar imágenes (consume espacio)
        update_freq='epoch', # 'batch' o 'epoch' o entero (cada N batches)
        profile_batch=0     # Desactivar profiler por defecto (puede ser (10, 20) para profilar batches 10 a 20)
        # embeddings_freq=1 # Para visualizar embeddings (requiere más config)
    )
    \`\`\`
    *   \`log_dir\`: Directorio donde se guardarán los logs. Es buena práctica crear subdirectorios únicos para cada ejecución (ej. con timestamp o hiperparámetros).
    *   \`histogram_freq\`: Frecuencia (en épocas) para calcular histogramas de pesos y activaciones (puede ralentizar un poco el entrenamiento si es muy frecuente). Poner a 0 para desactivar.
    *   \`write_graph\`: Si se guarda el grafo del modelo.
    *   \`write_images\`: Si se escriben imágenes de pesos como visualización.
    *   \`update_freq\`: Con qué frecuencia se escriben las métricas escalares ('epoch' o 'batch' o número de batches). 'epoch' es común.
    *   \`profile_batch\`: Rango de batches a perfilar (ej. \`(10, 20)\`). 0 para desactivar. Útil para encontrar cuellos de botella.

2.  **Pasar el Callback a \`model.fit()\`:**
    \`\`\`python
    # Recrear modelo y datos para ejemplo autocontenido
    inputs = keras.Input(shape=(784,), name="entrada_digito_tb")
    x = keras.layers.Dense(64, activation="relu")(inputs)
    outputs = keras.layers.Dense(1, activation="sigmoid")(x)
    model_tb = keras.Model(inputs=inputs, outputs=outputs)
    model_tb.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

    n_samples_tb = 500
    X_train_tb = np.random.rand(int(n_samples_tb*0.8), 784).astype(np.float32)
    y_train_tb = np.random.randint(0, 2, size=int(n_samples_tb*0.8))
    X_val_tb = np.random.rand(int(n_samples_tb*0.2), 784).astype(np.float32)
    y_val_tb = np.random.randint(0, 2, size=int(n_samples_tb*0.2))

    print("\nEntrenando con callback de TensorBoard...")
    # history_tb = model_tb.fit(X_train_tb, y_train_tb,
    #                           epochs=10, # Más épocas para ver algo en TensorBoard
    #                           batch_size=32,
    #                           validation_data=(X_val_tb, y_val_tb),
    #                           callbacks=[tensorboard_callback]) # Añadir el callback
    # print("Entrenamiento con TensorBoard completado.")
    # print("Puedes iniciar TensorBoard con: tensorboard --logdir logs/fit")
    \`\`\`

**Lanzar TensorBoard:**
Una vez que el entrenamiento ha comenzado (o terminado) y se han generado los archivos de log:
1.  Abre una terminal o línea de comandos.
2.  Navega al directorio *padre* del directorio de logs (en el ejemplo anterior, sería el directorio que contiene la carpeta "logs"). Si creaste subdirectorios, asegúrate de que \`logdir\` apunte al directorio que los contiene.
3.  Ejecuta el comando: \`tensorboard --logdir logs/fit\` (Apunta al directorio que contiene las ejecuciones individuales).
4.  TensorBoard iniciará un servidor web local. Abre la URL que te proporciona (normalmente \`http://localhost:6006\`) en tu navegador.

**Uso de la Interfaz:**
*   **Scalars:** Explora las gráficas de pérdida y métricas. Puedes suavizar las curvas y comparar diferentes ejecuciones seleccionándolas.
*   **Graphs:** Inspecciona la estructura del modelo.
*   **Histograms/Distributions:** Observa cómo evolucionan los parámetros.
*   **Profiler:** Analiza el rendimiento de las operaciones si lo activaste.

TensorBoard es una herramienta indispensable para monitorizar y comprender el proceso de entrenamiento de modelos de Deep Learning en TensorFlow/Keras.`,
        quizId: "8-4",
        learningPath: [
          "¿Qué es TensorBoard? (Suite de Visualización)",
          "Propósito: Entender, Depurar, Optimizar Modelos",
          "Funcionalidad 1: Seguimiento de Métricas (Scalars) - Loss, Accuracy, etc.",
          "Scalars: Comparación de Ejecuciones (Runs)",
          "Scalars: Identificación de Overfitting/Underfitting",
          "Funcionalidad 2: Visualización del Grafo del Modelo (Graphs)",
          "Funcionalidad 3: Histogramas y Distribuciones (Pesos, Activaciones)",
          "Histogramas: Diagnóstico de Problemas (Gradientes, Neuronas Muertas)",
          "Funcionalidad 4: Visualización de Embeddings (Projector)",
          "Funcionalidad 5: Visualización de Imágenes, Audio, Texto (Requiere tf.summary)",
          "Funcionalidad 6: Análisis de Perfil (Profiler) - Cuellos de Botella",
          "Integración con Keras: Callback tf.keras.callbacks.TensorBoard",
          "Callback: Creación y Parámetro log_dir (Importancia de Directorios Únicos)",
          "Callback: Parámetro histogram_freq (Costo/Beneficio)",
          "Callback: Parámetro write_graph",
          "Callback: Parámetro update_freq ('epoch' vs 'batch')",
          "Callback: Parámetro profile_batch",
          "Ejemplo de Creación del Callback",
          "Uso: Pasar el Callback a model.fit()",
          "Lanzar TensorBoard: Comando tensorboard --logdir",
          "Acceso a la Interfaz Web (localhost:6006)",
          "Navegación Básica por la Interfaz de TensorBoard (Scalars, Graphs, etc.)",
        ]
      }
    ],
};
