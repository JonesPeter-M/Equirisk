import React, { useState } from 'react';
import { AppLogo } from './AppLogo';
import { X, CheckCircle2, Sparkles } from './Icons';

interface AppLogoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLogoUrl: string | null;
  onSaveLogo: (url: string | null) => void;
  onTriggerLaunchScreen: () => void;
}

export const AppLogoModal: React.FC<AppLogoModalProps> = ({
  isOpen,
  onClose,
  currentLogoUrl,
  onSaveLogo,
  onTriggerLaunchScreen,
}) => {
  const [logoInput, setLogoInput] = useState(currentLogoUrl || '');
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentLogoUrl || null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage('Please select an image file (PNG, JPG, SVG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setPreviewUrl(result);
      setLogoInput(result);
      setStatusMessage('Logo loaded! Click "Save App Logo" to apply.');
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    if (logoInput.trim()) {
      setPreviewUrl(logoInput.trim());
      setStatusMessage('URL preview loaded. Click "Save App Logo" to apply.');
    } else {
      setPreviewUrl(null);
      setStatusMessage('Preview reset to default EquiRisk emblem.');
    }
  };

  const handleSave = () => {
    const finalUrl = previewUrl ? previewUrl.trim() : null;
    onSaveLogo(finalUrl);
    try {
      if (finalUrl) {
        localStorage.setItem('equirisk_custom_logo', finalUrl);
      } else {
        localStorage.removeItem('equirisk_custom_logo');
      }
    } catch (e) {
      console.warn('Could not save logo to localStorage:', e);
    }
    setStatusMessage('App logo saved successfully!');
    setTimeout(() => {
      onClose();
    }, 600);
  };

  const handleResetDefault = () => {
    setLogoInput('');
    setPreviewUrl(null);
    onSaveLogo(null);
    try {
      localStorage.removeItem('equirisk_custom_logo');
    } catch {
      // ignore
    }
    setStatusMessage('Reset to default EquiRisk emblem.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#24332B]/50 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-[#FAF8F1] border border-[#D8E6D5] w-full max-w-lg rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-[#D8E6D5] bg-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AppLogo size="sm" customLogoUrl={previewUrl} />
            <div>
              <h2 id="logo-modal-title" className="text-lg font-bold text-[#1B4332]">
                App Logo & Brand Customization
              </h2>
              <p className="text-sm text-[#53635A]">
                Customize the header mark and launch screen emblem
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2.5 rounded-lg text-[#53635A] hover:text-[#1B4332] hover:bg-[#D8E6D5]/50 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-sm text-[#53635A]">
          {/* Logo Live Preview */}
          <div className="p-5 rounded-xl bg-white border border-[#D8E6D5] flex flex-col items-center justify-center text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F] mb-3 block">
              Current Logo Preview
            </span>
            <div className="p-3 rounded-2xl bg-[#FAF8F1] border border-[#D8E6D5] shadow-xs mb-3">
              <AppLogo size="xl" customLogoUrl={previewUrl} />
            </div>
            <p className="text-sm text-[#24332B] font-semibold">
              {previewUrl ? 'Custom App Logo Active' : 'Default EquiRisk Vector Shield'}
            </p>
          </div>

          {/* Option 1: Upload Image File */}
          <div className="space-y-2">
            <label className="font-semibold text-[#24332B] block text-sm">
              Upload Image File (PNG, SVG, JPG, WebP)
            </label>
            <div className="relative border-2 border-dashed border-[#D8E6D5] hover:border-[#2D6A4F] rounded-xl p-4 text-center cursor-pointer transition-colors bg-white">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="Upload logo file"
              />
              <div className="flex flex-col items-center gap-1 pointer-events-none">
                <span className="px-4 py-2 rounded-lg bg-[#FAF8F1] text-[#1B4332] font-semibold text-xs border border-[#D8E6D5]">
                  Select Image File
                </span>
                <span className="text-xs text-[#53635A]">
                  Square 256x256 or 512x512 transparent PNG/SVG recommended
                </span>
              </div>
            </div>
          </div>

          {/* Option 2: Image URL */}
          <div className="space-y-1.5">
            <label className="font-semibold text-[#24332B] block text-sm">
              Or Enter Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="https://example.com/logo.png"
                value={logoInput.startsWith('data:') ? '(Uploaded Image Data)' : logoInput}
                onChange={(e) => setLogoInput(e.target.value)}
                className="flex-1 bg-white border border-[#D8E6D5] rounded-lg px-3.5 py-2.5 text-sm text-[#24332B] placeholder-[#53635A]/60 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] font-mono"
              />
              <button
                onClick={handleApplyUrl}
                className="px-4 py-2.5 rounded-lg bg-white hover:bg-[#D8E6D5]/40 text-[#1B4332] border border-[#D8E6D5] text-xs font-semibold cursor-pointer transition-colors"
              >
                Preview URL
              </button>
            </div>
          </div>

          {/* Status Message */}
          {statusMessage && (
            <div className="p-3 rounded-lg bg-white border border-[#D8E6D5] text-[#1B4332] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Re-trigger 3s Launch Screen */}
          <div className="pt-2 border-t border-[#D8E6D5] flex items-center justify-between">
            <span className="text-xs text-[#53635A]">
              Preview the 3-second startup screen:
            </span>
            <button
              onClick={() => {
                onClose();
                onTriggerLaunchScreen();
              }}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#D8E6D5]/50 text-[#1B4332] border border-[#D8E6D5] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span>Launch Screen</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-[#D8E6D5] bg-white flex justify-between gap-3">
          <button
            onClick={handleResetDefault}
            className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#53635A] border border-[#D8E6D5] text-sm font-medium cursor-pointer transition-colors"
          >
            Reset
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#24332B] border border-[#D8E6D5] text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-lg bg-[#2D6A4F] hover:bg-[#1B4332] text-white text-sm font-bold cursor-pointer transition-colors min-h-[44px]"
            >
              Save App Logo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
