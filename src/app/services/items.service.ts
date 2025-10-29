import { Injectable, inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Item} from '../interfaces/item';
import {CKEditorCloudResult, loadCKEditorCloud} from '@ckeditor/ckeditor5-angular';
import type { ClassicEditor } from 'https://cdn.ckeditor.com/typings/ckeditor5.d.ts';


@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  http = inject(HttpClient);
  private apiURL = "http://localhost:3000/api/items"
  private _editorPromise: Promise<CKEditorCloudResult<any>> | null = null;

  constructor() { }

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiURL);
  }

  getItem(id: number | null): Observable<Item> {
    return this.http.get<Item>(this.apiURL + "/" + id);
  }

  // Lädt CKEditor einmalig und cached ihn
  getEditor(): Promise<CKEditorCloudResult<any>> {
    if (!this._editorPromise) {
      this._editorPromise = loadCKEditorCloud({
        version: '47.1.0',
        premium: false
      });
    }
    return this._editorPromise;
  }

  // Hilfsfunktion: gibt direkt den ClassicEditor zurück
  async getClassicEditor() {
    const cloud = await this.getEditor();
    return cloud.CKEditor.ClassicEditor as typeof ClassicEditor;
  }


}
