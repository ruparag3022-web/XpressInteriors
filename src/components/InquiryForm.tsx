import {useEffect, useMemo, useState} from 'react';
import {Check, Copy, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, STUDIO_INFO} from '../data/portfolio';

export interface InquiryPreset {
  scope?: string;
  referenceProject?: string;
}

interface InquiryFormProps {
  preset?: InquiryPreset | null;
}

const SERVICE_OPTIONS = [
  'Complete Interior House Work',
  'Civil Construction (New House)',
  'Renovation (Old Apartment / Tiling / Bathroom)',
  'Specific Work (Electrical / Plumbing / Painting / Wallpaper / Furniture)',
] as const;

const PROPERTY_TYPES = [
  'Apartment / Flat',
  'Independent House / Villa',
  'Commercial Space',
] as const;

export function InquiryForm({preset}: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [locality, setLocality] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [scope, setScope] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    if (preset.scope) {
      setScope(preset.scope);
    }
    if (preset.referenceProject) {
      setNotes(`Looking for similar execution to "${preset.referenceProject}".`);
    }
  }, [preset]);

  const hasFilledDetails = Boolean(
    fullName.trim() ||
      locality.trim() ||
      scope.trim() ||
      propertyType.trim() ||
      notes.trim()
  );

  const composedMessage = useMemo(() => {
    if (!hasFilledDetails) {
      return DEFAULT_WHATSAPP_MESSAGE;
    }

    const lines = [
      `Hi ${STUDIO_INFO.name}, I would like to discuss a Interior Project.`,
    ];

    if (fullName.trim()) {
      lines.push(`Name: ${fullName.trim()}`);
    }
    if (scope) {
      lines.push(`Work Needed: ${scope}`);
    }
    if (propertyType) {
      lines.push(`Property: ${propertyType}`);
    }
    if (locality.trim()) {
      lines.push(`Area: ${locality.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Details / References: ${notes.trim()}`);
    }

    return lines.join('\n');
  }, [hasFilledDetails, fullName, locality, propertyType, scope, notes]);

  const whatsappUrl = buildWhatsAppUrl(composedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted; the direct WhatsApp link remains active.
    }
  };

  return (
    <div className="bg-[#ECE6DC] border border-[#DCD4C7] rounded-2xl p-6 sm:p-8 space-y-5">
      <div>
        <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#0E1722]">
          Prepare Your Message
        </h3>
        <p className="mt-1.5 text-sm text-[#4B5663]">
          Add quick details so the studio can prepare for your site visit. You can also attach floor plans, site photos, or saved references directly after opening WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="client-name"
            className="block text-xs font-medium text-[#0E1722] mb-1.5"
          >
            Your Name
          </label>
          <input
            id="client-name"
            type="text"
            placeholder="e.g. Rajesh Kumar"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg text-[#0E1722] placeholder:text-[#4B5663]/65 focus:outline-none focus:border-[#0E1722] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="client-locality"
            className="block text-xs font-medium text-[#0E1722] mb-1.5"
          >
            Area in Bengaluru
          </label>
          <input
            id="client-locality"
            type="text"
            placeholder="e.g. Kengeri, RR Nagar, Jayanagar"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg text-[#0E1722] placeholder:text-[#4B5663]/65 focus:outline-none focus:border-[#0E1722] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="execution-scope"
            className="block text-xs font-medium text-[#0E1722] mb-1.5"
          >
            Work Needed
          </label>
          <select
            id="execution-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg text-[#0E1722] focus:outline-none focus:border-[#0E1722] transition-colors"
          >
            <option value="">Select work needed (Optional)</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="property-type"
            className="block text-xs font-medium text-[#0E1722] mb-1.5"
          >
            Property Type
          </label>
          <select
            id="property-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full h-11 px-3.5 text-sm bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg text-[#0E1722] focus:outline-none focus:border-[#0E1722] transition-colors"
          >
            <option value="">Select property type (Optional)</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="project-notes"
          className="block text-xs font-medium text-[#0E1722] mb-1.5"
        >
          Brief Details or References (Optional)
        </label>
        <textarea
          id="project-notes"
          rows={3}
          placeholder="Square footage, old apartment revamp, bathroom tiling, painting/wallpaper, or timeline..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3.5 text-sm bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg text-[#0E1722] placeholder:text-[#4B5663]/65 focus:outline-none focus:border-[#0E1722] transition-colors resize-none"
        />
      </div>

      <div className="p-3.5 bg-[#F6F3EE] border border-[#DCD4C7] rounded-lg">
        <p className="text-[11px] font-medium text-[#4B5663] mb-1">
          Drafted Message Preview
        </p>
        <p className="text-xs leading-relaxed text-[#0E1722] whitespace-pre-line">
          {composedMessage}
        </p>
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#0E1722] text-[#F6F3EE] rounded-lg hover:bg-[#1C2C3F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1722]"
        >
          <MessageCircle className="w-4 h-4 text-[#E2A26C]" />
          <span>Continue to WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCopyMessage}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#4B5663] hover:text-[#0E1722] border border-[#DCD4C7] bg-[#F6F3EE] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#A94F26]" />
              <span>Message Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Message</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
