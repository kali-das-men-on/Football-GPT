import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight, Trash2, Clock, User, MoreVertical } from 'lucide-react'
import { analysisAPI } from '../utils/api.js'
import toast from 'react-hot-toast'

export default function HistoryPanel({ onViewAnalysis }) {
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({ page: 1, total: 0, pageSize: 10 })
  const [expandedId, setExpandedId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const fetchHistory = async (page = 1) => {
    setLoading(true)
    try {
      const response = await analysisAPI.getHistory(page, pagination.pageSize)
      setAnalyses(response.data.analyses)
      setPagination(prev => ({ ...prev, page: response.data.page, total: response.data.total }))
    } catch (error) {
      toast.error('Failed to load history')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory(1)
  }, [])

  const handleDelete = async (id, e) => {
    e.stopPropagation()
    if (!confirm('Delete this analysis?')) return
    
    setDeletingId(id)
    try {
      await analysisAPI.delete(id)
      toast.success('Analysis deleted')
      setAnalyses(prev => prev.filter(a => a.id !== id))
      setPagination(prev => ({ ...prev, total: prev.total - 1 }))
    } catch (error) {
      toast.error('Failed to delete analysis')
    } finally {
      setDeletingId(null)
    }
  }

  const handleView = (analysis) => {
    if (expandedId === analysis.id) {
      setExpandedId(null)
    } else {
      setExpandedId(analysis.id)
      onViewAnalysis?.(analysis)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const goToPage = (page) => {
    if (page < 1 || page > Math.ceil(pagination.total / pagination.pageSize)) return
    fetchHistory(page)
  }

  if (loading && analyses.length === 0) {
    return (
      <motion.div className="card p-12 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <svg className="animate-spin w-8 h-8 mx-auto text-[var(--accent)]" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <p className="mt-4 text-[var(--fg-muted)]">Loading history...</p>
      </motion.div>
    )
  }

  return (
    <motion.div className="space-y-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex items-center justify-between">
        <span className="eyebrow"><span className="eyebrow-line" /> ANALYSIS HISTORY</span>
        <span className="text-sm text-[var(--fg-muted)] mono">{pagination.total} total</span>
      </div>

      {analyses.length === 0 ? (
        <motion.div className="card p-12 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Clock className="w-12 h-12 mx-auto text-[var(--fg-muted)] mb-4" />
          <h3 className="text-lg font-medium mb-2">No analyses yet</h3>
          <p className="text-[var(--fg-muted)]">Your player comparisons will appear here</p>
        </motion.div>
      ) : (
        <>
          <div className="space-y-3">
            {analyses.map((analysis, index) => (
              <motion.article
                key={analysis.id}
                className={`card relative overflow-hidden ${expandedId === analysis.id ? 'ring-1 ring-[var(--accent)]' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                onClick={() => handleView(analysis)}
                style={{ cursor: 'pointer' }}
              >
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--accent)] to-[#8dd12a]"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: expandedId === analysis.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="p-4 relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-sm text-[var(--fg-muted)] mb-2">
                        <Clock className="w-4 h-4" />
                        <span className="mono">{formatDate(analysis.created_at)}</span>
                      </div>
                      <p className="font-medium text-[var(--fg)] line-clamp-1">{analysis.players}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {expandedId === analysis.id ? (
                        <motion.button
                          onClick={(e) => handleDelete(analysis.id, e)}
                          disabled={deletingId === analysis.id}
                          className="btn btn-ghost btn-sm p-2 text-[var(--danger)] hover:bg-[var(--danger-dim)]"
                          whileTap={{ scale: 0.9 }}
                        >
                          {deletingId === analysis.id ? (
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </motion.button>
                      ) : (
                        <MoreVertical className="w-5 h-5 text-[var(--fg-muted)]" />
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedId === analysis.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 pt-4 border-t border-[var(--border)]"
                      >
                        <div className="text-sm text-[var(--fg-muted)] whitespace-pre-wrap max-h-60 overflow-auto p-3 bg-[var(--bg-elevated)] rounded-lg mono">
                          {analysis.analysis_result}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            ))}
          </div>

          {pagination.total > pagination.pageSize && (
            <motion.div
              className="flex items-center justify-center gap-2 mt-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.button
                onClick={() => goToPage(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="btn btn-secondary btn-sm p-2"
                whileTap={{ scale: 0.95 }}
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <span className="text-sm text-[var(--fg-muted)] mono px-4">
                Page {pagination.page} of {Math.ceil(pagination.total / pagination.pageSize)}
              </span>
              <motion.button
                onClick={() => goToPage(pagination.page + 1)}
                disabled={pagination.page >= Math.ceil(pagination.total / pagination.pageSize)}
                className="btn btn-secondary btn-sm p-2"
                whileTap={{ scale: 0.95 }}
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </>
      )}
    </motion.div>
  )
}