
import type { Module } from '@/data/modules';

export const module_9_keras_3: Module = {
    id: "9",
    title: "Módulo 9: Keras 3",
    description: "Explorando la nueva generación de Keras: multi-backend y mejoras.",
    category: "IA y Machine Learning", // Added category
    difficulty: "Avanzado", // Added difficulty
    lessons: [
      {
        id: "9-1",
        title: "Introducción a Keras 3",
        content: `Keras 3 marca una reescritura importante y la próxima generación de la API Keras, enfocada en ser un framework de Deep Learning verdaderamente **multi-backend** y de **nivel industrial**.

**Objetivo Central: Framework Agnosticismo:**
La meta principal de Keras 3 es permitir a los desarrolladores escribir código Keras una sola vez y ejecutarlo sin problemas sobre diferentes backends computacionales populares:
*   **TensorFlow:** El backend tradicional y más integrado históricamente.
*   **PyTorch:** Uno de los frameworks de DL más populares, especialmente en investigación.
*   **JAX:** Un framework de alto rendimiento para transformaciones de funciones numéricas (autodiff, JIT compilation, VMAP) popular en la investigación de vanguardia.

**¿Por qué Multi-Backend?**
*   **Flexibilidad:** Elige el backend que mejor se adapte a tu hardware, ecosistema existente o necesidades específicas de rendimiento/investigación.
*   **Portabilidad:** Migra modelos entre backends con mínimo esfuerzo. Comparte modelos con colaboradores que usan diferentes frameworks.
*   **Benchmarking:** Compara fácilmente el rendimiento de tu modelo en diferentes backends.
*   **Acceso a Ecosistemas:** Aprovecha herramientas y modelos pre-entrenados específicos de cada ecosistema (ej. modelos de PyTorch Hub, optimizaciones de JAX) mientras mantienes una API de modelado consistente.

**Configuración del Backend:**
Puedes configurar el backend de Keras de varias maneras (la configuración debe hacerse **antes** de importar Keras):
1.  **Variable de Entorno:** Estableciendo la variable de entorno \`KERAS_BACKEND\`. Es el método más común y recomendado para scripts y entornos.
    \`\`\`bash
    # En tu terminal (Linux/macOS)
    export KERAS_BACKEND="torch" # o "tensorflow" o "jax"
    python mi_script_keras.py

    # En Windows (cmd)
    # set KERAS_BACKEND=torch
    # python mi_script_keras.py

    # En Windows (PowerShell)
    # $env:KERAS_BACKEND = "torch"
    # python mi_script_keras.py
    \`\`\`
2.  **Archivo de Configuración:** Modificando el archivo \`~/.keras/keras.json\`. Útil para configuración persistente.
    \`\`\`json
    {
        "image_data_format": "channels_last",
        "epsilon": 1e-07,
        "floatx": "float32",
        "backend": "torch"
    }
    \`\`\`
3.  **Programáticamente (¡Al inicio del script!):** Menos común para selección de backend, pero posible.
    \`\`\`python
    import os
    # ¡ASEGÚRATE DE QUE ESTO ESTÉ ANTES DE CUALQUIER 'import keras'!
    os.environ["KERAS_BACKEND"] = "torch"

    import keras # Importar keras DESPUÉS de establecer la variable
    # ... resto de tu código Keras
    \`\`\`

**Keras Core vs Keras (tf.keras):**
*   **Keras 3 (o Keras Core):** Es la nueva versión multi-backend, instalada generalmente con \`pip install keras\`. Se importa como \`import keras\`. Es la versión recomendada para nuevo desarrollo multi-backend.
*   **tf.keras:** La implementación específica de Keras integrada dentro de TensorFlow (\`import tensorflow.keras as keras\`). A partir de TensorFlow 2.16, \`tf.keras\` utiliza Keras 3 internamente si \`keras\` está instalado, pero importar \`tf.keras\` te *atará* al backend de TensorFlow. Para usar otros backends, debes importar \`keras\` directamente.

Keras 3 busca unificar la experiencia de desarrollo de Deep Learning manteniendo la simplicidad y facilidad de uso que caracterizan a Keras.`,
        quizId: "9-1",
        learningPath: [
            "¿Qué es Keras 3? (Nueva Generación, Reescritura)",
            "Objetivo Principal: Multi-Backend / Framework Agnosticismo",
            "Backends Soportados: TensorFlow, PyTorch, JAX",
            "Ventaja Multi-Backend: Flexibilidad (Elección)",
            "Ventaja Multi-Backend: Portabilidad (Migración, Colaboración)",
            "Ventaja Multi-Backend: Benchmarking",
            "Ventaja Multi-Backend: Acceso a Ecosistemas",
            "Configuración Backend: Orden de Prioridad (Variable Env > Archivo Config)",
            "Configuración Backend 1: Variable de Entorno (KERAS_BACKEND) - Método Preferido",
            "Configuración Backend 2: Archivo keras.json",
            "Configuración Backend 3: Programática (os.environ) - Importancia del Orden",
            "Distinción: Keras Core (import keras) vs tf.keras",
            "Relación Keras 3 y TensorFlow >= 2.16",
            "Instalación (pip install keras)",
            "Visión: Unificar la experiencia de desarrollo DL",
        ]
      },
      {
        id: "9-2",
        title: "Cambios Principales y Nuevas APIs",
        content: `Keras 3 mantiene una alta compatibilidad con el código Keras 2 (especialmente tf.keras), pero introduce mejoras, nuevas APIs y algunos cambios a tener en cuenta para aprovechar al máximo la experiencia multi-backend.

**Principales Novedades y Mejoras:**

1.  **Rendimiento Multi-Backend:** Optimizaciones significativas para asegurar un buen rendimiento al ejecutar sobre TensorFlow, PyTorch y JAX. Se han reescrito muchas operaciones internas para usar las APIs más eficientes de cada backend.
2.  **API de Operaciones Keras (\`keras.ops\`):**
    *   Introduce un nuevo namespace \`keras.ops\` que contiene operaciones matemáticas y de tensores de bajo nivel (similares a \`tf.math\`, \`torch.ops\`, \`jax.numpy\`) pero de forma **agnóstica al backend**.
    *   **Esencial para la portabilidad:** Se *debe* usar \`keras.ops\` en lugar de las operaciones específicas del backend (ej. \`tf.matmul\`, \`torch.add\`) dentro de capas personalizadas, funciones de pérdida/métrica personalizadas, o cualquier lógica que manipule tensores directamente, para garantizar que el código funcione en todos los backends.
    \`\`\`python
    import keras
    from keras import layers
    import os
    import numpy as np # Importar numpy

    # Asegúrate de haber configurado el backend antes si pruebas esto
    # os.environ["KERAS_BACKEND"] = "torch" # o "tensorflow" o "jax"
    # print(f"Usando backend: {keras.backend.backend()}")

    # Ejemplo de capa personalizada usando keras.ops
    class MiCapaLinealSimple(layers.Layer):
        def __init__(self, units=32, name=None, **kwargs):
            super().__init__(name=name, **kwargs)
            self.units = units

        def build(self, input_shape):
            # add_weight es la forma estándar de crear pesos
            self.w = self.add_weight(
                shape=(input_shape[-1], self.units),
                initializer=keras.initializers.GlorotNormal(), # Inicializador estándar
                trainable=True,
                name="kernel"
            )
            self.b = self.add_weight(
                shape=(self.units,),
                initializer=keras.initializers.Zeros(),
                trainable=True,
                name="bias"
            )
            # No llamar a super().build(input_shape) explícitamente aquí
            # layers.Layer base lo maneja internamente.

        def call(self, inputs):
            # --- Usar keras.ops ---
            # Matmul: Multiplicación de matrices
            z = keras.ops.matmul(inputs, self.w)
            # Add: Suma (maneja broadcasting)
            z = keras.ops.add(z, self.b)
            # Relu: Función de activación
            output = keras.ops.relu(z)
            # --- NO USAR (si quieres portabilidad): ---
            # import tensorflow as tf -> z = tf.matmul(inputs, self.w) + self.b
            # import torch -> z = torch.matmul(inputs, self.w) + self.b
            # import jax.numpy as jnp -> z = jnp.matmul(inputs, self.w) + self.b
            return output # Retornamos la salida con activación

    # Probar la capa (requiere datos de entrada)
    print("\nProbando capa personalizada:")
    capa = MiCapaLinealSimple(units=16)
    # Crear datos de entrada como tensores del backend actual
    # Es importante que los datos sean tensores del backend para operaciones internas
    # Usaremos np.random y luego convertiremos para asegurar portabilidad del ejemplo
    input_np = np.random.rand(4, 8).astype(np.float32)
    # Convertir a tensor del backend actual
    datos_entrada = keras.ops.convert_to_tensor(input_np)

    # Llamar a la capa (construirá los pesos en la primera llamada)
    salida = capa(datos_entrada)
    print("Forma salida capa personalizada:", keras.ops.shape(salida)) # Esperado: (4, 16)
    print("Tipo de tensor de salida:", type(salida))
    print("Backend usado para la operación:", keras.backend.backend())

    \`\`\`
3.  **API de Modelos Estatales (\`keras.StatelessScope\`):** Permite trabajar con modelos Keras de forma funcional pura (sin estado interno), pasando explícitamente los pesos en cada llamada. Beneficioso para integración con JAX (transformaciones como \`vmap\`, \`pmap\`) y para ciertos patrones de computación distribuida. Es un uso más avanzado.
4.  **Mejoras en APIs Existentes:** Refinamientos en el manejo de máscaras (masking), serialización (formato \`.keras\` preferido), y APIs de entrenamiento/evaluación (\`fit\`, \`evaluate\`, \`predict\`) para mejor consistencia entre backends.
5.  **Nuevas Capas y Funcionalidades:** Incorporación gradual de nuevas capas y arquitecturas relevantes en el campo del Deep Learning (ej. mejoras en capas de atención, normalización).
6.  **Argumentos \`dtype\` y \`compute_dtype\`:** Mayor control sobre la precisión numérica (float32, float16, bfloat16) para optimizar rendimiento y uso de memoria, especialmente en GPUs/TPUs.

**Compatibilidad con Keras 2 / tf.keras:**
*   La mayoría del código escrito con tf.keras debería funcionar con Keras 3 usando el backend de TensorFlow, con cambios mínimos o nulos, **siempre que no uses operaciones de \`tf.*\` directamente en lógica personalizada**.
*   Para migrar a otros backends (PyTorch, JAX), el principal cambio necesario suele ser reemplazar las operaciones específicas del backend (ej. \`tf.nn.relu\`, \`tf.math.add\`) por sus equivalentes en \`keras.ops\` (ej. \`keras.ops.relu\`, \`keras.ops.add\`) dentro de código personalizado (capas, pérdidas, métricas).
*   Las APIs de alto nivel (Sequential, Model, \`compile\`, \`fit\`, \`evaluate\`) permanecen mayormente consistentes.

**Consideraciones al Cambiar de Backend:**
*   **Disponibilidad de Operaciones:** Aunque \`keras.ops\` busca la compatibilidad, alguna operación muy específica podría no estar disponible o comportarse ligeramente diferente en todos los backends.
*   **Rendimiento:** El rendimiento puede variar entre backends dependiendo de la operación, el hardware y las optimizaciones específicas del backend. Benchmarking es importante si el rendimiento es crítico.
*   **Ecosistema:** El acceso a librerías específicas del ecosistema (ej. utilidades de carga de datos de PyTorch (\`DataLoader\`), transformaciones de JAX (\`jit\`, \`vmap\`)) requerirá código específico del backend o adaptaciones si se quiere mantener la portabilidad total del *entorno*, aunque el código del *modelo* Keras sea portable.

Keras 3 representa un paso hacia un ecosistema de Deep Learning más unificado y flexible, permitiendo a los desarrolladores elegir la mejor herramienta subyacente sin sacrificar la productividad de la API Keras.`,
        quizId: "9-2",
        learningPath: [
            "Compatibilidad General con Keras 2 / tf.keras (con matices)",
            "Novedad 1: Rendimiento Multi-Backend Optimizado",
            "Novedad 2: API de Operaciones Keras (keras.ops)",
            "keras.ops: Propósito (Abstracción Multi-Backend, Portabilidad)",
            "keras.ops: Uso Obligatorio en Código Personalizado para Portabilidad",
            "Ejemplo: Capa Personalizada con keras.ops vs específica del backend",
            "Novedad 3: API de Modelos Estatales (keras.StatelessScope) - Concepto y Uso (JAX)",
            "Novedad 4: Mejoras en APIs (Máscaras, Serialización .keras, fit/evaluate)",
            "Novedad 5: Incorporación de Nuevas Capas/Funcionalidades",
            "Novedad 6: Control de Precisión Numérica (dtype, compute_dtype)",
            "Migración a Otros Backends: Principal Cambio (tf.*/torch.* -> keras.ops.*)",
            "Consistencia de APIs de Alto Nivel (Sequential, Model, compile, fit)",
            "Consideración Multi-Backend: Disponibilidad de Operaciones (keras.ops)",
            "Consideración Multi-Backend: Variaciones de Rendimiento (Benchmarking)",
            "Consideración Multi-Backend: Integración con Ecosistemas Específicos (DataLoaders, JIT)",
            "Visión: Hacia un Ecosistema DL Unificado",
        ]
      },
      {
        id: "9-3",
        title: "Ejecutando Keras con Diferentes Backends",
        content: `Veamos un ejemplo práctico de cómo un mismo código Keras 3 puede ejecutarse sobre TensorFlow y PyTorch. Nos aseguraremos de usar \`keras.ops\` donde sea necesario si tuviéramos lógica personalizada. Para un modelo estándar construido solo con capas Keras, no se requieren cambios en el código del modelo en sí.

**Ejemplo: Modelo Simple de Clasificación MNIST**

\`\`\`python
import os
import numpy as np
# ¡Configurar backend ANTES de importar keras!
# Descomenta la línea del backend que quieres probar
# backend_seleccionado = "tensorflow"
backend_seleccionado = "torch"
# backend_seleccionado = "jax"

print(f"--- Configurando Backend Keras a: {backend_seleccionado} ---")
os.environ["KERAS_BACKEND"] = backend_seleccionado

# Solo ahora importar Keras
import keras # Importar keras directamente para multi-backend
print(f"Backend Keras detectado: {keras.backend.backend()}")

# Verificar si torch está instalado si se seleccionó
if backend_seleccionado == "torch":
    try:
        import torch
        print(f"PyTorch versión: {torch.__version__}")
    except ImportError:
        print("¡ERROR! PyTorch no está instalado. Por favor, instálalo para usar el backend 'torch'.")
        exit()
elif backend_seleccionado == "jax":
     try:
        import jax
        print(f"JAX versión: {jax.__version__}")
     except ImportError:
        print("¡ERROR! JAX no está instalado. Por favor, instálalo para usar el backend 'jax'.")
        exit()
elif backend_seleccionado == "tensorflow":
     try:
        import tensorflow as tf
        print(f"TensorFlow versión: {tf.__version__}")
     except ImportError:
        print("¡ERROR! TensorFlow no está instalado. Por favor, instálalo para usar el backend 'tensorflow'.")
        exit()


from keras import layers # Usar capas de keras directamente

# 1. Preparación de Datos (MNIST)
try:
    # Usar keras.datasets que ahora es backend-agnóstico
    (x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()
except Exception as e:
    print(f"Error descargando MNIST con keras.datasets: {e}")
    print("Puede ser un problema temporal de red o de configuración.")
    exit()


# Normalizar y aplanar imágenes (usando operaciones NumPy antes de Keras)
x_train = x_train.reshape(60000, 784).astype("float32") / 255.0
x_test = x_test.reshape(10000, 784).astype("float32") / 255.0

# Convertir etiquetas a enteras (para SparseCategoricalCrossentropy)
y_train = y_train.astype("int64")
y_test = y_test.astype("int64")

print(f"\nForma x_train: {x_train.shape}")
print(f"Forma y_train: {y_train.shape}")

# 2. Construcción del Modelo (Usando API Funcional - código Keras estándar)
def build_mnist_model():
    inputs = keras.Input(shape=(784,), name="img_input")
    # Nota: Las capas Keras ya usan keras.ops internamente
    x = layers.Dense(128, activation="relu")(inputs)
    x = layers.Dropout(0.2)(x)
    x = layers.Dense(64, activation="relu")(x)
    x = layers.Dropout(0.2)(x)
    outputs = layers.Dense(10, activation="softmax")(x) # Softmax para 10 clases
    model = keras.Model(inputs=inputs, outputs=outputs, name="mnist_model")
    return model

model = build_mnist_model()
model.summary()

# 3. Compilación (código Keras estándar)
# Usar optimizadores y pérdidas de Keras para portabilidad
optimizer = keras.optimizers.Adam(learning_rate=0.001)
loss_fn = keras.losses.SparseCategoricalCrossentropy()

model.compile(
    loss=loss_fn,
    optimizer=optimizer,
    metrics=[keras.metrics.SparseCategoricalAccuracy(name="accuracy")],
)
print("Modelo compilado.")

# 4. Entrenamiento (código Keras estándar)
batch_size = 128
epochs = 3 # Pocas épocas para el ejemplo

print("\nIniciando entrenamiento...")
# Convertir datos NumPy a tensores del backend ANTES de fit
# (Aunque Keras a menudo maneja esto implícitamente, es más explícito)
# x_train_tensor = keras.ops.convert_to_tensor(x_train)
# y_train_tensor = keras.ops.convert_to_tensor(y_train)
# x_test_tensor = keras.ops.convert_to_tensor(x_test)
# y_test_tensor = keras.ops.convert_to_tensor(y_test)
# Keras 3 maneja la conversión de NumPy internamente en fit/evaluate/predict

history = model.fit(
    x_train, y_train, # Pasar arrays NumPy directamente
    batch_size=batch_size,
    epochs=epochs,
    validation_split=0.1 # Usar 10% de train para validación
)
print("Entrenamiento completado.")
print("Historial:", history.history)

# 5. Evaluación (código Keras estándar)
print("\nEvaluando en conjunto de prueba...")
score = model.evaluate(x_test, y_test, verbose=0) # Pasar arrays NumPy
print(f"\nResultados de evaluate en Test Set:")
# Asegurar que score sea una lista o tupla antes de indexar
if isinstance(score, (list, tuple)) and len(score) >= 2:
    print(f"  Loss: {score[0]:.4f}")
    print(f"  Accuracy: {score[1]:.4f}")
else:
    # Si solo devuelve la pérdida (raro si se especificaron métricas)
    print(f"  Resultado de evaluación: {score}")


# 6. Predicción (Ejemplo)
print("\nRealizando predicciones (primeras 5)...")
predictions_softmax = model.predict(x_test[:5]) # Pasar arrays NumPy
# Usar keras.ops para argmax si queremos asegurar portabilidad
predicted_classes = keras.ops.argmax(predictions_softmax, axis=1)
print("Predicciones (softmax):\n", predictions_softmax)
# Convertir a NumPy para imprimir de forma estándar
print("Clases predichas:", keras.utils.convert_to_numpy(predicted_classes))
print("Etiquetas reales:", y_test[:5])
\`\`\`

**Cómo Probar con Diferentes Backends:**

1.  **Instala los Backends:** Asegúrate de tener instalados TensorFlow (\`pip install tensorflow\`), PyTorch (\`pip install torch ...\`) y/o JAX (\`pip install jax jaxlib...\`) según los que quieras probar. **Instala también Keras 3:** \`pip install keras --upgrade\`.
2.  **Modifica la Variable de Entorno:** Cambia el valor de \`backend_seleccionado\` al principio del script a \`"tensorflow"\`, \`"torch"\` o \`"jax"\`.
3.  **Ejecuta el Script:** Observa la salida que indica el backend detectado y los resultados del entrenamiento/evaluación.

**Observaciones Esperadas:**
*   El código del modelo, compilación, entrenamiento y evaluación **no necesita cambios** porque usamos APIs estándar de Keras y capas Keras (que internamente usan \`keras.ops\`).
*   La salida de \`model.summary()\` puede variar ligeramente en formato.
*   Los resultados numéricos (pérdida, precisión) **pueden diferir ligeramente** entre backends debido a diferencias sutiles en implementaciones numéricas, inicialización de pesos, y manejo de aleatoriedad. Esto es normal.
*   El **rendimiento** (velocidad) puede variar notablemente. JAX a menudo es muy rápido gracias a XLA, PyTorch y TensorFlow también son muy competitivos, especialmente en GPUs.

Este ejemplo demuestra la principal ventaja de Keras 3: escribir código de modelo de alto nivel una vez y ejecutarlo en diferentes motores de computación con facilidad, siempre que se usen las APIs portables (keras.layers, keras.Model, keras.ops para lógica custom).`,
        quizId: "9-3",
        learningPath: [
            "Objetivo: Demostrar portabilidad de código Keras 3",
            "Ejemplo Práctico: Clasificación MNIST",
            "Paso 1: Configuración del Backend (os.environ, ¡antes de importar!)",
            "Verificación del Backend Activo (keras.backend.backend())",
            "Verificación Opcional de Instalación del Backend",
            "Paso 2: Preparación de Datos (Carga con keras.datasets, Normalización, Reshape)",
            "Uso de Tipos NumPy estándar para datos iniciales",
            "Paso 3: Construcción del Modelo (API Funcional/Sequential - Sin cambios, capas Keras usan ops internamente)",
            "Paso 4: Compilación del Modelo (model.compile - Usando keras.optimizers, keras.losses, keras.metrics)",
            "Paso 5: Entrenamiento del Modelo (model.fit - Sin cambios, acepta NumPy)",
            "Paso 6: Evaluación del Modelo (model.evaluate - Sin cambios, acepta NumPy)",
            "Paso 7: Predicción (model.predict - Entrada NumPy, Salida NumPy)",
            "Uso Opcional de keras.ops para post-procesamiento portable (ej. argmax)",
            "Instrucciones para Cambiar y Probar con Diferentes Backends",
            "Instalación de Backends Alternativos y Keras 3",
            "Modificación de os.environ",
            "Re-ejecución del Script",
            "Observación Esperada 1: Código Keras sin cambios (para modelos estándar)",
            "Observación Esperada 2: Ligeras diferencias en summary()",
            "Observación Esperada 3: Ligeras diferencias en resultados numéricos (Razones: Implementación, Inicialización, Aleatoriedad)",
            "Observación Esperada 4: Posibles diferencias de rendimiento (velocidad)",
            "Conclusión: Portabilidad lograda por Keras 3 usando APIs Keras",
        ]
      },
    ],
};
