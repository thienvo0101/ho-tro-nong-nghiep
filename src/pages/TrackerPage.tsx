import { useEffect, useMemo, useState } from 'react';
import {
  Apple,
  Check,
  Citrus,
  Coffee,
  Droplets,
  Leaf,
  Plus,
  RotateCcw,
  Salad,
  Sprout,
  Sun,
  Trash2,
  Wheat,
} from 'lucide-react';
import type { CropId, CustomChecklistItem, GrowthStage, Language } from '../types';
import type { TranslationBundle } from '../data/translations';
import { CROP_ORDER, CROPS_DATA } from '../data/cropsData';

interface TrackerPageProps {
  language: Language;
  t: TranslationBundle['tracker'];
}

const STORAGE_CHECKLIST_KEY = 'agricare_checklist_v1';
const STORAGE_CUSTOM_TASKS_KEY = 'agricare_custom_tasks_v1';
const STORAGE_NOTES_KEY = 'agricare_notes_v1';
const STORAGE_SELECTED_CROP_KEY = 'agricare_selected_crop_v1';
const STORAGE_SELECTED_STAGE_KEY = 'agricare_selected_stage_v1';

const STAGE_ORDER: GrowthStage[] = [
  'seedling',
  'vegetative',
  'flowering',
  'fruiting',
];

const CROP_ICONS: Record<CropId, typeof Wheat> = {
  rice: Wheat,
  durian: Citrus,
  coffee: Coffee,
  tomato: Apple,
  greens: Salad,
  dragonfruit: Sun,
};

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function TrackerPage({ language, t }: TrackerPageProps) {
  const [selectedCrop, setSelectedCrop] = useState<CropId>(() => {
    const saved = readStorageJson<string>(STORAGE_SELECTED_CROP_KEY, 'rice');
    return CROP_ORDER.includes(saved as CropId) ? (saved as CropId) : 'rice';
  });

  const [selectedStage, setSelectedStage] = useState<GrowthStage>(() => {
    const saved = readStorageJson<string>(STORAGE_SELECTED_STAGE_KEY, 'vegetative');
    return STAGE_ORDER.includes(saved as GrowthStage)
      ? (saved as GrowthStage)
      : 'vegetative';
  });

  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() =>
    readStorageJson<Record<string, boolean>>(STORAGE_CHECKLIST_KEY, {})
  );

  const [customTasksMap, setCustomTasksMap] = useState<
    Record<string, CustomChecklistItem[]>
  >(() =>
    readStorageJson<Record<string, CustomChecklistItem[]>>(
      STORAGE_CUSTOM_TASKS_KEY,
      {}
    )
  );

  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    readStorageJson<Record<string, string>>(STORAGE_NOTES_KEY, {})
  );

  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_SELECTED_CROP_KEY, JSON.stringify(selectedCrop));
  }, [selectedCrop]);

  useEffect(() => {
    localStorage.setItem(STORAGE_SELECTED_STAGE_KEY, JSON.stringify(selectedStage));
  }, [selectedStage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(completedMap));
  }, [completedMap]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CUSTOM_TASKS_KEY, JSON.stringify(customTasksMap));
  }, [customTasksMap]);

  useEffect(() => {
    localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notesMap));
  }, [notesMap]);

  const crop = CROPS_DATA[selectedCrop];
  const stageData = crop.stages[selectedStage];
  const contextKey = `${selectedCrop}:${selectedStage}`;
  const customTasks = customTasksMap[contextKey] ?? [];
  const currentNote = notesMap[contextKey] ?? '';

  const progress = useMemo(() => {
    const total = stageData.tasks.length + customTasks.length;
    if (total === 0) return { done: 0, total: 0, pct: 0 };
    const defaultDone = stageData.tasks.filter((task) => completedMap[task.id]).length;
    const customDone = customTasks.filter((item) => item.done).length;
    const done = defaultDone + customDone;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [stageData.tasks, customTasks, completedMap]);

  const toggleDefaultTask = (taskId: string) => {
    setCompletedMap((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;
    const newItem: CustomChecklistItem = {
      id: `custom-${Date.now()}`,
      text: trimmed,
      done: false,
    };
    setCustomTasksMap((prev) => ({
      ...prev,
      [contextKey]: [...(prev[contextKey] ?? []), newItem],
    }));
    setNewTaskText('');
  };

  const toggleCustomTask = (id: string) => {
    setCustomTasksMap((prev) => ({
      ...prev,
      [contextKey]: (prev[contextKey] ?? []).map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  const removeCustomTask = (id: string) => {
    setCustomTasksMap((prev) => ({
      ...prev,
      [contextKey]: (prev[contextKey] ?? []).filter((item) => item.id !== id),
    }));
  };

  const resetStageChecklist = () => {
    setCompletedMap((prev) => {
      const next = { ...prev };
      for (const task of stageData.tasks) {
        delete next[task.id];
      }
      return next;
    });
    setCustomTasksMap((prev) => ({
      ...prev,
      [contextKey]: (prev[contextKey] ?? []).map((item) => ({
        ...item,
        done: false,
      })),
    }));
  };

  return (
    <div className="animate-page-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.pageTitle}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.pageSubtitle}
          </p>
        </div>

        {/* Accessible Crop Dropdown Mirror */}
        <div className="w-full md:w-64">
          <label
            htmlFor="crop-dropdown"
            className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
          >
            {t.selectCropLabel}
          </label>
          <select
            id="crop-dropdown"
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value as CropId)}
            className="w-full min-h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-medium text-slate-900 dark:text-slate-100 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
          >
            {CROP_ORDER.map((id) => (
              <option key={id} value={id}>
                {CROPS_DATA[id].name[language]} ({CROPS_DATA[id].scientificName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Visual Crop Icon Selector Grid */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CROP_ORDER.map((cropId) => {
            const profile = CROPS_DATA[cropId];
            const Icon = CROP_ICONS[cropId];
            const isSelected = selectedCrop === cropId;
            return (
              <button
                key={cropId}
                type="button"
                onClick={() => setSelectedCrop(cropId)}
                aria-pressed={isSelected}
                className={`flex flex-col items-start gap-2.5 rounded-xl border p-4 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-green-600 bg-green-50/70 text-slate-900 dark:border-green-400 dark:bg-green-950/40 dark:text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    isSelected
                      ? 'text-green-700 dark:text-green-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <div className="w-full">
                  <div className="truncate font-display text-sm font-semibold">
                    {profile.name[language]}
                  </div>
                  <div className="truncate text-xs italic text-slate-500 dark:text-slate-400">
                    {profile.scientificName}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Crop Overview + Growth Stage Selector */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {crop.name[language]}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.cropMeta.temp}:{' '}
                <strong className="font-mono-tabular text-slate-800 dark:text-slate-200">
                  {crop.idealTemp}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.cropMeta.soilPh}:{' '}
                <strong className="font-mono-tabular text-slate-800 dark:text-slate-200">
                  {crop.idealPh}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.cropMeta.stageWindow}:{' '}
                <strong className="font-mono-tabular text-green-700 dark:text-green-400">
                  {stageData.durationDays}
                </strong>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {crop.summary[language]}
            </p>
          </div>

          <div className="space-y-1.5 shrink-0">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.selectStageLabel}
            </div>
            <div
              role="tablist"
              aria-label={t.selectStageLabel}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1"
            >
              {STAGE_ORDER.map((stage) => {
                const active = selectedStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedStage(stage)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-green-600 text-white dark:bg-green-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {t.stageNames[stage]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Schedule Output: Watering & Fertilizing */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Watering Cycle Card */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/70 pb-4">
            <div className="flex items-center gap-2.5">
              <Droplets className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.wateringTitle}
              </h2>
            </div>
            <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
              {stageData.durationDays}
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.wateringFrequency}
              </dt>
              <dd className="text-sm font-semibold text-slate-900 dark:text-white">
                {stageData.watering.frequency[language]}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.wateringVolume}
              </dt>
              <dd className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-white">
                {stageData.watering.volume[language]}
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.wateringTime}
              </dt>
              <dd className="font-mono-tabular text-sm font-semibold text-green-700 dark:text-green-400">
                {stageData.watering.bestTime[language]}
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2 border-t border-slate-100 dark:border-slate-700/70 pt-3">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.wateringMethod}
              </dt>
              <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {stageData.watering.methodNote[language]}
              </dd>
            </div>
          </dl>
        </section>

        {/* Fertilizing Cycle Card */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/70 pb-4">
            <div className="flex items-center gap-2.5">
              <Sprout className="h-5 w-5 text-green-600 dark:text-green-400" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.fertilizingTitle}
              </h2>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-green-700 dark:text-green-400">
              {stageData.fertilizing.npkRatio}
            </span>
          </div>

          <dl className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t.npkLabel}
                </dt>
                <dd className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-white">
                  {stageData.fertilizing.npkRatio}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  {t.intervalLabel}
                </dt>
                <dd className="text-sm font-semibold text-slate-900 dark:text-white">
                  {stageData.fertilizing.interval[language]}
                </dd>
              </div>
            </div>

            <div className="space-y-1 border-t border-slate-100 dark:border-slate-700/70 pt-3">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.organicLabel}
              </dt>
              <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {stageData.fertilizing.organicPlan[language]}
              </dd>
            </div>

            <div className="space-y-1 border-t border-slate-100 dark:border-slate-700/70 pt-3">
              <dt className="text-xs text-slate-500 dark:text-slate-400">
                {t.mineralLabel}
              </dt>
              <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {stageData.fertilizing.mineralPlan[language]}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      {/* Interactive Care Checklist & Field Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {t.checklistTitle}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t.checklistSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={resetStageChecklist}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resetChecklist}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">{t.progressLabel}</span>
              <span className="font-mono-tabular font-semibold text-slate-900 dark:text-white">
                {progress.done}/{progress.total} ({progress.pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
              <div
                style={{ width: `${progress.pct}%` }}
                className="h-full rounded-full bg-green-600 dark:bg-green-400 transition-all duration-200"
              />
            </div>
          </div>

          {/* Checklist Items */}
          <ul className="divide-y divide-slate-100 dark:divide-slate-700/70">
            {stageData.tasks.map((task) => {
              const checked = Boolean(completedMap[task.id]);
              return (
                <li key={task.id} className="py-3">
                  <button
                    type="button"
                    onClick={() => toggleDefaultTask(task.id)}
                    className="flex w-full items-start gap-3 text-left group"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        checked
                          ? 'border-green-600 bg-green-600 text-white dark:border-green-400 dark:bg-green-400 dark:text-slate-950'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 group-hover:border-green-600'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <span
                      className={`text-sm leading-relaxed transition-colors ${
                        checked
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {task.label[language]}
                    </span>
                  </button>
                </li>
              );
            })}

            {customTasks.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3 py-3">
                <button
                  type="button"
                  onClick={() => toggleCustomTask(item.id)}
                  className="flex flex-1 items-start gap-3 text-left group"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      item.done
                        ? 'border-green-600 bg-green-600 text-white dark:border-green-400 dark:bg-green-400 dark:text-slate-950'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 group-hover:border-green-600'
                    }`}
                  >
                    {item.done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <span
                    className={`text-sm leading-relaxed ${
                      item.done
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {item.text}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeCustomTask(item.id)}
                  aria-label="Remove task"
                  className="rounded p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          {/* Add Custom Task Form */}
          <form onSubmit={handleAddCustomTask} className="flex gap-2 pt-2">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder={t.addTaskPlaceholder}
              className="min-h-11 flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
            />
            <button
              type="submit"
              disabled={!newTaskText.trim()}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2 text-sm font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.addTaskBtn}</span>
            </button>
          </form>
        </section>

        {/* Field Notes */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/90 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Leaf className="h-4.5 w-4.5 text-green-600 dark:text-green-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {t.notesTitle}
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t.notesSaved}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {crop.name[language]} · {t.stageNames[selectedStage]}
            </p>
          </div>

          <textarea
            rows={8}
            value={currentNote}
            onChange={(e) =>
              setNotesMap((prev) => ({
                ...prev,
                [contextKey]: e.target.value,
              }))
            }
            placeholder={t.notesPlaceholder}
            className="w-full flex-1 resize-y rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 p-3.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-green-600 focus:outline-none dark:focus:border-green-400"
          />
        </section>
      </div>
    </div>
  );
}
