<script lang="ts" setup>
import { AgGridVue } from 'ag-grid-vue3'
import type { ColDef, GetDataPath, ICellRendererParams } from 'ag-grid-community'

import type { TreeItem } from './TreeStore.ts'
import { TreeStore } from './TreeStore.ts'

const items: TreeItem[] = [
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' }
]

const store = new TreeStore(items)

const rowData = store.getAll()

const getDataPath: GetDataPath = (data: TreeItem) => {

  const parents = store.getAllParents(data.id)
  return parents.reverse().map(p => String(p.label))

}

const columnDefs: ColDef<TreeItem>[] = [
  {
    headerName: '№ п/п',
    valueGetter: params => {

        console.log(params)
        if(params.node?.rowIndex !== undefined && params.node?.rowIndex !== null) {
            return params.node.rowIndex + 1
        } else {
            return ''
        }

    }
  },
  {
    headerName: 'Название',
    field: 'label',
    cellRenderer: 'agGroupCellRenderer'
  }
]

const autoGroupColumnDef: ColDef = {
  headerName: 'Категория',
  cellRenderer: 'agGroupCellRenderer',
  cellRendererParams: {
    suppressCount: true,
    innerRenderer: (params: ICellRendererParams<TreeItem>) => {
      const id = params.data?.id
      if (id === undefined) return ''
      return store.getChildren(id).length > 0 ? 'Группа' : 'Элемент'
    }
  },
  minWidth: 120
}
</script>

<template>
  <div class="ag-theme-alpine" style="height: 600px; width: 100%;">
    <AgGridVue
      :rowData="rowData"
      :columnDefs="columnDefs"
      :treeData="true"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :groupDefaultExpanded="-1"
      style="height: 100%;"
    />
  </div>
</template>
