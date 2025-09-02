"use client";


import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Input } from "./ui";

export default function StepUpload() {
  const { uploadedFiles, setUploadedFiles, next, prev } = useOnboarding();


  function handleFileSelect(files: FileList | null) {
    if (!files || !files.length) return;
    
    const arr = Array.from(files);
    const supportedFiles = arr.filter(f => 
      f.type === 'application/pdf' || f.type.startsWith('image/')
    );
    
    if (supportedFiles.length === 0) {
      alert("Please upload PDF or image files only.");
      return;
    }

    console.log(`Selected ${supportedFiles.length} files for upload`);
    setUploadedFiles(supportedFiles);
  }

  return (
    <Card title="Upload Documents" subtitle="Upload 2-3 months of bank statements">
      <div className="text-sm p-4 rounded" style={{ backgroundColor: "var(--surface-muted)", color: "var(--text-secondary)" }}>
        <strong>Required documents:</strong>
        <ul className="mt-2 space-y-1">
          <li>• Last 2-3 months of bank statements</li>
          <li>• Recent pay stubs (if applicable)</li>
          <li>• PDF or image files only</li>
        </ul>
      </div>

      <Input 
        label="Select Bank Statements" 
        type="file" 
        multiple 
        accept="application/pdf,image/*" 
        onChange={(e) => handleFileSelect(e.target.files)}
      />
      
      <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
        {uploadedFiles.length > 0 ? (
          <div>
            <strong>{uploadedFiles.length} file(s) selected:</strong>
            <ul className="mt-1 space-y-1">
              {uploadedFiles.map((file, idx) => (
                <li key={idx} className="text-xs">
                  • {file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)
                </li>
              ))}
            </ul>
          </div>
        ) : (
          "No files selected yet."
        )}
      </div>

      <div className="text-xs p-3 rounded" style={{ backgroundColor: "rgba(34,197,94,0.12)", color: "var(--text-muted)" }}>
        These documents will be securely stored and reviewed by our underwriting team to help determine your mortgage eligibility.
      </div>

      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>
          Back
        </button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>
          Continue to Review
        </button>
      </div>
    </Card>
  );
}
