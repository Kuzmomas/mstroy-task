import { createApp } from 'vue'
import App from './App.vue'

import { ModuleRegistry, AllCommunityModule, ClientSideRowModelModule } from 'ag-grid-community'
import { RowGroupingModule, TreeDataModule } from 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-theme-alpine.css'

ModuleRegistry.registerModules([
  AllCommunityModule,
  ClientSideRowModelModule,
  RowGroupingModule,
  TreeDataModule
])


createApp(App).mount('#app')