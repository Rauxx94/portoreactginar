import { useState } from 'react'
import { compressImageToDataUrl } from '../data/usePortfolioData'

const TABS = [
  { id: 'profile', label: 'Profile & Foto' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Education & Certs' },
  { id: 'volunteers', label: 'Pengalaman / Volunteers' },
  { id: 'stack', label: 'Tech Stack' },
]

export function AdminPage({ data, setData, onReset, onBack }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [statusMsg, setStatusMsg] = useState('')

  const notify = (msg) => {
    setStatusMsg(msg)
    setTimeout(() => setStatusMsg(''), 2500)
  }

  const updateProfile = (field, value) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }))
  }

  const handlePhotoUpload = async (e, onSuccess) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await compressImageToDataUrl(file)
      onSuccess(dataUrl)
      notify('Foto berhasil diupload & disimpan.')
    } catch (err) {
      notify(err.message || 'Gagal memproses foto.')
    }
    e.target.value = ''
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio-data.json'
    a.click()
    URL.revokeObjectURL(url)
    notify('Data berhasil diexport ke portfolio-data.json')
  }

  const handleImportJson = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result)
        setData((prev) => ({ ...prev, ...parsed }))
        notify('Data JSON berhasil diimport.')
      } catch {
        notify('File JSON tidak valid.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const updateListItem = (key, idx, field, value) => {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }))
  }

  const removeListItem = (key, idx) => {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }))
    notify('Item dihapus.')
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container-editorial admin-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="nav-dot" />
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.06em' }}>
              ADMIN / PORTFOLIO CMS
            </span>
            {statusMsg && <span className="admin-toast font-mono">{statusMsg}</span>}
          </div>

          <div className="admin-actions">
            <button type="button" className="btn-secondary admin-btn-sm" onClick={handleExportJson}>
              Export JSON
            </button>
            <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer' }}>
              Import JSON
              <input type="file" accept=".json" hidden onChange={handleImportJson} />
            </label>
            <button
              type="button"
              className="btn-secondary admin-btn-sm"
              onClick={() => {
                onReset()
                notify('Data dikembalikan ke default.')
              }}
            >
              Reset
            </button>
            <button type="button" className="btn-primary admin-btn-sm" onClick={onBack}>
              ← Lihat Portofolio
            </button>
          </div>
        </div>
      </header>

      <main className="container-editorial" style={{ paddingTop: '32px', paddingBottom: '72px' }}>
        <nav className="admin-tabs" aria-label="Admin sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* ================= TAB 1: PROFILE & FOTO ================= */}
        {activeTab === 'profile' && (
          <section className="admin-panel">
            <h2 className="admin-panel-title">Profile, Foto &amp; Kontak</h2>
            <div className="admin-grid-2">
              <div className="admin-field-group">
                <label className="admin-label">Nama Depan</label>
                <input
                  className="admin-input"
                  value={data.profile.firstName}
                  onChange={(e) => updateProfile('firstName', e.target.value)}
                />

                <label className="admin-label">Nama Belakang (Italic Serif)</label>
                <input
                  className="admin-input"
                  value={data.profile.lastName}
                  onChange={(e) => updateProfile('lastName', e.target.value)}
                />

                <label className="admin-label">Tagline Atas</label>
                <input
                  className="admin-input"
                  value={data.profile.tagline}
                  onChange={(e) => updateProfile('tagline', e.target.value)}
                />

                <label className="admin-label">Lokasi &amp; Kontak</label>
                <input
                  className="admin-input"
                  value={data.profile.location}
                  onChange={(e) => updateProfile('location', e.target.value)}
                />

                <label className="admin-label">Bio Singkat</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={data.profile.bio}
                  onChange={(e) => updateProfile('bio', e.target.value)}
                />
              </div>

              <div className="admin-field-group">
                <label className="admin-label">Foto Profil (Upload File atau URL)</label>
                <div className="admin-photo-box">
                  <img
                    src={data.profile.photoUrl}
                    alt="Preview Profil"
                    style={{ width: '110px', height: '136px', objectFit: 'cover', border: '1px solid var(--border)' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                    <label className="btn-primary admin-btn-sm" style={{ width: 'fit-content', cursor: 'pointer' }}>
                      Upload Foto Baru
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handlePhotoUpload(e, (url) => updateProfile('photoUrl', url))}
                      />
                    </label>
                    <input
                      className="admin-input"
                      placeholder="atau tempel URL foto (/profile.jpg)"
                      value={data.profile.photoUrl.startsWith('data:') ? '' : data.profile.photoUrl}
                      onChange={(e) => updateProfile('photoUrl', e.target.value)}
                    />
                  </div>
                </div>

                <label className="admin-label">Caption Foto Kiri &amp; Kanan</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input
                    className="admin-input"
                    value={data.profile.photoCaptionLeft}
                    onChange={(e) => updateProfile('photoCaptionLeft', e.target.value)}
                  />
                  <input
                    className="admin-input"
                    value={data.profile.photoCaptionRight}
                    onChange={(e) => updateProfile('photoCaptionRight', e.target.value)}
                  />
                </div>

                <label className="admin-label">Link GitHub</label>
                <input
                  className="admin-input"
                  value={data.profile.githubUrl}
                  onChange={(e) => updateProfile('githubUrl', e.target.value)}
                />

                <label className="admin-label">Link LinkedIn</label>
                <input
                  className="admin-input"
                  value={data.profile.linkedinUrl}
                  onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                />

                <label className="admin-label">Email (mailto:...)</label>
                <input
                  className="admin-input"
                  value={data.profile.emailUrl}
                  onChange={(e) => updateProfile('emailUrl', e.target.value)}
                />
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 2: PROJECTS ================= */}
        {activeTab === 'projects' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Daftar Projects ({data.projects.length})</h2>
              <button
                type="button"
                className="btn-primary admin-btn-sm"
                onClick={() => {
                  const nextNum = String(data.projects.length + 1).padStart(2, '0')
                  setData((prev) => ({
                    ...prev,
                    projects: [
                      ...prev.projects,
                      {
                        id: Date.now(),
                        index: nextNum,
                        title: 'New Project',
                        category: 'Web Application',
                        status: 'In Progress',
                        desc: 'Deskripsi proyek baru.',
                        highlights: [],
                        stack: ['React', 'Vite'],
                        year: '2026',
                        thumbnail:
                          'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
                        videoSrc: '',
                        gallery: [],
                      },
                    ],
                  }))
                  notify('Proyek baru ditambahkan.')
                }}
              >
                + Tambah Project
              </button>
            </div>

            <div className="admin-cards-stack">
              {data.projects.map((proj, idx) => (
                <div key={proj.id} className="admin-item-card">
                  <div className="admin-item-header">
                    <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                      PROJECT {proj.index || String(idx + 1).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => removeListItem('projects', idx)}
                    >
                      Hapus
                    </button>
                  </div>

                  <div className="admin-grid-3">
                    <div>
                      <label className="admin-label">Judul</label>
                      <input
                        className="admin-input"
                        value={proj.title}
                        onChange={(e) => updateListItem('projects', idx, 'title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Kategori</label>
                      <input
                        className="admin-input"
                        value={proj.category}
                        onChange={(e) => updateListItem('projects', idx, 'category', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Status &amp; Tahun</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '8px' }}>
                        <input
                          className="admin-input"
                          value={proj.status}
                          onChange={(e) => updateListItem('projects', idx, 'status', e.target.value)}
                        />
                        <input
                          className="admin-input"
                          value={proj.year}
                          onChange={(e) => updateListItem('projects', idx, 'year', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <label className="admin-label">Deskripsi</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={proj.desc}
                    onChange={(e) => updateListItem('projects', idx, 'desc', e.target.value)}
                  />

                  <div className="admin-grid-2" style={{ marginTop: '8px' }}>
                    <div>
                      <label className="admin-label">Tech Stack (pisahkan dengan koma)</label>
                      <input
                        className="admin-input"
                        value={proj.stack.join(', ')}
                        onChange={(e) =>
                          updateListItem(
                            'projects',
                            idx,
                            'stack',
                            e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className="admin-label">Thumbnail / Foto &amp; Video URL</label>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                        {proj.thumbnail && (
                          <img
                            src={proj.thumbnail}
                            alt={proj.title}
                            style={{ width: '48px', height: '34px', objectFit: 'cover', border: '1px solid var(--border)' }}
                          />
                        )}
                        <input
                          className="admin-input"
                          placeholder="URL Gambar Thumbnail"
                          value={proj.thumbnail?.startsWith('data:') ? '' : proj.thumbnail || ''}
                          onChange={(e) => updateListItem('projects', idx, 'thumbnail', e.target.value)}
                        />
                        <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                          Upload Foto
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handlePhotoUpload(e, (url) => {
                                updateListItem('projects', idx, 'thumbnail', url)
                                updateListItem('projects', idx, 'videoSrc', '')
                              })
                            }
                          />
                        </label>
                      </div>
                      <input
                        className="admin-input"
                        placeholder="URL Video (.mp4) opsional (kosongkan jika pakai foto)"
                        value={proj.videoSrc || ''}
                        onChange={(e) => updateListItem('projects', idx, 'videoSrc', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Highlight Foto / Video Showreels untuk Modal Popup */}
                  <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                    <div className="admin-item-header" style={{ marginBottom: '8px' }}>
                      <label className="admin-label" style={{ margin: 0 }}>
                        Highlight Foto / Video Showreels ({(proj.gallery || []).length})
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer' }}>
                          + Upload Foto Highlight
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) =>
                              handlePhotoUpload(e, (url) => {
                                const current = proj.gallery || []
                                updateListItem('projects', idx, 'gallery', [
                                  ...current,
                                  { type: 'image', src: url, caption: `Highlight ${current.length + 1}` },
                                ])
                              })
                            }
                          />
                        </label>
                        <button
                          type="button"
                          className="btn-secondary admin-btn-sm"
                          onClick={() => {
                            const current = proj.gallery || []
                            updateListItem('projects', idx, 'gallery', [
                              ...current,
                              { type: 'video', src: '', caption: `Showreel ${current.length + 1}` },
                            ])
                            notify('Slot video highlight ditambahkan.')
                          }}
                        >
                          + Slot Video
                        </button>
                      </div>
                    </div>

                    {(proj.gallery || []).map((gItem, gIdx) => (
                      <div
                        key={gIdx}
                        style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap' }}
                      >
                        <span className="font-mono" style={{ fontSize: '10px', width: '48px' }}>
                          {gItem.type.toUpperCase()}
                        </span>
                        <input
                          className="admin-input"
                          style={{ maxWidth: '170px' }}
                          placeholder="Caption"
                          value={gItem.caption || ''}
                          onChange={(e) => {
                            const next = (proj.gallery || []).map((item, i) =>
                              i === gIdx ? { ...item, caption: e.target.value } : item
                            )
                            updateListItem('projects', idx, 'gallery', next)
                          }}
                        />
                        <input
                          className="admin-input"
                          style={{ flex: 1, minWidth: '160px' }}
                          placeholder={gItem.type === 'video' ? 'URL Video (.mp4)' : 'URL Foto'}
                          value={gItem.src?.startsWith('data:') ? '' : gItem.src || ''}
                          onChange={(e) => {
                            const next = (proj.gallery || []).map((item, i) =>
                              i === gIdx ? { ...item, src: e.target.value } : item
                            )
                            updateListItem('projects', idx, 'gallery', next)
                          }}
                        />
                        <button
                          type="button"
                          className="admin-delete-btn"
                          onClick={() => {
                            const next = (proj.gallery || []).filter((_, i) => i !== gIdx)
                            updateListItem('projects', idx, 'gallery', next)
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= TAB 3: EDUCATION & CERTS ================= */}
        {activeTab === 'credentials' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Pendidikan</h2>
              <button
                type="button"
                className="btn-primary admin-btn-sm"
                onClick={() => {
                  setData((prev) => ({
                    ...prev,
                    education: [
                      ...prev.education,
                      {
                        id: Date.now(),
                        institution: 'Nama Universitas / Sekolah',
                        level: 'PROGRAM',
                        degree: 'Jurusan / Gelar',
                        description: 'Deskripsi singkat pendidikan.',
                      },
                    ],
                  }))
                  notify('Pendidikan ditambahkan.')
                }}
              >
                + Tambah Pendidikan
              </button>
            </div>

            <div className="admin-cards-stack" style={{ marginBottom: '36px' }}>
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="admin-item-card">
                  <div className="admin-item-header">
                    <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                      EDUCATION #{idx + 1}
                    </span>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => removeListItem('education', idx)}
                    >
                      Hapus
                    </button>
                  </div>
                  <div className="admin-grid-3">
                    <div>
                      <label className="admin-label">Institusi</label>
                      <input
                        className="admin-input"
                        value={edu.institution}
                        onChange={(e) => updateListItem('education', idx, 'institution', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Program / Gelar</label>
                      <input
                        className="admin-input"
                        value={edu.degree}
                        onChange={(e) => updateListItem('education', idx, 'degree', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Label Tingkat</label>
                      <input
                        className="admin-input"
                        value={edu.level}
                        onChange={(e) => updateListItem('education', idx, 'level', e.target.value)}
                      />
                    </div>
                  </div>
                  <label className="admin-label">Deskripsi</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={edu.description}
                    onChange={(e) => updateListItem('education', idx, 'description', e.target.value)}
                  />
                  <label className="admin-label">Logo / Foto Kampus (Opsional)</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {edu.logoUrl && (
                      <img
                        src={edu.logoUrl}
                        alt={edu.institution}
                        style={{ width: '40px', height: '40px', objectFit: 'cover', border: '1px solid var(--border)' }}
                      />
                    )}
                    <input
                      className="admin-input"
                      placeholder="URL foto / logo"
                      value={edu.logoUrl?.startsWith('data:') ? '' : edu.logoUrl || ''}
                      onChange={(e) => updateListItem('education', idx, 'logoUrl', e.target.value)}
                    />
                    <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                      Upload Foto
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                          handlePhotoUpload(e, (url) => updateListItem('education', idx, 'logoUrl', url))
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Sertifikasi &amp; Penghargaan ({data.certifications.length})</h2>
              <button
                type="button"
                className="btn-primary admin-btn-sm"
                onClick={() => {
                  setData((prev) => ({
                    ...prev,
                    certifications: [
                      ...prev.certifications,
                      {
                        year: '2026',
                        badge: 'Certificate',
                        title: 'New Certification',
                        desc: 'Deskripsi pencapaian atau kredensial.',
                        issuer: 'Nama Penyelenggara',
                      },
                    ],
                  }))
                  notify('Sertifikasi ditambahkan.')
                }}
              >
                + Tambah Sertifikasi
              </button>
            </div>

            <div className="admin-cards-stack">
              {data.certifications.map((cert, idx) => (
                <div key={idx} className="admin-item-card">
                  <div className="admin-item-header">
                    <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                      CERTIFICATION #{idx + 1}
                    </span>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => removeListItem('certifications', idx)}
                    >
                      Hapus
                    </button>
                  </div>
                  <div className="admin-grid-3">
                    <div>
                      <label className="admin-label">Judul</label>
                      <input
                        className="admin-input"
                        value={cert.title}
                        onChange={(e) => updateListItem('certifications', idx, 'title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Badge / Kategori</label>
                      <input
                        className="admin-input"
                        value={cert.badge}
                        onChange={(e) => updateListItem('certifications', idx, 'badge', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="admin-label">Penerbit &amp; Tahun</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '8px' }}>
                        <input
                          className="admin-input"
                          value={cert.issuer}
                          onChange={(e) => updateListItem('certifications', idx, 'issuer', e.target.value)}
                        />
                        <input
                          className="admin-input"
                          value={cert.year}
                          onChange={(e) => updateListItem('certifications', idx, 'year', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <label className="admin-label">Deskripsi</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={cert.desc}
                    onChange={(e) => updateListItem('certifications', idx, 'desc', e.target.value)}
                  />
                  <label className="admin-label">Foto Sertifikat (Opsional)</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {cert.imageUrl && (
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        style={{ width: '56px', height: '38px', objectFit: 'cover', border: '1px solid var(--border)' }}
                      />
                    )}
                    <input
                      className="admin-input"
                      placeholder="URL gambar sertifikat"
                      value={cert.imageUrl?.startsWith('data:') ? '' : cert.imageUrl || ''}
                      onChange={(e) => updateListItem('certifications', idx, 'imageUrl', e.target.value)}
                    />
                    <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                      Upload Foto
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                          handlePhotoUpload(e, (url) => updateListItem('certifications', idx, 'imageUrl', url))
                        }
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= TAB 4: VOLUNTEERS / PENGALAMAN ================= */}
        {activeTab === 'volunteers' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Pengalaman &amp; Aktivitas ({data.volunteers.length})</h2>
              <button
                type="button"
                className="btn-primary admin-btn-sm"
                onClick={() => {
                  setData((prev) => ({
                    ...prev,
                    volunteers: [
                      ...prev.volunteers,
                      {
                        id: Date.now(),
                        title: 'Kegiatan / Pengalaman Baru',
                        role: 'Role / Posisi',
                        org: 'Organisasi / Instansi',
                        year: '2026',
                        thumb_src:
                          'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
                      },
                    ],
                  }))
                  notify('Pengalaman baru ditambahkan.')
                }}
              >
                + Tambah Pengalaman
              </button>
            </div>

            <div className="admin-cards-stack">
              {data.volunteers.map((vol, idx) => (
                <div key={vol.id} className="admin-item-card">
                  <div className="admin-item-header">
                    <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                      ACTIVITY #{idx + 1}
                    </span>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => removeListItem('volunteers', idx)}
                    >
                      Hapus
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <img
                      src={vol.thumb_src}
                      alt={vol.title}
                      style={{ width: '120px', height: '82px', objectFit: 'cover', border: '1px solid var(--border)' }}
                    />
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div className="admin-grid-2">
                        <div>
                          <label className="admin-label">Judul Kegiatan</label>
                          <input
                            className="admin-input"
                            value={vol.title}
                            onChange={(e) => updateListItem('volunteers', idx, 'title', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="admin-label">Peran / Role</label>
                          <input
                            className="admin-input"
                            value={vol.role}
                            onChange={(e) => updateListItem('volunteers', idx, 'role', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="admin-label">Organisasi</label>
                          <input
                            className="admin-input"
                            value={vol.org}
                            onChange={(e) => updateListItem('volunteers', idx, 'org', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="admin-label">Tahun &amp; Foto</label>
                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <input
                              className="admin-input"
                              style={{ width: '76px' }}
                              value={vol.year}
                              onChange={(e) => updateListItem('volunteers', idx, 'year', e.target.value)}
                            />
                            <input
                              className="admin-input"
                              style={{ flex: 1, minWidth: '120px' }}
                              placeholder="URL foto"
                              value={vol.thumb_src?.startsWith('data:') ? '' : vol.thumb_src || ''}
                              onChange={(e) => updateListItem('volunteers', idx, 'thumb_src', e.target.value)}
                            />
                            <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer' }}>
                              Upload Foto
                              <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={(e) =>
                                  handlePhotoUpload(e, (url) => updateListItem('volunteers', idx, 'thumb_src', url))
                                }
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= TAB 5: TECH STACK ================= */}
        {activeTab === 'stack' && (
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Tech Stack ({data.techStack.length})</h2>
              <button
                type="button"
                className="btn-primary admin-btn-sm"
                onClick={() => {
                  setData((prev) => ({
                    ...prev,
                    techStack: [
                      ...prev.techStack,
                      {
                        name: 'TypeScript',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
                      },
                    ],
                  }))
                  notify('Tech stack ditambahkan.')
                }}
              >
                + Tambah Tech
              </button>
            </div>

            <div className="admin-cards-stack">
              {data.techStack.map((tech, idx) => (
                <div
                  key={idx}
                  className="admin-item-card"
                  style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}
                >
                  <img src={tech.icon} alt={tech.name} style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                  <input
                    className="admin-input"
                    style={{ maxWidth: '160px' }}
                    value={tech.name}
                    onChange={(e) => updateListItem('techStack', idx, 'name', e.target.value)}
                  />
                  <input
                    className="admin-input"
                    style={{ flex: 1, minWidth: '160px' }}
                    placeholder="URL icon / logo"
                    value={tech.icon?.startsWith('data:') ? '' : tech.icon || ''}
                    onChange={(e) => updateListItem('techStack', idx, 'icon', e.target.value)}
                  />
                  <label className="btn-secondary admin-btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }}>
                    Upload Icon
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) =>
                        handlePhotoUpload(e, (url) => updateListItem('techStack', idx, 'icon', url))
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() => removeListItem('techStack', idx)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
