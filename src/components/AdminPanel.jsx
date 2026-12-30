import { useState } from 'react'
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
  Wrench,
} from 'lucide-react'
import { usePortfolio } from '../data/PortfolioContext'

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile & hero', icon: UserRound },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'about', label: 'About', icon: BookOpen },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'contact', label: 'Contact & links', icon: ShieldCheck },
]

const inputClass = 'mt-2 w-full rounded-xl border border-white/10 bg-[#0b1020] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/15'
const labelClass = 'block text-sm font-medium text-slate-300'
const cardClass = 'rounded-2xl border border-white/[0.08] bg-[#111729] p-5 sm:p-6'
const uploadRules = {
  image: {
    accept: '.jpg,.jpeg,.png,.webp',
    types: ['image/jpeg', 'image/png', 'image/webp'],
    extensions: ['.jpg', '.jpeg', '.png', '.webp'],
  },
  document: {
    accept: '.pdf',
    types: ['application/pdf'],
    extensions: ['.pdf'],
  },
  certificate: {
    accept: '.pdf,.jpg,.jpeg,.png',
    types: ['application/pdf', 'image/jpeg', 'image/png'],
    extensions: ['.pdf', '.jpg', '.jpeg', '.png'],
  },
}
const maxUploadBytes = 10 * 1024 * 1024
const newEntryId = (prefix) => `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`

function updatePath(setPortfolio, path, value) {
  const keys = path.split('.')
  setPortfolio((current) => {
    const updated = { ...current }
    let target = updated
    let source = current
    for (const key of keys.slice(0, -1)) {
      target[key] = Array.isArray(source[key]) ? [...source[key]] : { ...source[key] }
      target = target[key]
      source = source[key]
    }
    target[keys[keys.length - 1]] = value
    return updated
  })
}

function fileMatchesRule(file, rule) {
  const extension = `.${file.name.split('.').pop()?.toLowerCase()}`
  return rule.types.includes(file.type) || rule.extensions.includes(extension)
}

function Field({ label, value, onChange, type = 'text', placeholder, wide = false }) {
  return (
    <label className={`${labelClass} ${wide ? 'sm:col-span-2' : ''}`}>
      {label}
      <input
        className={inputClass}
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

function TextBlock({ label, value, onChange, rows = 4 }) {
  return (
    <label className={`${labelClass} block`}>
      {label}
      <textarea
        className={`${inputClass} resize-y`}
        rows={rows}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}

function AssetField({ label, value, accept, onChange, onUpload, onClear, preview, storedName }) {
  const isStored = typeof value === 'string' && value.startsWith('asset:')
  const displayedUrl = isStored ? '' : value || ''

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#0b1020]/70 p-4">
      <label className={labelClass}>
        {label}
        <input
          type="file"
          accept={accept}
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) onUpload(file)
            event.target.value = ''
          }}
          className="mt-2 block w-full cursor-pointer rounded-xl border border-white/10 bg-[#0b1020] p-2 text-xs text-slate-400 file:mr-3 file:min-h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-violet-400/15 file:px-3 file:text-xs file:font-semibold file:text-violet-200"
        />
      </label>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 break-all text-xs text-slate-500">
          {isStored ? `Uploaded to this browser: ${storedName || 'local file'}` : displayedUrl ? `Current path: ${displayedUrl}` : 'No file or URL selected'}
        </p>
        {value && (
          <button type="button" onClick={onClear} className="min-h-8 rounded-lg px-2 text-xs font-medium text-rose-300 transition hover:bg-rose-400/10">Remove</button>
        )}
      </div>
      <label className={`${labelClass} mt-3 block text-xs`}>
        Or use a URL / public path
        <input
          className={inputClass}
          type="text"
          value={displayedUrl}
          placeholder="/images/your-file.png"
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      {preview && preview.src && (
        <img src={preview.src} alt={preview.alt} className="mt-3 max-h-40 max-w-full rounded-xl border border-white/10 object-contain" />
      )}
    </div>
  )
}

function SectionTitle({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{description}</p>}
      </div>
      {action}
    </div>
  )
}

function AddButton({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-400/10 px-3.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-400/20">
      <Plus className="size-4" />
      {children}
    </button>
  )
}

function RemoveButton({ onClick, label }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className="grid size-10 shrink-0 place-items-center rounded-xl border border-rose-400/20 text-rose-300 transition hover:bg-rose-400/10">
      <Trash2 className="size-4" />
    </button>
  )
}

function ItemHeading({ title, onRemove }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h3 className="font-semibold text-white">{title}</h3>
      <RemoveButton onClick={onRemove} label={`Remove ${title}`} />
    </div>
  )
}

function Overview({ portfolio, storageNotice, onNavigate }) {
  const stats = [
    ['Projects', portfolio.projects.length, FolderKanban],
    ['Experience', portfolio.experience.length, BriefcaseBusiness],
    ['Skill groups', portfolio.skillGroups.length, Wrench],
    ['Certificates', portfolio.certificates.length, Award],
    ['Resume', portfolio.resumeUrl ? 'Ready' : 'Missing', FileText],
  ]

  return (
    <>
      <SectionTitle title="Dashboard overview" description={`Welcome back, ${portfolio.name}. Manage your portfolio content from one place.`} />
      {storageNotice && <p role="alert" className="mb-5 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm text-amber-200">{storageNotice}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(([label, count, Icon]) => (
          <div key={label} className={`${cardClass} flex items-center justify-between gap-3`}>
            <div>
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-3xl font-bold text-white">{count}</p>
            </div>
            <span className="grid size-12 place-items-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-200">
              <Icon className="size-5" />
            </span>
          </div>
        ))}
      </div>
      <div className={`${cardClass} mt-5`}>
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><Save className="size-5" /></span>
          <div>
            <h3 className="font-semibold text-white">Browser-local editing</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">Text and settings save in localStorage; uploaded files use IndexedDB. Both stay in this browser only and do not update the deployed portfolio or sync to another device.</p>
          </div>
        </div>
      </div>
      <div className="mt-7">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Quick edit</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.slice(1).map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => onNavigate(id)} className="flex min-h-14 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111729]/75 px-4 text-left text-sm font-medium text-slate-200 transition hover:border-violet-400/30 hover:bg-[#151d32]">
              <Icon className="size-4 text-violet-300" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function ProfileEditor({ portfolio, setPortfolio, resolveAsset, assetNames, onUpload, onClearAsset }) {
  return (
    <>
      <SectionTitle title="Profile & hero" description="Edit your name, location, hero text, and profile photo." />
      <div className={`${cardClass} grid gap-5 sm:grid-cols-2`}>
        <Field label="Display name" value={portfolio.name} onChange={(value) => updatePath(setPortfolio, 'name', value)} />
        <Field label="Email address" type="email" value={portfolio.email} onChange={(value) => updatePath(setPortfolio, 'email', value)} />
        <Field label="Location" value={portfolio.location} onChange={(value) => updatePath(setPortfolio, 'location', value)} />
        <Field label="Hero greeting" value={portfolio.hero.greeting} onChange={(value) => updatePath(setPortfolio, 'hero.greeting', value)} />
        <Field label="Professional headline" value={portfolio.hero.subtitle} onChange={(value) => updatePath(setPortfolio, 'hero.subtitle', value)} />
        <Field label="Primary button label" value={portfolio.hero.primaryAction} onChange={(value) => updatePath(setPortfolio, 'hero.primaryAction', value)} />
        <Field label="Secondary button label" value={portfolio.hero.secondaryAction} onChange={(value) => updatePath(setPortfolio, 'hero.secondaryAction', value)} />
        <div className="sm:col-span-2">
          <AssetField
            label="Profile photo (JPG, PNG, or WebP)"
            accept={uploadRules.image.accept}
            value={portfolio.portraitUrl}
            storedName={assetNames[portfolio.portraitUrl]}
            preview={{ src: resolveAsset(portfolio.portraitUrl), alt: 'Profile photo preview' }}
            onChange={(value) => updatePath(setPortfolio, 'portraitUrl', value)}
            onUpload={(file) => onUpload(file, 'profile-portrait', 'portraitUrl', 'image')}
            onClear={() => onClearAsset(portfolio.portraitUrl, 'portraitUrl')}
          />
        </div>
        <div className="sm:col-span-2">
          <TextBlock label="Hero introduction" value={portfolio.hero.bio} onChange={(value) => updatePath(setPortfolio, 'hero.bio', value)} rows={3} />
        </div>
      </div>
    </>
  )
}

function ResumeEditor({ portfolio, setPortfolio, resolveAsset, assetNames, onUpload, onClearAsset }) {
  const resumePreview = resolveAsset(portfolio.resumePreviewUrl)

  return (
    <>
      <SectionTitle title="Resume" description="Upload the PDF used by the Resume button and the image preview shown in its dialog." />
      <div className={`${cardClass} grid gap-5`}>
        <AssetField
          label="Resume document (PDF)"
          accept={uploadRules.document.accept}
          value={portfolio.resumeUrl}
          storedName={assetNames[portfolio.resumeUrl]}
          onChange={(value) => updatePath(setPortfolio, 'resumeUrl', value)}
          onUpload={(file) => onUpload(file, 'resume-pdf', 'resumeUrl', 'document')}
          onClear={() => onClearAsset(portfolio.resumeUrl, 'resumeUrl')}
        />
        <AssetField
          label="Resume preview image (JPG, PNG, or WebP)"
          accept={uploadRules.image.accept}
          value={portfolio.resumePreviewUrl}
          storedName={assetNames[portfolio.resumePreviewUrl]}
          preview={{ src: resumePreview, alt: 'Resume preview image' }}
          onChange={(value) => updatePath(setPortfolio, 'resumePreviewUrl', value)}
          onUpload={(file) => onUpload(file, 'resume-preview', 'resumePreviewUrl', 'image')}
          onClear={() => onClearAsset(portfolio.resumePreviewUrl, 'resumePreviewUrl')}
        />
      </div>
    </>
  )
}

function AboutEditor({ portfolio, setPortfolio }) {
  const facts = portfolio.about.facts
  function updateFact(index, field, value) {
    const next = facts.map((fact, itemIndex) => itemIndex === index ? { ...fact, [field]: value } : fact)
    updatePath(setPortfolio, 'about.facts', next)
  }

  return (
    <>
      <SectionTitle title="About section" description="Update your introduction and the facts displayed beside it." action={<AddButton onClick={() => updatePath(setPortfolio, 'about.facts', [...facts, { label: 'New fact', value: '' }])}>Add fact</AddButton>} />
      <div className="grid gap-5">
        <div className={`${cardClass} grid gap-5`}>
          <Field label="Section label" value={portfolio.aboutKicker} onChange={(value) => updatePath(setPortfolio, 'aboutKicker', value)} />
          <Field label="Section heading" value={portfolio.about.title} onChange={(value) => updatePath(setPortfolio, 'about.title', value)} />
          <Field label="Introduction card heading" value={portfolio.aboutCardTitle} onChange={(value) => updatePath(setPortfolio, 'aboutCardTitle', value)} />
          <TextBlock label="Section subtitle" value={portfolio.about.description} onChange={(value) => updatePath(setPortfolio, 'about.description', value)} rows={2} />
          <TextBlock label="About text" value={portfolio.about.body} onChange={(value) => updatePath(setPortfolio, 'about.body', value)} rows={5} />
        </div>
        {facts.map((fact, index) => (
          <div key={`fact-${index}`} className={cardClass}>
            <ItemHeading title={`Fact ${index + 1}`} onRemove={() => updatePath(setPortfolio, 'about.facts', facts.filter((_, factIndex) => factIndex !== index))} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Label" value={fact.label} onChange={(value) => updateFact(index, 'label', value)} />
              <Field label="Details" value={fact.value} onChange={(value) => updateFact(index, 'value', value)} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function SkillsEditor({ portfolio, setPortfolio }) {
  const groups = portfolio.skillGroups
  function updateGroup(index, field, value) {
    updatePath(setPortfolio, 'skillGroups', groups.map((group, itemIndex) => itemIndex === index ? { ...group, [field]: value } : group))
  }

  return (
    <>
      <SectionTitle title="Skills" description="Manage skill groups and their displayed tags." action={<AddButton onClick={() => updatePath(setPortfolio, 'skillGroups', [...groups, { title: 'New skill group', icon: 'spark', skills: [] }])}>Add group</AddButton>} />
      <div className={`${cardClass} grid gap-4 sm:grid-cols-2`}>
        <Field label="Section label" value={portfolio.skillsKicker} onChange={(value) => updatePath(setPortfolio, 'skillsKicker', value)} />
        <Field label="Section title" value={portfolio.skillsTitle} onChange={(value) => updatePath(setPortfolio, 'skillsTitle', value)} />
        <div className="sm:col-span-2"><TextBlock label="Section description" value={portfolio.skillsDescription} onChange={(value) => updatePath(setPortfolio, 'skillsDescription', value)} rows={2} /></div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {groups.map((group, index) => (
          <div key={`skill-group-${index}`} className={cardClass}>
            <ItemHeading title={`Skill group ${index + 1}`} onRemove={() => updatePath(setPortfolio, 'skillGroups', groups.filter((_, itemIndex) => itemIndex !== index))} />
            <div className="grid gap-4">
              <Field label="Group title" value={group.title} onChange={(value) => updateGroup(index, 'title', value)} />
              <Field label="Icon name (code, stack, data, terminal, spark, shield)" value={group.icon} onChange={(value) => updateGroup(index, 'icon', value)} />
              <TextBlock label="Skills (one per line)" value={(group.skills || []).join('\n')} onChange={(value) => updateGroup(index, 'skills', value.split('\n').map((item) => item.trim()).filter(Boolean))} rows={5} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ExperienceEditor({ portfolio, setPortfolio }) {
  const entries = portfolio.experience
  function updateEntry(index, field, value) {
    updatePath(setPortfolio, 'experience', entries.map((entry, itemIndex) => itemIndex === index ? { ...entry, [field]: value } : entry))
  }

  return (
    <>
      <SectionTitle title="Career experience" description="Update roles and bullet points in your career section." action={<AddButton onClick={() => updatePath(setPortfolio, 'experience', [...entries, { role: '', company: '', dates: '', details: [] }])}>Add role</AddButton>} />
      <div className={`${cardClass} grid gap-4 sm:grid-cols-2`}>
        <Field label="Section label" value={portfolio.experienceKicker} onChange={(value) => updatePath(setPortfolio, 'experienceKicker', value)} />
        <Field label="Section title" value={portfolio.experienceTitle} onChange={(value) => updatePath(setPortfolio, 'experienceTitle', value)} />
        <div className="sm:col-span-2"><TextBlock label="Section description" value={portfolio.experienceDescription} onChange={(value) => updatePath(setPortfolio, 'experienceDescription', value)} rows={2} /></div>
      </div>
      <div className="mt-5 grid gap-4">
        {entries.map((entry, index) => (
          <div key={`experience-${index}`} className={cardClass}>
            <ItemHeading title={`Role ${index + 1}`} onRemove={() => updatePath(setPortfolio, 'experience', entries.filter((_, itemIndex) => itemIndex !== index))} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Role title" value={entry.role} onChange={(value) => updateEntry(index, 'role', value)} />
              <Field label="Company" value={entry.company} onChange={(value) => updateEntry(index, 'company', value)} />
              <Field label="Dates" value={entry.dates} onChange={(value) => updateEntry(index, 'dates', value)} />
              <div className="sm:col-span-2">
                <TextBlock label="Highlights (one per line)" value={(entry.details || []).join('\n')} onChange={(value) => updateEntry(index, 'details', value.split('\n').map((item) => item.trim()).filter(Boolean))} rows={4} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ProjectsEditor({ portfolio, setPortfolio, resolveAsset, assetNames, onUpload, onClearAsset }) {
  const entries = portfolio.projects
  function updateEntry(index, field, value) {
    updatePath(setPortfolio, 'projects', entries.map((entry, itemIndex) => itemIndex === index ? { ...entry, [field]: value } : entry))
  }

  return (
    <>
      <SectionTitle title="Projects" description="Edit project details, links, tags, and preview image paths." action={<AddButton onClick={() => updatePath(setPortfolio, 'projects', [...entries, { id: newEntryId('project'), name: '', number: String(entries.length + 1).padStart(2, '0'), type: '', art: '', imageUrl: '', url: '', summary: '', description: '', tools: [] }])}>Add project</AddButton>} />
      <div className={`${cardClass} mb-5 grid gap-4 sm:grid-cols-2`}>
        <Field label="Section title" value={portfolio.projectsTitle} onChange={(value) => updatePath(setPortfolio, 'projectsTitle', value)} />
        <Field label="Project link label" value={portfolio.projectActionLabel} onChange={(value) => updatePath(setPortfolio, 'projectActionLabel', value)} />
      </div>
      <div className="grid gap-4">
        {entries.map((entry, index) => (
          <div key={`project-${index}`} className={cardClass}>
            <ItemHeading title={`Project ${index + 1}`} onRemove={() => updatePath(setPortfolio, 'projects', entries.filter((_, itemIndex) => itemIndex !== index))} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Project name" value={entry.name} onChange={(value) => updateEntry(index, 'name', value)} />
              <Field label="Number" value={entry.number} onChange={(value) => updateEntry(index, 'number', value)} />
              <Field label="Category / type" value={entry.type} onChange={(value) => updateEntry(index, 'type', value)} />
              <Field label="Project link (optional)" type="url" value={entry.url} onChange={(value) => updateEntry(index, 'url', value)} />
              <div className="sm:col-span-2">
                <AssetField
                  label="Project preview image (JPG, PNG, or WebP)"
                  accept={uploadRules.image.accept}
                  value={entry.imageUrl}
                  storedName={assetNames[entry.imageUrl]}
                  preview={{ src: resolveAsset(entry.imageUrl), alt: `${entry.name || 'Project'} image preview` }}
                  onChange={(value) => updateEntry(index, 'imageUrl', value)}
                  onUpload={(file) => onUpload(file, `project-${entry.id}-image`, `projects.${index}.imageUrl`, 'image')}
                  onClear={() => onClearAsset(entry.imageUrl, `projects.${index}.imageUrl`)}
                />
              </div>
              <Field label="Summary" value={entry.summary} onChange={(value) => updateEntry(index, 'summary', value)} wide />
              <div className="sm:col-span-2">
                <TextBlock label="Description" value={entry.description} onChange={(value) => updateEntry(index, 'description', value)} rows={4} />
              </div>
              <div className="sm:col-span-2">
                <TextBlock label="Tools / tags (one per line)" value={(entry.tools || []).join('\n')} onChange={(value) => updateEntry(index, 'tools', value.split('\n').map((item) => item.trim()).filter(Boolean))} rows={3} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function CertificatesEditor({ portfolio, setPortfolio, resolveAsset, assetNames, onUpload, onClearAsset }) {
  const entries = portfolio.certificates
  function updateEntry(index, field, value) {
    updatePath(setPortfolio, 'certificates', entries.map((entry, itemIndex) => itemIndex === index ? { ...entry, [field]: value } : entry))
  }

  return (
    <>
      <SectionTitle title="Certificates" description="Manage certificate names, issuers, years, image/logo paths, and links." action={<AddButton onClick={() => updatePath(setPortfolio, 'certificates', [...entries, { id: newEntryId('certificate'), title: '', issuer: '', year: '', logoUrl: '', url: '' }])}>Add certificate</AddButton>} />
      <div className={`${cardClass} grid gap-4 sm:grid-cols-2`}>
        <Field label="Section label" value={portfolio.certificatesKicker} onChange={(value) => updatePath(setPortfolio, 'certificatesKicker', value)} />
        <Field label="Section title" value={portfolio.certificatesTitle} onChange={(value) => updatePath(setPortfolio, 'certificatesTitle', value)} />
        <div className="sm:col-span-2"><TextBlock label="Section description" value={portfolio.certificatesDescription} onChange={(value) => updatePath(setPortfolio, 'certificatesDescription', value)} rows={2} /></div>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {entries.map((entry, index) => (
          <div key={`certificate-${index}`} className={cardClass}>
            <ItemHeading title={`Certificate ${index + 1}`} onRemove={() => updatePath(setPortfolio, 'certificates', entries.filter((_, itemIndex) => itemIndex !== index))} />
            <div className="grid gap-4">
              <Field label="Certificate title" value={entry.title} onChange={(value) => updateEntry(index, 'title', value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Issuer" value={entry.issuer} onChange={(value) => updateEntry(index, 'issuer', value)} />
                <Field label="Year" value={entry.year} onChange={(value) => updateEntry(index, 'year', value)} />
              </div>
              <AssetField
                label="Issuer logo (JPG, PNG, or WebP)"
                accept={uploadRules.image.accept}
                value={entry.logoUrl}
                storedName={assetNames[entry.logoUrl]}
                preview={{ src: resolveAsset(entry.logoUrl), alt: 'Issuer logo preview' }}
                onChange={(value) => updateEntry(index, 'logoUrl', value)}
                onUpload={(file) => onUpload(file, `certificate-${entry.id}-logo`, `certificates.${index}.logoUrl`, 'image')}
                onClear={() => onClearAsset(entry.logoUrl, `certificates.${index}.logoUrl`)}
              />
              <AssetField
                label="Certificate document (PDF, JPG, or PNG)"
                accept={uploadRules.certificate.accept}
                value={entry.url}
                storedName={assetNames[entry.url]}
                onChange={(value) => updateEntry(index, 'url', value)}
                onUpload={(file) => onUpload(file, `certificate-${entry.id}-file`, `certificates.${index}.url`, 'certificate')}
                onClear={() => onClearAsset(entry.url, `certificates.${index}.url`)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ContactEditor({ portfolio, setPortfolio }) {
  return (
    <>
      <SectionTitle title="Contact & links" description="Edit your contact section copy and social profile URLs." />
      <div className={`${cardClass} grid gap-5 sm:grid-cols-2`}>
        <Field label="Contact section title" value={portfolio.contact.title} onChange={(value) => updatePath(setPortfolio, 'contact.title', value)} />
        <Field label="Section label" value={portfolio.contact.kicker} onChange={(value) => updatePath(setPortfolio, 'contact.kicker', value)} />
        <Field label="Contact details card heading" value={portfolio.contact.infoTitle} onChange={(value) => updatePath(setPortfolio, 'contact.infoTitle', value)} />
        <Field label="Email address" type="email" value={portfolio.email} onChange={(value) => updatePath(setPortfolio, 'email', value)} />
        <TextBlock label="Contact section introduction" value={portfolio.contact.description} onChange={(value) => updatePath(setPortfolio, 'contact.description', value)} rows={3} />
        <TextBlock label="Email card message" value={portfolio.contact.message} onChange={(value) => updatePath(setPortfolio, 'contact.message', value)} rows={3} />
        <Field label="Email card title" value={portfolio.contact.messageTitle} onChange={(value) => updatePath(setPortfolio, 'contact.messageTitle', value)} />
        <Field label="GitHub URL" type="url" value={portfolio.contact.github} onChange={(value) => updatePath(setPortfolio, 'contact.github', value)} />
        <Field label="LinkedIn URL" type="url" value={portfolio.contact.linkedin} onChange={(value) => updatePath(setPortfolio, 'contact.linkedin', value)} />
        <Field label="Footer back-to-top label" value={portfolio.footerBackLabel} onChange={(value) => updatePath(setPortfolio, 'footerBackLabel', value)} />
      </div>
    </>
  )
}

function EditorView({ activeSection, ...props }) {
  const editors = {
    profile: ProfileEditor,
    resume: ResumeEditor,
    about: AboutEditor,
    skills: SkillsEditor,
    experience: ExperienceEditor,
    projects: ProjectsEditor,
    certificates: CertificatesEditor,
    contact: ContactEditor,
  }
  const Editor = editors[activeSection]
  return Editor ? <Editor {...props} /> : null
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (email === 'admin@gmail.com' && password === 'Admin123') {
      onLogin()
      return
    }
    setError('Email or password is incorrect.')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#080b14] px-4 py-10 text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#4c1d9580,transparent_45%),radial-gradient(ellipse_at_100%_100%,#1d4ed830,transparent_35%)]" />
      <form onSubmit={submit} className="relative w-full max-w-[430px] rounded-3xl border border-white/10 bg-[#101625]/95 p-7 shadow-2xl shadow-black/40 sm:p-9">
        <div className="mb-7 grid size-12 place-items-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><ShieldCheck className="size-6" /></div>
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">Nishitha portfolio</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm text-slate-400">Sign in to edit your portfolio content.</p>
        <label className={`${labelClass} mt-7`}>
          Email address
          <input autoComplete="username" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} placeholder="admin@example.com" />
        </label>
        <label className={`${labelClass} mt-4`}>
          Password
          <input autoComplete="current-password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className={inputClass} placeholder="Enter your password" />
        </label>
        {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
        <button type="submit" className="mt-6 min-h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 text-sm font-bold text-white shadow-lg shadow-violet-900/20 transition hover:brightness-110">Sign in</button>
        <p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-3 text-xs leading-relaxed text-amber-100/80">Demo-only access: this static-site login is visible in the site code and is not secure authentication.</p>
        <a href="/" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"><ExternalLink className="size-4" /> Return to portfolio</a>
      </form>
    </main>
  )
}

export default function AdminPanel() {
  const {
    portfolio,
    setPortfolio,
    resetPortfolio,
    storageNotice,
    uploadAsset,
    removeAsset,
    resolveAsset,
    assetNames,
  } = usePortfolio()
  const [authenticated, setAuthenticated] = useState(false)
  const [activeSection, setActiveSection] = useState('overview')
  const [uploadError, setUploadError] = useState('')
  const active = sections.find((section) => section.id === activeSection) || sections[0]
  const ActiveIcon = active.icon

  if (!authenticated) return <Login onLogin={() => setAuthenticated(true)} />

  function reset() {
    if (window.confirm('Reset all portfolio edits in this browser to the original demo data?')) resetPortfolio()
  }

  async function handleUpload(file, id, path, ruleName) {
    const rule = uploadRules[ruleName]
    if (!fileMatchesRule(file, rule)) {
      setUploadError(`Choose a supported file type: ${rule.accept.replaceAll(',', ', ')}.`)
      return
    }
    if (file.size > maxUploadBytes) {
      setUploadError('Files must be 10 MB or smaller.')
      return
    }

    try {
      const reference = await uploadAsset(file, id)
      updatePath(setPortfolio, path, reference)
      setUploadError('')
    } catch (error) {
      setUploadError(`Upload failed: ${error.message}`)
    }
  }

  async function clearAsset(reference, path) {
    try {
      await removeAsset(reference)
      updatePath(setPortfolio, path, '')
      setUploadError('')
    } catch (error) {
      setUploadError(`Could not remove the uploaded file: ${error.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[258px] flex-col border-r border-white/[0.07] bg-[#0c111d] lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-6">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 font-extrabold text-white">N</span>
          <div><p className="font-bold text-white">Nishitha</p><p className="text-xs text-slate-500">Portfolio admin</p></div>
        </div>
        <nav aria-label="Admin sections" className="flex-1 space-y-1 overflow-y-auto p-4">
          {sections.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => setActiveSection(id)} aria-current={activeSection === id ? 'page' : undefined} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition ${activeSection === id ? 'bg-violet-400/10 text-violet-200' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}>
              <Icon className="size-[18px]" />
              {label}
              {activeSection === id && <span className="ml-auto size-1.5 rounded-full bg-violet-300" />}
            </button>
          ))}
        </nav>
        <div className="border-t border-white/[0.07] p-4">
          <button type="button" onClick={reset} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-slate-400 transition hover:bg-amber-400/[0.07] hover:text-amber-200"><RotateCcw className="size-4" /> Reset to demo data</button>
          <a href="/" className="mt-1 flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white"><ExternalLink className="size-4" /> View live portfolio</a>
          <button type="button" onClick={() => setAuthenticated(false)} className="mt-1 flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-slate-400 transition hover:bg-white/[0.04] hover:text-white"><LogOut className="size-4" /> Sign out</button>
        </div>
      </aside>

      <div className="lg:pl-[258px]">
        <header className="sticky top-0 z-10 border-b border-white/[0.07] bg-[#080b14]/90 backdrop-blur-xl">
          <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-9">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 font-extrabold text-white lg:hidden">N</span>
              <div>
                <p className="text-xs text-slate-500">Portfolio / {active.label}</p>
                <h1 className="mt-0.5 flex items-center gap-2 text-sm font-semibold text-white sm:text-base"><ActiveIcon className="size-4 text-violet-300" /> {active.label}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <span className={`hidden items-center gap-2 text-xs sm:inline-flex ${storageNotice ? 'text-amber-200' : 'text-emerald-300'}`}>
                <span className={`size-1.5 rounded-full ${storageNotice ? 'bg-amber-300' : 'bg-emerald-300'}`} />
                {storageNotice ? 'Save issue' : 'Saved in this browser'}
              </span>
              <a href="/" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-semibold text-slate-300 transition hover:border-violet-300/30 hover:text-white sm:text-sm"><ExternalLink className="size-4" /><span className="hidden sm:inline">View site</span></a>
              <button type="button" onClick={() => setAuthenticated(false)} aria-label="Sign out" title="Sign out" className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-white/20 hover:text-white"><LogOut className="size-4" /></button>
            </div>
          </div>
          <nav aria-label="Admin sections" className="flex gap-1 overflow-x-auto border-t border-white/[0.06] px-3 py-2 lg:hidden">
            {sections.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" onClick={() => setActiveSection(id)} aria-current={activeSection === id ? 'page' : undefined} className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-medium ${activeSection === id ? 'bg-violet-400/10 text-violet-200' : 'text-slate-400 hover:bg-white/[0.04]'}`}>
                <Icon className="size-4" />{label}
              </button>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
          {activeSection === 'overview' ? (
            <Overview portfolio={portfolio} storageNotice={storageNotice} onNavigate={setActiveSection} />
          ) : (
            <>
              {uploadError && <p role="alert" className="mb-5 rounded-xl border border-rose-400/25 bg-rose-400/10 p-4 text-sm text-rose-200">{uploadError}</p>}
              <EditorView
                activeSection={activeSection}
                portfolio={portfolio}
                setPortfolio={setPortfolio}
                resolveAsset={resolveAsset}
                assetNames={assetNames}
                onUpload={handleUpload}
                onClearAsset={clearAsset}
              />
            </>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><Save className="size-3.5" /> Text saves in localStorage; uploads use IndexedDB, in this browser only.</span>
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-slate-400 transition hover:text-amber-200"><RotateCcw className="size-3.5" /> Reset to demo data</button>
          </div>
        </main>
      </div>
    </div>
  )
}
