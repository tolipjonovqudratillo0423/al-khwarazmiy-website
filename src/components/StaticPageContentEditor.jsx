import React from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';

const PAGE_SCHEMAS = {
  admissions: {
    title: 'Qabul sahifasi',
    description: 'Qabul jarayoni, imtihonlar va hujjatlar bo‘limidagi matnlarni boshqaring.',
    fields: [
      { key: 'academicYear', label: 'O‘quv yili belgisi' },
      { key: 'title', label: 'Sahifa sarlavhasi' },
      { key: 'description', label: 'Kirish matni', type: 'textarea' },
      { key: 'portalUrl', label: 'Ariza portali manzili' },
      { key: 'portalLabel', label: 'Ariza portali tugmasi' },
      { key: 'stepsTitle', label: 'Qabul bosqichlari sarlavhasi' },
      {
        key: 'steps',
        label: 'Qabul bosqichlari',
        type: 'items',
        newItem: { title: '', desc: '' },
        fields: [
          { key: 'title', label: 'Bosqich nomi' },
          { key: 'desc', label: 'Tavsif', type: 'textarea' }
        ]
      },
      { key: 'examTitle', label: 'Imtihonlar sarlavhasi' },
      {
        key: 'examSubjects',
        label: 'Imtihon fanlari',
        type: 'items',
        newItem: { name: '', desc: '', questionCount: '' },
        fields: [
          { key: 'name', label: 'Fan nomi' },
          { key: 'desc', label: 'Fan tavsifi' },
          { key: 'questionCount', label: 'Savollar soni' }
        ]
      },
      { key: 'documentsTitle', label: 'Hujjatlar sarlavhasi' },
      { key: 'documents', label: 'Talab qilinadigan hujjatlar (har biri yangi qatorda)', type: 'lines' },
      { key: 'documentsNote', label: 'Hujjatlar izohi' },
      { key: 'contactTitle', label: 'Aloqa chaqiruvi sarlavhasi' },
      { key: 'contactDescription', label: 'Aloqa chaqiruvi matni', type: 'textarea' },
      { key: 'contactPhoneLabel', label: 'Telefon tugmasida ko‘rinadigan matn' },
      { key: 'contactPhone', label: 'Telefon raqami (xalqaro format)' },
      { key: 'contactLinkLabel', label: 'Aloqa formasi tugmasi' }
    ]
  },
  curriculum: {
    title: 'Ta’lim sahifasi',
    description: 'Ta’lim modeli, ingliz tili e’loni va 7–11-sinflar dasturini boshqaring.',
    fields: [
      { key: 'badge', label: 'Yorliq' },
      { key: 'title', label: 'Sahifa sarlavhasi' },
      { key: 'description', label: 'Kirish matni', type: 'textarea' },
      { key: 'englishTitle', label: 'Ingliz tili e’loni sarlavhasi' },
      { key: 'englishDescription', label: 'Ingliz tili e’loni matni', type: 'textarea' },
      { key: 'englishBadge', label: 'Ingliz tili e’loni yorlig‘i' },
      {
        key: 'grades',
        label: 'Sinflar va o‘quv dasturi',
        type: 'items',
        newItem: { grade: '', focus: '', subjects: [] },
        fields: [
          { key: 'grade', label: 'Sinf nomi' },
          { key: 'focus', label: 'Sinf yo‘nalishi' },
          { key: 'subjects', label: 'Fanlar (har biri yangi qatorda)', type: 'lines' }
        ]
      }
    ]
  },
  directions: {
    title: 'Yo‘nalishlar sahifasi',
    description: 'Yo‘nalishlar ro‘yxatining sarlavhasi, tavsifi va ko‘nikmalarini boshqaring.',
    fields: [
      { key: 'badge', label: 'Yorliq' },
      { key: 'title', label: 'Sahifa sarlavhasi' },
      { key: 'description', label: 'Kirish matni', type: 'textarea' },
      {
        key: 'items',
        label: 'Yo‘nalishlar',
        type: 'items',
        newItem: {
          id: 'custom',
          title: '',
          desc: '',
          path: '/oquv-dasturlari',
          gradient: 'from-blue-600 to-sky-500',
          skills: []
        },
        fields: [
          { key: 'title', label: 'Yo‘nalish nomi' },
          { key: 'desc', label: 'Tavsif', type: 'textarea' },
          { key: 'skills', label: 'Ko‘nikmalar (har biri yangi qatorda)', type: 'lines' }
        ]
      }
    ]
  }
};

function Field({ label, type, value, onChange }) {
  const commonClass = 'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-brand-blue outline-none bg-white';
  return (
    <label className="block text-xs font-bold text-slate-700">
      <span className="block mb-1.5">{label}</span>
      {type === 'textarea' || type === 'lines' ? (
        <textarea
          rows={type === 'lines' ? 4 : 3}
          value={type === 'lines' ? (Array.isArray(value) ? value.join('\n') : '') : (value || '')}
          onChange={(event) => onChange(type === 'lines'
            ? event.target.value.split('\n').map((line) => line.trim()).filter(Boolean)
            : event.target.value)}
          className={commonClass}
        />
      ) : (
        <input
          type="text"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          className={commonClass}
        />
      )}
    </label>
  );
}

export default function StaticPageContentEditor({ page, content, onChange, onSubmit, saving }) {
  const schema = PAGE_SCHEMAS[page];
  if (!schema) return null;

  const updateField = (key, value) => onChange({ ...content, [key]: value });
  const updateItem = (field, index, key, value) => {
    const items = [...(content[field.key] || [])];
    items[index] = { ...items[index], [key]: value };
    updateField(field.key, items);
  };
  const addItem = (field) => {
    updateField(field.key, [...(content[field.key] || []), JSON.parse(JSON.stringify(field.newItem))]);
  };
  const removeItem = (field, index) => {
    updateField(field.key, (content[field.key] || []).filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <form onSubmit={onSubmit} className="max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-xl font-bold text-slate-900">{schema.title}</h2>
        <p className="text-xs text-slate-500 mt-1">{schema.description}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
        {schema.fields.map((field) => (
          field.type === 'items' ? (
            <section key={field.key} className="space-y-4 border-t border-slate-100 pt-5 first:border-0 first:pt-0">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold text-sm text-brand-navy">{field.label}</h3>
                <button
                  type="button"
                  onClick={() => addItem(field)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-brand-blue hover:bg-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Qo‘shish
                </button>
              </div>
              {(content[field.key] || []).map((item, index) => (
                <div key={`${field.key}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-600">{field.label} #{index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeItem(field, index)}
                      aria-label={`${field.label} #${index + 1} ni o‘chirish`}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {field.fields.map((itemField) => (
                      <Field
                        key={itemField.key}
                        label={itemField.label}
                        type={itemField.type}
                        value={item[itemField.key]}
                        onChange={(value) => updateItem(field, index, itemField.key, value)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>
          ) : (
            <Field
              key={field.key}
              label={field.label}
              type={field.type}
              value={content[field.key]}
              onChange={(value) => updateField(field.key, value)}
            />
          )
        ))}

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saqlanmoqda...' : 'O‘zgarishlarni saqlash'}
          </button>
        </div>
      </div>
    </form>
  );
}
