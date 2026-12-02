import { useEffect, useRef, useState } from 'react'
import {
    fetchNews, createNews, updateNews, deleteNews, uploadNewsImage,
} from '../../lib/news'
import { upsertInfoTab, fetchInfoTab } from '../../lib/infoContent'
import { useAuth } from '../../context/AuthContext'

const TABS = ['agua', 'esgoto', 'drenagem', 'residuos']
const EMPTY_FORM = { id: null, title: '', description: '', image_url: '', source_url: '' }
import {
    fetchInfoCharts, upsertInfoChart, deleteInfoChart,
} from '../../lib/infoContent'

export default function AdminPanel() {
    const { user } = useAuth()

    const [news, setNews] = useState([])
    const [newsForm, setNewsForm] = useState(EMPTY_FORM)
    const [imageFile, setImageFile] = useState(null)
    const [preview, setPreview] = useState('')
    const [saving, setSaving] = useState(false)
    const [err, setErr] = useState('')
    const fileInputRef = useRef(null)

    const [charts, setCharts] = useState([])
    const [chartForm, setChartForm] = useState(null)
    const [chartJson, setChartJson] = useState('')
    const [chartErr, setChartErr] = useState('')

    const [tabSlug, setTabSlug] = useState('agua')
    const [tabForm, setTabForm] = useState({ title: '', description: '' })

    async function loadNews() {
        try { setNews(await fetchNews()) } catch (e) { setErr(e.message) }
    }
    async function loadTab(slug) {
        try {
            const t = await fetchInfoTab(slug)
            setTabForm({ title: t.title, description: t.description })
        } catch (e) { setErr(e.message) }
    }

    async function loadCharts(slug) {
        try { setCharts(await fetchInfoCharts(slug)) } catch (e) { setErr(e.message) }
    }

    useEffect(() => { loadNews() }, [])
    useEffect(() => { loadTab(tabSlug) }, [tabSlug])
    useEffect(() => { loadCharts(tabSlug) }, [tabSlug])

    useEffect(() => {
        return () => { if (preview) URL.revokeObjectURL(preview) }
    }, [preview])

    function startNewChart() {
        setChartForm({
            id: null,
            tab_slug: tabSlug,
            chart_key: `chart_${Date.now()}`,
            chart_type: 'bar',
            title: '',
            ordem: charts.length,
        })
        setChartJson(JSON.stringify({
            labels: ['A', 'B', 'C'],
            datasets: [{ label: 'Série 1', data: [1, 2, 3], backgroundColor: 'rgb(35,86,120)' }]
        }, null, 2))
        setChartErr('')
    }

    function startEditChart(c) {
        setChartForm({
            id: c.id, tab_slug: c.tab_slug, chart_key: c.chart_key,
            chart_type: c.chart_type, title: c.title, ordem: c.ordem,
        })
        setChartJson(JSON.stringify(c.data, null, 2))
        setChartErr('')
    }

    async function saveChart(e) {
        e.preventDefault()
        setChartErr('')
        let parsed
        try { parsed = JSON.parse(chartJson) }
        catch { setChartErr('JSON inválido'); return }

        try {
            await upsertInfoChart({ ...chartForm, data: parsed })
            setChartForm(null)
            setChartJson('')
            await loadCharts(tabSlug)
        } catch (err) {
            setChartErr(err.message)
        }
    }

    async function removeChart(id) {
        if (!confirm('Excluir gráfico?')) return
        try { await deleteInfoChart(id); await loadCharts(tabSlug) } catch (e) { setErr(e.message) }
    }

    function resetForm() {
        setNewsForm(EMPTY_FORM)
        setImageFile(null)
        setPreview('')
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    function handleImageChange(e) {
        const f = e.target.files?.[0]
        if (!f) return
        setImageFile(f)
        if (preview) URL.revokeObjectURL(preview)
        setPreview(URL.createObjectURL(f))
    }

    async function saveNews(e) {
        e.preventDefault()
        setErr('')
        setSaving(true)
        try {
            let imageUrl = newsForm.image_url

            if (imageFile) {
                imageUrl = await uploadNewsImage(imageFile, user.id)
            }

            const payload = {
                title: newsForm.title,
                description: newsForm.description,
                image_url: imageUrl || null,
                source_url: newsForm.source_url || null,
            }

            if (newsForm.id) await updateNews(newsForm.id, payload)
            else await createNews(payload)

            resetForm()
            await loadNews()
        } catch (e) {
            setErr(e.message)
        } finally {
            setSaving(false)
        }
    }

    async function removeNews(id) {
        if (!confirm('Excluir notícia?')) return
        try { await deleteNews(id); await loadNews() } catch (e) { setErr(e.message) }
    }

    function startEdit(n) {
        setNewsForm({
            id: n.id,
            title: n.title,
            description: n.description,
            image_url: n.image_url || '',
            source_url: n.source_url || '',
        })
        setImageFile(null)
        setPreview(n.image_url || '')
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    async function saveTab(e) {
        e.preventDefault()
        try { await upsertInfoTab(tabSlug, tabForm) } catch (e) { setErr(e.message) }
    }

    return (
        <div style={{ marginTop: 40, width: '100%', color: '#102A3B' }}>
            <h2>Painel Administrativo</h2>
            {err && <p style={{ color: 'red' }}>{err}</p>}

            <section style={{ marginTop: 24, background: 'white', padding: 16, borderRadius: 8 }}>
                <h3>{newsForm.id ? 'Editar notícia' : 'Nova notícia'}</h3>

                <form onSubmit={saveNews} style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
                    <input placeholder="Título" value={newsForm.title}
                        onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} required />

                    <textarea placeholder="Descrição" rows={4} value={newsForm.description}
                        onChange={e => setNewsForm({ ...newsForm, description: e.target.value })} required />

                    <input placeholder="URL da fonte (opcional)" value={newsForm.source_url}
                        onChange={e => setNewsForm({ ...newsForm, source_url: e.target.value })} />

                    {/* Upload da imagem */}
                    <label style={{ fontSize: 14, fontWeight: 'bold' }}>Imagem da notícia</label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,.gif,.webp"
                        onChange={handleImageChange}
                    />

                    {(preview || newsForm.image_url) && (
                        <figure style={{ margin: 0, maxWidth: 240 }}>
                            <img
                                src={preview || newsForm.image_url}
                                alt="preview"
                                style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }}
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    setImageFile(null)
                                    setPreview('')
                                    setNewsForm({ ...newsForm, image_url: '' })
                                    if (fileInputRef.current) fileInputRef.current.value = ''
                                }}
                                style={{ fontSize: 12, marginTop: 4 }}
                            >
                                Remover imagem
                            </button>
                        </figure>
                    )}

                    <button type="submit" disabled={saving}>
                        {saving ? 'Salvando…' : newsForm.id ? 'Atualizar' : 'Criar'}
                    </button>

                    {newsForm.id && (
                        <button type="button" onClick={resetForm}>Cancelar edição</button>
                    )}
                </form>

                <ul>
                    {news.map(n => (
                        <li key={n.id} style={{ marginBottom: 8 }}>
                            <strong>{n.title}</strong> — {n.description.slice(0, 60)}…
                            <button onClick={() => startEdit(n)} style={{ marginLeft: 8 }}>Editar</button>
                            <button onClick={() => removeNews(n.id)} style={{ marginLeft: 4 }}>Excluir</button>
                        </li>
                    ))}
                </ul>
            </section>

            <section style={{ marginTop: 24, background: 'white', padding: 16, borderRadius: 8 }}>
                <h3>Textos das abas de Saneamento</h3>
                <select value={tabSlug} onChange={e => setTabSlug(e.target.value)}>
                    {TABS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>

                <form onSubmit={saveTab} style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                    <input placeholder="Título" value={tabForm.title}
                        onChange={e => setTabForm({ ...tabForm, title: e.target.value })} required />
                    <textarea placeholder="Descrição" rows={5} value={tabForm.description}
                        onChange={e => setTabForm({ ...tabForm, description: e.target.value })} required />
                    <button type="submit">Salvar</button>
                </form>
            </section>

            <section style={{ marginTop: 24, background: 'white', padding: 16, borderRadius: 8 }}>
                <h3>Gráficos da aba "{tabSlug}"</h3>

                <button type="button" onClick={startNewChart} style={{ marginBottom: 12 }}>
                    + Novo gráfico
                </button>

                {chartForm && (
                    <form onSubmit={saveChart} style={{ display: 'grid', gap: 8, marginBottom: 16, border: '1px solid #ccc', padding: 12, borderRadius: 8 }}>
                        <label>Título</label>
                        <input value={chartForm.title}
                            onChange={e => setChartForm({ ...chartForm, title: e.target.value })} required />

                        <label>Tipo</label>
                        <select value={chartForm.chart_type}
                            onChange={e => setChartForm({ ...chartForm, chart_type: e.target.value })}>
                            <option value="pie">Pizza</option>
                            <option value="bar">Barra</option>
                            <option value="line">Linha</option>
                        </select>

                        <label>Ordem</label>
                        <input type="number" value={chartForm.ordem}
                            onChange={e => setChartForm({ ...chartForm, ordem: Number(e.target.value) })} />

                        <label>Data (JSON)</label>
                        <textarea
                            rows={12}
                            value={chartJson}
                            onChange={e => setChartJson(e.target.value)}
                            style={{ fontFamily: 'monospace', fontSize: 12 }}
                        />

                        {chartErr && <p style={{ color: 'red' }}>{chartErr}</p>}

                        <div style={{ display: 'flex', gap: 8 }}>
                            <button type="submit">Salvar gráfico</button>
                            <button type="button" onClick={() => { setChartForm(null); setChartJson(''); setChartErr('') }}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                )}

                <ul>
                    {charts.map(c => (
                        <li key={c.id} style={{ marginBottom: 8 }}>
                            <strong>[{c.chart_type}] {c.title}</strong>
                            <button onClick={() => startEditChart(c)} style={{ marginLeft: 8 }}>Editar</button>
                            <button onClick={() => removeChart(c.id)} style={{ marginLeft: 4 }}>Excluir</button>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}