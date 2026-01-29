import { useState } from "react";
import ScanCard from "../../components/scans/ScanCard";
import ScanConfigModal from "../../components/scans/ScanConfigModal";

const SCAN_METHODS = [
  {
    id: "full",
    name: "Full Web Application Scan",
    description:
      "Comprehensive active and passive testing across the entire application.",
    risk: "High",
  },
  {
    id: "auth",
    name: "Authentication & Access Testing",
    description:
      "Detects broken authentication, authorization flaws, and privilege escalation.",
    risk: "High",
  },
  {
    id: "api",
    name: "API Security Scan",
    description:
      "Tests REST and GraphQL APIs for exposure, injection, and auth issues.",
    risk: "Medium",
  },
  {
    id: "passive",
    name: "Passive Reconnaissance",
    description:
      "Safely maps endpoints, headers, and attack surface without exploitation.",
    risk: "Low",
  },
];

export default function Scans() {
  const [selectedScan, setSelectedScan] = useState(null);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">Scans</h1>
      <p className="text-gray-400 mb-8">
        Select a scan type or run a full assessment across your target.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SCAN_METHODS.map((scan) => (
          <ScanCard
            key={scan.id}
            scan={scan}
            onConfigure={() => setSelectedScan(scan)}
          />
        ))}
      </div>

      {selectedScan && (
        <ScanConfigModal
          scan={selectedScan}
          onClose={() => setSelectedScan(null)}
        />
      )}
    </div>
  );
}
