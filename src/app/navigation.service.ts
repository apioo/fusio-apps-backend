import {Injectable} from '@angular/core';
import {ApiService} from "./api.service";

@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  constructor(private fusio: ApiService) {
  }

  getAll(): Array<GroupItem> {
    const navigation = this.getPossibleEntries();
    let result = [];
    for (let i = 0; i < navigation.entries.length; i++) {
      let children = [];
      for (let j = 0; j < navigation.entries[i].children.length; j++) {
        if (!this.fusio.hasScope(navigation.entries[i].children[j].scope)) {
          continue;
        }

        children.push(navigation.entries[i].children[j])
      }

      if (children.length > 0) {
        let menu = navigation.entries[i];
        menu.children = children;
        result.push(menu);
      }
    }

    return result;
  }

  private getPossibleEntries() {
    return {
      "entries": [
        {
          "title": "API",
          "visible": true,
          "children": [
            {
              "title": "Dashboard",
              "icon": "bi-speedometer2",
              "path": "/dashboard",
              "scope": "backend.dashboard"
            },
            {
              "title": "Operation",
              "icon": "bi-terminal",
              "path": "/operation",
              "scope": "backend.operation"
            },
            {
              "title": "Action",
              "icon": "bi-code",
              "path": "/action",
              "scope": "backend.action"
            },
            {
              "title": "Schema",
              "icon": "bi-braces",
              "path": "/schema",
              "scope": "backend.schema"
            },
            {
              "title": "Connection",
              "icon": "bi-cloud",
              "path": "/connection",
              "scope": "backend.connection"
            },
            {
              "title": "Event",
              "icon": "bi-calendar-event",
              "path": "/event",
              "scope": "backend.event"
            },
            {
              "title": "Cronjob",
              "icon": "bi-alarm",
              "path": "/cronjob",
              "scope": "backend.cronjob"
            },
            {
              "title": "Trigger",
              "icon": "bi-lightning-charge",
              "path": "/trigger",
              "scope": "backend.trigger"
            },
            {
              "title": "Agent",
              "icon": "bi-robot",
              "path": "/agent",
              "scope": "backend.agent"
            }
          ]
        },
        {
          "title": "Development",
          "visible": false,
          "children": [
            {
              "title": "SDK",
              "icon": "bi-download",
              "path": "/sdk",
              "scope": "backend.sdk"
            },
            {
              "title": "Specification",
              "icon": "bi-file-earmark-text",
              "path": "/specification",
              "scope": "backend.specification"
            },
            {
              "title": "Generator",
              "icon": "bi-gear-wide-connected",
              "path": "/generator",
              "scope": "backend.generator"
            },
            {
              "title": "Marketplace",
              "icon": "bi-shop-window",
              "path": "/marketplace",
              "scope": "backend.marketplace"
            },
            {
              "title": "Test",
              "icon": "bi-bug",
              "path": "/test",
              "scope": "backend.test"
            },
            {
              "title": "Bundle",
              "icon": "bi-box",
              "path": "/bundle",
              "scope": "backend.bundle"
            }
          ]
        },
        {
          "title": "Consumer",
          "visible": false,
          "children": [
            {
              "title": "App",
              "icon": "bi-app",
              "path": "/app",
              "scope": "backend.app"
            },
            {
              "title": "Scope",
              "icon": "bi-key",
              "path": "/scope",
              "scope": "backend.scope"
            },
            {
              "title": "User",
              "icon": "bi-person",
              "path": "/user",
              "scope": "backend.user"
            },
            {
              "title": "Rate",
              "icon": "bi-speedometer",
              "path": "/rate",
              "scope": "backend.rate"
            },
            {
              "title": "Page",
              "icon": "bi-file-earmark-code",
              "path": "/page",
              "scope": "backend.page"
            },
            {
              "title": "Form",
              "icon": "bi-textarea-resize",
              "path": "/form",
              "scope": "backend.form"
            },
            {
              "title": "Webhook",
              "icon": "bi-send",
              "path": "/webhook",
              "scope": "backend.webhook"
            }
          ]
        },
        {
          "title": "Analytics",
          "visible": false,
          "children": [
            {
              "title": "Request",
              "icon": "bi-arrow-up-right-square",
              "path": "/log/request",
              "scope": "backend.log"
            },
            {
              "title": "Error",
              "icon": "bi-exclamation-triangle",
              "path": "/log/error",
              "scope": "backend.log"
            },
            {
              "title": "Message",
              "icon": "bi-envelope",
              "path": "/log/message",
              "scope": "backend.log"
            },
            {
              "title": "Statistic",
              "icon": "bi-bar-chart",
              "path": "/statistic",
              "scope": "backend.statistic"
            },
            {
              "title": "Token",
              "icon": "bi-coin",
              "path": "/token",
              "scope": "backend.app"
            }
          ]
        },
        {
          "title": "Monetization",
          "visible": false,
          "children": [
            {
              "title": "Plan",
              "icon": "bi-credit-card",
              "path": "/plan",
              "scope": "backend.plan"
            },
            {
              "title": "Transaction",
              "icon": "bi-wallet2",
              "path": "/transaction",
              "scope": "backend.transaction"
            }
          ]
        },
        {
          "title": "System",
          "visible": false,
          "children": [
            {
              "title": "Category",
              "icon": "bi-folder2",
              "path": "/category",
              "scope": "backend.category"
            },
            {
              "title": "Taxonomy",
              "icon": "bi-tag",
              "path": "/taxonomy",
              "scope": "backend.taxonomy"
            },
            {
              "title": "Role",
              "icon": "bi-people",
              "path": "/role",
              "scope": "backend.role"
            },
            {
              "title": "Identity",
              "icon": "bi-person-badge",
              "path": "/identity",
              "scope": "backend.identity"
            },
            {
              "title": "Firewall",
              "icon": "bi-bricks",
              "path": "/firewall",
              "scope": "backend.firewall"
            },
            {
              "title": "Config",
              "icon": "bi-gear",
              "path": "/config",
              "scope": "backend.config"
            },
            {
              "title": "Audit",
              "icon": "bi-journal-check",
              "path": "/audit",
              "scope": "backend.audit"
            },
            {
              "title": "Backup",
              "icon": "bi-arrow-down-up",
              "path": "/backup",
              "scope": "backend.backup"
            },
            {
              "title": "Trash",
              "icon": "bi-trash",
              "path": "/trash",
              "scope": "backend.trash"
            }
          ]
        }
      ]
    }
  }

}

export interface GroupItem {
  title: string
  visible: boolean
  children: Array<Item>
}

export interface Item {
  title: string
  icon: string
  path: string
  scope: string
}
