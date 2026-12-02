import { supabase } from './supabaseClient'

export async function fetchInfoTab(slug) {
  const { data, error } = await supabase
    .from('info_tabs')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error) throw error
  return data
}

export async function upsertInfoTab(slug, { title, description }) {
  const { error } = await supabase
    .from('info_tabs')
    .upsert({ slug, title, description, updated_at: new Date().toISOString() })
  if (error) throw error
}

export async function fetchInfoCharts(slug) {
  const { data, error } = await supabase
    .from('info_charts')
    .select('*')
    .eq('tab_slug', slug)
    .order('ordem', { ascending: true })
  if (error) throw error
  return data
}

export async function upsertInfoChart(chart) {
  const payload = {
    id: chart.id || undefined,
    tab_slug: chart.tab_slug,
    chart_key: chart.chart_key,
    chart_type: chart.chart_type,
    title: chart.title,
    data: chart.data,
    ordem: chart.ordem ?? 0,
  }
  const { data, error } = await supabase
    .from('info_charts')
    .upsert(payload)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteInfoChart(id) {
  const { error } = await supabase.from('info_charts').delete().eq('id', id)
  if (error) throw error
}