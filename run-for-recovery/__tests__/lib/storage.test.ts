import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getItem, setItem, removeItem, STORAGE_KEYS } from '@/lib/storage'

describe('localStorage utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    // Clear any mocks
    vi.clearAllMocks()
  })

  describe('getItem', () => {
    it('should return default value when key does not exist', () => {
      const result = getItem('nonexistent', 'default')
      expect(result).toBe('default')
    })

    it('should return stored value when key exists', () => {
      localStorage.setItem('test-key', JSON.stringify('stored-value'))
      const result = getItem('test-key', 'default')
      expect(result).toBe('stored-value')
    })

    it('should return default value when parsing fails', () => {
      localStorage.setItem('test-key', 'invalid-json')
      const result = getItem('test-key', 'default')
      expect(result).toBe('default')
    })

    it('should handle complex objects', () => {
      const testObj = { name: 'Test', count: 42 }
      localStorage.setItem('test-key', JSON.stringify(testObj))
      const result = getItem<typeof testObj>('test-key', { name: '', count: 0 })
      expect(result).toEqual(testObj)
    })
  })

  describe('setItem', () => {
    it('should store string values', () => {
      setItem('test-key', 'test-value')
      expect(localStorage.getItem('test-key')).toBe(JSON.stringify('test-value'))
    })

    it('should store object values', () => {
      const testObj = { name: 'Test', count: 42 }
      setItem('test-key', testObj)
      expect(JSON.parse(localStorage.getItem('test-key')!)).toEqual(testObj)
    })

    it('should store array values', () => {
      const testArray = [1, 2, 3]
      setItem('test-key', testArray)
      expect(JSON.parse(localStorage.getItem('test-key')!)).toEqual(testArray)
    })
  })

  describe('removeItem', () => {
    it('should remove existing items', () => {
      localStorage.setItem('test-key', 'test-value')
      removeItem('test-key')
      expect(localStorage.getItem('test-key')).toBeNull()
    })

    it('should not throw when removing non-existent items', () => {
      expect(() => removeItem('nonexistent')).not.toThrow()
    })
  })

  describe('STORAGE_KEYS', () => {
    it('should have all required keys', () => {
      expect(STORAGE_KEYS.SOBRIETY_DATE).toBe('sobrietyDate')
      expect(STORAGE_KEYS.JOURNALS).toBe('journals')
      expect(STORAGE_KEYS.THEME).toBe('theme')
    })
  })
})
