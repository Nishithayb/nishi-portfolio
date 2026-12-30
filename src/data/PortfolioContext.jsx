import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { defaultPortfolio } from './portfolio'

const STORAGE_KEY = 'nishitha-portfolio-content-v1'
const ASSET_DB = 'nishitha-portfolio-assets'
const ASSET_STORE = 'uploads'
const PortfolioContext = createContext(null)

function openAssetDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('This browser does not support local file storage.'))
      return
    }

    const request = window.indexedDB.open(ASSET_DB, 1)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(ASSET_STORE)) {
        request.result.createObjectStore(ASSET_STORE, { keyPath: 'key' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Could not open browser file storage.'))
  })
}

async function getStoredAssets() {
  const db = await openAssetDb()
  return new Promise((resolve, reject) => {
    const request = db.transaction(ASSET_STORE, 'readonly').objectStore(ASSET_STORE).getAll()
    request.onsuccess = () => {
      db.close()
      resolve(request.result)
    }
    request.onerror = () => {
      db.close()
      reject(request.error || new Error('Could not load uploaded files.'))
    }
  })
}

async function storeAsset(file, key) {
  const db = await openAssetDb()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(ASSET_STORE, 'readwrite')
    transaction.objectStore(ASSET_STORE).put({ key, file, name: file.name, type: file.type })
    transaction.oncomplete = () => {
      db.close()
      resolve()
    }
    transaction.onerror = () => {
      db.close()
      reject(transaction.error || new Error('Could not save this file in the browser.'))
    }
    transaction.onabort = () => {
      db.close()
      reject(transaction.error || new Error('File upload was interrupted.'))
    }
  })
}

async function deleteStoredAsset(key) {
  const db = await openAssetDb()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(ASSET_STORE, 'readwrite')
    transaction.objectStore(ASSET_STORE).delete(key)
    transaction.oncomplete = () => {
      db.close()
      resolve()
    }
    transaction.onerror = () => {
      db.close()
      reject(transaction.error || new Error('Could not remove the uploaded file.'))
    }
  })
}

async function clearStoredAssets() {
  const db = await openAssetDb()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(ASSET_STORE, 'readwrite')
    transaction.objectStore(ASSET_STORE).clear()
    transaction.oncomplete = () => {
      db.close()
      resolve()
    }
    transaction.onerror = () => {
      db.close()
      reject(transaction.error || new Error('Could not clear uploaded files.'))
    }
  })
}

function createAssetKey(id) {
  return `asset:${id}`
}

function uniqueId(prefix) {
  const random = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
  return `${prefix}-${random}`
}

function readPortfolio() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { value: defaultPortfolio, notice: '' }

    const parsed = JSON.parse(saved)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Saved portfolio data has an invalid format.')
    }

    return {
      value: {
        ...defaultPortfolio,
        ...parsed,
        hero: { ...defaultPortfolio.hero, ...(parsed.hero || {}) },
        about: {
          ...defaultPortfolio.about,
          ...(parsed.about || {}),
          facts: Array.isArray(parsed.about?.facts) ? parsed.about.facts : defaultPortfolio.about.facts,
        },
        contact: { ...defaultPortfolio.contact, ...(parsed.contact || {}) },
        skillGroups: Array.isArray(parsed.skillGroups) ? parsed.skillGroups : defaultPortfolio.skillGroups,
        experience: Array.isArray(parsed.experience) ? parsed.experience : defaultPortfolio.experience,
        projects: (Array.isArray(parsed.projects) ? parsed.projects : defaultPortfolio.projects).map((item, index) => ({
          ...item,
          id: item.id || `saved-project-${index}-${String(item.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        })),
        certificates: (Array.isArray(parsed.certificates) ? parsed.certificates : defaultPortfolio.certificates).map((item, index) => ({
          ...item,
          id: item.id || `saved-certificate-${index}-${String(item.title || 'certificate').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        })),
      },
      notice: '',
    }
  } catch (error) {
    return {
      value: defaultPortfolio,
      notice: `Saved edits could not be loaded: ${error.message}`,
    }
  }
}

export function PortfolioProvider({ children }) {
  const [initial] = useState(readPortfolio)
  const [portfolio, setPortfolio] = useState(initial.value)
  const [storageNotice, setStorageNotice] = useState(initial.notice)
  const [assetUrls, setAssetUrls] = useState({})
  const [assetNames, setAssetNames] = useState({})
  const objectUrls = useRef(new Set())

  useEffect(() => {
    let active = true
    getStoredAssets().then((assets) => {
      if (!active) return
      const urls = {}
      const names = {}
      assets.forEach(({ key, file, name }) => {
        urls[key] = URL.createObjectURL(file)
        names[key] = name
        objectUrls.current.add(urls[key])
      })
      setAssetUrls(urls)
      setAssetNames(names)
    }).catch((error) => {
      if (active) setStorageNotice(`Uploaded files could not be loaded: ${error.message}`)
    })

    return () => {
      active = false
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url))
      objectUrls.current.clear()
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio))
      setStorageNotice('')
    } catch (error) {
      setStorageNotice(`Changes could not be saved in this browser: ${error.message}`)
    }
  }, [portfolio])

  function resetPortfolio() {
    setPortfolio(defaultPortfolio)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
      setStorageNotice('')
    } catch (error) {
      setStorageNotice(`Demo data loaded, but saved edits could not be cleared: ${error.message}`)
    }
    clearStoredAssets().then(() => {
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url))
      objectUrls.current.clear()
      setAssetUrls({})
      setAssetNames({})
    }).catch((error) => setStorageNotice(`Demo data loaded, but uploaded files could not be cleared: ${error.message}`))
  }

  async function uploadAsset(file, id) {
    const key = createAssetKey(id)
    await storeAsset(file, key)
    const previousUrl = assetUrls[key]
    if (previousUrl) {
      URL.revokeObjectURL(previousUrl)
      objectUrls.current.delete(previousUrl)
    }
    const url = URL.createObjectURL(file)
    objectUrls.current.add(url)
    setAssetUrls((current) => ({ ...current, [key]: url }))
    setAssetNames((current) => ({ ...current, [key]: file.name }))
    return key
  }

  async function removeAsset(reference) {
    if (!reference?.startsWith('asset:')) return
    const key = reference
    await deleteStoredAsset(key)
    const url = assetUrls[key]
    if (url) {
      URL.revokeObjectURL(url)
      objectUrls.current.delete(url)
    }
    setAssetUrls((current) => {
      const updated = { ...current }
      delete updated[key]
      return updated
    })
    setAssetNames((current) => {
      const updated = { ...current }
      delete updated[key]
      return updated
    })
  }

  function resolveAsset(reference) {
    if (typeof reference !== 'string' || !reference.startsWith('asset:')) return reference || ''
    return assetUrls[reference] || ''
  }

  return (
    <PortfolioContext.Provider value={{
      portfolio,
      setPortfolio,
      resetPortfolio,
      storageNotice,
      uploadAsset,
      removeAsset,
      resolveAsset,
      assetNames,
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) throw new Error('usePortfolio must be used inside PortfolioProvider.')
  return context
}
