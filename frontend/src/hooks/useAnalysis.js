import { useState, useCallback } from 'react'
import { analysisAPI } from '../utils/api.js'
import toast from 'react-hot-toast'

export function useAnalysis() {
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [history, setHistory] = useState([])
  const [loadingHistory, setLoadingHistory] = useState(false)
  const [pagination, setPagination] = useState({ page: 1, total: 0, pageSize: 10 })

  const analyze = useCallback(async (players) => {
    if (!players.length) {
      toast.error('Enter at least one player name')
      return null
    }

    setAnalyzing(true)
    toast.loading('Analyzing players...', { id: 'analyze' })

    try {
      const response = await analysisAPI.analyze(players)
      setAnalysis(response.data.analysis)
      toast.success('Analysis complete!', { id: 'analyze' })
      return response.data.analysis
    } catch (error) {
      const message = error.response?.data?.detail || 'Analysis failed. Please try again.'
      toast.error(message, { id: 'analyze' })
      return null
    } finally {
      setAnalyzing(false)
    }
  }, [])

  const fetchHistory = useCallback(async (page = 1) => {
    setLoadingHistory(true)
    try {
      const response = await analysisAPI.getHistory(page, pagination.pageSize)
      setHistory(response.data.analyses)
      setPagination(prev => ({ ...prev, page: response.data.page, total: response.data.total }))
    } catch (error) {
      toast.error('Failed to load history')
    } finally {
      setLoadingHistory(false)
    }
  }, [pagination.pageSize])

  const deleteAnalysis = useCallback(async (id) => {
    try {
      await analysisAPI.delete(id)
      toast.success('Analysis deleted')
      setHistory(prev => prev.filter(a => a.id !== id))
      setPagination(prev => ({ ...prev, total: prev.total - 1 }))
    } catch (error) {
      toast.error('Failed to delete analysis')
    }
  }, [])

  const clearAnalysis = useCallback(() => {
    setAnalysis(null)
  }, [])

  return {
    analyzing,
    analysis,
    history,
    loadingHistory,
    pagination,
    analyze,
    fetchHistory,
    deleteAnalysis,
    clearAnalysis,
    setPagination,
  }
}