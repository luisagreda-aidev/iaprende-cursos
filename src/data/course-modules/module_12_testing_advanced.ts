import type { Module } from '@/data/modules';

export const module_12_testing_advanced: Module = {
  id: "12",
  title: "Módulo 12: Testing y Validación Avanzada en ML",
  description: "Técnicas avanzadas de testing, validación cruzada, detección de overfitting y mejores prácticas para modelos robustos.",
  category: "Testing y Validación",
  difficulty: "Avanzado",
  lessons: [
    {
      id: "12-1",
      title: "Estrategias de Validación Cruzada Avanzada",
      content: `La validación cruzada es fundamental para evaluar la robustez de nuestros modelos de ML. Más allá del simple train/test split, existen técnicas sofisticadas que nos permiten obtener estimaciones más confiables del rendimiento.

**1. K-Fold Cross-Validation:**
La técnica más común divide los datos en K particiones (folds). El modelo se entrena K veces, usando K-1 folds para entrenamiento y 1 fold para validación.

\`\`\`python
from sklearn.model_selection import cross_val_score, KFold
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
import numpy as np

# Crear datos de ejemplo
X, y = make_classification(n_samples=1000, n_features=20, n_informative=10, random_state=42)

# Configurar K-Fold
kfold = KFold(n_splits=5, shuffle=True, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)

# Realizar validación cruzada
scores = cross_val_score(model, X, y, cv=kfold, scoring='accuracy')
print(f"Accuracy scores: {scores}")
print(f"Mean accuracy: {scores.mean():.4f} (+/- {scores.std() * 2:.4f})")
\`\`\`

**2. Stratified K-Fold:**
Mantiene la proporción de clases en cada fold, especialmente importante para datasets desbalanceados.

\`\`\`python
from sklearn.model_selection import StratifiedKFold

# Para datasets desbalanceados
stratified_kfold = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
stratified_scores = cross_val_score(model, X, y, cv=stratified_kfold, scoring='accuracy')
print(f"Stratified CV scores: {stratified_scores}")
\`\`\`

**3. Time Series Cross-Validation:**
Para datos temporales, no podemos usar validación aleatoria ya que violaría la naturaleza temporal.

\`\`\`python
from sklearn.model_selection import TimeSeriesSplit
import pandas as pd

# Simular datos temporales
dates = pd.date_range('2020-01-01', periods=1000, freq='D')
ts_data = np.random.randn(1000, 5)
ts_target = np.random.randint(0, 2, 1000)

# Time Series Split
tscv = TimeSeriesSplit(n_splits=5)
ts_scores = cross_val_score(model, ts_data, ts_target, cv=tscv, scoring='accuracy')
print(f"Time Series CV scores: {ts_scores}")
\`\`\`

**4. Leave-One-Out Cross-Validation (LOOCV):**
Útil para datasets muy pequeños, pero computacionalmente costoso.

\`\`\`python
from sklearn.model_selection import LeaveOneOut

# Solo para datasets pequeños
if len(X) <= 100:  # Ejemplo con subset pequeño
    X_small, y_small = X[:50], y[:50]
    loo = LeaveOneOut()
    loo_scores = cross_val_score(model, X_small, y_small, cv=loo, scoring='accuracy')
    print(f"LOOCV mean accuracy: {loo_scores.mean():.4f}")
\`\`\`

**5. Nested Cross-Validation:**
Para selección de hiperparámetros sin sesgo optimista.

\`\`\`python
from sklearn.model_selection import GridSearchCV
from sklearn.svm import SVC

# CV anidada para selección de hiperparámetros
param_grid = {'C': [0.1, 1, 10], 'gamma': [0.001, 0.01, 0.1]}
inner_cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)
outer_cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

# Grid search con CV interna
clf = GridSearchCV(SVC(), param_grid, cv=inner_cv, scoring='accuracy')

# CV externa para evaluación no sesgada
nested_scores = cross_val_score(clf, X, y, cv=outer_cv, scoring='accuracy')
print(f"Nested CV scores: {nested_scores}")
print(f"Nested CV mean: {nested_scores.mean():.4f}")
\`\`\`

**Mejores Prácticas:**
- Usa Stratified K-Fold para clasificación
- Para regresión, K-Fold estándar es suficiente
- Para series temporales, siempre usa TimeSeriesSplit
- Nested CV es esencial cuando optimizas hiperparámetros
- K=5 o K=10 son valores comunes y efectivos`,
      quizId: "12-1",
      learningPath: [
        "Limitaciones del simple train/test split",
        "K-Fold Cross-Validation: Concepto y implementación",
        "Stratified K-Fold para datasets desbalanceados",
        "Time Series Cross-Validation para datos temporales",
        "Leave-One-Out CV para datasets pequeños",
        "Nested Cross-Validation para selección de hiperparámetros",
        "Comparación de diferentes estrategias de CV",
        "Mejores prácticas según el tipo de problema",
        "Interpretación de resultados de CV",
        "Cuándo usar cada técnica"
      ]
    },
    {
      id: "12-2",
      title: "Detección y Prevención de Overfitting",
      content: `El overfitting es uno de los problemas más comunes en ML. Un modelo que hace overfitting memoriza los datos de entrenamiento pero falla en generalizar a nuevos datos.

**1. Identificación de Overfitting:**

\`\`\`python
import matplotlib.pyplot as plt
from sklearn.model_selection import validation_curve
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification

# Crear datos
X, y = make_classification(n_samples=500, n_features=20, n_informative=10, 
                          noise=0.1, random_state=42)

# Curva de validación para detectar overfitting
param_range = [1, 5, 10, 20, 50, 100, 200]
train_scores, val_scores = validation_curve(
    RandomForestClassifier(random_state=42), X, y,
    param_name='n_estimators', param_range=param_range,
    cv=5, scoring='accuracy'
)

# Calcular medias y desviaciones
train_mean = train_scores.mean(axis=1)
train_std = train_scores.std(axis=1)
val_mean = val_scores.mean(axis=1)
val_std = val_scores.std(axis=1)

# Visualizar
plt.figure(figsize=(10, 6))
plt.plot(param_range, train_mean, 'o-', color='blue', label='Training accuracy')
plt.fill_between(param_range, train_mean - train_std, train_mean + train_std, alpha=0.1, color='blue')
plt.plot(param_range, val_mean, 'o-', color='red', label='Validation accuracy')
plt.fill_between(param_range, val_mean - val_std, val_mean + val_std, alpha=0.1, color='red')
plt.xlabel('Number of Estimators')
plt.ylabel('Accuracy')
plt.legend()
plt.title('Validation Curve - Detecting Overfitting')
plt.show()

print("Signos de overfitting:")
print("- Training accuracy >> Validation accuracy")
print("- Gap creciente entre training y validation")
\`\`\`

**2. Curvas de Aprendizaje:**
Muestran cómo cambia el rendimiento con el tamaño del dataset.

\`\`\`python
from sklearn.model_selection import learning_curve

# Generar curvas de aprendizaje
train_sizes, train_scores_lc, val_scores_lc = learning_curve(
    RandomForestClassifier(n_estimators=100, random_state=42),
    X, y, cv=5, n_jobs=-1,
    train_sizes=np.linspace(0.1, 1.0, 10),
    scoring='accuracy'
)

# Calcular medias
train_mean_lc = train_scores_lc.mean(axis=1)
train_std_lc = train_scores_lc.std(axis=1)
val_mean_lc = val_scores_lc.mean(axis=1)
val_std_lc = val_scores_lc.std(axis=1)

# Visualizar
plt.figure(figsize=(10, 6))
plt.plot(train_sizes, train_mean_lc, 'o-', color='blue', label='Training score')
plt.fill_between(train_sizes, train_mean_lc - train_std_lc, 
                 train_mean_lc + train_std_lc, alpha=0.1, color='blue')
plt.plot(train_sizes, val_mean_lc, 'o-', color='red', label='Validation score')
plt.fill_between(train_sizes, val_mean_lc - val_std_lc, 
                 val_mean_lc + val_std_lc, alpha=0.1, color='red')
plt.xlabel('Training Set Size')
plt.ylabel('Accuracy')
plt.legend()
plt.title('Learning Curves')
plt.show()
\`\`\`

**3. Técnicas de Regularización:**

**L1 y L2 Regularization:**
\`\`\`python
from sklearn.linear_model import Ridge, Lasso, ElasticNet
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

# Preparar datos
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Ridge (L2) - Reduce magnitud de coeficientes
ridge = Ridge(alpha=1.0)
ridge.fit(X_scaled, y)

# Lasso (L1) - Puede hacer coeficientes exactamente 0
lasso = Lasso(alpha=0.1)
lasso.fit(X_scaled, y)

# ElasticNet - Combina L1 y L2
elastic = ElasticNet(alpha=0.1, l1_ratio=0.5)
elastic.fit(X_scaled, y)

print(f"Ridge coeficientes no-cero: {np.sum(ridge.coef_ != 0)}")
print(f"Lasso coeficientes no-cero: {np.sum(lasso.coef_ != 0)}")
print(f"ElasticNet coeficientes no-cero: {np.sum(elastic.coef_ != 0)}")
\`\`\`

**4. Early Stopping:**
Para modelos iterativos como redes neuronales.

\`\`\`python
from sklearn.neural_network import MLPClassifier

# MLP con early stopping
mlp = MLPClassifier(
    hidden_layer_sizes=(100, 50),
    early_stopping=True,
    validation_fraction=0.2,
    n_iter_no_change=10,
    random_state=42
)

mlp.fit(X_scaled, y)
print(f"Número de iteraciones: {mlp.n_iter_}")
print(f"Loss final: {mlp.loss_:.4f}")
\`\`\`

**5. Dropout (para redes neuronales):**
\`\`\`python
# Ejemplo conceptual - en práctica usarías TensorFlow/PyTorch
# MLPClassifier no tiene dropout nativo, pero el concepto es:
# Durante entrenamiento, aleatoriamente "apagar" neuronas
# Esto previene que el modelo dependa demasiado de neuronas específicas
\`\`\`

**6. Ensemble Methods:**
Combinan múltiples modelos para reducir overfitting.

\`\`\`python
from sklearn.ensemble import BaggingClassifier, VotingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC

# Bagging - Reduce varianza
bagging = BaggingClassifier(
    base_estimator=DecisionTreeClassifier(),
    n_estimators=10,
    random_state=42
)

# Voting - Combina diferentes algoritmos
voting = VotingClassifier([
    ('rf', RandomForestClassifier(n_estimators=50, random_state=42)),
    ('svm', SVC(probability=True, random_state=42)),
    ('tree', DecisionTreeClassifier(random_state=42))
], voting='soft')

# Evaluar
bagging_scores = cross_val_score(bagging, X, y, cv=5)
voting_scores = cross_val_score(voting, X, y, cv=5)

print(f"Bagging CV score: {bagging_scores.mean():.4f}")
print(f"Voting CV score: {voting_scores.mean():.4f}")
\`\`\`

**Estrategias de Prevención:**
1. **Más datos:** La mejor defensa contra overfitting
2. **Regularización:** L1, L2, Dropout
3. **Cross-validation:** Para evaluación honesta
4. **Feature selection:** Eliminar características irrelevantes
5. **Early stopping:** Para modelos iterativos
6. **Ensemble methods:** Combinar múltiples modelos`,
      quizId: "12-2",
      learningPath: [
        "Definición y síntomas de overfitting",
        "Validation curves para detectar overfitting",
        "Learning curves y su interpretación",
        "Regularización L1 (Lasso) y L2 (Ridge)",
        "ElasticNet: Combinando L1 y L2",
        "Early stopping en modelos iterativos",
        "Dropout para redes neuronales",
        "Ensemble methods: Bagging y Voting",
        "Feature selection para reducir complejidad",
        "Estrategias preventivas generales",
        "Cuándo aplicar cada técnica"
      ]
    },
    {
      id: "12-3",
      title: "Testing de Modelos en Producción",
      content: `Llevar un modelo de ML a producción requiere estrategias de testing específicas para asegurar que funcione correctamente en el mundo real.

**1. A/B Testing para Modelos de ML:**

\`\`\`python
import numpy as np
import pandas as pd
from scipy import stats

class ABTestFramework:
    def __init__(self, control_model, treatment_model):
        self.control_model = control_model
        self.treatment_model = treatment_model
        self.control_results = []
        self.treatment_results = []
    
    def run_test(self, X_test, y_test, traffic_split=0.5):
        """Simula A/B test dividiendo tráfico entre modelos"""
        n_samples = len(X_test)
        n_control = int(n_samples * traffic_split)
        
        # Dividir datos aleatoriamente
        indices = np.random.permutation(n_samples)
        control_idx = indices[:n_control]
        treatment_idx = indices[n_control:]
        
        # Evaluar cada modelo en su subset
        control_pred = self.control_model.predict(X_test[control_idx])
        treatment_pred = self.treatment_model.predict(X_test[treatment_idx])
        
        # Calcular métricas
        control_accuracy = (control_pred == y_test[control_idx]).mean()
        treatment_accuracy = (treatment_pred == y_test[treatment_idx]).mean()
        
        self.control_results.append(control_accuracy)
        self.treatment_results.append(treatment_accuracy)
        
        return control_accuracy, treatment_accuracy
    
    def statistical_significance(self, alpha=0.05):
        """Test de significancia estadística"""
        if len(self.control_results) < 2:
            return False, 0.0
        
        # T-test para comparar medias
        t_stat, p_value = stats.ttest_ind(self.control_results, self.treatment_results)
        is_significant = p_value < alpha
        
        return is_significant, p_value

# Ejemplo de uso
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import make_classification

X, y = make_classification(n_samples=1000, n_features=20, random_state=42)
X_train, X_test = X[:800], X[800:]
y_train, y_test = y[:800], y[800:]

# Modelos a comparar
control_model = LogisticRegression(random_state=42)
treatment_model = RandomForestClassifier(n_estimators=100, random_state=42)

control_model.fit(X_train, y_train)
treatment_model.fit(X_train, y_train)

# Ejecutar A/B test
ab_test = ABTestFramework(control_model, treatment_model)

# Simular múltiples días de testing
for day in range(10):
    control_acc, treatment_acc = ab_test.run_test(X_test, y_test)
    print(f"Día {day+1}: Control={control_acc:.4f}, Treatment={treatment_acc:.4f}")

# Verificar significancia
is_sig, p_value = ab_test.statistical_significance()
print(f"\\nResultado estadísticamente significativo: {is_sig}")
print(f"P-value: {p_value:.4f}")
\`\`\`

**2. Shadow Mode Testing:**
Ejecutar el nuevo modelo en paralelo sin afectar decisiones.

\`\`\`python
class ShadowModeTest:
    def __init__(self, production_model, shadow_model):
        self.production_model = production_model
        self.shadow_model = shadow_model
        self.shadow_logs = []
    
    def predict(self, X):
        """Predicción en modo shadow"""
        # Predicción de producción (la que se usa)
        prod_prediction = self.production_model.predict(X)
        
        # Predicción shadow (solo para logging)
        try:
            shadow_prediction = self.shadow_model.predict(X)
            
            # Log para análisis posterior
            self.shadow_logs.append({
                'timestamp': pd.Timestamp.now(),
                'production_pred': prod_prediction,
                'shadow_pred': shadow_prediction,
                'input_features': X.tolist() if hasattr(X, 'tolist') else X
            })
        except Exception as e:
            print(f"Error en modelo shadow: {e}")
        
        return prod_prediction
    
    def analyze_shadow_performance(self, y_true):
        """Analizar rendimiento del modelo shadow"""
        if not self.shadow_logs:
            return None
        
        df_logs = pd.DataFrame(self.shadow_logs)
        
        # Comparar predicciones
        prod_accuracy = (df_logs['production_pred'] == y_true).mean()
        shadow_accuracy = (df_logs['shadow_pred'] == y_true).mean()
        
        # Análisis de discrepancias
        disagreements = (df_logs['production_pred'] != df_logs['shadow_pred']).sum()
        disagreement_rate = disagreements / len(df_logs)
        
        return {
            'production_accuracy': prod_accuracy,
            'shadow_accuracy': shadow_accuracy,
            'disagreement_rate': disagreement_rate,
            'total_predictions': len(df_logs)
        }

# Ejemplo de uso
shadow_test = ShadowModeTest(control_model, treatment_model)

# Simular predicciones en producción
for i in range(50):
    sample = X_test[i:i+1]
    prediction = shadow_test.predict(sample)

# Analizar resultados
results = shadow_test.analyze_shadow_performance(y_test[:50])
print("Resultados Shadow Mode:")
for key, value in results.items():
    print(f"{key}: {value}")
\`\`\`

**3. Canary Deployments:**
Despliegue gradual del nuevo modelo.

\`\`\`python
class CanaryDeployment:
    def __init__(self, old_model, new_model):
        self.old_model = old_model
        self.new_model = new_model
        self.canary_percentage = 0
        self.metrics_log = []
    
    def set_canary_percentage(self, percentage):
        """Ajustar porcentaje de tráfico al nuevo modelo"""
        self.canary_percentage = max(0, min(100, percentage))
        print(f"Canary traffic set to {self.canary_percentage}%")
    
    def predict(self, X):
        """Predicción con canary deployment"""
        # Decidir qué modelo usar basado en porcentaje
        use_new_model = np.random.random() < (self.canary_percentage / 100)
        
        if use_new_model:
            prediction = self.new_model.predict(X)
            model_used = 'new'
        else:
            prediction = self.old_model.predict(X)
            model_used = 'old'
        
        # Log para monitoreo
        self.metrics_log.append({
            'timestamp': pd.Timestamp.now(),
            'model_used': model_used,
            'prediction': prediction
        })
        
        return prediction
    
    def get_usage_stats(self):
        """Estadísticas de uso de modelos"""
        if not self.metrics_log:
            return {}
        
        df = pd.DataFrame(self.metrics_log)
        usage_stats = df['model_used'].value_counts(normalize=True) * 100
        
        return usage_stats.to_dict()

# Ejemplo de canary deployment
canary = CanaryDeployment(control_model, treatment_model)

# Incrementar gradualmente el tráfico
canary_percentages = [5, 10, 25, 50, 100]

for percentage in canary_percentages:
    canary.set_canary_percentage(percentage)
    
    # Simular predicciones
    for _ in range(20):
        sample = X_test[np.random.randint(0, len(X_test)):np.random.randint(0, len(X_test))+1]
        canary.predict(sample)
    
    # Verificar distribución
    stats = canary.get_usage_stats()
    print(f"Usage stats at {percentage}%: {stats}")
    print()
\`\`\`

**4. Monitoring y Alertas:**

\`\`\`python
class ModelMonitor:
    def __init__(self, model, baseline_metrics):
        self.model = model
        self.baseline_metrics = baseline_metrics
        self.current_metrics = []
        self.alerts = []
    
    def log_prediction(self, X, y_true, prediction):
        """Log predicción para monitoreo"""
        accuracy = (prediction == y_true).mean() if hasattr(y_true, '__len__') else int(prediction == y_true)
        
        self.current_metrics.append({
            'timestamp': pd.Timestamp.now(),
            'accuracy': accuracy,
            'prediction_confidence': getattr(self.model, 'predict_proba', lambda x: [0.5])(X).max() if hasattr(self.model, 'predict_proba') else 0.5
        })
    
    def check_drift(self, threshold=0.05):
        """Detectar drift en rendimiento"""
        if len(self.current_metrics) < 10:
            return False
        
        recent_accuracy = np.mean([m['accuracy'] for m in self.current_metrics[-10:]])
        baseline_accuracy = self.baseline_metrics.get('accuracy', 0.8)
        
        drift_detected = abs(recent_accuracy - baseline_accuracy) > threshold
        
        if drift_detected:
            alert = {
                'type': 'performance_drift',
                'timestamp': pd.Timestamp.now(),
                'current_accuracy': recent_accuracy,
                'baseline_accuracy': baseline_accuracy,
                'drift_magnitude': abs(recent_accuracy - baseline_accuracy)
            }
            self.alerts.append(alert)
            print(f"ALERT: Performance drift detected! Current: {recent_accuracy:.4f}, Baseline: {baseline_accuracy:.4f}")
        
        return drift_detected
    
    def get_alerts(self):
        """Obtener alertas recientes"""
        return self.alerts

# Ejemplo de monitoreo
baseline = {'accuracy': 0.85}
monitor = ModelMonitor(control_model, baseline)

# Simular degradación gradual
for i in range(50):
    # Simular datos que se degradan con el tiempo
    noise_level = i * 0.01  # Incrementar ruido
    X_noisy = X_test[i:i+1] + np.random.normal(0, noise_level, X_test[i:i+1].shape)
    
    pred = control_model.predict(X_noisy)
    monitor.log_prediction(X_noisy, y_test[i:i+1], pred)
    
    # Verificar drift cada 10 predicciones
    if i % 10 == 0:
        monitor.check_drift()

print(f"\\nTotal alerts generated: {len(monitor.get_alerts())}")
\`\`\`

**Mejores Prácticas para Testing en Producción:**
1. **Empezar con shadow mode** antes de A/B testing
2. **Usar canary deployments** para rollouts graduales
3. **Monitorear continuamente** métricas clave
4. **Tener rollback plans** listos
5. **Documentar todos los experimentos**
6. **Establecer alertas automáticas** para drift detection`,
      quizId: "12-3",
      learningPath: [
        "Diferencias entre testing offline y online",
        "A/B Testing: Diseño y implementación",
        "Significancia estadística en A/B tests",
        "Shadow Mode Testing: Concepto y ventajas",
        "Implementación de shadow mode",
        "Canary Deployments: Rollout gradual",
        "Estrategias de incremento de tráfico",
        "Monitoring en tiempo real",
        "Detección de drift de rendimiento",
        "Sistemas de alertas automáticas",
        "Rollback strategies",
        "Mejores prácticas para producción"
      ]
    },
    {
      id: "12-4",
      title: "Testing de Fairness y Bias en Modelos",
      content: `Los modelos de ML pueden perpetuar o amplificar sesgos existentes en los datos. Es crucial testear y mitigar estos problemas para crear sistemas justos y éticos.

**1. Detección de Bias en Datasets:**

\`\`\`python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, confusion_matrix
import matplotlib.pyplot as plt
import seaborn as sns

# Crear dataset sintético con bias
np.random.seed(42)
n_samples = 1000

# Simular datos demográficos
gender = np.random.choice(['M', 'F'], n_samples, p=[0.6, 0.4])
age = np.random.normal(35, 10, n_samples)
education = np.random.choice(['High School', 'Bachelor', 'Master', 'PhD'], 
                           n_samples, p=[0.4, 0.3, 0.2, 0.1])

# Crear features correlacionadas con demografía (simulando bias)
income = np.where(gender == 'M', 
                 np.random.normal(60000, 15000, n_samples),
                 np.random.normal(50000, 12000, n_samples))

# Target con bias implícito
loan_approval = np.where(
    (gender == 'M') & (income > 55000), 
    np.random.choice([0, 1], n_samples, p=[0.2, 0.8]),
    np.random.choice([0, 1], n_samples, p=[0.6, 0.4])
)

# Crear DataFrame
df = pd.DataFrame({
    'gender': gender,
    'age': age,
    'education': education,
    'income': income,
    'loan_approval': loan_approval
})

# Análisis exploratorio de bias
print("Distribución por género:")
print(df.groupby('gender')['loan_approval'].agg(['mean', 'count']))

print("\\nDistribución por educación:")
print(df.groupby('education')['loan_approval'].agg(['mean', 'count']))

# Visualizar bias
plt.figure(figsize=(12, 4))

plt.subplot(1, 2, 1)
approval_by_gender = df.groupby('gender')['loan_approval'].mean()
approval_by_gender.plot(kind='bar')
plt.title('Tasa de Aprobación por Género')
plt.ylabel('Tasa de Aprobación')

plt.subplot(1, 2, 2)
plt.scatter(df[df['gender']=='M']['income'], df[df['gender']=='M']['loan_approval'], 
           alpha=0.5, label='Masculino', color='blue')
plt.scatter(df[df['gender']=='F']['income'], df[df['gender']=='F']['loan_approval'], 
           alpha=0.5, label='Femenino', color='red')
plt.xlabel('Ingreso')
plt.ylabel('Aprobación de Préstamo')
plt.legend()
plt.title('Ingreso vs Aprobación por Género')
plt.tight_layout()
plt.show()
\`\`\`

**2. Métricas de Fairness:**

\`\`\`python
class FairnessMetrics:
    def __init__(self, y_true, y_pred, sensitive_attribute):
        self.y_true = y_true
        self.y_pred = y_pred
        self.sensitive_attribute = sensitive_attribute
        self.groups = np.unique(sensitive_attribute)
    
    def demographic_parity(self):
        """Paridad demográfica: P(Y_pred=1|A=a) debe ser igual para todos los grupos"""
        group_rates = {}
        for group in self.groups:
            mask = self.sensitive_attribute == group
            positive_rate = self.y_pred[mask].mean()
            group_rates[group] = positive_rate
        
        # Calcular diferencia máxima
        rates = list(group_rates.values())
        max_diff = max(rates) - min(rates)
        
        return group_rates, max_diff
    
    def equalized_odds(self):
        """Odds equalizadas: TPR y FPR deben ser iguales entre grupos"""
        group_metrics = {}
        
        for group in self.groups:
            mask = self.sensitive_attribute == group
            y_true_group = self.y_true[mask]
            y_pred_group = self.y_pred[mask]
            
            # True Positive Rate
            tpr = np.sum((y_true_group == 1) & (y_pred_group == 1)) / np.sum(y_true_group == 1)
            # False Positive Rate  
            fpr = np.sum((y_true_group == 0) & (y_pred_group == 1)) / np.sum(y_true_group == 0)
            
            group_metrics[group] = {'TPR': tpr, 'FPR': fpr}
        
        return group_metrics
    
    def equality_of_opportunity(self):
        """Igualdad de oportunidades: TPR debe ser igual entre grupos"""
        group_tpr = {}
        
        for group in self.groups:
            mask = self.sensitive_attribute == group
            y_true_group = self.y_true[mask]
            y_pred_group = self.y_pred[mask]
            
            tpr = np.sum((y_true_group == 1) & (y_pred_group == 1)) / np.sum(y_true_group == 1)
            group_tpr[group] = tpr
        
        # Diferencia máxima en TPR
        tpr_values = list(group_tpr.values())
        max_tpr_diff = max(tpr_values) - min(tpr_values)
        
        return group_tpr, max_tpr_diff

# Preparar datos para modelo
from sklearn.preprocessing import LabelEncoder

# Codificar variables categóricas
le_gender = LabelEncoder()
le_education = LabelEncoder()

X = pd.DataFrame({
    'gender_encoded': le_gender.fit_transform(df['gender']),
    'age': df['age'],
    'education_encoded': le_education.fit_transform(df['education']),
    'income': df['income']
})

y = df['loan_approval']
sensitive_attr = df['gender']

# Dividir datos
X_train, X_test, y_train, y_test, sens_train, sens_test = train_test_split(
    X, y, sensitive_attr, test_size=0.3, random_state=42
)

# Entrenar modelo
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

# Evaluar fairness
fairness = FairnessMetrics(y_test.values, y_pred, sens_test.values)

# Paridad demográfica
demo_parity, demo_diff = fairness.demographic_parity()
print("Paridad Demográfica:")
for group, rate in demo_parity.items():
    print(f"  {group}: {rate:.4f}")
print(f"Diferencia máxima: {demo_diff:.4f}")

# Igualdad de oportunidades
eq_opp, tpr_diff = fairness.equality_of_opportunity()
print("\\nIgualdad de Oportunidades (TPR):")
for group, tpr in eq_opp.items():
    print(f"  {group}: {tpr:.4f}")
print(f"Diferencia máxima en TPR: {tpr_diff:.4f}")

# Odds equalizadas
eq_odds = fairness.equalized_odds()
print("\\nOdds Equalizadas:")
for group, metrics in eq_odds.items():
    print(f"  {group}: TPR={metrics['TPR']:.4f}, FPR={metrics['FPR']:.4f}")
\`\`\`

**3. Técnicas de Mitigación de Bias:**

**Pre-processing: Balanceo de datos**
\`\`\`python
from sklearn.utils import resample

def balance_dataset(df, target_col, sensitive_col):
    """Balancear dataset por grupo sensible"""
    balanced_dfs = []
    
    # Encontrar el tamaño del grupo más pequeño
    min_size = df.groupby([sensitive_col, target_col]).size().min()
    
    for (sens_val, target_val), group in df.groupby([sensitive_col, target_col]):
        # Submuestrear cada grupo al tamaño mínimo
        balanced_group = resample(group, n_samples=min_size, random_state=42)
        balanced_dfs.append(balanced_group)
    
    return pd.concat(balanced_dfs, ignore_index=True)

# Balancear dataset
df_balanced = balance_dataset(df, 'loan_approval', 'gender')

print("Dataset original:")
print(df.groupby(['gender', 'loan_approval']).size())
print("\\nDataset balanceado:")
print(df_balanced.groupby(['gender', 'loan_approval']).size())
\`\`\`

**In-processing: Fairness-aware algorithms**
\`\`\`python
class FairClassifier:
    def __init__(self, base_classifier, fairness_constraint='demographic_parity'):
        self.base_classifier = base_classifier
        self.fairness_constraint = fairness_constraint
        self.group_thresholds = {}
    
    def fit(self, X, y, sensitive_attr):
        """Entrenar con restricciones de fairness"""
        # Entrenar modelo base
        self.base_classifier.fit(X, y)
        
        # Obtener probabilidades
        if hasattr(self.base_classifier, 'predict_proba'):
            probs = self.base_classifier.predict_proba(X)[:, 1]
        else:
            probs = self.base_classifier.decision_function(X)
        
        # Calcular umbrales por grupo para satisfacer fairness
        groups = np.unique(sensitive_attr)
        
        if self.fairness_constraint == 'demographic_parity':
            # Ajustar umbrales para igualar tasas de predicción positiva
            target_rate = y.mean()  # Tasa global
            
            for group in groups:
                mask = sensitive_attr == group
                group_probs = probs[mask]
                
                # Encontrar umbral que da la tasa objetivo
                threshold = np.percentile(group_probs, (1 - target_rate) * 100)
                self.group_thresholds[group] = threshold
        
        return self
    
    def predict(self, X, sensitive_attr):
        """Predicción con fairness constraints"""
        if hasattr(self.base_classifier, 'predict_proba'):
            probs = self.base_classifier.predict_proba(X)[:, 1]
        else:
            probs = self.base_classifier.decision_function(X)
        
        predictions = np.zeros(len(X))
        
        for group in self.group_thresholds:
            mask = sensitive_attr == group
            threshold = self.group_thresholds[group]
            predictions[mask] = (probs[mask] > threshold).astype(int)
        
        return predictions

# Usar clasificador fair
fair_clf = FairClassifier(RandomForestClassifier(n_estimators=100, random_state=42))
fair_clf.fit(X_train, y_train, sens_train.values)
y_pred_fair = fair_clf.predict(X_test, sens_test.values)

# Comparar fairness
print("Modelo Original:")
fairness_orig = FairnessMetrics(y_test.values, y_pred, sens_test.values)
demo_parity_orig, demo_diff_orig = fairness_orig.demographic_parity()
print(f"Diferencia demográfica: {demo_diff_orig:.4f}")

print("\\nModelo Fair:")
fairness_fair = FairnessMetrics(y_test.values, y_pred_fair, sens_test.values)
demo_parity_fair, demo_diff_fair = fairness_fair.demographic_parity()
print(f"Diferencia demográfica: {demo_diff_fair:.4f}")

# Comparar accuracy
print(f"\\nAccuracy original: {accuracy_score(y_test, y_pred):.4f}")
print(f"Accuracy fair: {accuracy_score(y_test, y_pred_fair):.4f}")
\`\`\`

**4. Post-processing: Calibración de outputs**
\`\`\`python
def calibrate_predictions(y_pred_proba, sensitive_attr, target_rate=None):
    """Calibrar predicciones para igualar tasas entre grupos"""
    if target_rate is None:
        target_rate = 0.5  # Tasa objetivo
    
    calibrated_preds = np.zeros(len(y_pred_proba))
    groups = np.unique(sensitive_attr)
    
    for group in groups:
        mask = sensitive_attr == group
        group_probs = y_pred_proba[mask]
        
        # Calcular umbral para alcanzar tasa objetivo
        threshold = np.percentile(group_probs, (1 - target_rate) * 100)
        calibrated_preds[mask] = (group_probs > threshold).astype(int)
    
    return calibrated_preds

# Ejemplo de calibración post-procesamiento
if hasattr(model, 'predict_proba'):
    y_proba = model.predict_proba(X_test)[:, 1]
    y_pred_calibrated = calibrate_predictions(y_proba, sens_test.values, target_rate=0.4)
    
    print("Post-processing Calibration:")
    fairness_cal = FairnessMetrics(y_test.values, y_pred_calibrated, sens_test.values)
    demo_parity_cal, demo_diff_cal = fairness_cal.demographic_parity()
    print(f"Diferencia demográfica calibrada: {demo_diff_cal:.4f}")
\`\`\`

**Mejores Prácticas para Fairness Testing:**
1. **Identificar atributos sensibles** antes del desarrollo
2. **Analizar bias en datos** durante EDA
3. **Definir métricas de fairness** apropiadas para el contexto
4. **Implementar múltiples estrategias** de mitigación
5. **Monitorear fairness** en producción continuamente
6. **Documentar decisiones** de fairness y trade-offs
7. **Involucrar stakeholders** en definición de fairness`,
      quizId: "12-4",
      learningPath: [
        "Tipos de bias en ML: Histórico, representación, medición",
        "Detección de bias en datasets",
        "Análisis exploratorio para fairness",
        "Métricas de fairness: Paridad demográfica",
        "Métricas de fairness: Igualdad de oportunidades",
        "Métricas de fairness: Odds equalizadas",
        "Pre-processing: Balanceo y re-sampling",
        "In-processing: Algoritmos fair-aware",
        "Post-processing: Calibración de outputs",
        "Trade-offs entre accuracy y fairness",
        "Monitoreo de fairness en producción",
        "Consideraciones éticas y legales"
      ]
    }
  ]
};