import {Component} from '@angular/core';
import {Detail, ErrorService, MessageComponent} from "ngx-fusio-sdk";
import {BackendLogMessage} from "fusio-sdk";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {EditorComponent} from "ngx-monaco-editor-v2";
import {FormsModule} from "@angular/forms";
import {DatePipe, JsonPipe} from "@angular/common";
import {MessageService} from "../../../../services/log/message.service";
import {LogLevel} from "../../../../shared/log-level/log-level";

@Component({
  selector: 'app-log-message-detail',
  templateUrl: './detail.component.html',
  imports: [
    RouterLink,
    MessageComponent,
    EditorComponent,
    FormsModule,
    JsonPipe,
    DatePipe,
    LogLevel
  ],
  styleUrls: ['./detail.component.css']
})
export class DetailComponent extends Detail<BackendLogMessage> {

  constructor(private service: MessageService, route: ActivatedRoute, router: Router, error: ErrorService) {
    super(route, router, error);
  }

  protected getService(): MessageService {
    return this.service;
  }

}
