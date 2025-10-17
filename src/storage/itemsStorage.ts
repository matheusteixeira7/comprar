import AsyncStorage from '@react-native-async-storage/async-storage'
import { FilterStatus } from '../types/filter-status'

const ITEMS_STORAGE_KEY = '@comprar:items'

export type ItemsStorageProps = {
    id: number
    status: FilterStatus
    description: string
}

async function get(): Promise<ItemsStorageProps[]> {
    try {
        const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY)
        if (!storage) return []

        const parsed = JSON.parse(storage)
        return Array.isArray(parsed) ? parsed : []
    } catch (error) {
        console.error("GET_ITEMS Error:", error)
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY)
        return []
    }
}

async function getByStatus(status: FilterStatus) {
    const items = await get()
    return items.filter(item => item.status === status)
}

async function save(item: ItemsStorageProps) {
    try {
        const items = await get()
        const updatedItems = Array.isArray(items) ? [...items, item] : [item]
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(updatedItems))
    } catch (error) {
        throw new Error('Save Error: ' + error)
    }
}

async function update(id: number, updatedItem: Partial<ItemsStorageProps>) {
    try {
        const items = await get()
        if (!Array.isArray(items)) return

        const updatedItems = items.map(item =>
            item.id === id ? { ...item, ...updatedItem } : item
        )
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(updatedItems))
    } catch (error) {
        throw new Error('Update Error: ' + error)
    }
}

async function remove(id: number) {
    try {
        const items = await get()
        if (!Array.isArray(items)) return

        const filteredItems = items.filter(item => item.id !== id)
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(filteredItems))
    } catch (error) {
        throw new Error('Remove Error: ' + error)
    }
}

async function clear() {
    try {
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY)
    } catch (error) {
        throw new Error('Clear Error: ' + error)
    }
}

export const itemsStorage = {
    get,
    getByStatus,
    save,
    update,
    remove,
    clear,
}
