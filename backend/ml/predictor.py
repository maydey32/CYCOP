from __future__ import annotations

from typing import Any, Dict, Optional

import numpy as np

from ml.features import FeatureBuilder
from ml.model import ModelArtifact, ModelRegistry


class VulnerabilityPredictor:
    """
    Production-ish inference:
    - loads latest model if exists
    - fallback to heuristic scoring if no model
    """

    def __init__(self, registry: Optional[ModelRegistry] = None):
        self.registry = registry or ModelRegistry()
        self.feature_builder = FeatureBuilder()
        self.artifact: Optional[ModelArtifact] = self.registry.load_latest()

    def reload(self) -> None:
        self.artifact = self.registry.load_latest()

    def predict_proba(self, resp: Any) -> Dict[str, float]:
        fv = self.feature_builder.build(resp).to_list()

        # If model exists -> real predict
        if self.artifact is not None:
            model = self.artifact.model
            X = np.array([fv], dtype=float)

            if hasattr(model, "predict_proba"):
                p = float(model.predict_proba(X)[0][1])
            else:
                # fallback for models without predict_proba
                p = float(model.predict(X)[0])

            return {"probability": p, "model": "trained"}

        # fallback heuristic
        # fv order:
        # [status, len, words, login, error, sql, xss, redirect]
        status, _len, _words, _login, err, sql, xss, _redir = fv
        p = 0.15 + 0.25 * err + 0.35 * sql + 0.25 * xss
        p = max(0.0, min(1.0, p))
        return {"probability": float(p), "model": "heuristic"}
