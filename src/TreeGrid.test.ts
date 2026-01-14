import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TreeGrid from './TreeGrid.vue'

import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { RowGroupingModule, TreeDataModule } from 'ag-grid-enterprise'

ModuleRegistry.registerModules([
  AllCommunityModule,
  RowGroupingModule,
  TreeDataModule
])

describe('AgGridTreeComponent', () => {
  
  let wrapper: ReturnType<typeof mount>

  beforeEach(() => {

    wrapper = mount(TreeGrid)

  })

  it('рендерит таблицу с правильными колонками', () => {

    const headerCells = wrapper.findAll('.ag-header-cell-text').map(h => h.text())
    expect(headerCells).toContain('№ п/п')
    expect(headerCells).toContain('Категория')
    expect(headerCells).toContain('Название')

  })

  it('показывает правильное количество строк при инициализации', () => {

    const rows = wrapper.findAll('.ag-center-cols-container .ag-row')
    expect(rows.length).toBeGreaterThan(0)

  })

})