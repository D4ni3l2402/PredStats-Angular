import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import {ItemsService} from '../../services/items.service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import type { Editor } from '@ckeditor/ckeditor5-core';



@Component({
  selector: 'app-about',
  imports: [CKEditorModule],
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  public Editor = ClassicEditor as any;
}

