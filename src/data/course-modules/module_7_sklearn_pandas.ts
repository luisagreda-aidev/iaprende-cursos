
import type { Module } from '@/data/modules';

export const module_7_sklearn_pandas: Module = {
    id: "7",
    title: "Módulo 7: Scikit-learn y Pandas a Fondo",
    description: "Dominando la preparación de datos y el modelado con las herramientas estándar de Python.",
    category: "Python", // Added category
    difficulty: "Intermedio", // Added difficulty
    lessons: [
      {
        id: "7-1",
        title: "Pandas Avanzado para Preparación de Datos",
        content: `Profundizaremos en técnicas de Pandas cruciales para preparar datos complejos para Scikit-learn.

*   **Indexación Avanzada:**
    *   **Índices Jerárquicos (MultiIndex):** Trabajar con datos que tienen múltiples niveles de índices en filas o columnas. Creación, selección (\`.loc\`, \`.xs\`) y manipulación (\`stack\`, \`unstack\`).
    \`\`\`python
    import pandas as pd
    import numpy as np

    # Creación de MultiIndex
    arrays = [np.array(['bar', 'bar', 'baz', 'baz', 'foo', 'foo', 'qux', 'qux']),
              np.array(['one', 'two', 'one', 'two', 'one', 'two', 'one', 'two'])]
    df_multi = pd.DataFrame(np.random.randn(8, 2), index=arrays, columns=['A', 'B'])
    df_multi.index.names = ['first', 'second']
    print("DataFrame con MultiIndex:\n", df_multi)

    # Selección
    print("\nSelección Nivel 1 ('bar'):\n", df_multi.loc['bar'])
    # Usar xs para seleccionar por nombre de nivel si hay ambigüedad
    print("\nSelección Nivel 2 ('one') usando xs:\n", df_multi.xs('one', level='second'))

    # Stack/Unstack
    # print("\nUnstack (nivel 'second'):\n", df_multi.unstack('second'))
    # print("\nStack (columnas a índice):\n", df_multi.stack())
    \`\`\`
    *   **Selección basada en condiciones complejas:** Uso de \`.loc\` con múltiples condiciones booleanas (\`&\` para AND, \`|\` para OR, \`~\` para NOT).
    *   **Métodos \`.query()\`:** Sintaxis más legible para filtros complejos usando strings. \`df.query('A > 0 and B < 1')\`.
    *   **Métodos \`.filter()\`:** Seleccionar columnas o filas basándose en etiquetas (nombres) usando patrones (regex, \`like\`, \`items\`).

*   **Fusión y Unión de DataFrames (Merge, Join, Concat):**
    *   **\`pd.merge()\`: ** Similar a los JOIN de SQL. Combina DataFrames basándose en valores comunes en una o más columnas (claves). Tipos: 'inner', 'outer', 'left', 'right'. Parámetro \`indicator=True\` útil para ver origen.
    \`\`\`python
    df1 = pd.DataFrame({'key': ['K0', 'K1', 'K2'], 'A': ['A0', 'A1', 'A2']})
    df2 = pd.DataFrame({'key': ['K0', 'K1', 'K3'], 'B': ['B0', 'B1', 'B3']})
    inner_join = pd.merge(df1, df2, on='key', how='inner')
    print("\nInner Join:\n", inner_join)
    left_join = pd.merge(df1, df2, on='key', how='left', indicator=True)
    print("\nLeft Join (con indicador):\n", left_join)
    \`\`\`
    *   **\`df.join()\`: ** Combina DataFrames basándose principalmente en sus **índices** (o una columna clave de uno con el índice del otro, usando \`on\`). Por defecto es left join.
    *   **\`pd.concat()\`: ** Apila DataFrames verticalmente (axis=0, por defecto) u horizontalmente (axis=1). Útil para añadir filas o columnas. Parámetros \`ignore_index=True\`, \`keys\` para MultiIndex.

*   **Manejo de Series Temporales:**
    *   **Tipos de datos:** \`datetime64[ns]\` para fechas y horas, \`timedelta64[ns]\` para duraciones.
    *   **Creación de Rangos de Fechas:** \`pd.date_range()\`.
    *   **Conversión:** \`pd.to_datetime()\`, manejo de errores (\`errors='coerce'\`).
    *   **Acceso a Componentes:** \`.dt\` accessor (ej. \`df['fecha'].dt.year\`, \`.dt.month\`, \`.dt.dayofweek\`).
    *   **Indexación basada en tiempo:** Seleccionar datos por año, mes, día, rangos de fechas (slicing).
    *   **Remuestreo (Resampling):** Cambiar la frecuencia de los datos (ej. de diario a mensual: \`'M'\`, \`'MS'\`) con \`.resample()\`, aplicando una función de agregación (mean, sum, count, ohlc, etc.).
    *   **Ventanas Móviles (Rolling Windows):** Calcular estadísticas (media móvil, desviación estándar móvil, suma móvil) sobre ventanas deslizantes de datos con \`.rolling(window=...)\`. Parámetros \`min_periods\`, \`center\`.
    *   **Ventanas Expansivas (Expanding Windows):** Similar a rolling, pero la ventana crece desde el inicio hasta el punto actual con \`.expanding()\`.
    *   **Desplazamientos (Shifting / Lagging):** Mover datos hacia adelante o atrás en el tiempo con \`.shift()\`, útil para calcular diferencias o crear características lag.
    \`\`\`python
    idx = pd.date_range('2023-01-01', periods=10, freq='D')
    ts = pd.Series(np.random.randn(len(idx)), index=idx)
    print("\nSerie Temporal:\n", ts.head())
    # Asegurarse que el índice es DatetimeIndex
    if isinstance(ts.index, pd.DatetimeIndex):
      print("\nAño 2023:", ts['2023'].count()) # Contar elementos en 2023
      print("Mes Enero:", ts['2023-01'].mean()) # Media de Enero
      print("\nMedia móvil (ventana 3):\n", ts.rolling(window=3).mean().head())
      print("\nRemuestreo a frecuencia semanal (suma):\n", ts.resample('W').sum())
      print("\nDiferencia diaria:\n", ts.diff().head()) # ts.shift()
    else:
      print("\nEl índice no es de tipo DatetimeIndex, no se pueden aplicar operaciones temporales.")

    \`\`\`

*   **Agrupación Avanzada (GroupBy):**
    *   **Aplicar Múltiples Agregaciones:** Usar \`.agg()\` con una lista de funciones o un diccionario. \`df.groupby('col').agg(['mean', 'std', 'count'])\` o \`df.groupby('col').agg({'data_col': ['mean', 'max'], 'other_col': 'sum'})\`.
    *   **Transformación (\`.transform()\`)**: Aplica una función grupo por grupo pero devuelve un objeto con el mismo índice que el original (ej. restar la media del grupo a cada valor). \`df['col_norm'] = df.groupby('grupo')['col'].transform(lambda x: (x - x.mean()) / x.std())\`.
    *   **Filtrado (\`.filter()\`)**: Devuelve un subconjunto del DataFrame original basado en una condición sobre el grupo. \`df.groupby('grupo').filter(lambda x: x['col'].mean() > threshold)\`.

*   **Optimización de Memoria y Rendimiento:**
    *   **Tipos de Datos Eficientes:** Usar tipos de datos más específicos (ej. \`int8\`, \`int16\`, \`float32\`) en lugar de los predeterminados (\`int64\`, \`float64\`) cuando sea posible, especialmente con DataFrames grandes (\`pd.to_numeric(df['col'], downcast='integer')\`).
    *   **Datos Categóricos:** Convertir columnas de texto con pocas categorías únicas al tipo \`category\` de Pandas (\`df['col'].astype('category')\`). Reduce drásticamente el uso de memoria.
    *   **Lectura Eficiente:** Usar parámetros como \`chunksize\` en \`pd.read_csv()\` para procesar archivos grandes por partes. Usar \`usecols\` para leer solo las columnas necesarias. Especificar \`dtype\` al leer puede ahorrar memoria.

Dominar estas técnicas permite manejar conjuntos de datos más complejos y prepararlos de manera eficiente para el modelado.`,
        quizId: "7-1",
        learningPath: [
            "Repaso Rápido: Carga, Exploración, Selección, Faltantes, Transformación Básica",
            "Indexación Avanzada: Índices Jerárquicos (MultiIndex) - Creación",
            "MultiIndex: Selección (`.loc`, `.xs`)",
            "MultiIndex: Manipulación (`stack`, `unstack`)",
            "Indexación Avanzada: Condiciones Booleanas Complejas (`&`, `|`, `~`)",
            "Indexación Avanzada: Método `.query()`",
            "Indexación Avanzada: Método `.filter()`",
            "Fusión y Unión: `pd.merge()` - Concepto y Tipos (`inner`, `outer`, `left`, `right`)",
            "Merge: Parámetro `indicator`",
            "Ejemplo `pd.merge()`",
            "Fusión y Unión: `df.join()` - Basado en Índices",
            "Fusión y Unión: `pd.concat()` - Apilamiento Vertical/Horizontal",
            "Concat: Parámetros `ignore_index`, `keys`",
            "Series Temporales: Tipos de Datos (`datetime64`, `timedelta64`)",
            "Series Temporales: Creación (`pd.date_range`) y Conversión (`pd.to_datetime`, `errors='coerce'`)",
            "Series Temporales: Acceso a Componentes (`.dt` accessor)",
            "Series Temporales: Indexación y Slicing",
            "Series Temporales: Remuestreo (`.resample()`) y Funciones de Agregación",
            "Series Temporales: Ventanas Móviles (`.rolling()`) - Parámetros",
            "Series Temporales: Ventanas Expansivas (`.expanding()`)",
            "Series Temporales: Desplazamientos (`.shift()`, `.diff()`)",
            "Ejemplo de Series Temporales (Selección, Rolling, Resample, Diff)",
            "GroupBy Avanzado: Múltiples Agregaciones con `.agg()` (lista y diccionario)",
            "GroupBy Avanzado: Transformación con `.transform()`",
            "GroupBy Avanzado: Filtrado con `.filter()`",
            "Optimización: Tipos de Datos Eficientes (`downcast`)",
            "Optimización: Tipo de Dato Categórico (`.astype('category')`)",
            "Optimización: Lectura Eficiente (`chunksize`, `usecols`, `dtype`)",
            "Aplicación Práctica: Combinar técnicas para un pipeline de preparación",
        ]
      },
      {
        id: "7-2",
        title: "Pipelines y ColumnTransformer a Fondo",
        content: `Los Pipelines y ColumnTransformer de Scikit-learn son herramientas esenciales para construir flujos de trabajo de ML robustos, reproducibles y fáciles de mantener, especialmente cuando se trabaja con DataFrames de Pandas.

**Repaso Rápido del Pipeline:**
Encadena secuencialmente pasos de preprocesamiento (transformers) y un estimador final.
\`\`\`python
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
import numpy as np # Asegurarse de importar numpy
import pandas as pd # Asegurarse de importar pandas

# Ejemplo datos (simples)
X_train_pipe = pd.DataFrame(np.random.rand(10, 2), columns=['f1', 'f2'])
y_train_pipe = np.random.randint(0, 2, size=10)
X_test_pipe = pd.DataFrame(np.random.rand(5, 2), columns=['f1', 'f2'])

pipe = Pipeline([('scaler', StandardScaler()), ('logistic', LogisticRegression())])
# O más corto:
# pipe = make_pipeline(StandardScaler(), LogisticRegression())

# Asegurarse que fit y predict reciben los datos adecuados
pipe.fit(X_train_pipe, y_train_pipe)
predictions = pipe.predict(X_test_pipe)
print("Predicciones del pipeline:", predictions)
\`\`\`
**Beneficios Clave:**
*   **Concisión:** Simplifica el código al agrupar múltiples pasos.
*   **Prevención de Fugas de Datos (Data Leakage):** Asegura que la información del conjunto de validación/prueba no se use accidentalmente durante el \`fit\` de los pasos de preprocesamiento dentro de una validación cruzada o ajuste de hiperparámetros. \`GridSearchCV\` y \`cross_val_score\` manejan esto correctamente cuando se les pasa un Pipeline.
*   **Conveniencia:** Solo necesitas llamar \`fit\` y \`predict\`/\`transform\` una vez en el pipeline completo.
*   **Despliegue:** Facilita guardar y cargar un único objeto (el pipeline) que contiene todo el flujo de preprocesamiento y el modelo.

**ColumnTransformer: Manejo de Tipos de Datos Heterogéneos:**
Es la herramienta clave para aplicar **diferentes transformaciones a diferentes columnas** de tu DataFrame de Pandas dentro de un pipeline.
*   **Estructura:** Se define como una lista de tuplas. Cada tupla contiene:
    1.  Un nombre arbitrario para el paso.
    2.  El objeto transformer a aplicar (puede ser un Pipeline también).
    3.  Una lista de nombres de las columnas a las que se aplicará ese transformer (o un selector como \`make_column_selector\` para seleccionar por tipo de dato).
*   **Parámetro \`remainder\`:** Controla qué hacer con las columnas *no* especificadas en las tuplas:
    *   \`'drop'\` (por defecto): Elimina las columnas restantes.
    *   \`'passthrough'\`: Mantiene las columnas restantes sin modificarlas.
    *   Un estimador: Aplica ese estimador a las columnas restantes.
*   **Parámetro \`verbose_feature_names_out\` (>=1.2):** Si es \`False\`, los nombres de las columnas de salida son más limpios (sin el prefijo del nombre del transformador).
*   **Integración con Pipeline:** \`ColumnTransformer\` actúa como un *único* paso de transformación dentro de un \`Pipeline\` más grande.

**Ejemplo Detallado:**
\`\`\`python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.compose import ColumnTransformer, make_column_selector
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer # Para manejar faltantes
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Crear DataFrame de ejemplo con datos mixtos y faltantes
data = {
    'edad': [25, 30, np.nan, 45, 22],
    'salario': [50000, 60000, 75000, 120000, 45000],
    'genero': ['M', 'F', 'F', 'M', 'F'],
    'ciudad': ['Madrid', 'Barcelona', 'Madrid', 'Sevilla', np.nan],
    'puntuacion_extra': [0.5, 0.8, 0.3, 0.9, 0.1], # Columna a mantener
    'target': [0, 1, 1, 0, 1]
}
df = pd.DataFrame(data)
X = df.drop('target', axis=1)
y = df['target']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Crear pipelines de preprocesamiento para cada tipo
# Usar make_pipeline es más corto
numeric_transformer = make_pipeline(
    SimpleImputer(strategy='median'),
    StandardScaler()
)

categorical_transformer = make_pipeline(
    SimpleImputer(strategy='most_frequent'),
    OneHotEncoder(handle_unknown='ignore', sparse_output=False) # sparse=False para ver salida densa
)

# Crear el ColumnTransformer usando selectores de tipo (más automático)
preprocessor_by_type = ColumnTransformer(
    transformers=[
        ('num', numeric_transformer, make_column_selector(dtype_include=np.number)),
        ('cat', categorical_transformer, make_column_selector(dtype_include=object))
    ],
    remainder='passthrough', # Mantiene columnas no numéricas/objeto
    verbose_feature_names_out=False # Nombres más limpios
)
# Configurar para que la salida sea DataFrame de Pandas
preprocessor_by_type.set_output(transform='pandas')

# Crear el pipeline final con el preprocesador y el modelo
model_pipeline = make_pipeline(
    preprocessor_by_type,
    LogisticRegression(solver='liblinear')
)

# Entrenar
print("Entrenando pipeline...")
model_pipeline.fit(X_train, y_train)
print("Entrenamiento completado.")

# Ver cómo quedan las features transformadas (opcional)
try:
    # Acceder al paso ColumnTransformer (nombre por defecto es 'columntransformer')
    ct_step = model_pipeline.named_steps['columntransformer']
    X_train_transformed = ct_step.transform(X_train)
    print("\nDataFrame Transformado (entrenamiento - primeras filas):\n", X_train_transformed.head())
except KeyError:
    print("No se pudo encontrar el paso 'columntransformer'. Verifica los nombres de los pasos.")
except Exception as e:
    print(f"Error al transformar datos de entrenamiento: {e}")


# Predecir
predictions = model_pipeline.predict(X_test)

# Evaluar
accuracy = accuracy_score(y_test, predictions)
print(f"\nPipeline Accuracy: {accuracy:.4f}")

# Inspeccionar pasos (opcional)
print("\nPasos del Pipeline:", model_pipeline.steps)
# Acceder a transformadores dentro de ColumnTransformer
try:
    ct_step = model_pipeline.named_steps['columntransformer']
    print("\nTransformadores del Preprocesador:", ct_step.transformers_)
    # Acceder al OneHotEncoder para ver categorías
    onehot_encoder = ct_step.named_transformers_['cat'].named_steps['onehotencoder'] # Acceder por nombre
    print("\nCategorías OneHot:", onehot_encoder.categories_)
except KeyError:
     print("No se pudo acceder a los transformadores internos. Verifica los nombres.")
except Exception as e:
     print(f"Error al inspeccionar pasos internos: {e}")

\`\`\`

**Consejos:**
*   Usa \`make_pipeline\` y \`make_column_transformer\` / \`make_column_selector\` para un código más conciso y menos propenso a errores de tipeo en nombres.
*   Configura \`.set_output(transform='pandas')\` en tu ColumnTransformer (y opcionalmente en otros transformadores) para que la salida de las transformaciones siga siendo un DataFrame de Pandas, facilitando la inspección.
*   Los Pipelines son totalmente compatibles con \`GridSearchCV\` y \`RandomizedSearchCV\`. Puedes definir hiperparámetros para pasos específicos usando la sintaxis \`nombrepaso__parametro\` (ej. \`'logisticregression__C'\`). Los nombres de los pasos por defecto si usas make_pipeline son los nombres de las clases en minúsculas.

Dominar Pipelines y ColumnTransformer es esencial para escribir código de ML limpio, eficiente y menos propenso a errores con datos del mundo real.`,
        quizId: "7-2",
        learningPath: [
            "Repaso Pipeline: Encadenamiento secuencial",
            "Alternativa Sintáctica: `make_pipeline`",
            "Beneficio 1: Concisión del Código",
            "Beneficio 2: Prevención de Data Leakage en CV/Hyperparameter Tuning",
            "Beneficio 3: Conveniencia (fit/predict único)",
            "Beneficio 4: Facilidad de Despliegue",
            "Introducción a ColumnTransformer: Manejo de Columnas Heterogéneas",
            "Estructura de ColumnTransformer: Lista de Tuplas (nombre, transformer, columnas/selector)",
            "Selección de Columnas: Por Nombre vs. Por Tipo (`make_column_selector`)",
            "Parámetro `remainder`: 'drop' vs 'passthrough'",
            "Parámetro `verbose_feature_names_out`",
            "Integración: ColumnTransformer como Paso Único en un Pipeline",
            "Ejemplo Detallado: Datos Mixtos con Faltantes",
            "Creación de Sub-Pipelines (con `make_pipeline`)",
            "Creación de ColumnTransformer (con `make_column_transformer` y selectores)",
            "Configuración Salida Pandas: `.set_output(transform='pandas')`",
            "Creación del Pipeline Final (con `make_pipeline`)",
            "Entrenamiento y Predicción con el Pipeline Completo",
            "Inspección de Datos Transformados (Salida Pandas)",
            "Inspección de Pasos y Transformadores Internos (`named_steps`, `transformers_`, `named_transformers_`)",
            "Acceso a Parámetros Internos (ej. categorías de OneHotEncoder)",
            "Uso de Pipelines con GridSearchCV/RandomizedSearchCV (sintaxis `__`)",
            "Conclusión: Código limpio, robusto y reproducible",
        ]
      },
      {
        id: "7-3",
        title: "Selección de Modelos y Evaluación Avanzada",
        content: `Más allá de las métricas básicas, Scikit-learn ofrece herramientas sofisticadas para evaluar, comparar y seleccionar los mejores modelos para tu problema.

**Evaluación Robusta con Validación Cruzada:**
*   **\`cross_val_score\`:** Devuelve un array con la puntuación de la métrica especificada para cada fold de la CV. Rápido para obtener una estimación promedio.
*   **\`cross_validate\`:** Más flexible. Permite especificar **múltiples métricas** a calcular simultáneamente y también devuelve información sobre los **tiempos de ajuste y puntuación**, y opcionalmente las puntuaciones en el conjunto de entrenamiento (útil para detectar overfitting).
    \`\`\`python
    from sklearn.model_selection import cross_validate, train_test_split
    from sklearn.ensemble import RandomForestClassifier # Ejemplo
    from sklearn.datasets import make_classification
    from sklearn.preprocessing import StandardScaler
    from sklearn.pipeline import make_pipeline
    import numpy as np # Importar numpy

    X_eval, y_eval = make_classification(n_samples=1000, n_features=20, random_state=42)
    # No necesitamos escalar aquí porque el Pipeline lo hará internamente
    # scaler = StandardScaler()
    # X_scaled = scaler.fit_transform(X_eval)
    X_train_val, X_test, y_train_val, y_test = train_test_split(X_eval, y_eval, test_size=0.2, random_state=42)

    # Usaremos un Pipeline para asegurar el escalado dentro de CV
    # StandardScaler se aplica antes del RandomForest, aunque RF no lo necesite estrictamente,
    # es buena práctica incluir todo el preprocesamiento en el pipeline.
    model_pipeline = make_pipeline(StandardScaler(), RandomForestClassifier(random_state=42, n_estimators=50)) # Menos estimadores para rapidez

    scoring_metrics = ['accuracy', 'precision_macro', 'recall_macro', 'f1_macro', 'roc_auc']

    print("Ejecutando cross_validate...")
    # Usar StratifiedKFold implícitamente pasando cv=5 a un clasificador
    cv_results = cross_validate(model_pipeline, X_train_val, y_train_val,
                                cv=5, # 5-fold CV
                                scoring=scoring_metrics,
                                return_train_score=True, # Calcular métricas también en train
                                n_jobs=-1) # Paralelizar si es posible
    print("cross_validate completado.")

    print("\nResultados Cross-Validate Detallados:")
    for metric in scoring_metrics:
        train_key = f'train_{metric}'
        test_key = f'test_{metric}'
        # Manejar caso donde la métrica no se calculó en train (puede pasar con algunas métricas)
        train_mean = cv_results[train_key].mean() if train_key in cv_results else np.nan
        train_std = cv_results[train_key].std() if train_key in cv_results else np.nan
        test_mean = cv_results[test_key].mean() if test_key in cv_results else np.nan
        test_std = cv_results[test_key].std() if test_key in cv_results else np.nan

        print(f"  Train {metric.upper()}: {train_mean:.4f} (+/- {train_std * 2:.4f})")
        print(f"  Val   {metric.upper()}: {test_mean:.4f} (+/- {test_std * 2:.4f})")

    print(f"  Fit Time: {cv_results['fit_time'].mean():.4f}s")
    print(f"  Score Time: {cv_results['score_time'].mean():.4f}s")
    \`\`\`

**Visualización de Métricas de Clasificación:**
*   **Matriz de Confusión Detallada:**
    *   Permite visualizar directamente TP, TN, FP, FN.
    *   Scikit-learn ofrece \`ConfusionMatrixDisplay\` para graficarla fácilmente. Se genera a partir de las predicciones en el *conjunto de prueba* o un fold de validación.
    \`\`\`python
    from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
    import matplotlib.pyplot as plt

    # Entrenar el modelo final en todo train_val
    model_pipeline.fit(X_train_val, y_train_val)
    predictions_test = model_pipeline.predict(X_test)

    cm = confusion_matrix(y_test, predictions_test)
    # Intentar obtener las clases del modelo si están disponibles
    try:
        display_labels = model_pipeline.classes_
    except AttributeError:
        display_labels = np.unique(y_eval) # Fallback si no tiene .classes_

    disp = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=display_labels)
    fig, ax = plt.subplots(figsize=(6, 6)) # Crear figura y ejes
    disp.plot(cmap=plt.cm.Blues, ax=ax) # Pasar los ejes
    plt.title("Matriz de Confusión (Test Set)")
    # plt.show() # Descomentar para mostrar
    plt.close(fig) # Cerrar la figura
    \`\`\`
*   **Curva ROC (Receiver Operating Characteristic):**
    *   Grafica la Tasa de Verdaderos Positivos (Recall) vs. la Tasa de Falsos Positivos (FPR = FP / (FP + TN)) para diferentes umbrales de clasificación.
    *   Un modelo perfecto estaría en la esquina superior izquierda (TPR=1, FPR=0). La línea diagonal representa un clasificador aleatorio (AUC=0.5).
    *   Útil para comparar modelos independientemente del umbral elegido.
    *   \`RocCurveDisplay\` para graficarla. Requiere las probabilidades predichas (\`predict_proba\`).
*   **Curva Precision-Recall:**
    *   Grafica la Precisión vs. el Recall para diferentes umbrales.
    *   Más informativa que la ROC cuando se trabaja con **clases muy desbalanceadas**, ya que no incluye los Verdaderos Negativos en sus cálculos.
    *   Un modelo perfecto estaría en la esquina superior derecha (Precision=1, Recall=1).
    *   \`PrecisionRecallDisplay\` para graficarla. También requiere \`predict_proba\`.

**Ajuste de Hiperparámetros (Repaso con Enfoque en Evaluación):**
*   \`GridSearchCV\` y \`RandomizedSearchCV\` utilizan CV internamente para evaluar cada combinación.
*   El atributo \`.cv_results_\` contiene un diccionario detallado con las puntuaciones (y tiempos) de cada combinación en cada fold, permitiendo un análisis más profundo del rendimiento y la estabilidad de diferentes configuraciones.
*   Es importante elegir la métrica de \`scoring\` adecuada para la optimización (ej. \`'roc_auc'\` o \`'f1_macro'\` en lugar de \`'accuracy'\` para datos desbalanceados).

**Comparación de Modelos:**
*   Entrena diferentes tipos de modelos (ej. Logistic Regression, SVM, Random Forest, Gradient Boosting) usando el mismo protocolo de CV (preferiblemente \`cross_validate\` con las mismas métricas y los mismos folds de CV para una comparación justa).
*   Compara sus rendimientos promedio y desviaciones estándar en las métricas clave para tu problema. Considera visualizaciones como box plots de las puntuaciones de CV.
*   Considera también otros factores: tiempo de entrenamiento/inferencia, interpretabilidad, complejidad del despliegue.

**Selección Final:**
*   Elige el modelo (y sus hiperparámetros óptimos) que mejor balancee el rendimiento en las métricas objetivo con las restricciones prácticas del proyecto.
*   Finalmente, re-entrena el modelo seleccionado con **todos** los datos de entrenamiento y validación combinados.
*   Evalúa este modelo final una **única vez** en el **conjunto de prueba** reservado para obtener una estimación imparcial de su rendimiento en datos verdaderamente nuevos.`,
        quizId: "7-3",
        learningPath: [
            "Necesidad de Evaluación y Comparación Rigurosa",
            "Validación Cruzada: `cross_val_score` (Repaso)",
            "Validación Cruzada: `cross_validate` (Múltiples Métricas, Tiempos, Train Score)",
            "Ejemplo `cross_validate` con Pipeline",
            "Interpretación de Resultados de `cross_validate`",
            "Visualización: Matriz de Confusión (`ConfusionMatrixDisplay`)",
            "Generación de Matriz de Confusión (sobre Test Set o Fold)",
            "Interpretación de la Matriz de Confusión Visual",
            "Visualización: Curva ROC (`RocCurveDisplay`)",
            "Interpretación de la Curva ROC (TPR vs FPR, AUC)",
            "Requisito `predict_proba` para Curva ROC",
            "Visualización: Curva Precision-Recall (`PrecisionRecallDisplay`)",
            "Interpretación de la Curva PR (Útil en Desbalanceo)",
            "Requisito `predict_proba` para Curva PR",
            "Ajuste de Hiperparámetros: Rol de CV Interna",
            "Análisis de `.cv_results_` en GridSearchCV/RandomizedSearchCV",
            "Importancia de elegir la métrica de `scoring` adecuada",
            "Estrategia para Comparación de Modelos (Mismo Protocolo CV)",
            "Factores Adicionales en Comparación (Tiempo, Interpretabilidad, etc.)",
            "Selección del Modelo Final",
            "Paso Final: Re-entrenamiento con Todos los Datos (Train+Val)",
            "Paso Final: Evaluación ÚNICA en el Test Set",
        ]
      },
       {
         id: "7-4",
         title: "Algoritmos Populares en Scikit-learn",
         content: `Scikit-learn implementa una vasta gama de algoritmos. Exploraremos algunos de los más utilizados y efectivos:

**1. Métodos de Ensamblado (Ensemble Methods):**
Combinan las predicciones de múltiples modelos base (generalmente árboles de decisión) para obtener un rendimiento mejor y más robusto que cualquier modelo individual.
*   **Random Forest (Bosque Aleatorio):**
    *   **Concepto:** Construye múltiples árboles de decisión durante el entrenamiento. Cada árbol se entrena con una **muestra bootstrap** de los datos (muestreo con reemplazo) y, en cada nodo, considera solo un **subconjunto aleatorio de características** para decidir la mejor división.
    *   **Predicción:** Para clasificación, la predicción final es la clase mayoritaria votada por todos los árboles. Para regresión, es el promedio de las predicciones de los árboles.
    *   **Ventajas:** Reduce drásticamente el sobreajuste de los árboles individuales, es robusto a outliers, maneja bien alta dimensionalidad, no requiere escalado. Proporciona "importancia de características" (\`.feature_importances_\`).
    *   **Hiperparámetros Clave:** \`n_estimators\` (número de árboles), \`max_features\` (tamaño del subconjunto de características), \`max_depth\`, \`min_samples_split\`, \`min_samples_leaf\`.
    *   **Clases:** \`RandomForestClassifier\`, \`RandomForestRegressor\`.
*   **Gradient Boosting Machines (GBM):**
    *   **Concepto:** Construye los modelos (generalmente árboles) de forma **secuencial**. Cada nuevo árbol intenta corregir los errores cometidos por la secuencia de árboles anteriores. Se ajusta al *residuo* (la diferencia entre el valor real y la predicción acumulada hasta ese momento).
    *   **Ventajas:** A menudo logran un rendimiento predictivo muy alto (state-of-the-art en datos tabulares).
    *   **Desventajas:** Más sensible a hiperparámetros y al sobreajuste que Random Forest. El entrenamiento es secuencial (más lento). Requiere ajuste cuidadoso de \`learning_rate\`.
    *   **Hiperparámetros Clave:** \`n_estimators\`, \`learning_rate\` (controla la contribución de cada árbol), \`max_depth\`, \`subsample\` (fracción de datos para entrenar cada árbol).
    *   **Implementaciones Populares (y más rápidas/optimizadas):**
        *   **XGBoost:** Implementación muy optimizada con regularización, manejo de valores faltantes, paralelización. (Librería externa: \`pip install xgboost\`).
        *   **LightGBM:** Otra implementación muy rápida, especialmente para datasets grandes, usa histogramas y crecimiento de árbol por hoja (leaf-wise). (Librería externa: \`pip install lightgbm\`).
        *   **Scikit-learn:** \`GradientBoostingClassifier\`, \`GradientBoostingRegressor\`, y \`HistGradientBoostingClassifier/Regressor\` (inspirado en LightGBM, más rápido que el básico).

**2. Support Vector Machines (SVM) - Repaso Enfocado:**
*   **Fortalezas:** Muy efectivo en espacios de alta dimensión, bueno para límites de decisión no lineales (con kernels como RBF), robusto cuando el número de dimensiones es mayor al de muestras.
*   **Debilidades:** Sensible al escalado y a la elección de hiperparámetros (\`C\`, \`kernel\`, \`gamma\`). Puede ser lento en datasets muy grandes (complejidad O(n²)-O(n³)).
*   **Cuándo Considerarlo:** Problemas de clasificación complejos, especialmente si otros modelos lineales no funcionan bien y los datos no son excesivamente grandes. Ideal para datos con márgenes claros.

**3. Modelos Lineales Generalizados (GLM):**
*   **Regresión Lineal:** (Ya vista) Para objetivos continuos, asume errores normales.
*   **Regularización (para evitar overfitting y manejar colinealidad):**
    *   **Ridge (\`Ridge\`, \`RidgeCV\`):** Penalización L2. Encoge coeficientes. Buena para multicolinealidad. Hiperparámetro: \`alpha\`. \`RidgeCV\` incluye CV para encontrar alpha.
    *   **Lasso (\`Lasso\`, \`LassoCV\`):** Penalización L1. Puede llevar coeficientes a cero (selección de características). Hiperparámetro: \`alpha\`. \`LassoCV\` incluye CV.
    *   **ElasticNet (\`ElasticNet\`, \`ElasticNetCV\`):** Combina L1 y L2. Hiperparámetros: \`alpha\`, \`l1_ratio\`. \`ElasticNetCV\` incluye CV.
*   **Regresión Logística (\`LogisticRegression\`, \`LogisticRegressionCV\`):** Para clasificación binaria (o multiclase con OvR/Multinomial). Hiperparámetro de regularización: \`C\` (inverso de alpha). \`LogisticRegressionCV\` incluye CV.
*   **Otros:** Naive Bayes (\`GaussianNB\`, \`MultinomialNB\`, \`BernoulliNB\` - clasificadores probabilísticos rápidos basados en el teorema de Bayes con supuestos de independencia), K-Nearest Neighbors (\`KNeighborsClassifier\`, \`KNeighborsRegressor\` - basado en la cercanía a vecinos, no paramétrico).

**Ejemplo Comparativo (Conceptual):**
\`\`\`python
from sklearn.linear_model import LogisticRegressionCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold, train_test_split
from sklearn.datasets import make_classification
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np # Importar numpy

# Asumiendo X_comp, y_comp son nuestros datos
X_comp, y_comp = make_classification(n_samples=1000, n_features=20, random_state=42)
X_train_val, X_test, y_train_val, y_test = train_test_split(X_comp, y_comp, test_size=0.2, random_state=42)

# Definir modelos (algunos dentro de pipelines para escalado)
# Usar pipelines asegura que el escalado se haga correctamente dentro de CV para modelos sensibles
pipe_logistic = make_pipeline(StandardScaler(), LogisticRegressionCV(cv=5, random_state=42, max_iter=1000))
pipe_knn = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)) # K necesita ajuste
pipe_svm = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1, gamma='scale', random_state=42)) # C, gamma necesitan ajuste
model_rf = RandomForestClassifier(n_estimators=100, random_state=42) # RF no necesita escalado

models = {
    "LogisticReg": pipe_logistic,
    "KNN": pipe_knn,
    "SVM_RBF": pipe_svm,
    "RandomForest": model_rf
}

cv_strategy = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
results = {}

print("Comparando modelos con CV (Accuracy)...")
for name, model in models.items():
    scores = cross_val_score(model, X_train_val, y_train_val, cv=cv_strategy, scoring='accuracy', n_jobs=-1)
    results[name] = scores
    print(f"{name}: {scores.mean():.4f} (+/- {scores.std() * 2:.4f})")

# Visualización de resultados con boxplots
results_df = pd.DataFrame(results)
plt.figure(figsize=(10, 6))
results_df.boxplot(grid=False) # grid=False para estilo más limpio
plt.title("Comparación de Modelos (Accuracy CV)")
plt.ylabel("Accuracy")
plt.tight_layout()
# plt.show() # Descomentar para mostrar
plt.close() # Cerrar figura

\`\`\`

**Consideraciones al Elegir:**
No hay un "mejor" algoritmo universal. La elección depende de:
*   El tipo de problema (regresión, clasificación, clustering).
*   El tamaño y dimensionalidad de los datos.
*   La linealidad de las relaciones.
*   La necesidad de interpretabilidad.
*   El tiempo de entrenamiento/inferencia permitido.
*   Los recursos computacionales disponibles.

A menudo, se prueban varios algoritmos (idealmente después de ajustar hiperparámetros para cada uno) y se selecciona el que mejor funciona (evaluado mediante CV) para el problema específico.`,
         quizId: "7-4",
         learningPath: [
             "Introducción a Métodos de Ensamblado: Combinar Modelos",
             "Ensamblado: Random Forest - Concepto (Bootstrap + Subconjunto Features)",
             "Random Forest: Proceso de Predicción (Voto/Promedio)",
             "Random Forest: Ventajas (Reduce Overfitting, Robustez, Importancia Features)",
             "Random Forest: Hiperparámetros Clave (`n_estimators`, `max_features`, etc.)",
             "Random Forest: Clases Scikit-learn",
             "Ensamblado: Gradient Boosting - Concepto (Secuencial, Corrección Errores/Residuos)",
             "Gradient Boosting: Ventajas (Alto Rendimiento)",
             "Gradient Boosting: Desventajas (Sensibilidad, Lentitud, Tuning LR)",
             "Gradient Boosting: Hiperparámetros Clave (`n_estimators`, `learning_rate`, etc.)",
             "GBM: Implementaciones Optimizadas (XGBoost, LightGBM - Mención)",
             "GBM: Clases Scikit-learn (`GradientBoostingClassifier`, `HistGradientBoostingClassifier`)",
             "SVM: Repaso Fortalezas (Alta Dimensión, No Linealidad con Kernels)",
             "SVM: Repaso Debilidades (Escalado, Hiperparámetros, Lentitud)",
             "SVM: Cuándo Considerarlo",
             "Modelos Lineales: Repaso Regresión Lineal",
             "Modelos Lineales: Regularización - Propósito (Overfitting, Colinealidad)",
             "Regularización: Ridge (L2) - Concepto y Efecto (`Ridge`, `RidgeCV`)",
             "Regularización: Lasso (L1) - Concepto y Efecto (Selección Features, `Lasso`, `LassoCV`)",
             "Regularización: ElasticNet (L1+L2, `ElasticNet`, `ElasticNetCV`)",
             "Hiperparámetro `alpha` en Regularización",
             "Modelos Lineales: Repaso Regresión Logística (`LogisticRegression`, `LogisticRegressionCV`)",
             "Otros Modelos: Naive Bayes (Tipos, Ventajas)",
             "Otros Modelos: K-Nearest Neighbors (Concepto, Ventajas/Desventajas)",
             "Ejemplo Comparativo Conceptual (Importancia de CV y Pipelines)",
             "Visualización de Comparación (Boxplots)",
             "Consideraciones Generales para Elegir Algoritmo",
             "Factores Clave: Problema, Datos, Linealidad, Interpretabilidad, Tiempo",
             "Práctica Común: Probar Múltiples Modelos (con Hiperparámetros Ajustados)",
         ]
       },
    ],
};
