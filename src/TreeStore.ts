export type Id = string | number

export interface TreeItem {
    id: Id
    parent: Id | null
    [key: string]: any
}

export class TreeStore {

    private items: TreeItem[]
    private idItemMap: Map<Id, TreeItem>
    private parentIdChildrenIdMap: Map<Id | null, Set<Id>>

    constructor(items: TreeItem[]) {

        this.items = [...items]
        this.idItemMap = new Map()
        this.parentIdChildrenIdMap = new Map()

        for (const item of items) {

            this.idItemMap.set(item.id, item)

            let childrenSet = this.parentIdChildrenIdMap.get(item.parent)
            if (!childrenSet) {

                childrenSet = new Set()
                this.parentIdChildrenIdMap.set(item.parent, childrenSet)

            }

            childrenSet.add(item.id)

        }

    }

    getAll(): TreeItem[] {

        return this.items

    }

    getItem(id: Id): TreeItem | undefined {

        return this.idItemMap.get(id)

    }

    getChildren(id: Id): TreeItem[] {

        const childrenIds = this.parentIdChildrenIdMap.get(id)
        if (!childrenIds) return []

        const result: TreeItem[] = []

        for (const cid of childrenIds) {

            const item = this.idItemMap.get(cid)
            if (item !== undefined) result.push(item)

        }

        return result

    }

    getAllChildren(id: Id): TreeItem[] {

        const result: TreeItem[] = []
        const childrenIds = this.parentIdChildrenIdMap.get(id)
        if (!childrenIds) return result

        const stack: Id[] = Array.from(childrenIds)

        while (stack.length > 0) {

            const currentId = stack.pop()
            if (currentId === undefined) continue

            const item = this.idItemMap.get(currentId)
            if (!item) continue

            result.push(item)

            const children = this.parentIdChildrenIdMap.get(currentId)
            if (children) {
                stack.push(...children)
            }

        }

        return result

    }

    getAllParents(id: Id): TreeItem[] {

        const result: TreeItem[] = []
        let current = this.idItemMap.get(id)

        while (current) {

            result.push(current)
            if (current.parent === null) break
            current = this.idItemMap.get(current.parent)

        }

        return result

    }

    addItem(item: TreeItem): void {

        if (this.idItemMap.has(item.id)) return

        this.items.push(item)
        this.idItemMap.set(item.id, item)

        let childrenSet = this.parentIdChildrenIdMap.get(item.parent)
        if (!childrenSet) {

            childrenSet = new Set()
            this.parentIdChildrenIdMap.set(item.parent, childrenSet)

        }

        childrenSet.add(item.id)

    }

    updateItem(item: TreeItem): void {

        const existingItem = this.idItemMap.get(item.id)
        if (!existingItem) return

        if (existingItem.parent !== item.parent) {

            const oldSet = this.parentIdChildrenIdMap.get(existingItem.parent)
            oldSet?.delete(item.id)

            let newSet = this.parentIdChildrenIdMap.get(item.parent)
            if (!newSet) {

                newSet = new Set()
                this.parentIdChildrenIdMap.set(item.parent, newSet)

            }

            newSet.add(item.id)

        }

        Object.assign(existingItem, item)

    }

    removeItem(id: Id): void {

        const toRemoveIds: Id[] = [id]

        const allChildren = this.getAllChildren(id)
        for (const child of allChildren) {

            toRemoveIds.push(child.id)

        }

        for (const idToRemove of toRemoveIds) {

            const item = this.idItemMap.get(idToRemove)
            if (!item) continue

            const parentSet = this.parentIdChildrenIdMap.get(item.parent)
            parentSet?.delete(idToRemove)

            this.parentIdChildrenIdMap.delete(idToRemove)
            this.idItemMap.delete(idToRemove)
            
        }

        const removeSet = new Set(toRemoveIds)
        this.items = this.items.filter(i => !removeSet.has(i.id))

    }
}
