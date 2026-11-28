import {Component} from '@angular/core';
import {ErrorService, List, MessageComponent, SearchComponent} from "ngx-fusio-sdk";
import {BackendLogMessage} from "fusio-sdk";
import {ActivatedRoute, Router} from "@angular/router";
import {NgbPagination} from "@ng-bootstrap/ng-bootstrap";
import {DatePipe} from "@angular/common";
import {MessageService} from "../../../../services/log/message.service";
import {LogLevel} from "../../../../shared/log-level/log-level";

@Component({
  selector: 'app-log-message-list',
  templateUrl: './list.component.html',
  imports: [
    MessageComponent,
    SearchComponent,
    NgbPagination,
    DatePipe,
    LogLevel
  ],
  styleUrls: ['./list.component.css']
})
export class ListComponent extends List<BackendLogMessage> {

  constructor(private service: MessageService, route: ActivatedRoute, router: Router, error: ErrorService) {
    super(route, router, error);
  }

  protected getService(): MessageService {
    return this.service;
  }

}
