"use client";
import { Modal } from "@/components/ui/Modal";
import { QrCode } from "lucide-react";

interface QRCodeModalProps {
  open: boolean;
  onClose: () => void;
  qrValue: string;
  name: string;
}

export function QRCodeModal({ open, onClose, qrValue, name }: QRCodeModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Vaccine QR Code">
      <div className="flex flex-col items-center gap-4 py-4">
        {/* Placeholder QR — replace with a real QR library like qrcode.react */}
        <div
          className="flex h-48 w-48 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 dark:bg-gray-800"
          role="img"
          aria-label={`QR code for ${name}. Verification code: ${qrValue}`}
        >
          <QrCode size={80} className="text-gray-400" />
        </div>
        <p className="text-sm text-gray-500">Verification code:</p>
        <code className="rounded bg-gray-100 px-3 py-1 text-sm font-mono dark:bg-gray-800">
          {qrValue}
        </code>
        <p className="text-xs text-gray-400 text-center">
          Show this QR code at the vaccination center for verification.
        </p>
      </div>
    </Modal>
  );
}
