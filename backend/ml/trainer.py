from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, roc_auc_score
from sklearn.model_selection import train_test_split

from ml.features import FEATURE_ORDER
from ml.model import ModelArtifact, ModelRegistry


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


@dataclass
class TrainConfig:
    test_size: float = 0.2
    random_state: int = 42
    max_iter: int = 200


class Trainer:
    """
    Dataset format (JSONL):
    {"features": {"status_code":0.33,...}, "label": 0/1}
    NOTE: features should be normalized like FeatureBuilder output.
    """

    def __init__(self, registry: ModelRegistry | None = None):
        self.registry = registry or ModelRegistry()

    def load_jsonl(self, path: str) -> List[Tuple[Dict[str, float], int]]:
        p = Path(path)
        if not p.exists():
            raise FileNotFoundError(path)

        rows: List[Tuple[Dict[str, float], int]] = []
        for line in p.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            obj = json.loads(line)
            feats = obj.get("features", {}) or {}
            label = int(obj.get("label", 0))
            rows.append((feats, label))
        return rows

    def _to_matrix(self, rows: List[Tuple[Dict[str, float], int]]):
        X = []
        y = []
        for feats, label in rows:
            X.append([float(feats.get(k, 0.0)) for k in FEATURE_ORDER])
            y.append(int(label))
        return np.array(X, dtype=float), np.array(y, dtype=int)

    def train_from_jsonl(self, dataset_path: str, cfg: TrainConfig = TrainConfig()) -> Dict[str, any]:
        rows = self.load_jsonl(dataset_path)
        if len(rows) < 50:
            raise ValueError("Dataset too small. Need at least ~50 samples.")

        X, y = self._to_matrix(rows)

        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=cfg.test_size, random_state=cfg.random_state, stratify=y
        )

        model = LogisticRegression(max_iter=cfg.max_iter)
        model.fit(X_train, y_train)

        proba = model.predict_proba(X_test)[:, 1]
        preds = (proba >= 0.5).astype(int)

        report = classification_report(y_test, preds, output_dict=True)
        auc = roc_auc_score(y_test, proba)

        artifact = ModelArtifact(
            model=model,
            metadata={
                "trained_at": _utc_now(),
                "algo": "LogisticRegression",
                "auc": float(auc),
                "features": FEATURE_ORDER,
                "samples": int(len(rows)),
            },
        )

        save_path = self.registry.save_latest(artifact)

        return {
            "saved_to": save_path,
            "auc": float(auc),
            "report": report,
            "metadata": artifact.metadata,
        }
