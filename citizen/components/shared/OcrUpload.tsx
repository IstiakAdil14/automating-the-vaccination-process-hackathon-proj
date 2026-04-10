"use client";
import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface OcrUploadProps {
  onResult: (data: Record<string, string>) => void;
  endpoint: string;
}

export function OcrUpload({ onResult, endpoint }: OcrUploadProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setLoading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch(endpoint, { method: "POST", body: form });
      const data = await res.json();
      onResult(data);
    } catch {
      setError("Failed to process image. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-gray-300 p-6 text-center dark:border-gray-700">
      <Upload size={32} className="mx-auto mb-2 text-gray-400" />
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        Scan a paper vaccine card to auto-fill details
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label="Upload vaccine card image"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      <Button
        variant="secondary"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
      >
        {loading ? <Loader2 size={14} className="mr-2 animate-spin" /> : null}
        {loading ? "Processing..." : "Upload Image"}
      </Button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
