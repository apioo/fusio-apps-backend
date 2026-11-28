import {Injectable} from '@angular/core';
import {FusioService, Service} from "ngx-fusio-sdk";
import {BackendLogRequest, CommonCollection, CommonMessage} from "fusio-sdk";

@Injectable({
  providedIn: 'root'
})
export class RequestService extends Service<BackendLogRequest> {

  constructor(private fusio: FusioService) {
    super();
  }

  async getAll(parameters: Array<any>): Promise<CommonCollection<BackendLogRequest>> {
    return this.fusio.getClient().backend().log().request().getAll(...parameters);
  }

  async get(id: string): Promise<BackendLogRequest> {
    return this.fusio.getClient().backend().log().request().get(id);
  }

  async create(entity: BackendLogRequest): Promise<CommonMessage> {
    return {};
  }

  async update(entity: BackendLogRequest): Promise<CommonMessage> {
    return {};
  }

  async delete(entity: BackendLogRequest): Promise<CommonMessage> {
    return {};
  }

  newEntity(): BackendLogRequest {
    return {};
  }

  getLink(): Array<string> {
    return ['/', 'log', 'request'];
  }

}
