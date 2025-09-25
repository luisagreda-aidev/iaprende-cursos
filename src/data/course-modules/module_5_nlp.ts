
import type { Module } from '@/data/modules';

export const module_5_nlp: Module = {
    id: "5",
    title: "Módulo 5: Procesamiento del Lenguaje Natural (NLP)",
    description: "Comprendiendo y procesando el lenguaje humano con IA.",
    category: "IA y Machine Learning", // Added category
    difficulty: "Intermedio", // Added difficulty
    lessons: [
      {
        id: "5-1",
        title: "Introducción al Procesamiento del Lenguaje Natural (NLP)",
        content: `El Procesamiento del Lenguaje Natural (NLP) es un campo interdisciplinario de la Inteligencia Artificial, la informática y la lingüística que se ocupa de la interacción entre las computadoras y el lenguaje humano (natural).

**Objetivo Principal:** Dotar a las máquinas de la capacidad de **comprender, interpretar, manipular y generar** lenguaje humano de forma útil y significativa.

**Desafíos Inherentes al Lenguaje Natural:**
El lenguaje humano es inherentemente complejo y presenta numerosos desafíos para las máquinas:
*   **Ambigüedad:** Las palabras y frases pueden tener múltiples significados dependiendo del contexto.
    *   Léxica: "banco" (institución financiera o asiento).
    *   Sintáctica: "Vi al hombre en el parque con un telescopio" (¿Quién tenía el telescopio?).
    *   Semántica: "Pedro come pizza con anchoas" vs "Pedro come pizza con amigos".
*   **Variabilidad:** Una misma idea puede expresarse de muchas maneras diferentes (sinónimos, paráfrasis, estructuras gramaticales distintas).
*   **Contexto:** El significado a menudo depende del contexto circundante (conversación previa, conocimiento del mundo).
*   **Lenguaje Figurado:** Metáforas, ironía, sarcasmo, expresiones idiomáticas.
*   **Errores y Ruido:** Errores tipográficos, gramaticales, lenguaje informal, ruido en el habla.
*   **Evolución Constante:** El lenguaje cambia con el tiempo (nuevas palabras, nuevos significados).

**Áreas y Tareas Clave del NLP:**

*   **Análisis Léxico:**
    *   **Tokenización:** Dividir el texto en unidades significativas (palabras, frases, símbolos).
    *   **Lematización/Stemming:** Reducir palabras a su forma raíz.
*   **Análisis Sintáctico:**
    *   **Part-of-Speech (PoS) Tagging:** Etiquetar cada palabra con su categoría gramatical (nombre, verbo, adjetivo).
    *   **Parsing (Análisis Sintáctico):** Analizar la estructura gramatical de una oración.
*   **Análisis Semántico:**
    *   **Word Sense Disambiguation (WSD):** Determinar el significado correcto de una palabra ambigua en contexto.
    *   **Named Entity Recognition (NER):** Identificar y clasificar entidades nombradas (personas, organizaciones, lugares, fechas).
    *   **Relation Extraction:** Identificar relaciones entre entidades.
*   **Análisis del Discurso:**
    *   **Coreference Resolution:** Identificar cuándo diferentes expresiones se refieren a la misma entidad (ej. "Juan llegó tarde. Él dijo...").
*   **Aplicaciones de Alto Nivel:**
    *   **Traducción Automática:** Traducir texto o habla de un idioma a otro.
    *   **Análisis de Sentimientos:** Determinar la polaridad emocional (positiva, negativa, neutra) expresada en un texto.
    *   **Sistemas de Preguntas y Respuestas (Q&A):** Responder preguntas formuladas en lenguaje natural.
    *   **Generación de Texto:** Crear texto coherente y relevante (resúmenes, historias, respuestas de chatbot).
    *   **Reconocimiento de Voz:** Convertir audio hablado en texto.
    *   **Chatbots y Asistentes Virtuales:** Mantener conversaciones con humanos.
    *   **Clasificación de Textos:** Asignar documentos a categorías predefinidas (ej. spam, temas de noticias).

NLP combina técnicas de lingüística computacional con algoritmos de Machine Learning y Deep Learning para abordar estos desafíos y construir aplicaciones inteligentes.`,
        quizId: "5-1",
        learningPath: [
          "Definición: NLP como campo interdisciplinario",
          "Objetivo Principal: Interacción Computadora-Lenguaje Humano",
          "Capacidades Buscadas: Comprender, Interpretar, Generar",
          "Desafío 1: Ambigüedad (Léxica, Sintáctica, Semántica) + Ejemplos",
          "Desafío 2: Variabilidad (Sinónimos, Paráfrasis)",
          "Desafío 3: Contexto (Dependencia del Entorno)",
          "Desafío 4: Lenguaje Figurado (Metáforas, Ironía)",
          "Desafío 5: Errores y Ruido",
          "Desafío 6: Evolución del Lenguaje",
          "Área: Análisis Léxico (Tokenización, Lematización/Stemming)",
          "Área: Análisis Sintáctico (PoS Tagging, Parsing)",
          "Área: Análisis Semántico (WSD, NER, Relation Extraction)",
          "Área: Análisis del Discurso (Coreference Resolution)",
          "Aplicación: Traducción Automática",
          "Aplicación: Análisis de Sentimientos",
          "Aplicación: Sistemas Q&A",
          "Aplicación: Generación de Texto",
          "Aplicación: Reconocimiento de Voz",
          "Aplicación: Chatbots",
          "Aplicación: Clasificación de Textos",
          "Conclusión: Combinación de Lingüística, ML y DL",
        ]
      },
      {
        id: "5-2",
        title: "Técnicas Básicas de Preprocesamiento de Texto",
        content: `Antes de que los algoritmos de ML/DL puedan procesar texto crudo, este necesita ser limpiado y transformado en un formato numérico adecuado. Este proceso se llama preprocesamiento.

**Pasos Comunes de Preprocesamiento:**

1.  **Limpieza Inicial:**
    *   **Eliminar HTML/XML tags:** Si el texto proviene de la web.
    *   **Eliminar caracteres especiales, puntuación (opcional):** Depende de la tarea; a veces la puntuación es útil.
    *   **Convertir a Minúsculas:** Para tratar "Hola" y "hola" como la misma palabra.

2.  **Tokenización:**
    *   **Definición:** Dividir el texto en unidades individuales llamadas "tokens".
    *   **Niveles:** Puede ser a nivel de palabra, subpalabra (ej. para manejar palabras raras o morfología compleja), o incluso carácter. La tokenización a nivel de palabra es la más común inicialmente.
    *   **Ejemplo:** "El gato rápido" -> ["El", "gato", "rápido"]

3.  **Eliminación de Stop Words:**
    *   **Definición:** Eliminar palabras muy comunes que aportan poco significado semántico al análisis (ej. "el", "la", "un", "y", "a", "en", "de").
    *   **Listas:** Se utilizan listas predefinidas de stop words específicas para cada idioma.
    *   **Consideración:** No siempre es deseable eliminarlas (ej. en análisis de sentimientos, "no" es crucial).
    *   **Ejemplo:** ["El", "gato", "rápido", "saltó", "sobre", "el", "perro"] -> ["gato", "rápido", "saltó", "sobre", "perro"]

4.  **Normalización de Palabras (Stemming y Lematización):**
    *   **Objetivo:** Reducir las diferentes formas flexionadas de una palabra a una forma base común. Ayuda a tratar "correr", "corrió", "corriendo" como la misma palabra conceptual.
    *   **Stemming (Derivación Regresiva):** Proceso heurístico y más crudo que simplemente corta los sufijos de las palabras para obtener una "raíz" (stem). Es rápido pero puede generar raíces incorrectas o agrupar palabras no relacionadas. Ejemplo: "studies", "studying" -> "studi".
    *   **Lematización:** Proceso más sofisticado que utiliza un diccionario y análisis morfológico para devolver la forma base o lema de la palabra (la forma que encontrarías en un diccionario). Es más preciso pero computacionalmente más costoso. Ejemplo: "studies", "studying" -> "study"; "better" -> "good". Se prefiere la lematización si la precisión léxica es importante.

5.  **Vectorización:**
    *   **Objetivo:** Convertir el texto preprocesado (lista de tokens normalizados) en una representación numérica que los algoritmos de ML puedan entender.
    *   **Métodos Clásicos:**
        *   **Bag-of-Words (BoW):** Representa cada documento como un vector donde cada posición corresponde a una palabra del vocabulario total, y el valor es la frecuencia (o presencia/ausencia) de esa palabra en el documento. Ignora el orden de las palabras.
        *   **TF-IDF (Term Frequency-Inverse Document Frequency):** Variante de BoW que pondera la frecuencia de una palabra (TF) por su inversa de la frecuencia en todos los documentos (IDF). Da más peso a palabras que son frecuentes en un documento pero raras en el corpus general, considerándolas más discriminativas. Sigue ignorando el orden.
    *   **Métodos Modernos (Embeddings):** Se verán en la siguiente lección. Representan palabras o documentos como vectores densos en un espacio continuo, capturando relaciones semánticas.

**Implementación (Ejemplo Conceptual con NLTK/Scikit-learn):**
\`\`\`python
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
import re
import pandas as pd # Importar pandas
import numpy as np # Importar numpy si no está ya

# Descargar recursos necesarios de NLTK (solo una vez)
# Estas descargas pueden requerir conexión a internet y tardar un poco
try:
    nltk.data.find('tokenizers/punkt')
except nltk.downloader.DownloadError:
    print("Descargando 'punkt' de NLTK...")
    nltk.download('punkt', quiet=True)
try:
    nltk.data.find('corpora/stopwords')
except nltk.downloader.DownloadError:
    print("Descargando 'stopwords' de NLTK...")
    nltk.download('stopwords', quiet=True)
try:
    nltk.data.find('corpora/wordnet')
except nltk.downloader.DownloadError:
    print("Descargando 'wordnet' de NLTK...")
    nltk.download('wordnet', quiet=True)
print("Recursos de NLTK listos.")


texto_ejemplo = "Los rápidos gatos marrones <br> saltan sobre los perezosos perros!! Gatos y perros."
texto_ejemplo_2 = "Me encanta procesar texto natural con Python y NLTK."
corpus_ejemplo = [texto_ejemplo, texto_ejemplo_2]

# 1. Limpieza inicial (función reutilizable)
def limpiar_texto(texto):
    texto = re.sub(r'<.*?>', '', texto) # Eliminar HTML
    texto = re.sub(r'[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]', '', texto.lower()) # Minúsculas y quitar no letras/espacios
    return texto

corpus_limpio = [limpiar_texto(doc) for doc in corpus_ejemplo]
print("Corpus Limpio:", corpus_limpio)

# 2. Tokenización
corpus_tokenizado = [nltk.word_tokenize(doc, language='spanish') for doc in corpus_limpio]
print("\nCorpus Tokenizado:", corpus_tokenizado)

# 3. Stop Words
stop_words_es = set(stopwords.words('spanish'))
corpus_filtrado = [[token for token in doc if token not in stop_words_es] for doc in corpus_tokenizado]
print("\nCorpus sin Stop Words:", corpus_filtrado)

# 4. Normalización (Lematización)
# NLTK WordNetLemmatizer es principalmente para inglés. Para español, SpaCy es mejor.
# Aquí usaremos Stemming como ejemplo simple, aunque no sea ideal para español.
stemmer = PorterStemmer() # Stemmer para inglés, sólo para ilustración
corpus_stemmed = [[stemmer.stem(token) for token in doc] for doc in corpus_filtrado]
print("\nCorpus Stemmed (Ejemplo con PorterStemmer):", corpus_stemmed)
# Para lematización en español con SpaCy (requiere 'pip install spacy' y 'python -m spacy download es_core_news_sm'):
# import spacy
# nlp_es = spacy.load('es_core_news_sm')
# def lematizar_spacy(tokens):
#     doc = spacy.tokens.Doc(nlp_es.vocab, words=tokens)
#     return [token.lemma_ for token in doc]
# corpus_lematizado_spacy = [lematizar_spacy(doc) for doc in corpus_filtrado]
# print("\nCorpus Lematizado (SpaCy):", corpus_lematizado_spacy)


# Reconstruir texto para vectorizadores (usando stemmed para el ejemplo NLTK)
corpus_procesado = [" ".join(doc) for doc in corpus_stemmed]
print("\nCorpus Procesado para Vectorización:", corpus_procesado)


# 5. Vectorización (BoW - CountVectorizer)
vectorizer_bow = CountVectorizer()
X_bow = vectorizer_bow.fit_transform(corpus_procesado)
print("\n--- Vectorización BoW ---")
print("Vocabulario BoW:", vectorizer_bow.get_feature_names_out())
print("Representación BoW (Sparse):\n", X_bow)
# print("Representación BoW (Dense):\n", X_bow.toarray()) # Puede ser grande

# 5. Vectorización (TF-IDF)
vectorizer_tfidf = TfidfVectorizer()
X_tfidf = vectorizer_tfidf.fit_transform(corpus_procesado)
print("\n--- Vectorización TF-IDF ---")
print("Vocabulario TF-IDF:", vectorizer_tfidf.get_feature_names_out())
print("Representación TF-IDF (Sparse):\n", X_tfidf)
# print("Representación TF-IDF (Dense):\n", X_tfidf.toarray()) # Puede ser grande
\`\`\`

La secuencia exacta y qué pasos aplicar dependen de la tarea específica de NLP. Para español, librerías como **SpaCy** suelen ofrecer mejores resultados en tokenización y lematización que NLTK por defecto.`,
        quizId: "5-2",
        learningPath: [
          "Necesidad del Preprocesamiento en NLP",
          "Paso 1: Limpieza Inicial (HTML, Caracteres Especiales, Minúsculas)",
          "Paso 2: Tokenización (Definición, Niveles: Palabra, Subpalabra, Carácter)",
          "Paso 2: Tokenización (Ejemplo)",
          "Paso 3: Eliminación de Stop Words (Definición, Listas, Consideraciones)",
          "Paso 3: Stop Words (Ejemplo)",
          "Paso 4: Normalización (Objetivo)",
          "Paso 4: Stemming (Concepto, Funcionamiento, Limitaciones)",
          "Paso 4: Lematización (Concepto, Funcionamiento vs Stemming)",
          "Paso 4: ¿Cuándo usar Stemming vs Lematización?",
          "Paso 5: Vectorización (Objetivo)",
          "Vectorización Clásica: Bag-of-Words (BoW) - Concepto y Ejemplo",
          "Vectorización Clásica: BoW - Limitación (Ignora Orden)",
          "Vectorización Clásica: TF-IDF (Concepto: TF * IDF)",
          "Vectorización Clásica: TF-IDF - Intuición (Dar peso a palabras discriminativas)",
          "Vectorización Clásica: TF-IDF - Limitación (Ignora Orden)",
          "Implementación: Mención Librerías (NLTK, SpaCy, Scikit-learn)",
          "Ejemplo de código Completo: Limpieza, Tokenización, Stop Words, Stemming (NLTK)",
          "Ejemplo de código Completo: Vectorización BoW y TF-IDF (Scikit-learn)",
          "Consideraciones para Español (SpaCy vs NLTK)",
          "Dependencia de los Pasos según la Tarea",
        ]
      },
      {
        id: "5-3",
        title: "Word Embeddings: Representando Palabras como Vectores",
        content: `Las técnicas de vectorización clásicas como Bag-of-Words (BoW) y TF-IDF tienen limitaciones importantes:
*   **Alta Dimensionalidad:** Crean vectores muy largos (tamaño del vocabulario) y dispersos (la mayoría de los valores son cero).
*   **Ignoran el Orden:** No capturan la estructura sintáctica de las frases.
*   **Ignoran la Semántica:** Tratan cada palabra como independiente, sin capturar relaciones de significado (ej. "rey" y "reina" son tan diferentes como "rey" y "manzana").

Los **Word Embeddings** (Incrustaciones de Palabras) surgieron para superar estas limitaciones.

**Concepto Central:** Representar cada palabra como un **vector denso** (no disperso) de números reales en un espacio de baja dimensión (típicamente 50-300 dimensiones, mucho menor que el tamaño del vocabulario). La idea clave es que la **posición** de estos vectores en el espacio captura **relaciones semánticas y sintácticas** entre las palabras.

**Propiedades Deseadas:**
*   **Similaridad Semántica:** Palabras con significados similares deben tener vectores cercanos en el espacio (ej. el vector de "gato" estará cerca del de "perro"). La cercanía se mide usualmente con la **similaridad del coseno**.
*   **Relaciones Analógicas:** Los vectores pueden capturar relaciones como analogías. El ejemplo clásico es: \`vector("rey") - vector("hombre") + vector("mujer") ≈ vector("reina")\`.

**Algoritmos Populares para Aprender Embeddings:**

1.  **Word2Vec (Google, 2013):**
    *   Aprende embeddings prediciendo palabras en su contexto. Se basa en la hipótesis distribucional: "una palabra se caracteriza por las compañías que mantiene".
    *   **Dos Arquitecturas Principales:**
        *   **CBOW (Continuous Bag-of-Words):** Predice la palabra central a partir de las palabras de su contexto circundante. Más rápido y mejor para palabras frecuentes.
        *   **Skip-gram:** Predice las palabras del contexto a partir de la palabra central. Más lento, pero funciona mejor para palabras infrecuentes y captura mejor relaciones semánticas finas.
    *   **Entrenamiento:** Utiliza una red neuronal simple (generalmente una capa oculta lineal) y técnicas como el muestreo negativo (negative sampling) para hacer el entrenamiento eficiente.

2.  **GloVe (Global Vectors for Word Representation - Stanford, 2014):**
    *   Enfoque diferente: Aprende embeddings factorizando una **matriz global de co-ocurrencia** de palabras del corpus.
    *   **Idea:** Las estadísticas de co-ocurrencia (cuántas veces aparecen dos palabras juntas o cerca) contienen información semántica. GloVe intenta que el producto punto de dos vectores de palabras sea proporcional al logaritmo de su probabilidad de co-ocurrencia.
    *   Combina ventajas de métodos basados en predicción (Word2Vec) y métodos basados en conteo (como LSA).

3.  **FastText (Facebook, 2016):**
    *   Extensión de Word2Vec (Skip-gram).
    *   **Característica Clave:** Representa cada palabra como una bolsa de **n-gramas de caracteres**. Por ejemplo, "rápido" podría ser <rá, ráp, ápi, pid, ido, do>, además de la palabra completa <rápido>.
    *   **Ventajas:**
        *   Puede generar vectores para palabras fuera del vocabulario (Out-Of-Vocabulary - OOV) basándose en sus n-gramas.
        *   Funciona bien con lenguajes morfológicamente ricos (donde las palabras cambian mucho su forma).

**Uso de Embeddings Pre-entrenados:**
Entrenar embeddings desde cero requiere grandes corpus y poder computacional. Afortunadamente, existen modelos de embeddings pre-entrenados en grandes cantidades de texto (Wikipedia, Common Crawl) que se pueden descargar y utilizar directamente o como punto de partida para fine-tuning. Librerías como **Gensim** o **SpaCy** facilitan la carga y uso de estos embeddings.

**Ejemplo Conceptual (Carga con Gensim - requiere \`pip install gensim\`):**
\`\`\`python
# Nota: La descarga de modelos pre-entrenados puede ser grande y tardar.
# Este ejemplo usa un modelo pequeño, puede que no dé resultados perfectos.
import gensim.downloader as api
import numpy as np # Asegurarse de importar numpy

try:
    # Cargar embeddings pre-entrenados (ej. GloVe de Twitter, 25 dimensiones)
    print("Intentando cargar 'glove-twitter-25'...")
    wv = api.load('glove-twitter-25')
    print("Modelo GloVe cargado.")

    # Obtener vector de una palabra (manejar palabra no encontrada)
    palabra = 'king'
    if palabra in wv:
        vector_rey = wv[palabra]
        print(f"\nVector para '{palabra}' (dim={wv.vector_size}):\n", vector_rey[:5], "...") # Mostrar primeros 5
    else:
        print(f"\nPalabra '{palabra}' no encontrada en el vocabulario.")

    # Encontrar palabras más similares (manejar palabra no encontrada)
    palabra_similar = 'king'
    if palabra_similar in wv:
        similares_a_rey = wv.most_similar(palabra_similar, topn=5)
        print(f"\nPalabras más similares a '{palabra_similar}':", similares_a_rey)
    else:
         print(f"\nPalabra '{palabra_similar}' no encontrada, no se pueden buscar similares.")

    # Resolver analogía: rey - hombre + mujer = ? (manejar palabras no encontradas)
    palabras_pos = ['woman', 'king']
    palabras_neg = ['man']
    if all(p in wv for p in palabras_pos) and all(n in wv for n in palabras_neg):
        analogia = wv.most_similar(positive=palabras_pos, negative=palabras_neg, topn=1)
        print(f"\nAnalogía '{palabras_pos[1]} - {palabras_neg[0]} + {palabras_pos[0]}':", analogia)
    else:
        print("\nAlguna palabra para la analogía no está en el vocabulario.")


except ValueError as e:
     print(f"\nError cargando modelo: {e}.")
     print("El modelo 'glove-twitter-25' podría no estar disponible o haber problemas de descarga.")
     print("Puedes intentar con otro modelo como 'word2vec-google-news-300' (mucho más grande)")
except Exception as e:
    print(f"\nOcurrió un error inesperado: {e}")

\`\`\`

**Aplicaciones:**
Los Word Embeddings son fundamentales como capa de entrada en la mayoría de los modelos de Deep Learning para NLP, mejorando significativamente el rendimiento en tareas como:
*   Clasificación de texto
*   Análisis de sentimientos
*   Traducción automática
*   Sistemas Q&A
*   NER

Son un paso crucial para que los modelos "entiendan" el significado detrás de las palabras.`,
        quizId: "5-3",
        learningPath: [
            "Limitaciones de BoW y TF-IDF (Alta Dimensión, Orden, Semántica)",
            "Introducción a Word Embeddings: Vectores Densos en Baja Dimensión",
            "Objetivo: Capturar Relaciones Semánticas y Sintácticas",
            "Propiedad: Similaridad Semántica y Similaridad del Coseno",
            "Propiedad: Relaciones Analógicas (Ej. rey - hombre + mujer ≈ reina)",
            "Algoritmo 1: Word2Vec - Hipótesis Distribucional",
            "Word2Vec: Arquitectura CBOW (Predecir Centro desde Contexto)",
            "Word2Vec: Arquitectura Skip-gram (Predecir Contexto desde Centro)",
            "Word2Vec: Ventajas de CBOW vs Skip-gram",
            "Word2Vec: Eficiencia (Negative Sampling)",
            "Algoritmo 2: GloVe - Basado en Co-ocurrencia Global",
            "GloVe: Intuición (Relación Producto Punto vs. Co-ocurrencia)",
            "Algoritmo 3: FastText - Basado en N-gramas de Caracteres",
            "FastText: Ventaja (Manejo de Palabras OOV)",
            "FastText: Ventaja (Lenguajes Morfológicamente Ricos)",
            "Uso de Embeddings Pre-entrenados (Ventajas)",
            "Librerías para Cargar Embeddings (Gensim, SpaCy)",
            "Ejemplo de Código: Carga de GloVe con Gensim",
            "Ejemplo de Código: Obtener Vector, Similaridad, Analogía",
            "Aplicaciones: Capa de Entrada para Modelos DL-NLP",
            "Ejemplos de Tareas Mejoradas por Embeddings",
            "Conclusión: Representaciones de Significado",
        ]
      },
      {
        id: "5-4",
        title: "Modelos Transformer y Atención",
        content: `Los modelos Transformer, introducidos en el paper "Attention Is All You Need" (Vaswani et al., 2017), representaron un cambio de paradigma en el procesamiento de secuencias, especialmente en NLP, superando limitaciones clave de las RNNs (LSTM/GRU).

**Limitaciones de las RNNs:**
*   **Procesamiento Secuencial:** Las RNNs procesan la secuencia token por token, lo que dificulta la paralelización y las hace lentas para secuencias largas.
*   **Dependencias a Largo Plazo:** Aunque LSTM/GRU mejoraron esto, todavía pueden tener dificultades para capturar relaciones entre palabras muy distantes en la secuencia debido a la propagación secuencial de la información a través del estado oculto.

**La Arquitectura Transformer:**
Se basa completamente en **mecanismos de atención**, eliminando la necesidad de recurrencia.
*   **Componentes Principales:**
    *   **Encoder (Codificador):** Procesa la secuencia de entrada y genera una representación contextualizada de cada token. Está compuesto por una pila de N capas idénticas.
    *   **Decoder (Decodificador):** Genera la secuencia de salida token por token, utilizando la representación del encoder y la salida generada hasta el momento. También compuesto por una pila de N capas idénticas.

**El Mecanismo Clave: Atención (Attention):**
La atención permite al modelo ponderar dinámicamente la importancia de diferentes partes de la secuencia de entrada al procesar o generar una parte específica de la secuencia.

*   **Self-Attention (Auto-Atención):** Utilizada dentro del Encoder y del Decoder. Permite que cada token en la secuencia "preste atención" a todos los demás tokens (incluyéndose a sí mismo) en la *misma* secuencia para calcular su propia representación contextualizada.
    *   **Queries, Keys, Values (Q, K, V):** Para cada token de entrada, se generan tres vectores (Query, Key, Value) mediante proyecciones lineales (matrices de pesos aprendibles).
    *   **Cálculo de Puntuaciones:** Se calcula la "afinidad" entre el Query de un token y las Keys de todos los demás tokens (generalmente mediante producto punto).
    *   **Ponderación (Softmax):** Las puntuaciones se escalan (scaled dot-product) y se pasan por una función Softmax para obtener pesos de atención (suman 1). Estos pesos indican cuánta atención debe prestar cada token a los demás.
    *   **Salida Ponderada:** La representación final del token es una suma ponderada de los vectores Value de todos los tokens, usando los pesos de atención calculados.

*   **Multi-Head Attention:** En lugar de calcular la atención una sola vez, se realiza múltiples veces en paralelo con diferentes conjuntos de proyecciones (Q, K, V) aprendidas (cada conjunto es una "cabeza"). Los resultados de cada cabeza se concatenan y se proyectan linealmente de nuevo. Esto permite al modelo atender a diferentes aspectos de la información y relaciones en distintas subespacios de representación simultáneamente.

*   **Encoder-Decoder Attention (Cross-Attention):** Utilizada en el Decoder. Permite que cada token que se está generando en el decoder "preste atención" a *todas* las representaciones de los tokens de la secuencia de *entrada* (generadas por el encoder). Las Queries provienen del decoder, mientras que las Keys y Values provienen del encoder. Esto es crucial para tareas como la traducción.

**Otros Componentes Importantes:**
*   **Positional Encoding:** Como no hay recurrencia, los Transformers necesitan una forma de saber la posición de cada token. Se añaden vectores de codificación posicional (basados en funciones seno/coseno o aprendibles) a los embeddings de entrada para inyectar información sobre el orden.
*   **Position-wise Feed-Forward Networks:** Después de la capa de atención en cada bloque de encoder/decoder, hay una red feed-forward simple (dos capas lineales con ReLU) que se aplica independientemente a cada posición.
*   **Add & Norm (Conexiones Residuales y Normalización de Capa):** Alrededor de cada sub-capa (atención y feed-forward) hay una conexión residual (suma la entrada de la sub-capa a su salida) seguida de una normalización de capa (Layer Normalization). Ayudan a estabilizar el entrenamiento de redes profundas.

**Ventajas del Transformer:**
*   **Paralelización:** Los cálculos dentro de cada capa (especialmente la auto-atención) se pueden paralelizar eficientemente, haciendo el entrenamiento mucho más rápido que las RNNs en hardware moderno (GPUs/TPUs).
*   **Captura de Dependencias Largas:** La auto-atención permite conexiones directas entre cualquier par de tokens, facilitando la captura de dependencias a largo plazo.
*   **Rendimiento State-of-the-Art:** Han logrado resultados superiores en una amplia gama de tareas de NLP.

**Modelos Basados en Transformers:**
Son la base de los modelos de lenguaje grandes (LLMs) más avanzados:
*   **BERT (Encoder-only):** Excelente para tareas de comprensión (clasificación, NER, Q&A).
*   **GPT (Decoder-only):** Excelente para tareas de generación de texto.
*   **T5, BART (Encoder-Decoder):** Buenos para tareas seq2seq como traducción o resumen.

Los Transformers han revolucionado el campo del NLP y su influencia se extiende a otras áreas como la visión por computadora. (Ver Módulo 11 para más detalles).`,
        quizId: "5-4",
        learningPath: [
          "Introducción: Cambio de Paradigma desde RNNs",
          "Revisión Limitaciones RNNs (Secuencialidad, Dependencias Largas)",
          "Arquitectura General: Encoder-Decoder",
          "Rol del Encoder: Representar la Entrada",
          "Rol del Decoder: Generar la Salida",
          "Mecanismo Clave: Atención - Concepto General",
          "Atención Específica: Self-Attention (Encoder/Decoder)",
          "Self-Attention: Queries, Keys, Values (Q, K, V)",
          "Self-Attention: Cálculo de Puntuaciones (Scaled Dot-Product)",
          "Self-Attention: Ponderación con Softmax (Pesos de Atención)",
          "Self-Attention: Salida como Suma Ponderada de Values",
          "Atención Múltiple: Multi-Head Attention (Concepto y Ventajas)",
          "Atención Específica: Encoder-Decoder Attention / Cross-Attention (Decoder)",
          "Cross-Attention: Q del Decoder, K/V del Encoder Output",
          "Componente: Positional Encoding (Necesidad y Funcionamiento Básico)",
          "Componente: Position-wise Feed-Forward Networks",
          "Componente: Add & Norm (Conexiones Residuales y Normalización de Capa)",
          "Ventaja 1: Paralelización y Velocidad de Entrenamiento",
          "Ventaja 2: Captura de Dependencias a Largo Plazo",
          "Ventaja 3: Rendimiento State-of-the-Art",
          "Modelos Famosos: BERT (Encoder-only)",
          "Modelos Famosos: GPT (Decoder-only)",
          "Modelos Famosos: T5/BART (Encoder-Decoder)",
          "Impacto Revolucionario en NLP (Adelanto Módulo 11)",
        ]
      },
    ],
};
