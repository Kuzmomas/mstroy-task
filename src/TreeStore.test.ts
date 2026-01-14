import { describe, it, expect, beforeEach } from 'vitest'
import { TreeStore, type TreeItem } from './TreeStore'

let items: TreeItem[]
let store: TreeStore

beforeEach(() => {
  items = [
    { id: 1, parent: null, label: 'A' },
    { id: 2, parent: 1, label: 'B' },
    { id: 3, parent: 1, label: 'C' },
    { id: 4, parent: 2, label: 'D' }
  ]
  store = new TreeStore(items)
})

describe('TreeStore', () => {

  it('getAll() возвращает все элементы', () => {
    
    expect(store.getAll()).toHaveLength(4)

  })

  it('getItem() возвращает элемент по id', () => {

    expect(store.getItem(2)?.label).toBe('B')
    expect(store.getItem(999)).toBeUndefined()

  })

  it('getChildren() возвращает прямых детей', () => {

    expect(store.getChildren(1).map(i => i.id)).toEqual([2,3])
    expect(store.getChildren(3)).toEqual([])

  })

  it('getAllChildren() возвращает всех потомков', () => {

    expect(store.getAllChildren(1).map(i => i.id).sort()).toEqual([2,3,4])

  })

  it('getAllParents() возвращает цепочку родителей', () => {

    expect(store.getAllParents(4).map(i => i.id)).toEqual([4,2,1])

  })

  it('addItem() добавляет элемент', () => {

    const newItem: TreeItem = { id: 5, parent: 3, label: 'E' }
    store.addItem(newItem)
    expect(store.getItem(5)).toBeDefined()
    expect(store.getChildren(3)[0].id).toBe(5)

  })

  it('updateItem() обновляет элемент', () => {

    store.updateItem({ id: 2, parent: 1, label: 'opa' })
    expect(store.getItem(2)?.label).toBe('opa')

  })

  it('removeItem() удаляет элемент и его потомков', () => {

    store.removeItem(2)
    expect(store.getItem(2)).toBeUndefined()
    expect(store.getItem(4)).toBeUndefined()

  })

})

