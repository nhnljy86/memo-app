'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Memo, MemoFormData } from '@/types/memo'
import { supabase } from '@/lib/supabase'
import type { Tables } from '@/lib/database.types'

export const useMemos = () => {
  const [memos, setMemos] = useState<Memo[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Supabase 데이터베이스에서 메모 로드
  const loadMemos = useCallback(async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('memos')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading memos:', error)
        return
      }

      // Supabase 데이터를 Memo 타입으로 변환
      const transformedMemos: Memo[] = data.map((dbMemo: Tables<'memos'>) => ({
        id: dbMemo.id,
        title: dbMemo.title,
        content: dbMemo.content,
        category: dbMemo.category,
        tags: dbMemo.tags || [],
        createdAt: dbMemo.created_at,
        updatedAt: dbMemo.updated_at,
      }))

      setMemos(transformedMemos)
    } catch (error) {
      console.error('Failed to load memos:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  // 컴포넌트 마운트 시 메모 로드
  useEffect(() => {
    loadMemos()
  }, [loadMemos])

  // 메모 생성
  const createMemo = useCallback(async (formData: MemoFormData): Promise<Memo | null> => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .insert([{
          title: formData.title,
          content: formData.content,
          category: formData.category,
          tags: formData.tags,
        }])
        .select()
        .single()

      if (error) {
        console.error('Error creating memo:', error)
        return null
      }

      // 새로 생성된 메모를 Memo 타입으로 변환
      const newMemo: Memo = {
        id: data.id,
        title: data.title,
        content: data.content,
        category: data.category,
        tags: data.tags || [],
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      }

      setMemos(prev => [newMemo, ...prev])
      return newMemo
    } catch (error) {
      console.error('Failed to create memo:', error)
      return null
    }
  }, [])

  // 메모 업데이트
  const updateMemo = useCallback(
    async (id: string, formData: MemoFormData): Promise<boolean> => {
      try {
        const { data, error } = await supabase
          .from('memos')
          .update({
            title: formData.title,
            content: formData.content,
            category: formData.category,
            tags: formData.tags,
          })
          .eq('id', id)
          .select()
          .single()

        if (error) {
          console.error('Error updating memo:', error)
          return false
        }

        // 업데이트된 메모를 Memo 타입으로 변환
        const updatedMemo: Memo = {
          id: data.id,
          title: data.title,
          content: data.content,
          category: data.category,
          tags: data.tags || [],
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        }

        setMemos(prev => prev.map(memo => (memo.id === id ? updatedMemo : memo)))
        return true
      } catch (error) {
        console.error('Failed to update memo:', error)
        return false
      }
    },
    []
  )

  // 메모 삭제
  const deleteMemo = useCallback(async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('memos')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting memo:', error)
        return false
      }

      setMemos(prev => prev.filter(memo => memo.id !== id))
      return true
    } catch (error) {
      console.error('Failed to delete memo:', error)
      return false
    }
  }, [])

  // 메모 검색
  const searchMemos = useCallback((query: string): void => {
    setSearchQuery(query)
  }, [])

  // 카테고리 필터링
  const filterByCategory = useCallback((category: string): void => {
    setSelectedCategory(category)
  }, [])

  // 특정 메모 가져오기
  const getMemoById = useCallback(
    (id: string): Memo | undefined => {
      return memos.find(memo => memo.id === id)
    },
    [memos]
  )

  // 필터링된 메모 목록
  const filteredMemos = useMemo(() => {
    let filtered = memos

    // 카테고리 필터링
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(memo => memo.category === selectedCategory)
    }

    // 검색 필터링
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        memo =>
          memo.title.toLowerCase().includes(query) ||
          memo.content.toLowerCase().includes(query) ||
          memo.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    return filtered
  }, [memos, selectedCategory, searchQuery])

  // 모든 메모 삭제
  const clearAllMemos = useCallback(async (): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('memos')
        .delete()
        .neq('id', '') // 모든 레코드 삭제

      if (error) {
        console.error('Error clearing all memos:', error)
        return false
      }

      setMemos([])
      setSearchQuery('')
      setSelectedCategory('all')
      return true
    } catch (error) {
      console.error('Failed to clear all memos:', error)
      return false
    }
  }, [])

  // 통계 정보
  const stats = useMemo(() => {
    const totalMemos = memos.length
    const categoryCounts = memos.reduce(
      (acc, memo) => {
        acc[memo.category] = (acc[memo.category] || 0) + 1
        return acc
      },
      {} as Record<string, number>
    )

    return {
      total: totalMemos,
      byCategory: categoryCounts,
      filtered: filteredMemos.length,
    }
  }, [memos, filteredMemos])

  return {
    // 상태
    memos: filteredMemos,
    allMemos: memos,
    loading,
    searchQuery,
    selectedCategory,
    stats,

    // 메모 CRUD
    createMemo,
    updateMemo,
    deleteMemo,
    getMemoById,

    // 필터링 & 검색
    searchMemos,
    filterByCategory,

    // 유틸리티
    clearAllMemos,
    loadMemos,
  }
}
