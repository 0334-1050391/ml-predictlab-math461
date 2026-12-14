'use strict';

const ML_MODULES = [
  {
    id: 1,
    title: 'Introduction to Machine Learning',
    group: 'Foundations',
    labType: 'intro',
    what: 'Machine learning builds predictive models or structural groupings from empirical data instead of relying only on manual rules.',
    why: 'Patterns in real data such as spam messages, student outcomes, or market demand are hard to capture with fixed logic.',
    how: 'Define the target, prepare data, select a model family, fit parameters on training data, validate out of sample, and inspect predictions.',
    where: 'Spam filtering, risk scoring, customer grouping, and numeric forecasting.',
    when: 'Use when data shows learnable patterns and validation confirms generalization; use fixed rules when exact logic already works.',
    math: 'y_hat = f_theta(x),    theta* = arg min_theta (1/n) sum_{i=1}^n L(y_i, f_theta(x_i))',
    workedExample: 'Three students study x = [2, 4, 6] hours and score y = [50, 70, 90]. Using y_hat = 30 + 10x gives [50, 70, 90], so squared error sum is 0 + 0 + 0 = 0.',
    limitations: 'Sensitive to noisy labels, sampling bias, and overfitting on small samples; does not prove causality by itself.',
    whatIf: 'Switch among Classification, Regression, and Clustering, then raise Noise and observe how separation becomes less distinct.',
    code: 'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)',
    quiz: {
      q: 'Which task predicts a continuous numeric quantity?',
      opts: ['Classification', 'Regression', 'Clustering'],
      ans: 1,
      explain: 'Regression predicts continuous numbers, whereas classification assigns discrete classes and clustering groups unlabeled points.'
    }
  },
  {
    id: 2,
    title: 'Mathematical Foundations',
    group: 'Foundations',
    labType: 'math',
    what: 'Vector spaces, norms, inner products, probability rules, and gradient updates form the core mathematical language of ML.',
    why: 'Knowing the underlying math helps you pick valid distance metrics, scale features properly, and diagnose training behavior.',
    how: 'Represent records as vectors and matrices, compute distances or covariance matrices, and minimize loss functions.',
    where: 'Nearest neighbors, clustering, Naive Bayes likelihoods, and principal component directions.',
    when: 'Check feature scales and metric geometry before applying distance or gradient based methods.',
    math: 'd_2(x, z) = sqrt(sum_{j=1}^p (x_j - z_j)^2),    d_1(x, z) = sum_{j=1}^p |x_j - z_j|,    Sigma v = lambda v',
    workedExample: 'For query q = (2, 1) and point p = (5, 5), Euclidean distance is sqrt(3^2 + 4^2) = 5.0 and Manhattan distance is |3| + |4| = 7.0.',
    limitations: 'Unscaled coordinates distort Euclidean distance, and high dimensions make distances less contrasting.',
    whatIf: 'Move the query point and toggle between Euclidean and Manhattan distance to compare neighbor distances.',
    code: 'import numpy as np\na, b = np.array([2.0, 1.0]), np.array([5.0, 5.0])\neuclid = np.linalg.norm(a - b)\nmanhattan = np.linalg.norm(a - b, ord=1)',
    quiz: {
      q: 'What is the Manhattan distance between (1, 2) and (4, 6)?',
      opts: ['5', '7', '25'],
      ans: 1,
      explain: '|4 - 1| + |6 - 2| = 3 + 4 = 7.'
    }
  },
  {
    id: 3,
    title: 'Data Representation',
    group: 'Foundations',
    labType: 'data',
    what: 'Tabular data arranges observations along rows and features along columns, paired with target values in supervised tasks.',
    why: 'A uniform matrix layout lets learning algorithms process samples consistently across dimensions.',
    how: 'Build feature matrix X of shape (n, p) and target array y of length n with matching row order.',
    where: 'Academic logs, financial records, clinical tables, and numeric feature sets.',
    when: 'Inspect column types, missingness, and potential target leakage before fitting any model.',
    math: 'X in R^{n x p},    x_i = (x_{i1}, x_{i2}, ..., x_{ip})^T,    y = (y_1, y_2, ..., y_n)^T',
    workedExample: 'With n = 4 students and p = 3 numeric features (study hours, attendance, quiz score), X has shape (4, 3) and y has shape (4,).',
    limitations: 'Raw text, categories, or images require numerical encoding or feature extraction before standard matrix modeling.',
    whatIf: 'Adjust sample count and switch 2D feature pairs or rotate all three features in 3D.',
    code: 'import pandas as pd\nX = df[["study_hours", "attendance_pct", "quiz_avg"]]\ny = df["passed"]\nprint(X.shape, y.shape)',
    quiz: {
      q: 'In a feature matrix X with shape (n, p), what does n represent?',
      opts: ['Number of observations (rows)', 'Number of features (columns)', 'Step size'],
      ans: 0,
      explain: 'Rows correspond to individual observations (n) and columns correspond to features (p).'
    }
  },
  {
    id: 4,
    title: 'Introduction to Scikit-learn',
    group: 'Foundations',
    labType: 'pipeline',
    what: 'Scikit-learn standardizes estimators (.fit, .predict), transformers (.fit_transform, .transform), and pipelines.',
    why: 'Pipelines bind preprocessing to training folds so test or validation data never leaks into scaling or imputation.',
    how: 'Split data first, fit transformers and estimators on training folds, and transform or predict on held-out data.',
    where: 'Tabular classification, regression, cross-validation, and preprocessing chains.',
    when: 'Use Pipeline or make_pipeline whenever scaling, imputation, or encoding comes before a model.',
    math: 'X_train -> fit(Scaler, Model) ;    X_test -> Scaler.transform(X_test) -> Model.predict(.)',
    workedExample: 'If training mean is mu = 10 and std is sigma = 2, a test value x_test = 14 scales using training parameters to z = (14 - 10) / 2 = 2.0.',
    limitations: 'Primarily built for CPU and tabular or classical ML workflows rather than large-scale deep learning clusters.',
    whatIf: 'Change the test split fraction and step through train/test splitting, fitting, and evaluation.',
    code: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\npipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\npipe.fit(X_train, y_train)',
    quiz: {
      q: 'Why is a Pipeline helpful during validation and testing?',
      opts: ['It prevents data leakage by fitting transformers only on training data', 'It removes the need for a target variable', 'It turns classification into unsupervised learning'],
      ans: 0,
      explain: 'Pipelines keep fitting confined to training folds and apply learned parameters cleanly to held-out data.'
    }
  },
  {
    id: 5,
    title: 'Data Acquisition & Web Scraping',
    group: 'Data engineering',
    labType: 'scrape',
    what: 'Data acquisition collects records from files, APIs, databases, or permitted HTML pages and turns them into structured tables.',
    why: 'Many reference statistics and public tables start in HTML markup or semi-structured web formats.',
    how: 'Check usage permissions and APIs first, parse allowed HTML tables or records, cast data types, and verify values.',
    where: 'Public statistical tables, open datasets, and permitted research sources.',
    when: 'Only collect permitted public data while respecting terms, rate limits, and privacy rules.',
    math: 'HTML or JSON -> Parser -> Typed Columns -> DataFrame X in R^{n x p}',
    workedExample: 'Parsing three HTML table rows with string numbers ["12.5", "4.0", "8.2"] and casting to float produces numeric columns for modeling.',
    limitations: 'HTML layout edits can break selectors; unauthorized scraping or gathering private personal data is restricted.',
    whatIf: 'Adjust parsed row count and step through parsing and plotting.',
    code: 'import pandas as pd\nfrom io import StringIO\ndf = pd.read_html(StringIO(html_table))[0]\ndf["value"] = pd.to_numeric(df["value"], errors="coerce")',
    quiz: {
      q: 'What should you check first before collecting data from a website?',
      opts: ['Permissions, terms of use, privacy rules, and available APIs', 'Whether requests can be sent nonstop', 'How to hide request headers'],
      ans: 0,
      explain: 'Always verify legal/ethical permission, terms of service, privacy boundaries, and official APIs first.'
    }
  },
  {
    id: 6,
    title: 'Data Wrangling & Preprocessing',
    group: 'Data engineering',
    labType: 'prep',
    what: 'Data preprocessing handles missing values, encodes categories, and rescales numerical features.',
    why: 'Missing entries break estimators, and mismatched scales can skew distance calculations and gradient steps.',
    how: 'Impute missing entries (mean, median, or mode), encode categories, and standardize z = (x - mu)/sigma or scale to [0, 1].',
    where: 'kNN, SVM, k-Means, gradient-based linear or logistic models, and messy tabular datasets.',
    when: 'Scale numeric features when distances or step sizes depend on units; decision trees are unaffected by monotone rescaling.',
    math: 'z = (x - mu) / sigma,    x_mm = (x - x_min) / (x_max - x_min)',
    workedExample: 'For observed values [2, 4, 6], the mean is 4. With mu = 10 and sigma = 2, x = 12 gives z = (12 - 10) / 2 = 1.0.',
    limitations: 'Simple imputation can underestimate spread if missingness follows a non-random pattern.',
    whatIf: 'Vary the missing fraction and switch across Raw, Mean Imputed, Standardized, and Min-Max modes.',
    code: 'from sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nprep = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())',
    quiz: {
      q: 'Which model family is generally invariant to monotone feature rescaling?',
      opts: ['Decision Trees', 'k-Nearest Neighbors', 'k-Means'],
      ans: 0,
      explain: 'Decision tree splits depend on ordering along individual features rather than Euclidean distances.'
    }
  },
  {
    id: 7,
    title: 'Feature Engineering',
    group: 'Data engineering',
    labType: 'features',
    what: 'Feature engineering builds informative new variables or transformations such as interaction terms, ratios, or radial features.',
    why: 'Adding the right nonlinear feature can make curved class boundaries separable by a linear model.',
    how: 'Use domain knowledge to create candidate features phi(x), check validation gains, and drop unhelpful noise.',
    where: 'Circular or curved boundaries, domain ratios, text features, and tabular datasets.',
    when: 'Engineer features when domain structure suggests interactions or curvature and validation confirms improvement.',
    math: 'phi(x_1, x_2) = (x_1, x_2, x_1^2 + x_2^2)',
    workedExample: 'If inner ring points have x_1^2 + x_2^2 near 0.5 and outer ring points have x_1^2 + x_2^2 near 4.0, adding r^2 = x_1^2 + x_2^2 helps separate them.',
    limitations: 'Too many polynomial or interaction features can increase overfitting when samples are limited.',
    whatIf: 'Switch between Original (x1, x2) and Radial Lift (x1^2 + x2^2) and inspect the boundary in 2D and 3D.',
    code: 'import numpy as np\nr2 = (X[:, 0]**2 + X[:, 1]**2).reshape(-1, 1)\nX_lifted = np.hstack([X, r2])',
    quiz: {
      q: 'Why can adding r^2 = x_1^2 + x_2^2 help on concentric ring data?',
      opts: ['It captures squared radius from the origin to separate inner and outer rings', 'It removes the need for a validation split', 'It guarantees zero training error on any dataset'],
      ans: 0,
      explain: 'Points at different radii have distinct values of x_1^2 + x_2^2, aiding separation along that radial feature.'
    }
  },
  {
    id: 8,
    title: 'Model Training & Validation',
    group: 'Learning',
    labType: 'validation',
    what: 'Validation estimates performance on unseen data using holdout splits or k-fold cross-validation while keeping a test set separate.',
    why: 'A model can score high on training data by fitting noise and still generalize poorly to new observations.',
    how: 'Train on training folds, tune complexity or hyperparameters on validation folds, and check final metrics on a held-out test set.',
    where: 'Choosing polynomial degree, regularization C, tree depth, or neighbor count k.',
    when: 'Use validation before final test evaluation; use stratified folds for imbalanced labels.',
    math: 'MSE = (1/n) sum_{i=1}^n (y_i - y_hat_i)^2,    CV_k = (1/k) sum_{f=1}^k Error_f',
    workedExample: 'If 5 fold MSE scores are [0.12, 0.18, 0.14, 0.16, 0.15], their average is CV_5 = 0.75 / 5 = 0.15.',
    limitations: 'Cross-validation increases compute time by a factor of k and can leak if preprocessing is fit before splitting.',
    whatIf: 'Raise polynomial degree with noise present and observe how training vs validation error diverges.',
    code: 'from sklearn.model_selection import KFold, cross_val_score\nkf = KFold(n_splits=5, shuffle=True, random_state=42)\nscores = -cross_val_score(model, X, y, cv=kf, scoring="neg_mean_squared_error")',
    quiz: {
      q: 'What is a classic sign of overfitting?',
      opts: ['Very low training error paired with noticeably worse validation or test error', 'Equal error across all folds', 'A linear boundary on two features'],
      ans: 0,
      explain: 'Overfitting happens when a model memorizes training details or noise rather than capturing generalizable patterns.'
    }
  },
  {
    id: 9,
    title: 'k-Nearest Neighbors (kNN)',
    group: 'Supervised learning',
    labType: 'knn',
    what: 'kNN is a non-parametric method that predicts a class by majority vote or a number by averaging the k closest training samples.',
    why: 'It adapts directly to local neighborhoods without assuming a rigid global equation.',
    how: 'Measure distance from a query point to training samples, pick the k nearest ones, and take the mode or mean of their targets.',
    where: 'Local similarity tasks, small to moderate low-dimensional tables, and baseline comparisons.',
    when: 'Scale features first and use when local proximity is meaningful; avoid unpruned high dimensions.',
    math: 'y_hat(x) = mode { y_i : x_i in N_k(x) }',
    workedExample: 'For k = 3, suppose the 3 closest neighbors have labels [1, 1, 0]. Majority vote gives 2 out of 3 for class 1, so y_hat = 1.',
    limitations: 'Query time can grow with dataset size, and irrelevant features or unscaled axes degrade neighbor quality.',
    whatIf: 'Click inside the plot to move the query point, change k, and switch between Euclidean and Manhattan metrics.',
    code: 'from sklearn.neighbors import KNeighborsClassifier\nknn = KNeighborsClassifier(n_neighbors=5, metric="minkowski", p=2)\nknn.fit(X_train, y_train)',
    quiz: {
      q: 'Compared to k = 7, using k = 1 in kNN typically produces:',
      opts: ['A more jagged boundary with higher sensitivity to local noise', 'A smoother boundary with lower variance', 'No dependence on distance'],
      ans: 0,
      explain: 'With k = 1, a single noisy point near the query can dictate the prediction.'
    }
  },
  {
    id: 10,
    title: 'Naive Bayes',
    group: 'Supervised learning',
    labType: 'nb',
    what: 'Naive Bayes uses Bayes theorem and assumes features are conditionally independent given the class label.',
    why: 'It trains quickly, handles high-dimensional counts well, and computes class probabilities cleanly.',
    how: 'Estimate prior P(c) and feature likelihoods P(x_j | c), multiply them with the prior, and pick the highest-scoring class.',
    where: 'Spam detection, text categorization, sentiment baselines, and fast probabilistic scoring.',
    when: 'Use as a fast baseline on text or count data; keep in mind that strong feature correlation can skew probability magnitudes.',
    math: 'P(c | x) proportional to P(c) prod_{j=1}^p P(x_j | c)',
    workedExample: 'Suppose P(Spam) = 0.4, P(Ham) = 0.6, and for token "free", P("free"|Spam) = 0.5 while P("free"|Ham) = 0.05. Spam score = 0.20 vs. Ham score = 0.03.',
    limitations: 'Conditional independence is an approximation, and unseen words or zero counts need smoothing.',
    whatIf: 'Adjust Prior P(Class 1) and move the query point to inspect how posterior probability responds.',
    code: 'from sklearn.naive_bayes import GaussianNB\nnb = GaussianNB()\nnb.fit(X_train, y_train)\nprobs = nb.predict_proba(X_test)',
    quiz: {
      q: 'What assumption gives Naive Bayes its name?',
      opts: ['Conditional independence of features given the class', 'Zero variance in every feature', 'Equal class priors always'],
      ans: 0,
      explain: 'Naive Bayes treats features as conditionally independent given the target class to simplify joint likelihoods.'
    }
  },
  {
    id: 11,
    title: 'Linear Regression',
    group: 'Supervised learning',
    labType: 'linear',
    what: 'Linear regression fits a weighted sum of input features plus an intercept to predict a continuous target.',
    why: 'Its weights are easy to interpret and give a clear linear baseline for numeric prediction.',
    how: 'Minimize Mean Squared Error via least squares or exact gradient descent steps on slope and intercept.',
    where: 'Demand estimation, price prediction, and linear trend modeling.',
    when: 'Use when the target varies roughly linearly with inputs and residuals are reasonably well behaved.',
    math: 'y_hat = w_0 + w_1 x,    L(w) = (1/n) sum_{i=1}^n (y_i - y_hat_i)^2,    w := w - alpha grad_w L(w)',
    workedExample: 'With y_hat = 20 + 4x_1 - 2x_2, at x_1 = 3 and x_2 = 1 we get y_hat = 30. If actual y = 33, the residual is 33 - 30 = 3 and squared error is 9.',
    limitations: 'Captures only linear combinations unless nonlinear features are added, and squared error reacts strongly to large outliers.',
    whatIf: 'Run real Gradient Descent steps with Next Step or Animate and watch the fitted line converge and MSE drop.',
    code: 'from sklearn.linear_model import LinearRegression\nreg = LinearRegression()\nreg.fit(X_train, y_train)\nprint(reg.coef_, reg.intercept_)',
    quiz: {
      q: 'What is the residual for sample i when actual value is y_i and predicted value is y_hat_i?',
      opts: ['y_i - y_hat_i', 'y_i * y_hat_i', '1 / (y_i - y_hat_i)'],
      ans: 0,
      explain: 'The residual is simply the observed target minus the predicted value: y_i - y_hat_i.'
    }
  },
  {
    id: 12,
    title: 'Logistic Regression',
    group: 'Supervised learning',
    labType: 'logistic',
    what: 'Logistic regression passes a linear score through the sigmoid function to estimate probability for binary classification.',
    why: 'It outputs probabilities between 0 and 1 and lets you tune the decision threshold for different error costs.',
    how: 'Compute z = w^T x + b, apply p = 1 / (1 + exp(-z)), and minimize binary cross-entropy loss via gradient descent.',
    where: 'Churn prediction, pass or risk flags, loan screening, and binary probability estimation.',
    when: 'Use when log-odds are approximately linear in the features and probability ranking matters.',
    math: 'p = 1 / (1 + exp(-z)),  z = w^T x + b,    BCE = -(1/n) sum [y_i ln(p_i) + (1 - y_i) ln(1 - p_i)]',
    workedExample: 'At z = 0, sigmoid gives p = 0.5. At z = 2.0, p = 1 / (1 + exp(-2)) is about 0.881.',
    limitations: 'Linear decision boundary in the original feature space unless nonlinear terms are engineered.',
    whatIf: 'Step through real Binary Cross-Entropy gradient descent and watch the separating boundary rotate into place.',
    code: 'from sklearn.linear_model import LogisticRegression\nclf = LogisticRegression()\nclf.fit(X_train, y_train)\nprobs = clf.predict_proba(X_test)[:, 1]',
    quiz: {
      q: 'If you raise the classification threshold from 0.50 to 0.75 for class 1, what usually happens?',
      opts: ['Fewer samples are predicted as class 1 because higher probability is required', 'Every sample becomes class 1', 'The sigmoid function becomes linear'],
      ans: 0,
      explain: 'A higher threshold requires p >= 0.75 before assigning class 1, reducing positive predictions.'
    }
  },
  {
    id: 13,
    title: 'Support Vector Machines (SVM)',
    group: 'Supervised learning',
    labType: 'svm',
    what: 'Support Vector Machines search for a separating boundary with maximum margin while allowing controlled margin slack via C.',
    why: 'Wide margins often generalize well, and kernel or feature lifts handle curved boundaries.',
    how: 'Minimize (1/2)||w||^2 + C sum max(0, 1 - y_i(w^T x_i + b)) for labels y_i in {-1, +1}.',
    where: 'Medium-sized classification datasets, text or tabular tasks, and margin-based separation.',
    when: 'Scale features before training and tune C (and kernel settings when nonlinear) on validation data.',
    math: 'min_{w, b} (1/2)||w||^2 + C sum_{i=1}^n max(0, 1 - y_i(w^T x_i + b))',
    workedExample: 'If a sample with y = +1 has margin score y(w^T x + b) = 0.4, its hinge loss is max(0, 1 - 0.4) = 0.6.',
    limitations: 'Can be slower on very large datasets, and raw margin scores are not direct probabilities.',
    whatIf: 'Vary penalty C and toggle between Linear and Radial Lift to inspect margin bands and hinge loss.',
    code: 'from sklearn.svm import SVC\nsvm = SVC(C=1.5, kernel="rbf", gamma="scale")\nsvm.fit(X_train_scaled, y_train)',
    quiz: {
      q: 'In a soft-margin SVM, what does a smaller C value generally permit?',
      opts: ['More margin violations in exchange for a wider margin', 'Zero training hinge loss always', 'No support vectors'],
      ans: 0,
      explain: 'Smaller C places relatively more weight on ||w||^2 (margin width) and allows more slack.'
    }
  },
  {
    id: 14,
    title: 'Decision Trees',
    group: 'Supervised learning',
    labType: 'tree',
    what: 'Decision trees split data repeatedly along single-feature thresholds to group similar targets together.',
    why: 'They produce readable rule paths and capture nonlinear splits and feature interactions naturally.',
    how: 'Pick the feature and split point that reduce impurity most (Gini or Entropy) until a depth or leaf stop rule is reached.',
    where: 'Rule-based decisions, screening workflows, and interpretable tabular models.',
    when: 'Use when transparent split rules are helpful; constrain max_depth or min_samples_leaf to avoid overfitting.',
    math: 'Gini(t) = 1 - sum_k p_k^2,    Entropy(t) = -sum_k p_k log_2(p_k)',
    workedExample: 'In a node with 6 samples of class 1 and 4 of class 0, p_1 = 0.6 and p_0 = 0.4, so Gini = 1 - (0.36 + 0.16) = 0.48.',
    limitations: 'Deep unconstrained trees can overfit noise and change structure when training data shifts slightly.',
    whatIf: 'Adjust Max Depth and switch between Gini and Entropy to inspect partition boxes and impurity.',
    code: 'from sklearn.tree import DecisionTreeClassifier\ndt = DecisionTreeClassifier(max_depth=3, criterion="gini", random_state=42)\ndt.fit(X_train, y_train)',
    quiz: {
      q: 'What is the Gini impurity of a pure node where all samples belong to one class?',
      opts: ['0', '0.5', '1'],
      ans: 0,
      explain: 'When p = 1 for one class and 0 for others, Gini = 1 - 1^2 = 0.'
    }
  },
  {
    id: 15,
    title: 'Random Forests',
    group: 'Supervised learning',
    labType: 'forest',
    what: 'Random forests combine many decision trees trained on bootstrap samples with random feature choices at each split.',
    why: 'Averaging or voting across varied trees lowers variance compared to a single high-variance tree.',
    how: 'Draw bootstrap samples, grow multiple trees using random feature subsets at splits, and combine predictions by vote or average.',
    where: 'Structured tabular classification and regression with nonlinear patterns.',
    when: 'Use on tabular data when strong predictive accuracy matters more than a single tree diagram.',
    math: 'y_hat_class = mode { T_b(x) }_{b=1}^B,    y_hat_reg = (1/B) sum_{b=1}^B T_b(x)',
    workedExample: 'If 7 out of 10 trees predict class 1 and 3 predict class 0, majority vote gives class 1 with 0.70 vote share.',
    limitations: 'Less compact to inspect than a single shallow tree and slower at inference than a linear model.',
    whatIf: 'Change the number of trees (B) and Max Depth to observe ensemble variance reduction.',
    code: 'from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)\nrf.fit(X_train, y_train)',
    quiz: {
      q: 'Why does a random forest pick from a random subset of features at each split?',
      opts: ['To decorrelate trees so combining them reduces variance', 'To force every tree to make identical splits', 'To skip out-of-bag evaluation'],
      ans: 0,
      explain: 'Feature subsampling reduces correlation between trees, making ensemble averaging more effective.'
    }
  },
  {
    id: 16,
    title: 'Principal Component Analysis (PCA)',
    group: 'Unsupervised learning',
    labType: 'pca',
    what: 'PCA finds orthogonal directions of maximum variance and projects data onto a lower-dimensional linear subspace.',
    why: 'It reduces correlated dimensions, compresses data, and aids visualization.',
    how: 'Center data, compute the covariance matrix, take its top eigenvectors sorted by eigenvalues, and project samples.',
    where: 'Correlated numeric features, dimensionality reduction, and exploratory plots.',
    when: 'Standardize features first when scales differ; remember PCA uses variance, not class labels.',
    math: 'Sigma v_j = lambda_j v_j,    Z = (X - mu) V_q,    Explained Ratio_j = lambda_j / sum_k lambda_k',
    workedExample: 'If 2D covariance eigenvalues are lambda_1 = 3.6 and lambda_2 = 0.4, PC1 accounts for 3.6 / 4.0 = 0.90 (90%) of total variance.',
    limitations: 'Linear only; highest-variance directions do not always separate classes best.',
    whatIf: 'Adjust feature correlation and inspect the principal axis direction and explained variance ratio.',
    code: 'from sklearn.decomposition import PCA\npca = PCA(n_components=2)\nZ = pca.fit_transform(X_scaled)\nprint(pca.explained_variance_ratio_)',
    quiz: {
      q: 'In PCA, principal component directions are:',
      opts: ['Orthogonal axes ordered by captured variance', 'Always aligned with target labels', 'Computed without centering'],
      ans: 0,
      explain: 'Principal components are orthogonal eigenvectors of the covariance matrix ordered by eigenvalue magnitude.'
    }
  },
  {
    id: 17,
    title: 'Manifold Learning (MDS, Isomap, LLE)',
    group: 'Unsupervised learning',
    labType: 'manifold',
    what: 'Manifold learning maps curved higher-dimensional data into lower dimensions using MDS, Isomap, or LLE.',
    why: 'Linear projections can fold curved surfaces onto themselves and hide neighborhood structure.',
    how: 'MDS matches pairwise distances, Isomap uses graph shortest paths, and LLE preserves local linear weights.',
    where: 'Exploring curved synthetic manifolds and nonlinear local neighborhoods.',
    when: 'Use for exploratory visualization and choose neighborhood size k carefully so graphs stay connected.',
    math: 'Stress_MDS = sum_{i<j} (||z_i - z_j|| - d_ij)^2,    LLE: min sum_i ||z_i - sum_j W_{ij} z_j||^2',
    workedExample: 'Along a curved roll, two points can be close in straight-line space across a fold while far apart along the surface path.',
    limitations: 'Sensitive to neighbor count k and graph connectivity; not always straightforward for out-of-sample mapping.',
    whatIf: 'Switch among MDS, Isomap, and LLE, change neighbor count k, and rotate in 3D.',
    code: 'from sklearn.manifold import Isomap\niso = Isomap(n_neighbors=8, n_components=2)\nZ_iso = iso.fit_transform(X)',
    quiz: {
      q: 'Which technique relies on shortest-path distances along a neighborhood graph?',
      opts: ['Isomap', 'Linear Regression', 'Gini Impurity'],
      ans: 0,
      explain: 'Isomap estimates geodesic distances via shortest paths on a neighborhood graph before embedding.'
    }
  },
  {
    id: 18,
    title: 'k-Means Clustering',
    group: 'Unsupervised learning',
    labType: 'kmeans',
    what: 'k-Means groups unlabeled data into k clusters by minimizing squared Euclidean distance from points to their cluster centers.',
    why: 'It provides a fast, simple way to organize unlabeled observations into compact groups.',
    how: 'Pick k centers, assign each point to the nearest center, update each center to the mean of its assigned points, and repeat.',
    where: 'Customer grouping, usage pattern clustering, and exploratory segmentation.',
    when: 'Best for roughly spherical clusters on scaled features; try multiple starts and inspect k thoughtfully.',
    math: 'J = sum_{c=1}^k sum_{x_i in C_c} ||x_i - mu_c||^2,    mu_c = (1/|C_c|) sum_{x_i in C_c} x_i',
    workedExample: 'For cluster points {2, 4, 6}, the mean centroid is (2 + 4 + 6) / 3 = 4.0, and squared error around 4.0 is 4 + 0 + 4 = 8.',
    limitations: 'Requires choosing k ahead of time, depends on initialization, and struggles with irregular cluster shapes.',
    whatIf: 'Change k and spread, click Next Step to execute Lloyd updates, and watch inertia decrease.',
    code: 'from sklearn.cluster import KMeans\nkm = KMeans(n_clusters=3, n_init=10, random_state=42)\nclusters = km.fit_predict(X_scaled)',
    quiz: {
      q: 'How is a centroid updated in standard k-Means?',
      opts: ['By taking the mean of all points assigned to that cluster', 'By picking the farthest outlier', 'By setting it to zero'],
      ans: 0,
      explain: 'Each centroid is updated to the mean vector of the points currently assigned to its cluster.'
    }
  },
  {
    id: 19,
    title: 'Face Detection Pipeline',
    group: 'Integrated application',
    labType: 'face',
    what: 'Face detection locates face regions inside an image, which differs from face recognition or identity matching.',
    why: 'It illustrates how image windows, feature scoring, and threshold filtering work together in a vision pipeline.',
    how: 'Evaluate candidate windows across an image, score features inside each window, and keep boxes above threshold tau.',
    where: 'Camera framing, auto-cropping, and visual preprocessing steps.',
    when: 'Tune threshold tau for precision and recall across lighting and angles, and respect privacy and consent.',
    math: 'Image I -> Windows w_r -> Features phi(w_r) -> Score s_r -> Boxes { w_r : s_r >= tau }',
    workedExample: 'If windows score [0.91, 0.72, 0.58, 0.31] and tau = 0.65, windows scoring 0.91 and 0.72 pass the threshold.',
    limitations: 'Simple scoring demos are for learning only; thresholds trade off missed detections against false positives.',
    whatIf: 'Adjust Threshold tau and Window Size, then animate or step through the scanning box.',
    code: 'from skimage.feature import hog\nhog_vec = hog(patch_gray, pixels_per_cell=(8, 8), cells_per_block=(2, 2))',
    quiz: {
      q: 'How does face detection differ from face recognition?',
      opts: [
        'Detection finds face locations in an image; recognition identifies whose face it is',
        'Detection requires a database of passwords; recognition only draws squares',
        'There is no difference between the two'
      ],
      ans: 0,
      explain: 'Face detection localizes where faces appear, while face recognition identifies or verifies identity.'
    }
  }
];

const ML_DATASETS = [
  {
    name: 'UCI Heart Disease Tabular Set',
    domain: 'Clinical Classification',
    samplesFeatures: '303 rows · 13 clinical attributes · Binary target',
    source: 'UCI Machine Learning Repository (public benchmark)',
    notes: 'Good for logistic regression, kNN, tree ensembles, threshold exploration, and imputation or scaling checks.'
  },
  {
    name: 'California Housing Dataset',
    domain: 'Housing Regression',
    samplesFeatures: '20,640 block groups · 8 numeric features · Continuous median value',
    source: 'Scikit-learn / Pace and Barry (1997)',
    notes: 'Useful for linear regression, feature scaling, cross-validated error comparison, and price estimation tools.'
  },
  {
    name: 'Retail Customer Segments Set',
    domain: 'Customer Clustering',
    samplesFeatures: '200 profiles · Age, income, spending score',
    source: 'Public educational segmentation dataset',
    notes: 'Helpful for k-Means clustering, centroid updates, PCA projection, and segment profiling.'
  }
];

const EXTRA_ASSESSMENT_QUESTIONS = [
  { q: 'What is data leakage in an ML workflow?', opts: ['Using test or future information when fitting models or preprocessing', 'Saving a script as a .py file', 'Plotting a bar chart'], ans: 0, explain: 'Data leakage happens when information from outside the training fold influences training or preprocessing parameters.' },
  { q: 'If a dataset has 90% Class 0 and 10% Class 1, why can 90% accuracy be misleading?', opts: ['A model predicting Class 0 every time gets 90% accuracy while catching 0% of Class 1', 'Accuracy cannot exceed 50%', 'Accuracy is only for regression'], ans: 0, explain: 'On imbalanced classes, a constant majority predictor can look accurate overall while missing minority cases.' },
  { q: 'How does the bias-variance trade-off usually behave?', opts: ['Higher model complexity often lowers bias but can raise variance', 'Higher bias always means lower test error', 'Variance only applies to clustering'], ans: 0, explain: 'More flexible models can fit subtler patterns (lower bias) but risk fitting noise (higher variance).' },
  { q: 'Which metric is standard for continuous numeric regression predictions?', opts: ['Mean Squared Error (MSE) or Root Mean Squared Error (RMSE)', 'Silhouette Score', 'Gini Impurity'], ans: 0, explain: 'MSE, RMSE, and MAE evaluate error magnitude on continuous targets.' },
  { q: 'What does a high positive Silhouette Score suggest in clustering?', opts: ['Points sit closer to their own cluster than to other clusters', 'Every point is an outlier', 'All clusters have zero spread'], ans: 0, explain: 'Higher Silhouette values indicate tighter clusters that are better separated from neighboring ones.' },
  { q: 'Why split into train and test sets before fitting a scaler?', opts: ['To keep test distribution values out of the training scaler', 'Because scalers only work on text', 'To guarantee 100% test accuracy'], ans: 0, explain: 'Fitting scaling parameters on test data leaks held-out information into the training pipeline.' },
  { q: 'In binary classification, what is a False Positive?', opts: ['Predicting class 1 when the true label is class 0', 'Predicting class 0 when the true label is class 0', 'Predicting class 1 when the true label is class 1'], ans: 0, explain: 'A False Positive occurs when a negative sample is predicted as positive.' },
  { q: 'What separates supervised learning from unsupervised learning?', opts: ['Supervised learning uses labeled targets y; unsupervised learning does not', 'Supervised learning uses no math', 'Unsupervised learning only works on audio'], ans: 0, explain: 'Supervised models learn from input-target pairs (X, y), whereas unsupervised models explore X without labels.' },
  { q: 'What keeps a comparison across multiple models fair?', opts: ['Using the same train/test split, preprocessing rules, and metrics', 'Testing each model on a different split', 'Tuning on the test set for one model only'], ans: 0, explain: 'Consistent splits, preprocessing, and metrics make comparisons reliable.' },
  { q: 'What can happen if gradient descent learning rate is set too high?', opts: ['Updates can overshoot the minimum and oscillate or diverge', 'Gradients become constant automatically', 'Rows are dropped from X'], ans: 0, explain: 'Excessive step sizes can jump across the minimum and cause instability.' },
  { q: 'What belongs in a clear AI-use disclosure?', opts: ['How AI assisted scaffolding and what the student independently verified, tested, and owns', 'Invented evaluation scores', 'Copying someone else is work'], ans: 0, explain: 'Honest disclosure explains what tools helped and confirms personal verification and ownership.' },
  { q: 'Why test a live "what-if" parameter change during a demo?', opts: ['To verify that outputs recalculate dynamically from parameter changes rather than using static values', 'To bypass cross-validation', 'To replace mathematical formulas'], ans: 0, explain: 'Live parameter changes show real interactive computation and reveal how models react to settings.' }
];