import {Component} from '@angular/core';
import {Detail, ErrorService, MessageComponent} from "ngx-fusio-sdk";
import {ActivatedRoute, Router} from "@angular/router";
import {DatePipe, JsonPipe} from "@angular/common";
import {ErrorDetailsComponent} from "../../../../shared/error-details/error-details.component";
import {EditorComponent} from "ngx-monaco-editor-v2";
import {FormsModule} from "@angular/forms";
import {BackendLogRequest} from "fusio-sdk";
import {RequestService} from "../../../../services/log/request.service";

@Component({
  selector: 'app-log-request-detail',
  templateUrl: './detail.component.html',
  imports: [
    MessageComponent,
    DatePipe,
    JsonPipe,
    ErrorDetailsComponent,
    EditorComponent,
    FormsModule
  ],
  styleUrls: ['./detail.component.css']
})
export class DetailComponent extends Detail<BackendLogRequest> {

  constructor(private service: RequestService, route: ActivatedRoute, router: Router, error: ErrorService) {
    super(route, router, error);
  }

  protected getService(): RequestService {
    return this.service;
  }

}
