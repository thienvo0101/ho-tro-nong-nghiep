import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type { DiagnosisResult, HealthStatus, Language, PageId } from '../types';
import type { TranslationBundle } from '../data/translations';
import { SAMPLE_DIAGNOSES, type SampleCase } from '../data/sampleDiagnoses';

interface DiagnosisPageProps {
  language: Language;
  t: TranslationBundle['diagnosis'];
  onNavigate: (page: PageId) => void;
}

export function DiagnosisPage({ language, t, onNavigate }: DiagnosisPageProps) {
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [plantHint, setPlantHint] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);

  const processFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setErrorMsg(
        language === 'en'
          ? 'Unsupported file type. Please select a JPG, PNG, or WEBP photo.'
          : 'Định dạng ảnh chưa hỗ trợ. Vui lòng chọn ảnh JPG, PNG hoặc WEBP.'
      );
      return;
    }

    setErrorMsg(null);
    setActiveSampleId(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const commaIdx = dataUrl.indexOf(',');
      const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
      setPreviewUrl(dataUrl);
      setImageBase64(base64);
      setMimeType(file.type || 'image/jpeg');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setImageBase64(null);
    setResult(null);
    setErrorMsg(null);
    setActiveSampleId(null);
  };

  const loadSampleImageIntoScanner = async (sample: SampleCase) => {
    setErrorMsg(null);
    setActiveSampleId(sample.id);
    setPreviewUrl(sample.imageUrl);
    setPlantHint(sample.cropHint[language]);
    setResult(sample.result[language]);

    try {
      const resp = await fetch(sample.imageUrl);
      const blob = await resp.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const commaIdx = dataUrl.indexOf(',');
        setImageBase64(commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl);
        setMimeType(blob.type || 'image/jpeg');
      };
      reader.readAsDataURL(blob);
    } catch {
      setImageBase64(null);
    }
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          language,
          plantHint,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      setActiveSampleId(null);
      setResult(data as DiagnosisResult);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected error';
      setErrorMsg(msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getStatusMeta = (status: HealthStatus) => {
    switch (status) {
      case 'healthy':
        return {
          label: t.statusLabels.healthy,
          Icon: CheckCircle2,
          classes:
            'border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950/60 dark:text-green-300',
        };
      case 'critical':
        return {
          label: t.statusLabels.critical,
          Icon: ShieldAlert,
          classes:
            'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300',
        };
      default:
        return {
          label: t.statusLabels.mild,
          Icon: AlertTriangle,
          classes:
            'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
        };
    }
  };

  // Sync displayed sample language automatically if user switches VI <-> EN while viewing a sample
  const displayedResult =
    activeSampleId && result?.isSample
      ? SAMPLE_DIAGNOSES.find((s) => s.id === activeSampleId)?.result[language] ?? result
      : result;

  return (
    <div className="animate-page-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-2">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.pageTitle}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.pageSubtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Image Capture & Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 p-5 space-y-5">
            {/* Hidden file inputs */}
            <input
              ref={uploadInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Preview or Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition-colors ${
                isDragging
                  ? 'border-green-600 bg-green-50/70 dark:border-green-400 dark:bg-green-950/30'
                  : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60'
              }`}
            >
              {previewUrl ? (
                <>
                  <img
                    src={previewUrl}
                    alt="Plant sample preview"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label={t.clearBtn}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-900 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.clearBtn}</span>
                  </button>
                </>
              ) : (
                <div className="px-6 text-center space-y-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400">
                    <Leaf className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {t.dropHint}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.supportedFormats}
                  </p>
                </div>
              )}
            </div>

            {/* Two clear action buttons: Upload & Camera */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="h-4 w-4 text-green-600 dark:text-green-400" aria-hidden="true" />
                <span className="truncate">{t.uploadBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <Camera className="h-4 w-4 text-green-600 dark:text-green-400" aria-hidden="true" />
                <span className="truncate">{t.cameraBtn}</span>
              </button>
            </div>

            {/* Optional Crop Name Input */}
            <div className="space-y-1.5">
              <label
                htmlFor="plant-hint-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t.plantHintLabel}
              </label>
              <input
                id="plant-hint-input"
                type="text"
                value={plantHint}
                onChange={(e) => setPlantHint(e.target.value)}
                placeholder={t.plantHintPlaceholder}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
              />
            </div>

            {/* Primary Analyze CTA */}
            <button
              type="button"
              disabled={!imageBase64 || isAnalyzing}
              onClick={handleAnalyze}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-green-500 dark:text-slate-950 dark:hover:bg-green-400 transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.analyzingBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t.analyzeBtn}</span>
                </>
              )}
            </button>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/50 p-3.5 text-xs sm:text-sm text-red-800 dark:text-red-300"
              >
                <span className="font-semibold">{t.errorPrefix} </span>
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Quick Field Sample Previews */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5 space-y-3.5">
            <div className="space-y-1">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                {t.sampleSectionTitle}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.sampleSectionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {SAMPLE_DIAGNOSES.map((sample) => {
                const isSelected = activeSampleId === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => loadSampleImageIntoScanner(sample)}
                    className={`flex items-center gap-3 rounded-lg border p-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-green-600 bg-white dark:border-green-400 dark:bg-slate-800'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={sample.imageUrl}
                      alt={sample.title[language]}
                      referrerPolicy="no-referrer"
                      className="h-12 w-14 rounded-md object-cover shrink-0 bg-slate-200 dark:bg-slate-700"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {sample.title[language]}
                      </div>
                      <div className="text-xs text-green-700 dark:text-green-400">
                        {t.useSampleBtn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Structured Diagnosis Output */}
        <div className="lg:col-span-7">
          {!displayedResult && !isAnalyzing && (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-green-600 dark:text-green-400 mb-4">
                <Leaf className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.emptyTitle}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.emptyBody}
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="space-y-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 p-6">
              <div className="h-6 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-700/60" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-slate-700/60" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="h-32 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-700/50" />
                <div className="h-32 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-700/50" />
              </div>
            </div>
          )}

          {displayedResult && !isAnalyzing && (
            <div className="space-y-5">
              {/* Primary Identification & Health Status Card */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{t.cards.plantLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="italic">{displayedResult.scientificName}</span>
                      {displayedResult.isSample && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-green-700 dark:text-green-400">
                            {t.previewBadge}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {displayedResult.plantName}
                    </h2>
                  </div>

                  {(() => {
                    const meta = getStatusMeta(displayedResult.healthStatus);
                    const StatusIcon = meta.Icon;
                    return (
                      <div
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${meta.classes}`}
                      >
                        <StatusIcon className="h-4 w-4" aria-hidden="true" />
                        <span>{meta.label}</span>
                      </div>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 dark:border-slate-700/70 pt-4 sm:grid-cols-2">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.cards.diseaseLabel}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {displayedResult.diseaseName}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.cards.confidenceLabel}
                    </div>
                    <div className="mt-1 font-mono-tabular text-base font-semibold text-green-700 dark:text-green-400">
                      {displayedResult.confidenceLevel}
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700/70 pt-4">
                  {displayedResult.summary}
                </p>
              </div>

              {/* Root Causes */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-3">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {t.cards.rootCauses}
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {displayedResult.rootCauses.map((cause, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="font-mono-tabular text-xs font-semibold text-green-700 dark:text-green-400 pt-0.5">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Organic & Chemical Remedies */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Leaf className="h-4.5 w-4.5 text-green-600 dark:text-green-400" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {t.cards.organicRemedies}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {displayedResult.organicTreatments.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {t.cards.chemicalRemedies}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {displayedResult.chemicalTreatments.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prevention & Ongoing Care */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-green-600 dark:text-green-400" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {t.cards.prevention}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {displayedResult.preventionTips.map((tip, i) => (
                    <li key={i} className="leading-relaxed">
                      • {tip}
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-700/70">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('tracker');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition-colors"
                  >
                    <span>{t.cards.goToTracker}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
