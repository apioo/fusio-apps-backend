import {Injectable} from '@angular/core';
import {FusioService, Service} from "ngx-fusio-sdk";
import {BackendLogMessage, CommonCollection, CommonMessage} from "fusio-sdk";

@Injectable({
  providedIn: 'root'
})
export class MessageService extends Service<BackendLogMessage> {

  constructor(private fusio: FusioService) {
    super();
  }

  async getAll(parameters: Array<any>): Promise<CommonCollection<BackendLogMessage>> {
    return this.fusio.getClient().backend().log().message().getAll(...parameters);
  }

  async get(id: string): Promise<BackendLogMessage> {
    return this.fusio.getClient().backend().log().message().get(id);
  }

  async create(entity: BackendLogMessage): Promise<CommonMessage> {
    return {};
  }

  async update(entity: BackendLogMessage): Promise<CommonMessage> {
    return {};
  }

  async delete(entity: BackendLogMessage): Promise<CommonMessage> {
    return {};
  }

  newEntity(): BackendLogMessage {
    return {};
  }

  getLink(): Array<string> {
    return ['/', 'log', 'message'];
  }

}
