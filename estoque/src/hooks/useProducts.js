import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../services/supabase'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error: supabaseError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (supabaseError) throw supabaseError
      setProducts(data || [])
    } catch (err) {
      setError('Não foi possível carregar os produtos. Verifique sua conexão.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const createProduct = async (productData) => {
    setError(null)
    const { data, error: supabaseError } = await supabase
      .from('products')
      .insert([productData])
      .select()
      .single()

    if (supabaseError) {
      setError('Erro ao cadastrar produto.')
      throw supabaseError
    }

    setProducts((prev) => [data, ...prev])
    return data
  }

  const updateProduct = async (id, productData) => {
    setError(null)
    const { data, error: supabaseError } = await supabase
      .from('products')
      .update(productData)
      .eq('id', id)
      .select()
      .single()

    if (supabaseError) {
      setError('Erro ao atualizar produto.')
      throw supabaseError
    }

    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)))
    return data
  }

  const deleteProduct = async (id) => {
    setError(null)
    const { error: supabaseError } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (supabaseError) {
      setError('Erro ao excluir produto.')
      throw supabaseError
    }

    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    setError,
  }
}
