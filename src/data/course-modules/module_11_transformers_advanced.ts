
import type { Module } from '@/data/modules';

export const module_11_transformers_advanced: Module = {
    id: "11",
    title: "Módulo 11: Transformers (Avanzado)",
    description: "Profundizando en la arquitectura, mecanismos de atención y modelos pre-entrenados.",
    category: "LLMs", // Added category
    difficulty: "Avanzado", // Added difficulty
    lessons: [
      {
        id: "11-1",
        title: "La Arquitectura Transformer en Detalle",
        content: `Revisitemos la arquitectura original "Attention Is All You Need" con más profundidad.

**Arquitectura General Encoder-Decoder:**
*   **Encoder:** Mapea una secuencia de entrada (ej. oración en español) \`(x₁, ..., x<0xE2><0x82><0x99>)\` a una secuencia de representaciones continuas contextualizadas \`(z₁, ..., z<0xE2><0x82><0x99>)\`. Consiste en una pila de N=6 capas idénticas en el paper original.
*   **Decoder:** Dada la representación \`z\` del encoder, genera una secuencia de salida (ej. oración en inglés) \`(y₁, ..., y<0xE2><0x82><0x98>)\` token por token. También consiste en una pila de N=6 capas idénticas. En cada paso \`t\`, consume las salidas generadas previamente \`(y₁, ..., y<0xE2><0x82><0x9C>₋₁)\` como entrada adicional.

**Dentro de una Capa del Encoder:**
Cada capa del encoder tiene dos sub-capas principales, envueltas en conexiones residuales y normalización de capa:
1.  **Multi-Head Self-Attention:**
    *   Permite a cada token "atender" a todos los demás tokens (incluyéndose a sí mismo) en la *misma* secuencia para capturar dependencias contextuales.
    *   **Proceso Multi-Cabeza:**
        *   La entrada se proyecta linealmente para obtener Queries (\`Q\`), Keys (\`K\`) y Values (\`V\`).
        *   Estas \`Q, K, V\` se dividen en \`h\` cabezas (ej. h=8).
        *   Para cada cabeza \`i\`, se calcula la **Scaled Dot-Product Attention**:
            \`Attention(Qᵢ, Kᵢ, Vᵢ) = softmax( (Qᵢ Kᵢᵀ) / sqrt(d<0xE2><0x82><0x96>) ) Vᵢ\`
            *   \`Qᵢ Kᵢᵀ\`: Calcula la similitud (producto punto) entre cada query y todas las keys.
            *   \`sqrt(d<0xE2><0x82><0x96>)\`: Factor de escalado para estabilizar los gradientes (\`d<0xE2><0x82><0x96>\` es la dimensión de K y Q en esa cabeza).
            *   \`softmax\`: Convierte las similitudes en pesos de atención (suman 1).
            *   \`... Vᵢ\`: Se realiza una suma ponderada de los vectores Value usando los pesos de atención.
        *   Las salidas de las \`h\` cabezas se concatenan y se pasan por una proyección lineal final (\`W<0xE1><0xB5><0x92>\`).
    *   **Resultado:** Una representación actualizada de cada token que ha considerado el contexto global de la secuencia de entrada.
2.  **Position-wise Feed-Forward Network (FFN):**
    *   Una red neuronal feed-forward simple (dos capas lineales con una activación no lineal, típicamente ReLU o GeLU, entre ellas) aplicada **independientemente a cada posición** (token) de la secuencia.
    *   Proporciona capacidad no lineal adicional para transformar las representaciones. Los pesos son compartidos entre posiciones dentro de la misma capa FFN, pero diferentes entre capas del encoder.

*   **Add & Norm:** Alrededor de *cada una* de las dos sub-capas (Attention y FFN):
    *   **Conexión Residual:** \`x + Sublayer(x)\`. Ayuda a que los gradientes fluyan y permite construir redes más profundas.
    *   **Normalización de Capa (Layer Normalization):** Normaliza las activaciones *a través de las características* para cada token individualmente. Estabiliza el entrenamiento.

**Dentro de una Capa del Decoder:**
Cada capa del decoder tiene **tres** sub-capas principales, también con Add & Norm:
1.  **Masked Multi-Head Self-Attention:**
    *   Idéntica a la del encoder, pero con un **enmascaramiento causal (causal masking)** aplicado *antes* del Softmax.
    *   **Máscara Causal:** Una matriz triangular superior que pone a \`-infinito\` las puntuaciones de atención entre un token y los tokens futuros en la secuencia de *salida*. Esto asegura que la predicción del token en la posición \`i\` solo pueda depender de los tokens anteriores (\`1\` a \`i\`). Es esencial para la generación auto-regresiva.
2.  **Multi-Head Encoder-Decoder Attention (Cross-Attention):**
    *   Aquí, las **Queries (\`Q\`)** provienen de la salida de la sub-capa anterior del decoder (Masked Self-Attention).
    *   Las **Keys (\`K\`) y Values (\`V\`)** provienen de la **salida final del stack del Encoder** (las representaciones \`z\`). Estos K y V son los mismos para cada capa del decoder.
    *   Permite a cada token que se está generando en el decoder "atender" a todas las partes relevantes de la secuencia de *entrada*.
3.  **Position-wise Feed-Forward Network (FFN):**
    *   Idéntica a la FFN del encoder, aplicada a la salida de la sub-capa de Cross-Attention.

**Entrada y Salida Final:**
*   **Embeddings:** Tanto la secuencia de entrada como la de salida (desplazada a la derecha para el decoder) se convierten primero en vectores densos usando capas de Embedding. Los pesos de embedding suelen compartirse entre la entrada del encoder, la entrada del decoder y la capa pre-Softmax final.
*   **Positional Encoding:** Se suma un vector de codificación posicional (fijo con seno/coseno en el paper original, o aprendible) a los embeddings para dar al modelo información sobre el orden relativo o absoluto de los tokens.
*   **Capa Lineal Final y Softmax:** La salida del stack del decoder pasa por una capa lineal final (a menudo con pesos ligados a los embeddings de salida) seguida de una activación Softmax para producir las probabilidades sobre el vocabulario para el siguiente token a generar.

Esta arquitectura detallada, combinando auto-atención, atención cruzada, FFNs, conexiones residuales y normalización, es la base que permite a los Transformers modelar eficazmente las complejas dependencias del lenguaje natural.`,
        quizId: "11-1",
        learningPath: [
            "Revisión Arquitectura General: Encoder-Decoder (Pilas de N Capas)",
            "Rol del Encoder (Entrada -> Representación z)",
            "Rol del Decoder (z + Salida Previa -> Nueva Salida)",
            "Detalle Capa Encoder: Sub-capa 1 (Multi-Head Self-Attention)",
            "Multi-Head Attention: Proceso (Proyección QKV, División Cabezas)",
            "Scaled Dot-Product Attention: Fórmula Detallada (Similitud, Escalado, Softmax, Suma Ponderada V)",
            "Multi-Head Attention: Concatenación y Proyección Final",
            "Detalle Capa Encoder: Sub-capa 2 (Position-wise FFN)",
            "FFN: Estructura (2 Lineales + Activación), Aplicación por Posición",
            "Componente Encoder: Add & Norm (Conexión Residual + LayerNorm)",
            "Detalle Capa Decoder: Sub-capa 1 (Masked Multi-Head Self-Attention)",
            "Masked Self-Attention: Máscara Causal (Propósito y Funcionamiento)",
            "Detalle Capa Decoder: Sub-capa 2 (Multi-Head Encoder-Decoder Attention / Cross-Attention)",
            "Cross-Attention: Fuentes de Q (Decoder), K/V (Encoder Output)",
            "Cross-Attention: Propósito (Atender a la Entrada Relevante)",
            "Detalle Capa Decoder: Sub-capa 3 (Position-wise FFN)",
            "Componente Decoder: Add & Norm (aplicado 3 veces)",
            "Entradas/Salidas: Capas de Embedding (Compartición de Pesos)",
            "Entradas/Salidas: Positional Encoding (Seno/Coseno vs Aprendible)",
            "Salida Final: Capa Lineal + Softmax (Predicción de Vocabulario)",
            "Conclusión: Combinación de mecanismos clave",
        ]
      },
      {
        id: "11-2",
        title: "Modelos Pre-entrenados (BERT, GPT)",
        content: `Una de las razones principales del éxito masivo de los Transformers es la eficacia del paradigma de **Pre-entrenamiento y Fine-tuning (Ajuste Fino)**. Se entrena un modelo grande en una tarea general auto-supervisada sobre datos masivos, y luego se adapta a tareas específicas con datos etiquetados más pequeños.

**Pre-entrenamiento:**
*   **Objetivo:** Aprender representaciones lingüísticas generales (semántica, sintaxis, conocimiento del mundo implícito) a partir de texto no etiquetado.
*   **Tareas de Auto-supervisión:**
    *   **Masked Language Modeling (MLM) - Usado en BERT:** Enmascarar tokens (\`[MASK]\`) y predecir el token original basándose en contexto **bidireccional** (izquierdo y derecho). Obliga al modelo a entender el contexto completo.
    *   **Next Sentence Prediction (NSP) - Usado en BERT original:** Predecir si dos oraciones son consecutivas. Su utilidad ha sido cuestionada y a menudo se omite en modelos más recientes (como RoBERTa, ALBERT).
    *   **Causal Language Modeling (CLM) / Auto-regresivo - Usado en GPT:** Predecir el siguiente token basándose *solo* en los tokens anteriores (contexto **unidireccional**). Natural para tareas de generación.
    *   **Permutation Language Modeling (PLM) - Usado en XLNet:** Variante que predice tokens enmascarados considerando todas las permutaciones posibles del orden de la secuencia, intentando capturar contexto bidireccional de forma auto-regresiva.
    *   **Replaced Token Detection (RTD) - Usado en ELECTRA:** Un generador pequeño enmascara tokens y un discriminador (el modelo principal) predice si cada token fue reemplazado o es original. Más eficiente computacionalmente que MLM.
*   **Resultado:** Un modelo pre-entrenado con pesos que codifican conocimiento lingüístico general.

**Fine-tuning (Ajuste Fino):**
*   **Objetivo:** Especializar el modelo pre-entrenado para una tarea específica (downstream task).
*   **Proceso:**
    1.  **Cargar Modelo Pre-entrenado:** Obtener la arquitectura y los pesos pre-entrenados.
    2.  **Añadir Cabeza Específica:** Agregar una o más capas al final, diseñadas para la salida de la tarea (ej. capa lineal + softmax para clasificación, capa lineal para regresión, capas para etiquetado de tokens).
    3.  **Entrenar:** Continuar el entrenamiento (backpropagation) sobre el conjunto de datos etiquetado de la tarea específica. Se ajustan los pesos de *todo* el modelo (o al menos las últimas capas y la cabeza añadida). Se usa una tasa de aprendizaje (learning rate) **baja** para no perder el conocimiento pre-entrenado.
*   **Ventaja:** Transfer Learning. Se requiere muchos menos datos etiquetados específicos de la tarea para lograr un alto rendimiento.

**Modelos Emblemáticos:**

*   **BERT (Bidirectional Encoder Representations from Transformers - Google, 2018):**
    *   **Arquitectura:** Encoder-only.
    *   **Pre-entrenamiento:** MLM (+ NSP originalmente). Aprende representaciones **bidireccionales**.
    *   **Fine-tuning:** Se añade una capa sobre la representación del token \`[CLS]\` para clasificación de secuencia, o sobre cada token para etiquetado.
    *   **Fortaleza:** Comprensión del lenguaje (NLU). Variantes: RoBERTa, ALBERT, DistilBERT, ELECTRA.

*   **GPT (Generative Pre-trained Transformer - OpenAI, 2018 en adelante):**
    *   **Arquitectura:** Decoder-only (con self-attention enmascarada).
    *   **Pre-entrenamiento:** CLM. Aprende de forma **auto-regresiva**.
    *   **Fine-tuning/Uso:** Generación de texto, completado, diálogos. Modelos grandes (GPT-3, GPT-4) muestran capacidades "in-context learning" (zero-shot, few-shot) donde la tarea se describe en el prompt.
    *   **Fortaleza:** Generación de lenguaje (NLG).

*   **T5 (Text-To-Text Transfer Transformer - Google, 2019):**
    *   **Arquitectura:** Encoder-Decoder estándar.
    *   **Pre-entrenamiento:** Trata **todas** las tareas de NLP como problemas "texto a texto". Se pre-entrena en una mezcla de tareas (incluyendo una similar a MLM pero reemplazando spans con tokens centinela).
    *   **Fine-tuning:** Se formula la tarea específica como texto a texto (ej. para traducción: "translate English to German: [texto inglés]", el modelo genera "[texto alemán]").
    *   **Fortaleza:** Muy versátil para diversas tareas seq2seq. Variantes: BART (similar, usa denoising autoencoding).

**Hugging Face Transformers Library:**
*   Ecosistema central para NLP con Transformers.
*   **Model Hub:** Miles de modelos pre-entrenados para diversas tareas e idiomas.
*   **Tokenizers:** Manejo eficiente y consistente de la tokenización específica de cada modelo.
*   **Pipelines:** Abstracción de alto nivel para usar modelos en tareas comunes con pocas líneas.
*   **Trainer API:** Facilita el proceso de fine-tuning y entrenamiento.
*   **Accelerate:** Simplifica el entrenamiento distribuido y con precisión mixta.
\`\`\`python
# Asegúrate de instalar las librerías: pip install transformers torch datasets accelerate
# 'torch' es necesario por defecto para transformers, o instala tensorflow/jax
# 'datasets' es para el ejemplo de fine-tuning
# 'accelerate' es recomendado por Trainer
from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments
import torch # Importar torch si no está
from datasets import load_dataset # Ejemplo para cargar datos

# Ejemplo 1: Pipeline simple
# Descargará el modelo si no está cacheado
print("Ejecutando pipeline de análisis de sentimiento...")
try:
    classifier = pipeline('sentiment-analysis', model="distilbert-base-uncased-finetuned-sst-2-english")
    result = classifier("Hugging Face makes NLP easy!")
    print("Resultado Pipeline:", result)
except Exception as e:
    print(f"Error en pipeline: {e}. Puede ser problema de conexión o modelo no encontrado.")

# Ejemplo 2: Carga manual y tokenización
print("\nCargando Tokenizer y Modelo manualmente...")
model_name = "distilbert-base-uncased"
try:
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    # model_seq_cls = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2) # Cargar para tarea específica
    print(f"Tokenizer '{model_name}' cargado.")
    # print(f"Modelo '{model_name}' cargado para clasificación (2 labels).")

    text = "This is a sample text."
    inputs = tokenizer(text, return_tensors="pt", padding=True, truncation=True, max_length=512)
    print("\nTokenized Inputs (PyTorch Tensors):\n", inputs)
except Exception as e:
    print(f"Error cargando {model_name}: {e}")


# (El fine-tuning requeriría un dataset etiquetado y usar la API Trainer o un bucle manual)
# Ejemplo conceptual de cómo se haría (NO EJECUTAR SIN DATASET GRANDE Y TIEMPO):
# print("\n--- Inicio Ejemplo Conceptual Fine-tuning (NO EJECUTAR) ---")
# try:
#     print("Cargando dataset IMDB (puede tardar)...")
#     dataset = load_dataset("imdb") # Cargar dataset IMDB para sentimiento
#     print("Dataset cargado.")

#     def tokenize_function(examples):
#         # Asegurarse que el tokenizer existe
#         if 'tokenizer' in locals() or 'tokenizer' in globals():
#              return tokenizer(examples["text"], padding="max_length", truncation=True, max_length=512)
#         else:
#              print("Tokenizer no definido para tokenizar dataset.")
#              return None # O manejar error

#     print("Tokenizando datasets (puede tardar)...")
#     # Aplicar tokenización (requiere que tokenizer exista)
#     tokenized_datasets = dataset.map(tokenize_function, batched=True)
#     print("Datasets tokenizados.")

#     # Cargar modelo para la tarea específica
#     model_for_ft = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=2)

#     # Definir argumentos de entrenamiento
#     # output_dir es obligatorio
#     training_args = TrainingArguments(
#         output_dir="./results_imdb_test", # Directorio para guardar resultados
#         evaluation_strategy="epoch",
#         num_train_epochs=1,             # Solo 1 época para demostración
#         per_device_train_batch_size=8,  # Batch size pequeño
#         per_device_eval_batch_size=8,
#         warmup_steps=100,
#         weight_decay=0.01,
#         logging_dir='./logs_imdb_test', # Directorio para logs
#         logging_steps=10,
#         # no_cuda= not torch.cuda.is_available(), # Descomentar si no hay GPU
#     )

#     trainer = Trainer(
#         model=model_for_ft, # Modelo cargado para clasificación
#         args=training_args,
#         train_dataset=tokenized_datasets["train"].shuffle(seed=42).select(range(100)), # Subset MUY pequeño para demo
#         eval_dataset=tokenized_datasets["test"].shuffle(seed=42).select(range(50)) # Subset MUY pequeño para demo
#     )

#     print("Iniciando fine-tuning conceptual (en subset muy pequeño)...")
#     # trainer.train() # Descomentado para no ejecutar realmente
#     print("Fine-tuning conceptual finalizado.")
#     print("--- Fin Ejemplo Conceptual Fine-tuning ---")

# except FileNotFoundError:
#     print("\nError: Dataset 'imdb' no encontrado. Asegúrate de tener conexión y la librería 'datasets' instalada.")
# except Exception as e:
#      print(f"\nError en el bloque de fine-tuning: {e}")
\`\`\`

El paradigma pre-entrenamiento/fine-tuning, facilitado por librerías como Hugging Face, ha democratizado el acceso a modelos de NLP de última generación.`,
        quizId: "11-2",
        learningPath: [
            "Paradigma Clave: Pre-entrenamiento y Fine-tuning",
            "Pre-entrenamiento: Concepto y Objetivo",
            "Tarea Auto-supervisada: Masked Language Modeling (MLM - BERT)",
            "Tarea Auto-supervisada: Next Sentence Prediction (NSP - BERT)",
            "Tarea Auto-supervisada: Causal Language Modeling (CLM - GPT)",
            "Tarea Auto-supervisada: Permutation Language Modeling (PLM - XLNet)",
            "Tarea Auto-supervisada: Replaced Token Detection (RTD - ELECTRA)",
            "Resultado Pre-entrenamiento: Conocimiento Lingüístico General",
            "Fine-tuning: Concepto y Objetivo (Adaptar a Tarea Específica)",
            "Fine-tuning: Proceso (Cargar Modelo, Añadir Cabeza, Entrenar con Datos Etiquetados y LR Baja)",
            "Ventaja Fine-tuning: Transfer Learning",
            "Modelo BERT: Arquitectura (Encoder-only), Pre-entrenamiento (MLM), Fine-tuning, Fortaleza (NLU)",
            "Variantes de BERT (RoBERTa, ALBERT, DistilBERT, ELECTRA)",
            "Modelo GPT: Arquitectura (Decoder-only), Pre-entrenamiento (CLM), Uso (Generación, In-Context Learning), Fortaleza (NLG)",
            "Modelo T5: Arquitectura (Encoder-Decoder), Pre-entrenamiento (Text-to-Text), Fine-tuning (Formato Tarea), Fortaleza (Versatilidad)",
            "Variantes de T5 (BART)",
            "Librería Hugging Face Transformers: Rol Central",
            "Hugging Face: Model Hub",
            "Hugging Face: Tokenizers",
            "Hugging Face: Pipelines",
            "Hugging Face: Trainer API",
            "Hugging Face: Accelerate",
            "Ejemplo de Código: Pipeline Simple",
            "Ejemplo de Código: Carga Manual (`AutoTokenizer`, `AutoModel`)",
            "Ejemplo de Código: Fine-tuning Conceptual con `Trainer` y `datasets`",
            "Impacto del Paradigma",
        ]
      },
      {
        id: "11-3",
        title: "Aplicaciones Avanzadas y Variantes",
        content: `La arquitectura Transformer ha demostrado ser tan versátil que su aplicación se ha extendido mucho más allá del NLP tradicional.

**1. Vision Transformer (ViT - Transformers para Visión):**
*   **Concepto:** Aplica la arquitectura Transformer directamente a la clasificación de imágenes, dividiendo la imagen en parches y tratándolos como una secuencia de tokens.
*   **Proceso:**
    1.  **Patching:** Divide la imagen (ej. 224x224) en parches no solapados (ej. 16x16).
    2.  **Linear Projection:** Aplana cada parche y lo proyecta linealmente a un embedding (ej. 768 dimensiones).
    3.  **Positional Embeddings:** Se añaden embeddings de posición aprendibles a los embeddings de parche.
    4.  **\`[CLS]\` Token:** Se añade un token especial aprendible al inicio de la secuencia de parches.
    5.  **Transformer Encoder:** La secuencia (CLS + parches) pasa a través de un encoder Transformer estándar (Multi-Head Self-Attention, FFN, Add & Norm).
    6.  **MLP Head:** La representación final del token CLS se pasa a una cabeza MLP para la clasificación.
*   **Rendimiento:** Con pre-entrenamiento a gran escala (ImageNet-21k, JFT-300M), ViT iguala o supera a CNNs state-of-the-art. Requiere más datos que CNNs para entrenar bien desde cero. Variantes como DeiT mejoran la eficiencia de datos.

**2. Generación de Texto Controlada y Condicional:**
*   **Control:** Influir en atributos del texto generado (estilo, tema, sentimiento, longitud).
*   **Técnicas:**
    *   **Prompt Engineering:** Diseñar prompts detallados y específicos (incluyendo ejemplos "few-shot").
    *   **Fine-tuning Condicional:** Entrenar con datos donde la entrada incluye metadatos o prefijos de control.
    *   **Técnicas de Decodificación/Muestreo:**
        *   Greedy Search: Elige siempre el token más probable (repetitivo).
        *   Beam Search: Mantiene varios candidatos (beams) y explora las secuencias más probables.
        *   Top-K Sampling: Muestrea solo de los K tokens más probables.
        *   Nucleus (Top-p) Sampling: Muestrea de los tokens cuya probabilidad acumulada supera un umbral p. Balancea calidad y diversidad.
        *   Ajuste de Temperatura: Modifica la distribución Softmax (T<1 -> más determinista, T>1 -> más aleatorio).

**3. Aplicaciones Secuencia a Secuencia (Encoder-Decoder):**
*   **Traducción Automática Neuronal (NMT):** La aplicación original.
*   **Resumen de Texto (Summarization):**
    *   **Abstractivo (T5, BART, Pegasus):** Genera un resumen nuevo.
    *   **Extractivo (BERT, RoBERTa):** Selecciona oraciones clave.
*   **Sistemas de Preguntas y Respuestas (Q&A):**
    *   **Extractivo (BERT):** Encuentra el span de respuesta en un contexto.
    *   **Abstractivo/Generativo (GPT, T5):** Genera la respuesta.

**4. Generación Multimedia (Imágenes, Audio, Música):**
*   **Imágenes (DALL-E, Imagen, Parti, Stable Diffusion):** Modelos (a menudo combinando Transformers y/o modelos de Difusión) que generan imágenes a partir de descripciones textuales (text-to-image). Utilizan Transformers para entender el texto y/o modelar la secuencia de "tokens" visuales o el proceso de difusión.
*   **Audio/Música (Jukebox, MusicLM):** Transformers que generan audio o música de forma auto-regresiva, a menudo modelando secuencias de tokens de audio cuantizados.

**5. Modelos Multimodales:**
*   **Objetivo:** Procesar y relacionar información de múltiples modalidades (texto, imagen, audio, video).
*   **Arquitecturas:**
    *   **Early Fusion:** Combina características de bajo nivel.
    *   **Late Fusion:** Procesa modalidades por separado y combina predicciones/representaciones finales.
    *   **Cross-Attention:** Usa mecanismos de atención para que las representaciones de una modalidad atiendan a las de otra (muy común).
*   **Ejemplos:**
    *   **CLIP (OpenAI):** Aprende representaciones conjuntas texto-imagen mediante entrenamiento contrastivo en pares (imagen, texto). Excelente para zero-shot image classification y text-image retrieval.
    *   **VisualBERT, ViLBERT, Flamingo:** Combinan Transformers de visión y lenguaje con atención cruzada para tareas como VQA o image captioning.
    *   **GPT-4:** Intrínsecamente multimodal (texto e imagen).

**6. Eficiencia y Variantes:**
*   Debido al coste cuadrático de la auto-atención (O(n²)), han surgido muchas variantes para hacer los Transformers más eficientes para secuencias largas:
    *   **Sparse Attention (Longformer, BigBird):** Limitan las conexiones de atención a patrones específicos (local, global, aleatorio).
    *   **Linearized Attention (Linformer, Performer):** Aproximan la matriz de atención con métodos de bajo rango.
    *   **Recurrencia (Transformer-XL, Compressive Transformer):** Reintroducen alguna forma de recurrencia para manejar secuencias muy largas.
*   **Destilación (Distillation):** Entrenar un modelo Transformer más pequeño ("student") para imitar el comportamiento de un modelo más grande ("teacher"), como DistilBERT.

La flexibilidad del mecanismo de atención y el éxito del pre-entrenamiento han convertido a los Transformers en una base fundamental para la IA moderna en múltiples dominios.`,
        quizId: "11-3",
        learningPath: [
            "Versatilidad de la Arquitectura Transformer",
            "Aplicación 1: Visión - Vision Transformer (ViT)",
            "ViT: Proceso (Patching, Proyección Lineal, Positional Embedding, CLS Token, Encoder)",
            "ViT: Rendimiento y Dependencia de Pre-entrenamiento, Variantes (DeiT)",
            "Aplicación 2: Generación de Texto Controlada y Condicional",
            "Control: Prompt Engineering (Few-shot)",
            "Control: Fine-tuning Condicional",
            "Control: Técnicas de Decodificación (Greedy, Beam Search, Top-K, Nucleus Sampling, Temperatura)",
            "Aplicación 3: Tareas Secuencia a Secuencia (Seq2Seq)",
            "Seq2Seq: Traducción Automática Neuronal (NMT)",
            "Seq2Seq: Resumen de Texto (Abstractivo vs. Extractivo, Modelos)",
            "Seq2Seq: Sistemas Q&A (Extractivo vs. Abstractivo/Generativo, Modelos)",
            "Aplicación 4: Generación Multimedia (Imágenes, Audio, Música)",
            "Imagen (Text-to-Image): Modelos (DALL-E, Imagen, Difusión, VQ-VAE+T)",
            "Audio/Música: Enfoque Auto-regresivo con Tokens Cuantizados",
            "Aplicación 5: Modelos Multimodales",
            "Multimodal: Objetivo (Combinar Modalidades)",
            "Multimodal: Arquitecturas (Early/Late Fusion, Cross-Attention)",
            "Multimodal: Ejemplos (CLIP, VisualBERT, Flamingo, GPT-4)",
            "Multimodal: Aplicaciones (Retrieval, VQA, Captioning)",
            "Aplicación 6: Eficiencia y Variantes para Secuencias Largas",
            "Eficiencia: Problema del Coste Cuadrático O(n²)",
            "Variantes Eficientes: Sparse Attention (Longformer, BigBird)",
            "Variantes Eficientes: Linearized Attention (Linformer, Performer)",
            "Variantes Eficientes: Recurrencia (Transformer-XL)",
            "Destilación de Modelos (DistilBERT)",
            "Conclusión: Transformers como base de la IA moderna",
        ]
      },
    ],
};
