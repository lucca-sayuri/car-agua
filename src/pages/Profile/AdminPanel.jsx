import { useEffect, useRef, useState } from 'react'
import {
    fetchNews,
    createNews,
    updateNews,
    deleteNews,
    uploadNewsImage,
} from '../../lib/news'
import {
    upsertInfoTab,
    fetchInfoTab,
    fetchInfoCharts,
    upsertInfoChart,
    deleteInfoChart,
} from '../../lib/infoContent'
import { useAuth } from '../../context/AuthContext'
import { IoCloseSharp } from 'react-icons/io5'
import { FaPlus } from 'react-icons/fa6'
import './AdminPanel.css'

const TABS = ['agua', 'esgoto', 'drenagem', 'residuos']
const EMPTY_FORM = {
    id: null,
    title: '',
    description: '',
    image_url: '',
    source_url: '',
}

export default function AdminPanel() {
    const { user, profile, isAdmin, isModerator } = useAuth()

    // 🛡️ GUARD: se não for admin de verdade, NÃO renderiza nada
    // linha do guard:
    const allowed = Boolean(
        (isAdmin || isModerator) &&      // <-- admin OU moderator
        user?.id &&
        profile?.id === user.id &&
        (profile?.role === 'admin' || profile?.role === 'moderator')
    )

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
        try {
            setNews(await fetchNews())
        } catch (e) {
            setErr(e.message)
        }
    }

    async function loadTab(slug) {
        try {
            const t = await fetchInfoTab(slug)
            setTabForm({ title: t.title, description: t.description })
        } catch (e) {
            setErr(e.message)
        }
    }

    async function loadCharts(slug) {
        try {
            setCharts(await fetchInfoCharts(slug))
        } catch (e) {
            setErr(e.message)
        }
    }

    useEffect(() => {
        if (!allowed) return
        loadNews()
    }, [allowed])

    useEffect(() => {
        if (!allowed) return
        loadTab(tabSlug)
        loadCharts(tabSlug)
        setChartForm(null)
        setChartJson('')
        setChartErr('')
    }, [tabSlug, allowed])

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview)
        }
    }, [preview])

    if (!allowed) return null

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
            if (imageFile) imageUrl = await uploadNewsImage(imageFile, user.id)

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
        try {
            await deleteNews(id)
            await loadNews()
        } catch (e) {
            setErr(e.message)
        }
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
        try {
            await upsertInfoTab(tabSlug, tabForm)
        } catch (e) {
            setErr(e.message)
        }
    }

    function startNewChart() {
        setChartForm({
            id: null,
            tab_slug: tabSlug,
            chart_key: `chart_${Date.now()}`,
            chart_type: 'bar',
            title: '',
            ordem: charts.length,
        })
        setChartJson(
            JSON.stringify(
                {
                    labels: ['A', 'B', 'C'],
                    datasets: [
                        {
                            label: 'Série 1',
                            data: [1, 2, 3],
                            backgroundColor: 'rgb(35,86,120)',
                        },
                    ],
                },
                null,
                2
            )
        )
        setChartErr('')
    }

    function startEditChart(c) {
        setChartForm({
            id: c.id,
            tab_slug: c.tab_slug,
            chart_key: c.chart_key,
            chart_type: c.chart_type,
            title: c.title,
            ordem: c.ordem,
        })
        setChartJson(JSON.stringify(c.data, null, 2))
        setChartErr('')
    }

    async function saveChart(e) {
        e.preventDefault()
        setChartErr('')

        let parsed
        try {
            parsed = JSON.parse(chartJson)
        } catch {
            setChartErr('JSON inválido')
            return
        }

        try {
            await upsertInfoChart({ ...chartForm, data: parsed })
            setChartForm(null)
            setChartJson('')
            await loadCharts(tabSlug)
        } catch (e) {
            setChartErr(e.message)
        }
    }

    async function removeChart(id) {
        if (!confirm('Excluir gráfico?')) return
        try {
            await deleteInfoChart(id)
            await loadCharts(tabSlug)
        } catch (e) {
            setErr(e.message)
        }
    }

    return (
        <div className="admin-area">
            {err && <p style={{ color: 'red' }}>{err}</p>}

            <h2 className="panel-title">Painel Administrativo</h2>

            {/* ===== NOTÍCIAS ===== */}
            <section className="admin-panel">
                <h3>{newsForm.id ? 'Editar notícia' : 'Nova notícia'}</h3>

                <form onSubmit={saveNews} style={{ display: 'grid', gap: 8 }}>
                    <input
                        placeholder="Título"
                        className="news-input"
                        value={newsForm.title}
                        onChange={(e) =>
                            setNewsForm({ ...newsForm, title: e.target.value })
                        }
                        required
                    />

                    <textarea
                        placeholder="Descrição"
                        className="news-input"
                        rows={4}
                        value={newsForm.description}
                        onChange={(e) =>
                            setNewsForm({ ...newsForm, description: e.target.value })
                        }
                        required
                    />

                    <input
                        placeholder="URL da fonte (opcional)"
                        className="news-input"
                        value={newsForm.source_url}
                        onChange={(e) =>
                            setNewsForm({ ...newsForm, source_url: e.target.value })
                        }
                    />

                    <label>Imagem da notícia</label>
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
                            />
                            <button
                                type="button"
                                className="remove-image"
                                onClick={() => {
                                    setImageFile(null)
                                    setPreview('')
                                    setNewsForm({ ...newsForm, image_url: '' })
                                    if (fileInputRef.current)
                                        fileInputRef.current.value = ''
                                }}
                            >
                                <IoCloseSharp />
                            </button>
                        </figure>
                    )}

                    <button
                        type="submit"
                        disabled={saving}
                        className="form-button create-button"
                    >
                        {saving ? 'Salvando…' : newsForm.id ? 'Atualizar' : 'Criar'}
                    </button>

                    {newsForm.id && (
                        <button
                            type="button"
                            className="form-button cancel-edit"
                            onClick={resetForm}
                        >
                            Cancelar edição
                        </button>
                    )}
                </form>

                <h3>Notícias existentes</h3>
                <ul>
                    {news.map((n) => (
                        <li key={n.id} style={{ marginBottom: 8 }}>
                            <strong>{n.title}</strong> — {n.description.slice(0, 60)}…
                            <button
                                type="button"
                                onClick={() => startEdit(n)}
                                className="form-button lil-button"
                            >
                                Editar
                            </button>
                            <button
                                type="button"
                                onClick={() => removeNews(n.id)}
                                className="form-button lil-button"
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ===== TEXTOS DAS ABAS ===== */}
            <section className="admin-panel">
                <h3>Textos da página Info</h3>

                <select
                    value={tabSlug}
                    onChange={(e) => setTabSlug(e.target.value)}
                    className="news-input"
                >
                    {TABS.map((t) => (
                        <option key={t} value={t}>
                            {t}
                        </option>
                    ))}
                </select>

                <form onSubmit={saveTab} className="edit-info">
                    <input
                        placeholder="Título"
                        value={tabForm.title}
                        onChange={(e) =>
                            setTabForm({ ...tabForm, title: e.target.value })
                        }
                        required
                    />
                    <textarea
                        placeholder="Descrição"
                        value={tabForm.description}
                        onChange={(e) =>
                            setTabForm({ ...tabForm, description: e.target.value })
                        }
                        required
                    />
                    <button type="submit">Salvar</button>
                </form>
            </section>

            {/* ===== GRÁFICOS ===== */}
            <section className="admin-panel">
                <h3>Gráficos da aba "{tabSlug}"</h3>

                <button
                    type="button"
                    onClick={startNewChart}
                    className="new-graph"
                >
                    <FaPlus /> Novo Gráfico
                </button>

                {chartForm && (
                    <form
                        onSubmit={saveChart}
                        style={{
                            display: 'grid',
                            gap: 8,
                            marginBottom: 16,
                            padding: 12,
                            borderRadius: 8,
                            background: 'rgba(0,0,0,0.15)',
                        }}
                    >
                        <label>Título</label>
                        <input
                            value={chartForm.title}
                            onChange={(e) =>
                                setChartForm({ ...chartForm, title: e.target.value })
                            }
                            required
                            className="graph-title-input"
                        />

                        <label>Tipo</label>
                        <select
                            value={chartForm.chart_type}
                            onChange={(e) =>
                                setChartForm({
                                    ...chartForm,
                                    chart_type: e.target.value,
                                })
                            }
                            className="news-input"
                        >
                            <option value="pie">Pizza</option>
                            <option value="bar">Barra</option>
                            <option value="line">Linha</option>
                        </select>

                        <label>Ordem</label>
                        <input
                            type="number"
                            value={chartForm.ordem}
                            onChange={(e) =>
                                setChartForm({
                                    ...chartForm,
                                    ordem: Number(e.target.value),
                                })
                            }
                            className="chart-order"
                        />

                        <label>Data (JSON)</label>
                        <textarea
                            rows={16}
                            value={chartJson}
                            onChange={(e) => setChartJson(e.target.value)}
                            className="json-input"
                        />

                        {chartErr && <p style={{ color: 'red' }}>{chartErr}</p>}

                        <div style={{ display: 'flex', gap: 8 }}>
                            <button
                                type="submit"
                                className="form-button lil-button"
                            >
                                Salvar gráfico
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setChartForm(null)
                                    setChartJson('')
                                    setChartErr('')
                                }}
                                className="form-button lil-button cancel-edit"
                            >
                                Cancelar
                            </button>
                        </div>
                    </form>
                )}

                <ul>
                    {charts.map((c) => (
                        <li key={c.id} style={{ marginBottom: 8 }}>
                            <strong>
                                [{c.chart_type}] {c.title}
                            </strong>
                            <button
                                type="button"
                                onClick={() => startEditChart(c)}
                                className="lil-button form-button"
                            >
                                Editar
                            </button>
                            <button
                                type="button"
                                onClick={() => removeChart(c.id)}
                                className="lil-button form-button"
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}