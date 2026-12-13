'use strict';

/**
 * @fileoverview Main entry point for the Dash It! GNOME extension session.
 *
 * Handles lifecycle initialization and resource bundle registration.
 *
 * @module extension
 */

import Gio from 'gi://Gio';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as DashExtension from './dashExtension.js';
import * as DashPeek from './dashPeek.js';

export default class DashItExtension extends Extension {
    enable() {
        this._settings = this.getSettings();

        // Load resource file (icons)
        this._resource = Gio.Resource.load(`${this.path}/resources.gresource`);
        Gio.resources_register(this._resource);

        if (this._settings.get_boolean('peek-enabled'))
            DashPeek.enable(this._settings);
            
        DashExtension.enable(this._settings, DashPeek.getManager());

        this._peekSettingId = this._settings.connect(
            'changed::peek-enabled',
            () => {
                this._settings.get_boolean('peek-enabled')
                    ? DashPeek.enable(this._settings)
                    : DashPeek.disable();
            }
        );
    }

    disable() {
        DashPeek.disable();

        if (this._peekSettingId) {
            this._settings?.disconnect(this._peekSettingId);
            this._peekSettingId = null;
        }

        DashExtension.disable();

        // Unregister resource
        if (this._resource) {
            Gio.resources_unregister(this._resource);
            this._resource = null;
        }

        this._settings = null;
    }
}

