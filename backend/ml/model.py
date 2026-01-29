from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, Optional

import joblib


@dataclass
class ModelArtifact:
    model: Any
    metadata: Dict[str, Any]

    def save(self, path: str) -> None:
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        joblib.dump({"model": self.model, "metadata": self.metadata}, path)

    @classmethod
    def load(cls, path: str) -> "ModelArtifact":
        obj = joblib.load(path)
        return cls(model=obj["model"], metadata=obj.get("metadata", {}))


class ModelRegistry:
    """
    Stores models like:
    ml/models/vuln_model.joblib
    """

    def __init__(self, root_dir: str = "ml/models"):
        self.root = Path(root_dir)
        self.root.mkdir(parents=True, exist_ok=True)

    def latest_path(self, name: str = "vuln_model.joblib") -> str:
        return str(self.root / name)

    def save_latest(self, artifact: ModelArtifact, name: str = "vuln_model.joblib") -> str:
        path = self.latest_path(name)
        artifact.save(path)
        return path

    def load_latest(self, name: str = "vuln_model.joblib") -> Optional[ModelArtifact]:
        path = Path(self.latest_path(name))
        if not path.exists():
            return None
        return ModelArtifact.load(str(path))
