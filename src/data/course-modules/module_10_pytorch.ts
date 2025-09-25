
import type { Module } from '@/data/modules';

export const module_10_pytorch: Module = {
    id: "10",
    title: "Módulo 10: PyTorch",
    description: "Introducción al popular framework PyTorch para Deep Learning.",
    category: "IA y Machine Learning", // Added category
    difficulty: "Avanzado", // Added difficulty
    lessons: [
      {
        id: "10-1",
        title: "Introducción a PyTorch",
        content: `PyTorch es un framework de Machine Learning de código abierto basado en la librería Torch, desarrollado principalmente por el laboratorio de IA de Meta (Facebook). Se ha vuelto extremadamente popular, especialmente en la comunidad de investigación, debido a su flexibilidad y su enfoque "pythónico".

**Características Principales:**

*   Tensores de PyTorch ('torch.Tensor'):
    *   Son la estructura de datos fundamental, muy similares a los arrays de NumPy.
    *   **Diferencia Clave:** Pueden ser movidos fácilmente a **GPUs** (\`tensor.to('cuda')\`) para acelerar masivamente los cálculos, o a otros aceleradores como TPUs (con soporte adicional).
    *   Proporcionan una rica funcionalidad para operaciones tensoriales (matemáticas, álgebra lineal, indexación, etc.).
\`\`\`python
import torch
import numpy as np # Para comparación

# Crear tensores desde listas o arrays NumPy
data = [[1, 2], [3, 4]]
x_data_np = np.array(data)

x_tensor_from_list = torch.tensor(data, dtype=torch.float32) # Especificar dtype es buena práctica
x_tensor_from_np = torch.from_numpy(x_data_np).float() # Comparte memoria con NumPy array! Cuidado!
                                                      # .float() convierte a float32

print("Tensor desde lista:\\n", x_tensor_from_list)
print("Tensor desde NumPy:\\n", x_tensor_from_np)

# Crear tensores con valores específicos
x_ones = torch.ones(2, 2) # Tensor de unos 2x2
x_zeros = torch.zeros_like(x_tensor_from_list) # Tensor de ceros con misma forma
x_rand = torch.rand(2, 2) # Tensor aleatorio [0, 1)
print("\\nTensor de unos:\\n", x_ones)
print("\\nTensor de ceros:\\n", x_zeros)
print("\\nTensor aleatorio:\\n", x_rand)

# Atributos importantes
print(f"\\nForma del tensor (shape): {x_tensor_from_list.shape}")
print(f"Tipo de dato (dtype): {x_tensor_from_list.dtype}")
print(f"Dispositivo (device): {x_tensor_from_list.device}") # Por defecto 'cpu'

# Mover tensor a GPU (si está disponible)
device_str = "cuda" if torch.cuda.is_available() else "cpu"
device = torch.device(device_str)
print(f"\\nDispositivo disponible: {device_str}")

if device_str == "cuda":
    print(f"Moviendo tensor a {device}...")
    x_tensor_gpu = x_tensor_from_list.to(device)
    print(f"Tensor en dispositivo: {x_tensor_gpu.device}")
    # Las operaciones entre tensores deben estar en el mismo dispositivo
    result_gpu = x_tensor_gpu + x_tensor_gpu
    print(f"Resultado en GPU device: {result_gpu.device}")
    # Para usar el resultado en CPU, hay que moverlo de vuelta
    # result_cpu = result_gpu.cpu()
else:
    print("GPU no disponible, operaciones se realizarán en CPU.")
\`\`\`

*   Grafos Computacionales Dinámicos (Define-by-Run):
    *   A diferencia del enfoque de grafo estático de TensorFlow 1.x, PyTorch construye el grafo computacional **sobre la marcha** a medida que se ejecutan las operaciones.
    *   Esto significa que puedes usar estructuras de control estándar de Python (bucles \`for\`, condicionales \`if\`, \`print\` para depurar) dentro de tu modelo, y el grafo se adaptará dinámicamente.
    *   Facilita enormemente la depuración. Este enfoque es similar a Eager Execution de TensorFlow 2.x.

*   Autograd: Diferenciación Automática:
    *   PyTorch rastrea automáticamente las operaciones realizadas en tensores que tienen \`requires_grad=True\`.
    *   Permite calcular gradientes de forma eficiente para cualquier salida con respecto a sus entradas mediante el método \`.backward()\`, fundamental para el entrenamiento de redes neuronales (se verá en detalle).

*   Módulos de Redes Neuronales ('torch.nn'):
    *   Proporciona bloques de construcción optimizados y predefinidos para redes neuronales (capas, funciones de pérdida, contenedores como 'nn.Sequential').

*   Optimizadores ('torch.optim'):
    *   Implementaciones de algoritmos de optimización populares (SGD, Adam, RMSprop) para actualizar los parámetros del modelo.

*   Utilidades de Datos ('torch.utils.data'):
    *   Herramientas para cargar y manejar datos de manera eficiente ('Dataset', 'DataLoader').

**PyTorch vs TensorFlow/Keras:**
*   **Filosofía:** PyTorch a menudo se percibe como más "pythónico" y flexible, favorecido en investigación. TensorFlow/Keras tradicionalmente ha sido más fuerte en despliegue y producción (aunque la brecha se ha reducido).
*   **API:** La API de PyTorch es generalmente de más bajo nivel que Keras, ofreciendo más control pero requiriendo a veces código más explícito (ej. el bucle de entrenamiento). Keras (especialmente Keras 3) ahora puede usar PyTorch como backend.
*   **Grafos:** PyTorch usa grafos dinámicos. TensorFlow 2.x usa Eager Execution + \`tf.function\` para compilación opcional a grafos estáticos.
*   **Depuración:** La naturaleza dinámica de PyTorch a menudo facilita la depuración con herramientas estándar de Python.

**Instalación:**
La instalación (especialmente con soporte GPU) se realiza **siempre** a través del sitio web oficial de PyTorch (pytorch.org), que genera el comando \`pip\` o \`conda\` específico para tu sistema operativo, gestor de paquetes, versión de Python y versión de CUDA (si aplica). ¡No uses un simple \`pip install pytorch\`!

PyTorch es una excelente opción para cualquiera que quiera una comprensión profunda y un control detallado sobre sus modelos de Deep Learning, o para aquellos que trabajan en investigación de vanguardia.`,
        quizId: "10-1",
        learningPath: [
            "¿Qué es PyTorch? (Framework Open Source, Meta AI)",
            "Popularidad en Investigación: Flexibilidad y Enfoque 'Pythónico'",
            "Característica 1: Tensores PyTorch ('torch.Tensor')",
            "Tensores: Similitud con NumPy Arrays",
            "Tensores: Soporte Aceleración GPU ('.to('cuda')')",
            "Ejemplo: Creación de Tensores (desde lista, numpy, 'ones', 'zeros', 'rand')",
            "Ejemplo: Conversión de Tipos ('.float()', 'dtype=...')",
            "Ejemplo: Atributos ('shape', 'dtype', 'device')",
            "Ejemplo: Mover Tensores a GPU ('.to(device)') y Verificación",
            "Característica 2: Grafos Computacionales Dinámicos (Define-by-Run)",
            "Grafos Dinámicos: Ventajas (Depuración, Control Python)",
            "Comparación con Grafo Estático (TF1) y Eager Execution (TF2)",
            "Característica 3: Autograd (Diferenciación Automática) - Introducción",
            "Característica 4: Módulos 'torch.nn' (Capas, Pérdidas, Contenedores)",
            "Característica 5: Optimizadores 'torch.optim' (SGD, Adam)",
            "Característica 6: Utilidades 'torch.utils.data' (Dataset, DataLoader)",
            "Comparación Filosófica: PyTorch vs TensorFlow/Keras",
            "Comparación API: Nivel de Abstracción (PyTorch vs Keras)",
            "Comparación Grafos: Dinámico vs Estático/Eager+Compile",
            "Comparación Depuración",
            "Instalación: Vía Sitio Web Oficial (Importancia de Configuración Correcta GPU/CPU)",
            "¿Cuándo elegir PyTorch?",
        ]
      },
      {
        id: "10-2",
        title: "Autograd: Diferenciación Automática",
        content: `Autograd es el motor que impulsa el entrenamiento de redes neuronales en PyTorch. Es el sistema que calcula automáticamente los **gradientes** (derivadas parciales) de una salida escalar (normalmente la pérdida) con respecto a los tensores de entrada que requieren gradientes (normalmente los parámetros del modelo).

**Conceptos Clave:**

*   Seguimiento de Operaciones y Grafo Dinámico:
    *   PyTorch rastrea todas las operaciones realizadas sobre tensores que tienen el atributo \`requires_grad\` establecido en \`True\`.
    *   Este seguimiento construye dinámicamente un **grafo computacional acíclico (DAG)** donde las hojas son los tensores de entrada con \`requires_grad=True\` y la raíz es el tensor de salida sobre el que llamaremos \`.backward()\`. Los nodos intermedios representan las operaciones y los tensores intermedios. Cada tensor (que no sea hoja) guarda una referencia a la función (\`grad_fn\`) que lo creó.

*   Atributo \`requires_grad\`:
    *   Controla si se debe rastrear el historial de operaciones para un tensor.
    *   Si un tensor necesita cálculo de gradiente (como los pesos 'weight' y sesgos 'bias' de las capas Linear, Conv2d, etc.), debe tener \`requires_grad=True\`. Los parámetros de los módulos 'nn.Module' lo tienen por defecto.
    *   Los tensores creados manualmente no lo tienen por defecto (\`requires_grad=False\`). Puedes activarlo al crearlo: \`a = torch.tensor([1.0], requires_grad=True)\`.
    *   Si una operación combina tensores, el resultado tendrá \`requires_grad=True\` si *al menos uno* de los operandos de entrada lo tenía.
\`\`\`python
import torch
a = torch.tensor([2.0, 3.0], requires_grad=True) # Necesitamos gradientes para 'a'
b = torch.tensor([6.0, 4.0], requires_grad=False) # No necesitamos para 'b'
print(f"a.requires_grad: {a.requires_grad}")
print(f"b.requires_grad: {b.requires_grad}")

Q = 3*a**3 - b**2
print(f"\\nQ: {Q}")
print(f"Q.requires_grad: {Q.requires_grad}") # True, porque 'a' lo tiene
print(f"Q.grad_fn: {Q.grad_fn}") # Muestra la última operación que creó Q (<SubBackward0>)
\`\`\`

*   Cálculo de Gradientes con \`.backward()\`:**
    *   Se llama sobre un tensor **escalar** (rango 0). Típicamente, este escalar es la **pérdida** calculada (\`loss\`).
    *   Autograd recorre el grafo hacia atrás (desde el escalar hacia las hojas) usando la regla de la cadena para calcular los gradientes de ese escalar con respecto a todas las hojas que tenían \`requires_grad=True\`.
    *   Los gradientes calculados se **acumulan** (suman) en el atributo \`.grad\` de los tensores hoja correspondientes.
\`\`\`python
# Continuación del ejemplo anterior
# a = torch.tensor([2.0, 3.0], requires_grad=True)
# b = torch.tensor([6.0, 4.0])
# Q = 3*a**3 - b**2

# Para llamar a backward sobre un tensor no escalar como Q, necesitamos
# proporcionar un 'gradiente inicial' (vector de la misma forma).
# Si queremos el gradiente de la suma de Q, podemos hacer Q.sum().backward()
# O si queremos el gradiente de la media, Q.mean().backward()

# Calcularemos el gradiente de la media de Q: mean(Q) = ( (3*2^3-6^2) + (3*3^3-4^2) ) / 2
# mean(Q) = ( (24 - 36) + (81 - 16) ) / 2 = (-12 + 65) / 2 = 53 / 2 = 26.5
loss = Q.mean()
print(f"\\nLoss (media de Q): {loss}")

# Calcular gradientes
# Antes de backward, los gradientes son None o de ejecuciones anteriores
print("Gradientes de 'a' ANTES de backward:", a.grad)
loss.backward() # Calcula gradientes
print("Gradientes de 'a' DESPUÉS de backward:", a.grad)

# Verificar gradientes acumulados en 'a' (d(loss)/da)
# d(loss)/da = d(Q.mean())/da = 0.5 * dQ/da = 0.5 * (9*a^2) = 4.5 * a^2
# Gradiente esperado para a[0]=2: 4.5 * (2^2) = 18
# Gradiente esperado para a[1]=3: 4.5 * (3^2) = 40.5
# print("Gradientes de loss con respecto a a (a.grad):", a.grad) # Ya impreso arriba

# Los gradientes para 'b' siguen siendo None porque requires_grad=False
print("Gradientes de loss con respecto a b (b.grad):", b.grad)

# --- Acumulación de gradientes ---
# Si volvemos a llamar a backward SIN poner a cero los gradientes:
print("\\n--- Acumulación ---")
print("Gradientes de 'a' antes de segundo backward:", a.grad)
loss2 = Q.sum() # Usar otra función, por ejemplo, la suma
loss2.backward()
# Los nuevos gradientes (dQ.sum/da = 9*a^2) se SUMARÁN a los existentes en a.grad
# Esperado: [18 + 36, 40.5 + 81] = [54, 121.5]
print("Gradientes ACUMULADOS en a.grad:", a.grad)

# --- Poner a cero gradientes ---
print("\\n--- Poner a cero ---")
a.grad.zero_() # Método in-place para poner a cero
print("Gradientes de 'a' después de .zero_():", a.grad)
# Ahora un nuevo backward calcularía los gradientes desde cero
# loss.backward()
# print("Gradientes después de .zero_() y backward:", a.grad) # Volverían a ser [18., 40.5]
\`\`\`
*   **¡Crucial!** \`.backward()\` **acumula** gradientes en \`.grad\`. Debes poner a cero (\`tensor.grad.zero_()\` para tensores individuales o, más comúnmente, \`optimizer.zero_grad()\` que lo hace para todos los parámetros que gestiona) los gradientes *antes* de cada pasada de backward en un bucle de entrenamiento.

*   Desactivar el Seguimiento de Gradientes:
    *   Durante la **inferencia** (evaluación o predicción), no necesitas calcular gradientes. Desactivar el seguimiento ahorra memoria y acelera los cálculos significativamente.
    *   Se usa el gestor de contexto \`with torch.no_grad():\`. Todo el código dentro de este bloque se ejecutará sin construir el grafo de Autograd.
    *   Alternativamente, el método \`.detach()\` crea un nuevo tensor que comparte los mismos datos pero está *desconectado* del historial de cálculo (no tendrá \`grad_fn\` y \`requires_grad\` será \`False\`).
\`\`\`python
x_nograd = torch.randn(5, requires_grad=True)
y_nograd = x_nograd * 2
print(f"\\ny_nograd.requires_grad: {y_nograd.requires_grad}") # True

print("Dentro de torch.no_grad():")
with torch.no_grad():
    z_nograd = x_nograd * 2
    print(f"  z_nograd.requires_grad: {z_nograd.requires_grad}") # False
    # Cualquier operación aquí no será rastreada
    # z_nograd.requires_grad = True # No puedes activarlo aquí dentro
print(f"z_nograd.requires_grad fuera de no_grad: {z_nograd.requires_grad}") # False

# .detach() crea un nuevo tensor que comparte datos pero no historial
w_nograd = x_nograd.detach()
print(f"\\nw_nograd (detach): {w_nograd}")
print(f"w_nograd.requires_grad: {w_nograd.requires_grad}") # False
# w_nograd y x_nograd comparten memoria:
# w_nograd[0] = 100.0
# print(f"x_nograd después de modificar w_nograd: {x_nograd}") # x_nograd[0] también será 100.0
\`\`\`

Autograd es el corazón que permite a PyTorch entrenar modelos complejos de forma eficiente, manejando el cálculo de derivadas automáticamente basándose en el código que escribes.`,
        quizId: "10-2",
        learningPath: [
            "Propósito de Autograd: Cálculo Automático de Gradientes",
            "Concepto 1: Seguimiento de Operaciones y Grafo Dinámico",
            "Grafo: Hojas (requires_grad=True), Raíz (loss), Nodos (Operaciones)",
            "Atributo 'grad_fn'",
            "Concepto 2: Atributo 'requires_grad'",
            "Valores por Defecto (Manual vs Parámetros nn.Module)",
            "Activación Manual ('requires_grad=True')",
            "Propagación de 'requires_grad'",
            "Ejemplo 'requires_grad'",
            "Concepto 3: Cálculo con '.backward()'",
            "Llamada a '.backward()' sobre un Escalar (Pérdida)",
            "Recorrido del Grafo Hacia Atrás (Regla de la Cadena)",
            "Acumulación de Gradientes en '.grad'",
            "Importancia de Poner a Cero los Gradientes ('optimizer.zero_grad()')",
            "Ejemplo '.backward()' (sobre media) y verificación de '.grad'",
            "Manejo de Salidas No Escalares en '.backward()' (argumento 'gradient')",
            "Ejemplo de Acumulación de Gradientes y 'zero_()'",
            "Concepto 4: Desactivar Seguimiento de Gradientes",
            "¿Por qué Desactivar? (Inferencia, Ahorro Memoria/Velocidad)",
            "Uso de 'with torch.no_grad():'",
            "Ejemplo 'torch.no_grad()'",
            "Uso de '.detach()' y diferencia con 'no_grad' (compartir memoria)",
            "Rol de Autograd en Backpropagation",
        ]
      },
      {
        id: "10-3",
        title: "Construcción de Modelos con nn.Module",
        content: `En PyTorch, la forma estándar y más organizada de definir modelos de redes neuronales es creando una clase que hereda de 'torch.nn.Module'. Este módulo base proporciona funcionalidades esenciales para manejar parámetros, sub-módulos, y operaciones como mover el modelo entre CPU/GPU.

**Estructura Básica de una Clase de Modelo:**

\`\`\`python
import torch
import torch.nn as nn
import torch.nn.functional as F # Funciones sin parámetros (ej. ReLU, MaxPool)

class MiRedSimple(nn.Module):
    def __init__(self, num_entradas, num_ocultas1, num_ocultas2, num_salidas):
        # Llamada obligatoria al __init__ de la clase padre nn.Module
        super().__init__() # Forma moderna y preferida en Python 3+

        # Definir las capas (con parámetros aprendibles) aquí
        # Las capas se convierten en atributos de la clase. PyTorch las registra.
        self.capa_entrada_oculta1 = nn.Linear(num_entradas, num_ocultas1)
        self.capa_oculta1_oculta2 = nn.Linear(num_ocultas1, num_ocultas2)
        self.capa_oculta2_salida = nn.Linear(num_ocultas2, num_salidas)

        # También se pueden definir capas sin parámetros aquí si se prefiere
        # self.relu = nn.ReLU() # Alternativa a F.relu

    def forward(self, x):
        # Definir el flujo de datos (forward pass) aquí
        # Se usan las capas definidas en __init__ y funciones de F

        # Capa 1: Entrada -> Oculta 1
        x = self.capa_entrada_oculta1(x)
        x = F.relu(x) # Aplicar activación
        # x = self.relu(x) # Alternativa si se definió nn.ReLU en __init__

        # Capa 2: Oculta 1 -> Oculta 2
        x = self.capa_oculta1_oculta2(x)
        x = F.relu(x)

        # Capa 3: Oculta 2 -> Salida
        x = self.capa_oculta2_salida(x)

        # NO aplicar Softmax aquí generalmente si usas nn.CrossEntropyLoss
        # nn.CrossEntropyLoss espera logits (salidas lineales)
        # Si usaras NLLLoss, sí aplicarías F.log_softmax(x, dim=1) aquí.
        # Si es clasificación binaria y usas BCELoss, aplicarías torch.sigmoid(x) aquí.

        return x

# Uso del Modelo
num_features = 784 # Ejemplo MNIST aplanado
num_clases_mnist = 10
modelo = MiRedSimple(num_entradas=num_features,
                     num_ocultas1=128,
                     num_ocultas2=64,
                     num_salidas=num_clases_mnist)

# Mover modelo a GPU si está disponible
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
modelo.to(device)
print(f"Modelo movido a: {device}")

print("\nEstructura del Modelo:")
print(modelo)

# Inspeccionar parámetros (pesos y sesgos registrados)
print("\nParámetros del modelo (nombre, forma, dispositivo):")
for name, param in modelo.named_parameters():
    if param.requires_grad: # Verificar si el parámetro requiere gradiente
        print(f"  {name}: {tuple(param.shape)}, device='{param.device}'")

# Crear datos de entrada de ejemplo (lote de 5 muestras)
# Mover datos al mismo dispositivo que el modelo
datos_entrada_ejemplo = torch.randn(5, num_features).to(device)
print(f"\nForma datos entrada: {datos_entrada_ejemplo.shape}, dispositivo: {datos_entrada_ejemplo.device}")


# Pasar los datos por el modelo (llama implícitamente a forward)
# Asegurar que el modelo está en modo evaluación si solo se hace inferencia
modelo.eval()
with torch.no_grad(): # Desactivar gradientes para inferencia
    salida_modelo = modelo(datos_entrada_ejemplo)

print(f"\nForma de la salida: {salida_modelo.shape}") # Esperado: torch.Size([5, 10])
print(f"Dispositivo de la salida: {salida_modelo.device}")
\`\`\`

**Componentes Clave:**

*   Herencia de 'nn.Module': Proporciona la funcionalidad base (registro de parámetros/submódulos, métodos '.to()', '.train()', '.eval()', etc.).
*   Método '__init__(self, ...)':
    *   Llamar a 'super().__init__()' es **obligatorio** al principio.
    *   Se definen **todas** las capas que tienen **parámetros aprendibles** (ej. Linear, Conv2d, LSTM, BatchNorm2d, Embedding) como atributos de la instancia ('self.nombre_capa = ...'). PyTorch automáticamente registrará sus parámetros ('weight', 'bias') y submódulos.
    *   Es buena práctica definir todas las capas aquí, incluso las que no tienen parámetros (como ReLU, MaxPool2d, Dropout) para tener una visión clara de la arquitectura, aunque también se pueden usar sus equivalentes funcionales de 'torch.nn.functional' en 'forward'.
*   Método 'forward(self, x, ...)':
    *   Define cómo los datos de entrada ('x') fluyen a través de las capas definidas en '__init__'.
    *   Se usan las capas como si fueran funciones (ej. 'self.capa_oculta(x)').
    *   Se aplican funciones de activación (ya sea como capas 'ReLU()' o funciones 'F.relu') u otras operaciones sin parámetros.
    *   **No** se deben definir capas con parámetros *nuevas* dentro de 'forward' en cada llamada, ya que no se registrarían correctamente y se recrearían constantemente.
    *   Devuelve la salida final del modelo.

**Capas Comunes ('torch.nn'):**
*   'Linear(in_features, out_features)': Capa totalmente conectada.
*   'Conv2d(in_channels, out_channels, kernel_size, stride=1, padding=0)': Convolución 2D.
*   'MaxPool2d(kernel_size, stride=None)': Max Pooling 2D.
*   'ReLU()', 'Sigmoid()', 'Tanh()': Funciones de activación como capas.
*   'LSTM(input_size, hidden_size, num_layers, batch_first=False)': Capa LSTM ('batch_first=True' es común).
*   'GRU(...)': Capa GRU.
*   'Embedding(num_embeddings, embedding_dim)': Capa para embeddings.
*   'BatchNorm1d()', 'BatchNorm2d()': Normalización por lotes.
*   'LayerNorm()': Normalización de capa.
*   'Dropout(p=0.5)': Dropout para regularización.

**Contenedores ('Sequential'):**
Para modelos simples que son solo una secuencia lineal de capas (similar a 'keras.Sequential'), se puede usar 'Sequential' como alternativa más concisa a definir una clase:
\`\`\`python
# Determinar dispositivo una vez
device_seq = torch.device("cuda" if torch.cuda.is_available() else "cpu")

modelo_seq = nn.Sequential(
    nn.Linear(num_features, 128),
    nn.ReLU(),
    nn.Dropout(0.2),
    nn.Linear(128, 64),
    nn.ReLU(),
    nn.Dropout(0.2),
    nn.Linear(64, num_clases_mnist)
    # No incluye Softmax si se usa CrossEntropyLoss
).to(device_seq) # Mover todo el Sequential al dispositivo

print("\\nModelo Sequential:\n", modelo_seq)
# Mover datos al mismo dispositivo
# datos_entrada_ejemplo_seq = torch.randn(5, num_features).to(device_seq)

# Modo evaluación y sin gradientes para inferencia
# modelo_seq.eval()
# with torch.no_grad():
#     salida_seq = modelo_seq(datos_entrada_ejemplo_seq)
# print("\nForma salida Sequential:", salida_seq.shape)
# print("Dispositivo salida Sequential:", salida_seq.device)
\`\`\`

La estructura de 'Module' fomenta un código modular y organizado para construir arquitecturas de redes neuronales de cualquier complejidad en PyTorch.`,
        quizId: "10-3",
        learningPath: [
            "Forma Estándar de Definir Modelos: Clases con 'nn.Module'",
            "Funcionalidad Base de 'nn.Module' (Parámetros, Submódulos, CPU/GPU)",
            "Estructura: Herencia de 'nn.Module'",
            "Estructura: Método '__init__'",
            "Rol de '__init__': Definir Capas (con o sin parámetros) como Atributos 'self.*'",
            "Obligatoriedad de 'super().__init__()'",
            "Registro Automático de Parámetros",
            "Estructura: Método 'forward'",
            "Rol de 'forward': Definir el Flujo de Datos",
            "Uso de Capas Definidas en '__init__' dentro de 'forward'",
            "Uso de Funciones de Activación ('torch.nn.functional as F' vs 'nn.ReLU()')",
            "Prohibición de Definir Capas con Parámetros en 'forward'",
            "Cuándo aplicar activación final en 'forward' (depende de la Loss)",
            "Ejemplo Completo: Clase 'MiRedSimple'",
            "Uso del Modelo Definido (Instanciación, Llamada, Mover a device)",
            "Inspección del Modelo ('print(modelo)', 'modelo.named_parameters()')",
            "Capas Comunes 'torch.nn': 'Linear', 'Conv2d', 'MaxPool2d'",
            "Capas Comunes 'torch.nn': Activaciones ('ReLU', 'Sigmoid')",
            "Capas Comunes 'torch.nn': Recurrentes ('LSTM', 'GRU', 'batch_first')",
            "Capas Comunes 'torch.nn': 'Embedding', 'BatchNorm', 'LayerNorm', 'Dropout'",
            "Contenedor: 'nn.Sequential' para Pilas Lineales",
            "Ejemplo con 'nn.Sequential'",
            "Ventajas de 'nn.Module': Modularidad y Organización",
        ]
      },
      {
        id: "10-4",
        title: "Ciclo de Entrenamiento en PyTorch",
        content: `Entrenar un modelo en PyTorch implica escribir explícitamente el bucle de entrenamiento, lo que ofrece gran control pero requiere entender los pasos fundamentales.

**Componentes Previos al Bucle:**

*   Modelo: Una instancia de tu clase 'Module', movida al dispositivo correcto (CPU o GPU) usando 'model.to(device)'.
*   Datos:
    *   'Dataset': Un objeto que implementa '__len__' (devuelve el tamaño total) y '__getitem__' (devuelve una muestra: tupla de tensores de entrada y etiqueta). PyTorch tiene utilidades ('TensorDataset', 'ImageFolder') o puedes crear los tuyos.
    *   'DataLoader': Envuelve un 'Dataset' y proporciona un iterador eficiente para cargar datos en lotes (batches), barajar (shuffle) y opcionalmente usar múltiples workers para paralelizar la carga de datos.
*   Función de Pérdida (Loss Function): Instancia de una clase de pérdida de 'torch.nn' (ej. 'criterion = nn.CrossEntropyLoss()'). Esta función calculará el error.
*   Optimizador: Instancia de una clase de optimizador de 'torch.optim' (ej. 'optimizer = optim.Adam(model.parameters(), lr=learning_rate)'). Se le pasan los parámetros del modelo que debe actualizar ('model.parameters()') y la tasa de aprendizaje ('lr').

**El Bucle de Entrenamiento Típico:**

\`\`\`python
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset # Ejemplo
import numpy as np # Para datos de ejemplo

# Modelo simple (redefinido para ejemplo autocontenido)
class MiRedSimpleEnt(nn.Module):
    def __init__(self, num_entradas, num_ocultas1, num_salidas):
        super().__init__()
        self.layer1 = nn.Linear(num_entradas, num_ocultas1)
        self.relu = nn.ReLU()
        self.layer2 = nn.Linear(num_ocultas1, num_salidas)
    def forward(self, x):
        x = self.layer1(x)
        x = self.relu(x)
        x = self.layer2(x)
        return x

# --- Preparación ---
num_epochs = 5 # Menos épocas para el ejemplo
learning_rate = 0.001
batch_size = 32
num_features_pt = 50 # Menos features para ejemplo
num_classes_pt = 3   # 3 clases

# 0. Generar Datos Sintéticos (NumPy)
n_samples_pt = 500
X_np_pt = np.random.rand(n_samples_pt, num_features_pt).astype(np.float32)
y_np_pt = np.random.randint(0, num_classes_pt, size=n_samples_pt).astype(np.int64) # int64 para CrossEntropy

X_train_np, X_val_np = X_np_pt[:400], X_np_pt[400:]
y_train_np, y_val_np = y_np_pt[:400], y_np_pt[400:]

# 1. Crear Datasets y DataLoaders (Convertir NumPy a Tensores PyTorch)
train_dataset = TensorDataset(torch.from_numpy(X_train_np), torch.from_numpy(y_train_np))
val_dataset = TensorDataset(torch.from_numpy(X_val_np), torch.from_numpy(y_train_np))

train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True)
val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False)

# 2. Instanciar Modelo, Definir Pérdida y Optimizador
modelo_ent = MiRedSimpleEnt(num_features_pt, 64, num_classes_pt)
criterion = nn.CrossEntropyLoss() # Combina LogSoftmax y NLLLoss
optimizer = optim.Adam(modelo_ent.parameters(), lr=learning_rate)

# 3. Mover modelo a GPU si está disponible
device_ent = torch.device("cuda" if torch.cuda.is_available() else "cpu")
modelo_ent.to(device_ent)
print(f"Entrenando en: {device_ent}")

# --- Bucle Principal ---
for epoch in range(num_epochs):
    # Fase de Entrenamiento
    modelo_ent.train() # ¡IMPORTANTE! Poner el modelo en modo entrenamiento
    running_loss = 0.0
    correct_train = 0
    total_train = 0

    # Iterar sobre los lotes de datos de entrenamiento
    for i, (inputs, labels) in enumerate(train_loader):
        # Mover datos del lote al dispositivo correcto
        inputs, labels = inputs.to(device_ent), labels.to(device_ent)

        # Pasos clave del entrenamiento
        # a. Poner a cero los gradientes acumulados
        optimizer.zero_grad()

        # b. Forward pass: obtener logits del modelo
        outputs = modelo_ent(inputs) # Shape: [batch_size, num_clases]

        # c. Calcular la pérdida
        loss = criterion(outputs, labels) # CrossEntropy espera logits y etiquetas de clase enteras

        # d. Backward pass: calcular gradientes
        loss.backward()

        # e. Actualizar pesos del modelo
        optimizer.step()
        # Fin pasos clave

        # Acumular estadísticas (pérdida y precisión)
        running_loss += loss.item() * inputs.size(0) # Ponderar por tamaño del lote
        _, predicted = torch.max(outputs.data, 1) # Obtener la clase predicha (índice con max logit)
        total_train += labels.size(0)
        correct_train += (predicted == labels).sum().item()

    epoch_train_loss = running_loss / total_train
    epoch_train_acc = 100 * correct_train / total_train

    # Fase de Validación
    modelo_ent.eval() # ¡IMPORTANTE! Poner el modelo en modo evaluación
    val_loss = 0.0
    correct_val = 0
    total_val = 0
    with torch.no_grad(): # Desactivar cálculo de gradientes
        for inputs_val, labels_val in val_loader:
            inputs_val, labels_val = inputs_val.to(device_ent), labels_val.to(device_ent)
            outputs_val = modelo_ent(inputs_val)
            loss_val = criterion(outputs_val, labels_val)
            val_loss += loss_val.item() * inputs_val.size(0)
            _, predicted_val = torch.max(outputs_val.data, 1)
            total_val += labels_val.size(0)
            correct_val += (predicted_val == labels_val).sum().item()

    epoch_val_loss = val_loss / total_val
    epoch_val_acc = 100 * correct_val / total_val

    print(f"Epoch [{epoch+1}/{num_epochs}] | "
          f"Train Loss: {epoch_train_loss:.4f} Acc: {epoch_train_acc:.2f}% | "
          f"Val Loss: {epoch_val_loss:.4f} Acc: {epoch_val_acc:.2f}%")

print('\\nEntrenamiento Finalizado')

# (Aquí podrías guardar el modelo entrenado: torch.save(modelo_ent.state_dict(), 'modelo_final.pth'))
\`\`\`

**Pasos Clave Dentro del Bucle de Entrenamiento:**
*   'optimizer.zero_grad()': Limpia los gradientes ('.grad') de todos los parámetros registrados en el optimizador. Es necesario porque '.backward()' acumula gradientes.
*   'outputs = modelo(inputs)': Realiza el forward pass para obtener las predicciones (logits).
*   'loss = criterion(outputs, labels)': Calcula la pérdida entre las predicciones y las etiquetas verdaderas.
*   'loss.backward()': Calcula los gradientes de la pérdida con respecto a todos los parámetros del modelo que tienen 'requires_grad=True' y fueron usados para calcular 'loss'. Los gradientes se guardan en el atributo '.grad' de cada parámetro.
*   'optimizer.step()': Actualiza los valores de los parámetros del modelo ('param.data') usando los gradientes almacenados ('param.grad') y el algoritmo del optimizador (ej. Adam, SGD).

**Modos 'model.train()' y 'model.eval()':**
*   Es **crucial** llamar a 'model.train()' antes del bucle de entrenamiento de cada época y a 'model.eval()' antes del bucle de validación/evaluación.
*   Estos modos le dicen a ciertas capas (como Dropout y BatchNorm) cómo comportarse:
    *   'train()': Activa Dropout (pone a cero algunas neuronas aleatoriamente), BatchNorm usa estadísticas del lote actual para normalizar y actualiza sus estadísticas móviles.
    *   'eval()': Desactiva Dropout, BatchNorm usa las estadísticas móviles acumuladas durante el entrenamiento para normalizar y no las actualiza.

Este control explícito sobre el bucle de entrenamiento da flexibilidad pero requiere atención a los detalles para implementar correctamente todos los pasos.`,
            quizId: "10-4",
            learningPath: [
                "Necesidad de un Bucle de Entrenamiento Explícito",
                "Componente 1: Modelo ('Module') - Mover a 'device'",
                "Componente 2: Datos ('Dataset', 'DataLoader')",
                "Creación de 'TensorDataset' y 'DataLoader'",
                "Rol de 'DataLoader': Lotes, Barajado, Workers",
                "Componente 3: Función de Pérdida ('CrossEntropyLoss', 'MSELoss', etc.)",
                "Componente 4: Optimizador ('torch.optim.Adam', 'SGD')",
                "Configuración del Optimizador ('model.parameters()', 'lr')",
                "Estructura del Bucle Principal (Iterar sobre Épocas)",
                "Fase de Entrenamiento: 'model.train()' - Propósito (Activar Dropout/BatchNorm)",
                "Iteración Interna (Iterar sobre 'DataLoader')",
                "Mover Datos del Lote a Dispositivo ('.to(device)')",
                "Paso Clave (a): Poner a Cero Gradientes ('optimizer.zero_grad()')",
                "Paso Clave (b): Forward Pass ('outputs = modelo(inputs)')",
                "Paso Clave (c): Calcular Pérdida ('loss = criterion(...)')",
                "Paso Clave (d): Backward Pass ('loss.backward()')",
                "Paso Clave (e): Actualizar Pesos ('optimizer.step()')",
                "Acumular Estadísticas (Pérdida y Precisión) por Época (Entrenamiento)",
                "Cálculo de Precisión (Ejemplo con 'torch.max')",
                "Fase de Validación: 'model.eval()' - Propósito (Desactivar Dropout/BatchNorm)",
                "Desactivar Gradientes para Validación ('with torch.no_grad():')",
                "Bucle de Validación (Iterar sobre 'DataLoader' de validación)",
                "Cálculo de Pérdidas y Métricas por Época (Validación)",
                "Impresión de Resultados por Época",
                "Importancia de 'model.train()' vs 'model.eval()'",
                "Guardado del Modelo ('torch.save(model.state_dict(), ...)')" ,
                "Conclusión: Control y Flexibilidad vs. Verbosidad",
            ]
          }
        ]
};
