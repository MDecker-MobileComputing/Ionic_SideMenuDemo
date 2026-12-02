import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  /*
  {
    path: '',
    redirectTo: 'folder/Inbox',
    pathMatch: 'full'
  },
  */
  {
    path: '',
    redirectTo: 'seite1',  // Oder eine andere Route
    pathMatch: 'full'
  },
  {
    path: 'folder/:folder',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  },
  {
    path: 'seite1',
    loadChildren: () => import('./seite1/seite1.module').then( m => m.Seite1PageModule)
  },
  {
    path: 'seite2',
    loadChildren: () => import('./seite2/seite2.module').then( m => m.Seite2PageModule)
  },
  {
    path: 'seite3',
    loadChildren: () => import('./seite3/seite3.module').then( m => m.Seite3PageModule)
  },
  {
    path: 'ergebnis',
    loadChildren: () => import('./ergebnis/ergebnis.module').then( m => m.ErgebnisPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
