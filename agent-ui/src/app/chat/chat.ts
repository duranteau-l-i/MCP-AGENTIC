import { CommonModule } from '@angular/common';
import { HttpClient, HttpDownloadProgressEvent, HttpEventType } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule, MarkdownModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {
  message: string = '';
  gwt: boolean = false;
  response: string = '';
  progress: boolean = false;

  constructor(private httpClient: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.httpClient.post(`http://localhost:3020/mcp-client-agent/resetThread`, {}).subscribe({
      next: () => {},
      error: (error) => {
        console.error('Error resetting thread:', error);
      },
    });
  }

  askAgent() {
    this.response = '';
    this.progress = true;

    this.httpClient
      .get(`http://localhost:3020/mcp-client-agent/chat?message=${this.message}&gwt=${this.gwt}`, {
        responseType: 'text',
        observe: 'events',
        reportProgress: true,
      })
      .subscribe({
        next: (evt) => {
          if (evt.type === HttpEventType.DownloadProgress) {
            this.response = (evt as HttpDownloadProgressEvent).partialText || '';

            this.response = this.response.replace(/[<>\/]/g, '\n');

            this.cdr.detectChanges();
          }

          if (evt.type === HttpEventType.Response) {
            this.response = evt.body || '';

            this.cdr.detectChanges();
          }
        },
        error: (error) => {
          console.error('Error communicating with agent:', error);
        },
        complete: () => {
          this.progress = false;
          this.cdr.detectChanges();
        },
      });
  }

  toggleGwtMode() {
    this.gwt = !this.gwt;
  }
}
