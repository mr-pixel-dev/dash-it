'use strict';

/**
 * @fileoverview Extension Preferences window entry point for Dash It!
 *
 * Initializes custom icon themes, settings bindings, and preference pages.
 *
 * @module prefs
 */

import Gdk from 'gi://Gdk';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

import {AboutPage} from './settings/aboutPage.js';
import {SettingsPage} from './settings/settingsPage.js';

export default class DashItPrefs extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        // 1. Load and Register the actual data bundle
        const resource = Gio.Resource.load(`${this.path}/resources.gresource`);
        Gio.resources_register(resource);

        // 2. Tell the Icon Theme specifically to look inside the resource for icons
        const iconTheme = Gtk.IconTheme.get_for_display(
            Gdk.Display.get_default()
        );
        iconTheme.add_resource_path(
            '/org/gnome/shell/extensions/dash-it/icons'
        );

        window._settings = this.getSettings();

        const aboutPage = new AboutPage(
            window._settings,
            this.metadata,
            this.path
        );
        const settingsPage = new SettingsPage(window._settings, window);

        window.add(aboutPage);
        window.add(settingsPage);
    }
}

